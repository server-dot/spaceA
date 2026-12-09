'use client'

import { useState, type ReactNode } from 'react'
import { sendGAEvent } from '@next/third-parties/google'
import { NIAN_CAI, tx, type NianCai } from '@/data/nian-cai'
import type { Lang } from '@/lib/i18n'

/**
 * 年菜選擇器：大人、小孩各幾位 → 預算 → 宅配或自取，排出 post 1920 的 5 款，前 3 名附理由與收單倒數。
 * 嵌在 post 1920 的 <div data-spacea-tool="nian-cai"></div>，譯文（1943 en／1945 ja／1944 ko）嵌同一個標記。
 */

type Budget = 'low' | 'mid' | 'any'
type Want = 'delivery' | 'either'
type Fit = 'short' | 'tight' | 'good' | 'spare' | 'much'

const LIMITS: Record<Budget, number> = { low: 3000, mid: 7000, any: Infinity }

interface Strings {
  title: string
  qPeople: string
  adults: string
  kids: string
  minus: (label: string) => string
  plus: (label: string) => string
  qBudget: string
  budgets: Record<Budget, string>
  qWant: string
  wants: Record<Want, string>
  summary: (people: number) => ReactNode
  fit: string
  delivery: string
  pickup: string
  fits: Record<Fit, (min: number, max: number, people: number) => string>
  overBudget: string
  pickupOnly: string
  deadlineNone: string
  deadlinePast: (md: string) => string
  deadlineLeft: (md: string, days: number) => string
  more: (n: number) => string
  foot: string
}

const S: Record<Lang, Strings> = {
  zh: {
    title: '哪一組年菜適合你？',
    qPeople: '幾個人一起吃？',
    adults: '大人',
    kids: '12 歲以下小孩',
    minus: (l) => `${l}減一位`,
    plus: (l) => `${l}加一位`,
    qBudget: '預算多少？',
    budgets: { low: 'NT$3,000 以內', mid: 'NT$7,000 以內', any: '不設限' },
    qWant: '怎麼拿年菜？',
    wants: { delivery: '要宅配到府', either: '門市自取也可以' },
    summary: (p) => <>小孩算半個人，你們大約是 <strong>{p} 人份</strong>，照你的條件排出來是：</>,
    fit: '適合',
    delivery: '宅配到府',
    pickup: '門市自取',
    fits: {
      short: (a, b, p) => `標示 ${a}～${b} 人，你們約 ${p} 人份，不夠吃，要加購單品或換大一級的份量。`,
      tight: (a, b, p) => `標示 ${a}～${b} 人，你們約 ${p} 人份，剛好卡在上限，食量大的話加購一兩道單品。`,
      good: (a, b, p) => `標示 ${a}～${b} 人，你們約 ${p} 人份，份量剛好。`,
      spare: (a, b, p) => `標示 ${a}～${b} 人，你們約 ${p} 人份，份量夠，可能還能留一點到初一。`,
      much: (a, b, p) => `標示 ${a}～${b} 人，你們約 ${p} 人份，份量偏多，會剩不少。`,
    },
    overBudget: '超出你設定的預算。',
    pickupOnly: '這組只能門市自取，不提供宅配。',
    deadlineNone: '收單截止：官網未標示，熱門套組可能提前售完',
    deadlinePast: (d) => `收單截止：${d}，已經截止`,
    deadlineLeft: (d, n) => `收單截止：${d}（還有 ${n} 天）`,
    more: (n) => `看其他 ${n} 組`,
    foot: '價格是各家官網的 2027 年菜優惠價，人份照官網標示；標示人數是整桌合菜一起夾菜的估法，食量大的家庭往上加一級份量比較夠。',
  },
  en: {
    title: 'Which Lunar New Year set suits you?',
    qPeople: 'How many people are eating?',
    adults: 'Adults',
    kids: 'Kids under 12',
    minus: (l) => `One fewer: ${l}`,
    plus: (l) => `One more: ${l}`,
    qBudget: 'What is your budget?',
    budgets: { low: 'Up to NT$3,000', mid: 'Up to NT$7,000', any: 'No limit' },
    qWant: 'How will you get it?',
    wants: { delivery: 'Home delivery', either: 'Store pickup is fine too' },
    summary: (p) => <>Counting each child as half a person, you need about <strong>{p} servings</strong>. Based on your answers:</>,
    fit: 'Good fit',
    delivery: 'Home delivery',
    pickup: 'Store pickup',
    fits: {
      short: (a, b, p) => `Serves ${a}–${b}; you need about ${p}. Not enough, so add dishes or go up one size.`,
      tight: (a, b, p) => `Serves ${a}–${b}; you need about ${p}. Right at the limit, so add a dish or two if your family eats a lot.`,
      good: (a, b, p) => `Serves ${a}–${b}; you need about ${p}. Just the right amount.`,
      spare: (a, b, p) => `Serves ${a}–${b}; you need about ${p}. Enough, possibly with leftovers for New Year’s Day.`,
      much: (a, b, p) => `Serves ${a}–${b}; you need about ${p}. Too much; expect plenty of leftovers.`,
    },
    overBudget: 'Over the budget you set.',
    pickupOnly: 'This set is store pickup only, with no delivery.',
    deadlineNone: 'Order deadline: not listed on the official site; popular sets may sell out early',
    deadlinePast: (d) => `Order deadline: ${d}, already closed`,
    deadlineLeft: (d, n) => `Order deadline: ${d} (${n} days left)`,
    more: (n) => `See ${n} more`,
    foot: 'Prices are each brand’s 2027 New Year sale price on its official site, and serving sizes follow the official labels. Stated headcounts assume shared family-style dishes, so families who eat a lot should go up one size.',
  },
  ja: {
    title: 'あなたに合う年菜セットは？',
    qPeople: '何人で食べますか？',
    adults: '大人',
    kids: '12 歳以下の子ども',
    minus: (l) => `${l}を 1 人減らす`,
    plus: (l) => `${l}を 1 人増やす`,
    qBudget: '予算は？',
    budgets: { low: 'NT$3,000 以内', mid: 'NT$7,000 以内', any: '上限なし' },
    qWant: '受け取り方法は？',
    wants: { delivery: '宅配がいい', either: '店舗受け取りでも OK' },
    summary: (p) => <>子どもは 0.5 人で計算すると、約 <strong>{p} 人前</strong>です。条件に合わせた順位はこちら：</>,
    fit: 'おすすめ',
    delivery: '宅配',
    pickup: '店舗受け取り',
    fits: {
      short: (a, b, p) => `表示は ${a}～${b} 人、必要なのは約 ${p} 人前。足りないので、単品を追加するか一段階大きいサイズに。`,
      tight: (a, b, p) => `表示は ${a}～${b} 人、必要なのは約 ${p} 人前。ちょうど上限なので、よく食べる家族なら単品を 1～2 品追加。`,
      good: (a, b, p) => `表示は ${a}～${b} 人、必要なのは約 ${p} 人前。ちょうどいい量です。`,
      spare: (a, b, p) => `表示は ${a}～${b} 人、必要なのは約 ${p} 人前。十分な量で、元日に少し残せるかもしれません。`,
      much: (a, b, p) => `表示は ${a}～${b} 人、必要なのは約 ${p} 人前。量が多めで、かなり余ります。`,
    },
    overBudget: '設定した予算を超えています。',
    pickupOnly: 'このセットは店舗受け取りのみで、宅配はありません。',
    deadlineNone: '受付締め切り：公式サイトに記載なし。人気セットは早めに売り切れる可能性あり',
    deadlinePast: (d) => `受付締め切り：${d}、受付終了`,
    deadlineLeft: (d, n) => `受付締め切り：${d}（あと ${n} 日）`,
    more: (n) => `ほかの ${n} 点を見る`,
    foot: '価格は各社公式サイトの 2027 年菜セール価格、人数は公式の表示どおりです。表示人数は大皿を取り分ける前提の目安なので、よく食べる家庭は一段階大きいサイズがおすすめです。',
  },
  ko: {
    title: '나에게 맞는 설 요리 세트는?',
    qPeople: '몇 명이 함께 먹나요?',
    adults: '어른',
    kids: '12세 이하 어린이',
    minus: (l) => `${l} 한 명 줄이기`,
    plus: (l) => `${l} 한 명 늘리기`,
    qBudget: '예산은 얼마인가요?',
    budgets: { low: 'NT$3,000 이하', mid: 'NT$7,000 이하', any: '제한 없음' },
    qWant: '어떻게 받나요?',
    wants: { delivery: '택배로 받기', either: '매장 픽업도 가능' },
    summary: (p) => <>어린이를 0.5명으로 계산하면 약 <strong>{p}인분</strong>입니다. 조건에 맞춘 순위는:</>,
    fit: '추천',
    delivery: '택배',
    pickup: '매장 픽업',
    fits: {
      short: (a, b, p) => `${a}~${b}인용, 필요한 양은 약 ${p}인분. 부족하니 단품을 추가하거나 한 단계 큰 분량을 고르세요.`,
      tight: (a, b, p) => `${a}~${b}인용, 필요한 양은 약 ${p}인분. 딱 상한이라 많이 먹는 가족이면 단품을 한두 가지 추가하세요.`,
      good: (a, b, p) => `${a}~${b}인용, 필요한 양은 약 ${p}인분. 딱 맞는 양입니다.`,
      spare: (a, b, p) => `${a}~${b}인용, 필요한 양은 약 ${p}인분. 충분하고 설날까지 조금 남길 수도 있습니다.`,
      much: (a, b, p) => `${a}~${b}인용, 필요한 양은 약 ${p}인분. 양이 많아 꽤 남습니다.`,
    },
    overBudget: '설정한 예산을 넘습니다.',
    pickupOnly: '이 세트는 매장 픽업만 가능하고 택배는 없습니다.',
    deadlineNone: '주문 마감: 공식 사이트에 표시 없음, 인기 세트는 일찍 품절될 수 있음',
    deadlinePast: (d) => `주문 마감: ${d}, 이미 마감`,
    deadlineLeft: (d, n) => `주문 마감: ${d} (${n}일 남음)`,
    more: (n) => `나머지 ${n}개 보기`,
    foot: '가격은 각 브랜드 공식 사이트의 2027 설 요리 할인가이고, 인원은 공식 표시를 따랐습니다. 표시 인원은 함께 덜어 먹는 기준의 어림값이라 많이 먹는 가족은 한 단계 큰 분량이 좋습니다.',
  },
}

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

function Counter({ label, value, min, max, onChange, t }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void; t: Strings }) {
  const btn = 'h-8 w-8 rounded-full border border-[#e6e2da] bg-white text-lg leading-none text-gray-700 hover:border-[#0284c7] disabled:opacity-40'
  return (
    <div className="flex items-center gap-2 rounded-full bg-white px-2 py-1 ring-1 ring-[#e6e2da]">
      <span className="pl-1 text-sm text-gray-700">{label}</span>
      <button type="button" className={btn} aria-label={t.minus(label)} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <span className="w-6 text-center text-[15px] font-bold text-gray-900" aria-live="polite">{value}</span>
      <button type="button" className={btn} aria-label={t.plus(label)} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  )
}

interface Result {
  item: NianCai
  score: number
  fit: Fit
  overBudget: boolean
  pickupOnly: boolean
}

/** 小孩算半個人；人數落在標示範圍內最合適，卡在上限或少一兩人次之 */
function judge(item: NianCai, people: number, budget: Budget, want: Want): Result {
  let score: number
  let fit: Fit
  if (people > item.max) {
    score = -3
    fit = 'short'
  } else if (people >= item.max && item.max > item.min) {
    score = 2
    fit = 'tight'
  } else if (people >= item.min) {
    score = 3
    fit = 'good'
  } else if (people >= item.min - 2) {
    score = 2
    fit = 'spare'
  } else {
    score = people >= item.min - 4 ? 0 : -1
    fit = 'much'
  }
  const overBudget = item.price > LIMITS[budget]
  if (overBudget) score -= 4
  const pickupOnly = want === 'delivery' && item.pickup === 'pickup'
  if (pickupOnly) score -= 5
  return { item, score, fit, overBudget, pickupOnly }
}

function deadlineText(t: Strings, deadline: string | null, now: number) {
  if (!deadline) return t.deadlineNone
  const end = new Date(`${deadline}T23:59:59+08:00`).getTime()
  const [, m, d] = deadline.split('-').map(Number)
  const md = `${m}/${d}`
  const days = Math.ceil((end - now) / 86_400_000)
  return days < 0 ? t.deadlinePast(md) : t.deadlineLeft(md, days)
}

export default function NianCaiPicker({ lang = 'zh' }: { lang?: Lang }) {
  const t = S[lang] ?? S.zh
  const [adults, setAdults] = useState(4)
  const [kids, setKids] = useState(0)
  const [budget, setBudget] = useState<Budget>('mid')
  const [want, setWant] = useState<Want>('delivery')
  // 「現在」只在初次掛載時取一次（react-hooks/purity）
  const [now] = useState(() => Date.now())
  const answer = (question: string, value: string | number) => track('niancai_answer', { question, value, lang })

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
              track('niancai_product_click', { brand: r.item.id, position: i + 1, people, budget, want, lang })
              jumpToCard(r.item.url)
            }}
            className="text-left text-[16px] font-bold text-[#0369a1] hover:underline"
          >
            {tx(r.item.name, lang)}
          </button>
          {top && <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-700">{t.fit}</span>}
        </div>
        <p className="m-0 mt-1.5 text-[14px] text-gray-600">
          {money(r.item.price)}・{r.item.pickup === 'pickup' ? t.pickup : t.delivery}
        </p>
        <p className="m-0 mt-1 text-[15px] leading-relaxed text-gray-800">{t.fits[r.fit](r.item.min, r.item.max, people)}</p>
        {r.overBudget && <p className="m-0 mt-1 text-[14px] leading-relaxed text-amber-700">{t.overBudget}</p>}
        {r.pickupOnly && <p className="m-0 mt-1 text-[14px] leading-relaxed text-amber-700">{t.pickupOnly}</p>}
        <p className="m-0 mt-1 text-[14px] leading-relaxed text-gray-600">{tx(r.item.note, lang)}</p>
        <p className="m-0 mt-1 text-[14px] font-medium text-gray-700">{deadlineText(t, r.item.deadline, now)}</p>
      </li>
    )
  }

  return (
    <section className="not-prose my-8 rounded-2xl border border-[#bae6fd] bg-[#f8fcff] p-5 sm:p-6" aria-labelledby="niancai-form-title">
      <h2 id="niancai-form-title" className="m-0 mb-5 text-xl font-bold text-[#0369a1]">
        {t.title}
      </h2>

      <div className="space-y-5">
        <Step title={t.qPeople}>
          <Counter t={t} label={t.adults} value={adults} min={1} max={20} onChange={(v) => { answer('adults', v); setAdults(v) }} />
          <Counter t={t} label={t.kids} value={kids} min={0} max={10} onChange={(v) => { answer('kids', v); setKids(v) }} />
        </Step>
        <Step title={t.qBudget}>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t.qBudget}>
            {(Object.keys(t.budgets) as Budget[]).map((k) => (
              <Chip key={k} on={k === budget} onClick={() => { answer('budget', k); setBudget(k) }}>{t.budgets[k]}</Chip>
            ))}
          </div>
        </Step>
        <Step title={t.qWant}>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t.qWant}>
            {(Object.keys(t.wants) as Want[]).map((k) => (
              <Chip key={k} on={k === want} onClick={() => { answer('want', k); setWant(k) }}>{t.wants[k]}</Chip>
            ))}
          </div>
        </Step>
      </div>

      <div className="mt-6 rounded-xl bg-white p-4 ring-1 ring-[#e6e2da]" aria-live="polite">
        <p className="m-0 text-[15px] leading-relaxed text-gray-800">{t.summary(people)}</p>
        <ol className="m-0 mt-4 list-none space-y-3 p-0">{ranked.slice(0, 3).map((r, i) => renderItem(r, i))}</ol>
        <details className="mt-4 text-[14px] text-gray-600">
          <summary className="cursor-pointer font-medium text-gray-700">{t.more(ranked.length - 3)}</summary>
          <ol className="m-0 mt-3 list-none space-y-3 p-0">{ranked.slice(3).map((r, i) => renderItem(r, i + 3))}</ol>
        </details>
      </div>

      <p className="mt-3 mb-0 text-[13px] leading-relaxed text-gray-500">{t.foot}</p>
    </section>
  )
}
