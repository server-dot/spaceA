'use client'

import { useState, type ReactNode } from 'react'
import { sendGAEvent } from '@next/third-parties/google'
import { CLEANSERS, tx, type Cleanser, type Need, type Skin, type Use } from '@/data/amino-cleansers'
import type { Lang } from '@/lib/i18n'

/**
 * 胺基酸洗面乳選擇器：膚質 → 怎麼用 → 最在意什麼，答完排出 8 款，前 3 名附理由。
 * 嵌在 post 1902 的 <div data-spacea-tool="amino-cleanser"></div>。目前只有中文，其他語言退回中文。
 */

interface Strings {
  title: string
  qSkin: string
  skins: Record<Skin, string>
  qUse: string
  uses: Record<Use, string>
  qNeed: string
  needs: Record<Need, string>
  summary: ReactNode
  top: string
  more: (n: number) => string
  makeupNote: string
  foot: string
}

const S: Partial<Record<Lang, Strings>> & { zh: Strings } = {
  zh: {
    title: '哪一款胺基酸洗面乳適合你？',
    qSkin: '你的膚質偏哪一種？',
    skins: { dry: '乾肌、換季會泛紅', normal: '中性、混合肌', oily: '油肌、T 字容易出油' },
    qUse: '平常怎麼用？',
    uses: { daily: '早晚洗臉就好', makeup: '想一瓶順便卸淡妝' },
    qNeed: '最在意什麼？',
    needs: { gentle: '洗完不緊繃', oil: '去油清爽', care: '多一點保養成分', budget: '價格' },
    summary: <>照你的答案，最適合的 3 款是：</>,
    top: '最適合',
    more: (n) => `看其他 ${n} 款`,
    makeupNote: '8 款裡只有 Frozhelen 標示洗卸合一；防水彩妝和防水防曬，用哪一款都要先另外卸。',
    foot: '洗淨成分照各家官網與成分表，價格為官網定價，官網沒標價的用 @cosme 標示價。每個人膚況不同，換新洗面乳先在下巴或耳後試用幾天。',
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

function score(c: Cleanser, skin: Skin, use: Use, need: Need) {
  return c.need[need].score * 2 + c.skin[skin] + c.use[use]
}

export default function AminoCleanserPicker({ lang = 'zh' }: { lang?: Lang }) {
  const t = S[lang] ?? S.zh
  const [skin, setSkin] = useState<Skin>('dry')
  const [use, setUse] = useState<Use>('daily')
  const [need, setNeed] = useState<Need>('gentle')
  const answer = (question: string, value: string) => track('cleanser_answer', { question, value, lang })

  const ranked = CLEANSERS.map((c) => ({ c, s: score(c, skin, use, need) }))
    .sort((x, y) => y.s - x.s)
    .map((x) => x.c)

  const renderItem = (c: Cleanser, i: number) => {
    const top = i < 3
    const note = c.skinNote?.[skin]
    return (
      <li key={c.id} className={`rounded-lg border p-3.5 ${top ? 'border-[#7dd3fc] bg-[#f0f9ff]' : 'border-[#e6e2da] bg-white'}`}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-sm font-bold text-gray-400">{i + 1}</span>
          <button
            type="button"
            onClick={() => {
              track('cleanser_product_click', { brand: c.id, position: i + 1, skin, use, need, lang })
              jumpToCard(c.url)
            }}
            className="text-left text-[16px] font-bold text-[#0369a1] hover:underline"
          >
            {tx(c.name, lang)}
          </button>
          {top && <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-700">{t.top}</span>}
        </div>
        <p className="m-0 mt-1.5 text-[14px] text-gray-600">{tx(c.price, lang)}</p>
        <p className="m-0 mt-1 text-[15px] leading-relaxed text-gray-800">{tx(c.need[need].why, lang)}</p>
        {note && <p className="m-0 mt-1 text-[14px] leading-relaxed text-amber-700">{tx(note, lang)}</p>}
      </li>
    )
  }

  return (
    <section className="not-prose my-8 rounded-2xl border border-[#bae6fd] bg-[#f8fcff] p-5 sm:p-6" aria-labelledby="cleanser-form-title">
      <h2 id="cleanser-form-title" className="m-0 mb-5 text-xl font-bold text-[#0369a1]">
        {t.title}
      </h2>

      <div className="space-y-5">
        <Step title={t.qSkin}>
          {(Object.keys(t.skins) as Skin[]).map((k) => (
            <Chip key={k} on={k === skin} onClick={() => { answer('skin', k); setSkin(k) }}>{t.skins[k]}</Chip>
          ))}
        </Step>
        <Step title={t.qUse}>
          {(Object.keys(t.uses) as Use[]).map((k) => (
            <Chip key={k} on={k === use} onClick={() => { answer('use', k); setUse(k) }}>{t.uses[k]}</Chip>
          ))}
        </Step>
        <Step title={t.qNeed}>
          {(Object.keys(t.needs) as Need[]).map((k) => (
            <Chip key={k} on={k === need} onClick={() => { answer('need', k); setNeed(k) }}>{t.needs[k]}</Chip>
          ))}
        </Step>
      </div>

      <div className="mt-6 rounded-xl bg-white p-4 ring-1 ring-[#e6e2da]" aria-live="polite">
        <p className="m-0 text-[15px] leading-relaxed text-gray-800">{t.summary}</p>
        <ol className="m-0 mt-4 list-none space-y-3 p-0">{ranked.slice(0, 3).map((c, i) => renderItem(c, i))}</ol>
        {use === 'makeup' && <p className="m-0 mt-3 text-[14px] leading-relaxed text-amber-700">{t.makeupNote}</p>}
        <details className="mt-4 text-[14px] text-gray-600">
          <summary className="cursor-pointer font-medium text-gray-700">{t.more(ranked.length - 3)}</summary>
          <ol className="m-0 mt-3 list-none space-y-3 p-0">{ranked.slice(3).map((c, i) => renderItem(c, i + 3))}</ol>
        </details>
      </div>

      <p className="mt-3 mb-0 text-[13px] leading-relaxed text-gray-500">{t.foot}</p>
    </section>
  )
}
