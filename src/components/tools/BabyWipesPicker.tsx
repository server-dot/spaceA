'use client'

import { useState, type ReactNode } from 'react'
import { sendGAEvent } from '@next/third-parties/google'
import { WIPES, type Age, type Need, type Place, type Wipe } from '@/data/baby-wipes'
import type { Lang } from '@/lib/i18n'

/**
 * 嬰兒濕紙巾選擇器：寶寶多大 → 最常在哪用 → 最在意什麼，答完排出 10 款、附每抽價格。
 * 嵌在 post 1730 的 <div data-spacea-tool="baby-wipes"></div>。目前只有中文，譯文版翻譯時再補字串。
 */

const AGES: Record<Age, string> = { newborn: '0～6 個月', solid: '開始吃副食品' }
const PLACES: Record<Place, string> = { home: '家裡換尿布', out: '外出放包包' }
const NEEDS: Record<Need, string> = { ingredients: '成分標示完整', price: '每抽便宜', thick: '紙張厚' }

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

function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="mb-2 text-[15px] font-bold text-gray-900">{title}</legend>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={title}>{children}</div>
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

function score(w: Wipe, age: Age, place: Place, need: Need) {
  let s = w.need[need].score * 2
  if (age === 'solid' && w.mouth) s += 2
  if (age === 'newborn' && w.scent) s -= 2
  if (place === 'out') s += w.lid
  return s
}

/** 依答案補一句額外理由 */
function extra(w: Wipe, age: Age, place: Place): string | null {
  if (age === 'solid' && w.mouth) return '包裝標示可以擦手口'
  if (age === 'newborn' && w.scent) return `有${w.scent}，新生兒排後面`
  if (place === 'out' && w.lid === 2) return '有硬蓋，外出比較不會乾'
  if (place === 'out' && w.lid === 0) return '沒有硬蓋，外出要另外裝盒或封緊'
  return null
}

export default function BabyWipesPicker({ lang = 'zh' }: { lang?: Lang }) {
  const [age, setAge] = useState<Age>('newborn')
  const [place, setPlace] = useState<Place>('home')
  const [need, setNeed] = useState<Need>('ingredients')
  const answer = (question: string, value: string) => track('wipes_answer', { question, value, lang })

  const ranked = WIPES.map((w) => ({ w, s: score(w, age, place, need) })).sort((a, b) => b.s - a.s)

  const renderItem = ({ w }: { w: Wipe; s: number }, i: number) => {
    const top = i < 3
    const more = extra(w, age, place)
    return (
      <li key={w.id} className={`rounded-lg border p-3.5 ${top ? 'border-[#7dd3fc] bg-[#f0f9ff]' : 'border-[#e6e2da] bg-white'}`}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-sm font-bold text-gray-400">{i + 1}</span>
          <button
            type="button"
            onClick={() => {
              track('wipes_product_click', { brand: w.id, position: i + 1, age, place, need, lang })
              jumpToCard(w.url)
            }}
            className="text-left text-[16px] font-bold text-[#0369a1] hover:underline"
          >
            {w.name}
          </button>
          {top && <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-700">最適合</span>}
        </div>
        <p className="m-0 mt-1.5 text-[14px] text-gray-600">
          {w.price}
          {w.perSheet !== null && <>・每抽約 <strong className="text-gray-900">NT${w.perSheet.toFixed(2)}</strong></>}
        </p>
        <p className="m-0 mt-1 text-[15px] leading-relaxed text-gray-800">{w.need[need].why}</p>
        {more && <p className="m-0 mt-1 text-[14px] leading-relaxed text-amber-700">{more}</p>}
      </li>
    )
  }

  return (
    <section className="not-prose my-8 rounded-2xl border border-[#bae6fd] bg-[#f8fcff] p-5 sm:p-6" aria-labelledby="wipes-form-title">
      <h2 id="wipes-form-title" className="m-0 mb-5 text-xl font-bold text-[#0369a1]">
        哪一款嬰兒濕紙巾適合你家？
      </h2>

      <div className="space-y-5">
        <Step title="寶寶多大？">
          {(Object.keys(AGES) as Age[]).map((k) => (
            <Chip key={k} on={k === age} onClick={() => { answer('age', k); setAge(k) }}>{AGES[k]}</Chip>
          ))}
        </Step>
        <Step title="最常在哪裡用？">
          {(Object.keys(PLACES) as Place[]).map((k) => (
            <Chip key={k} on={k === place} onClick={() => { answer('place', k); setPlace(k) }}>{PLACES[k]}</Chip>
          ))}
        </Step>
        <Step title="最在意什麼？">
          {(Object.keys(NEEDS) as Need[]).map((k) => (
            <Chip key={k} on={k === need} onClick={() => { answer('need', k); setNeed(k) }}>{NEEDS[k]}</Chip>
          ))}
        </Step>
      </div>

      <div className="mt-6 rounded-xl bg-white p-4 ring-1 ring-[#e6e2da]" aria-live="polite">
        <p className="m-0 text-[15px] leading-relaxed text-gray-800">照你的答案，這 10 款排出來前 3 名是：</p>
        <ol className="m-0 mt-4 list-none space-y-3 p-0">{ranked.slice(0, 3).map(renderItem)}</ol>
        <details className="mt-4 text-[14px] text-gray-600">
          <summary className="cursor-pointer font-medium text-gray-700">看其他 7 款</summary>
          <ol className="m-0 mt-3 list-none space-y-3 p-0">{ranked.slice(3).map((r, i) => renderItem(r, i + 3))}</ol>
        </details>
      </div>

      <p className="mt-3 mb-0 text-[13px] leading-relaxed text-gray-500">
        每抽價格用官網定價除以總抽數，好奇、康乃馨、滿意寶寶官網沒標定價，不列每抽價格。寶寶皮膚有紅疹或過敏，使用前請詢問醫師。
      </p>
    </section>
  )
}
