'use client'

import { useState, type ReactNode } from 'react'
import { sendGAEvent } from '@next/third-parties/google'
import { NIAN_CAI, type NianCai } from '@/data/nian-cai'

/**
 * 年菜選擇器：大人、小孩各幾位 → 預算 → 宅配或自取，排出 post 1920 的 5 款，前 3 名附理由與收單倒數。
 * 嵌在 post 1920 的 <div data-spacea-tool="nian-cai"></div>，目前只有中文版。
 */

type Budget = 'low' | 'mid' | 'any'
type Want = 'delivery' | 'either'

const BUDGETS: Record<Budget, { label: string; limit: number }> = {
  low: { label: 'NT$3,000 以內', limit: 3000 },
  mid: { label: 'NT$7,000 以內', limit: 7000 },
  any: { label: '不設限', limit: Infinity },
}
const WANTS: Record<Want, string> = { delivery: '要宅配到府', either: '門市自取也可以' }

function track(name: string, params: Record<string, string | number>) {
  try {
    sendGAEvent('event', name, params)
  } catch {
    // 沒載入 GA（本機、擋廣告）就略過
  }
}

/** 名稱點了跳到文章裡那張卡（用卡片的官方連結認），找不到卡片才開官方頁 */
function jumpToCard(url: string) {
  const link = [...document.querySelectorAll<HTMLAnchorElement>('.brand-card .ref-link a')].find((a) => a.href === url)
  const card = link?.closest('.brand-card')
  if (!card) {
    window.open(url, '_blank', 'noopener')
    return
  }
  window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - 88, behavior: 'smooth' })
}

const money = (n: number) => `NT$${n.toLocaleString('en-US')}`

function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="mb-2 text-[15px] font-bold text-gray-900">{title}</legend>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </fieldset>
  )
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
        on ? 'border-[#0284c7] bg-[#0284c7] text-white' : 'border-[#e6e2da] bg-white text-gray-700 hover:border-[#0284c7]'
      }`}
    >
      {children}
    </button>
  )
}

function Counter({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  const btn = 'h-8 w-8 rounded-full border border-[#e6e2da] bg-white text-lg leading-none text-gray-700 hover:border-[#0284c7] disabled:opacity-40'
  return (
    <div className="flex items-center gap-2 rounded-full bg-white px-2 py-1 ring-1 ring-[#e6e2da]">
      <span className="pl-1 text-sm text-gray-700">{label}</span>
      <button type="button" className={btn} aria-label={`${label}減一位`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <span className="w-6 text-center text-[15px] font-bold text-gray-900" aria-live="polite">{value}</span>
      <button type="button" className={btn} aria-label={`${label}加一位`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  )
}

interface Result {
  item: NianCai
  score: number
  fit: string
  warns: string[]
}

/** 小孩算半個人；人數落在標示範圍內最合適，卡在上限或少一兩人次之 */
function judge(item: NianCai, people: number, budget: Budget, want: Want): Result {
  const warns: string[] = []
  let score: number
  let fit: string
  const range = `標示 ${item.min}～${item.max} 人`
  if (people > item.max) {
    score = -3
    fit = `${range}，你們約 ${people} 人份，不夠吃，要加購單品或換大一級的份量。`
  } else if (people >= item.max && item.max > item.min) {
    score = 2
    fit = `${range}，你們約 ${people} 人份，剛好卡在上限，食量大的話加購一兩道單品。`
  } else if (people >= item.min) {
    score = 3
    fit = `${range}，你們約 ${people} 人份，份量剛好。`
  } else if (people >= item.min - 2) {
    score = 2
    fit = `${range}，你們約 ${people} 人份，份量夠，可能還能留一點到初一。`
  } else {
    score = people >= item.min - 4 ? 0 : -1
    fit = `${range}，你們約 ${people} 人份，份量偏多，會剩不少。`
  }
  if (item.price > BUDGETS[budget].limit) {
    score -= 4
    warns.push('超出你設定的預算。')
  }
  if (want === 'delivery' && item.pickup === 'pickup') {
    score -= 5
    warns.push('這組只能門市自取，不提供宅配。')
  }
  return { item, score, fit, warns }
}

function deadlineText(deadline: string | null, now: number) {
  if (!deadline) return '收單截止：官網未標示，熱門套組可能提前售完'
  const end = new Date(`${deadline}T23:59:59+08:00`).getTime()
  const [, m, d] = deadline.split('-').map(Number)
  const days = Math.ceil((end - now) / 86_400_000)
  if (days < 0) return `收單截止：${m}/${d}，已經截止`
  return `收單截止：${m}/${d}（還有 ${days} 天）`
}

export default function NianCaiPicker() {
  const [adults, setAdults] = useState(4)
  const [kids, setKids] = useState(0)
  const [budget, setBudget] = useState<Budget>('mid')
  const [want, setWant] = useState<Want>('delivery')
  // 「現在」只在初次掛載時取一次（react-hooks/purity）
  const [now] = useState(() => Date.now())
  const answer = (question: string, value: string | number) => track('niancai_answer', { question, value })

  const people = adults + kids * 0.5
  const ranked = NIAN_CAI.map((item) => judge(item, people, budget, want)).sort(
    (x, y) => y.score - x.score || x.item.price - y.item.price,
  )

  const renderItem = (r: Result, i: number) => {
    const top = i < 3 && r.score > 0
    return (
      <li key={r.item.id} className={`rounded-lg border p-3.5 ${top ? 'border-[#7dd3fc] bg-[#f0f9ff]' : 'border-[#e6e2da] bg-white'}`}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-sm font-bold text-gray-400">{i + 1}</span>
          <button
            type="button"
            onClick={() => {
              track('niancai_product_click', { brand: r.item.id, position: i + 1, people, budget, want })
              jumpToCard(r.item.url)
            }}
            className="text-left text-[16px] font-bold text-[#0369a1] hover:underline"
          >
            {r.item.name}
          </button>
          {top && <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-700">適合</span>}
        </div>
        <p className="m-0 mt-1.5 text-[14px] text-gray-600">
          {money(r.item.price)}・{r.item.pickup === 'pickup' ? '門市自取' : '宅配到府'}
        </p>
        <p className="m-0 mt-1 text-[15px] leading-relaxed text-gray-800">{r.fit}</p>
        {r.warns.map((w) => (
          <p key={w} className="m-0 mt-1 text-[14px] leading-relaxed text-amber-700">{w}</p>
        ))}
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-gray-600">{r.item.note}</p>
        <p className="m-0 mt-1 text-[14px] font-medium text-gray-700">{deadlineText(r.item.deadline, now)}</p>
      </li>
    )
  }

  return (
    <section className="not-prose my-8 rounded-2xl border border-[#bae6fd] bg-[#f8fcff] p-5 sm:p-6" aria-labelledby="niancai-form-title">
      <h2 id="niancai-form-title" className="m-0 mb-5 text-xl font-bold text-[#0369a1]">
        你家適合哪一組年菜？
      </h2>

      <div className="space-y-5">
        <Step title="幾個人一起吃？">
          <Counter label="大人" value={adults} min={1} max={20} onChange={(v) => { answer('adults', v); setAdults(v) }} />
          <Counter label="12 歲以下小孩" value={kids} min={0} max={10} onChange={(v) => { answer('kids', v); setKids(v) }} />
        </Step>
        <Step title="預算多少？">
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="預算多少？">
            {(Object.keys(BUDGETS) as Budget[]).map((k) => (
              <Chip key={k} on={k === budget} onClick={() => { answer('budget', k); setBudget(k) }}>{BUDGETS[k].label}</Chip>
            ))}
          </div>
        </Step>
        <Step title="怎麼拿年菜？">
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="怎麼拿年菜？">
            {(Object.keys(WANTS) as Want[]).map((k) => (
              <Chip key={k} on={k === want} onClick={() => { answer('want', k); setWant(k) }}>{WANTS[k]}</Chip>
            ))}
          </div>
        </Step>
      </div>

      <div className="mt-6 rounded-xl bg-white p-4 ring-1 ring-[#e6e2da]" aria-live="polite">
        <p className="m-0 text-[15px] leading-relaxed text-gray-800">
          小孩算半個人，你們大約是 <strong>{people} 人份</strong>，照你的條件排出來是：
        </p>
        <ol className="m-0 mt-4 list-none space-y-3 p-0">{ranked.slice(0, 3).map((r, i) => renderItem(r, i))}</ol>
        <details className="mt-4 text-[14px] text-gray-600">
          <summary className="cursor-pointer font-medium text-gray-700">看其他 {ranked.length - 3} 組</summary>
          <ol className="m-0 mt-3 list-none space-y-3 p-0">{ranked.slice(3).map((r, i) => renderItem(r, i + 3))}</ol>
        </details>
      </div>

      <p className="mt-3 mb-0 text-[13px] leading-relaxed text-gray-500">
        價格是各家官網的 2027 年菜優惠價，人份照官網標示；標示人數是整桌合菜一起夾菜的估法，食量大的家庭往上加一級份量比較夠。
      </p>
    </section>
  )
}
