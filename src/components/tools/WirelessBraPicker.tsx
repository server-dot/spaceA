'use client'

import { useState, type ReactNode } from 'react'
import { sendGAEvent } from '@next/third-parties/google'
import { BRAS, type Bra, type Cup, type Need, type Use } from '@/data/wireless-bras'
import type { Lang } from '@/lib/i18n'

/**
 * 無鋼圈內衣選擇器：罩杯多大 → 最常穿去哪 → 最在意什麼，答完排出 10 款；罩杯範圍不涵蓋的收到最下面並寫原因。
 * 嵌在 post 1775 的 <div data-spacea-tool="wireless-bra"></div>，譯文（1791／1792／1793）嵌同一個標記。
 */

interface Strings {
  title: string
  qCup: string
  cups: Record<Cup, string>
  qUse: string
  uses: Record<Use, string>
  qNeed: string
  needs: Record<Need, string>
  summary: (n: number) => ReactNode
  top: string
  range: string
  more: (n: number) => string
  outTitle: (n: number) => string
  foot: string
}

const S: Record<Lang, Strings> = {
  zh: {
    title: '哪一款無鋼圈內衣適合你？',
    qCup: '平常穿幾罩杯？',
    cups: { small: 'A～C 罩杯', mid: 'D～E 罩杯', large: 'F 罩杯以上' },
    qUse: '最常穿去哪裡？',
    uses: { work: '上班通勤', fitted: '穿貼身衣服', sleep: '在家、睡覺', alone: '想直接單穿' },
    qNeed: '最在意什麼？',
    needs: { side: '收副乳', lift: '集中有線條', budget: '價格' },
    summary: (n) => <>照你的答案，罩杯範圍涵蓋你的有 <strong>{n} 款</strong>，前 3 名是：</>,
    top: '最適合',
    range: '尺寸',
    more: (n) => `看其他 ${n} 款`,
    outTitle: (n) => `罩杯範圍不涵蓋的 ${n} 款`,
    foot: '罩杯與尺寸範圍照各家商品頁標示，價格為官網定價。各家版型不同，下單前請量好下胸圍和上胸圍，再對照該款的尺寸表；貼身衣物多半拆封後不能退換。',
  },
  en: {
    title: 'Which wireless bra suits you?',
    qCup: 'What cup size do you usually wear?',
    cups: { small: 'A–C cup', mid: 'D–E cup', large: 'F cup and up' },
    qUse: 'Where do you wear it most?',
    uses: { work: 'Work and commute', fitted: 'Under fitted clothes', sleep: 'At home or sleeping', alone: 'On its own as a top' },
    qNeed: 'What matters most?',
    needs: { side: 'Tucking in side bulge', lift: 'A gathered line', budget: 'Price' },
    summary: (n) => <>Based on your answers, <strong>{n}</strong> of these bras cover your cup size. The top 3:</>,
    top: 'Best match',
    range: 'Sizes',
    more: (n) => `See ${n} more`,
    outTitle: (n) => `${n} that don’t cover your cup size`,
    foot: 'Cup and size ranges follow each product page, and prices are official list prices. Fits vary by brand, so measure your underbust and bust before ordering and check that style’s size chart; most underwear cannot be returned once opened.',
  },
  ja: {
    title: 'あなたに合うノンワイヤーブラは？',
    qCup: '普段のカップサイズは？',
    cups: { small: 'A〜C カップ', mid: 'D〜E カップ', large: 'F カップ以上' },
    qUse: '一番よく着る場面は？',
    uses: { work: '通勤・仕事', fitted: 'ぴったりした服の下', sleep: '家・就寝時', alone: '1 枚で着たい' },
    qNeed: '一番重視することは？',
    needs: { side: '脇肉をすっきり', lift: '寄せたライン', budget: '価格' },
    summary: (n) => <>回答に合わせると、カップ範囲が合うのは <strong>{n} 点</strong>。上位 3 点は：</>,
    top: '最適',
    range: 'サイズ',
    more: (n) => `ほかの ${n} 点を見る`,
    outTitle: (n) => `カップ範囲が合わない ${n} 点`,
    foot: 'カップとサイズの範囲は各社の商品ページの表示、価格は公式サイトの定価です。型はブランドごとに違うので、注文前にアンダーバストとトップバストを測り、その商品のサイズ表と照らし合わせてください。下着の多くは開封後の返品・交換ができません。',
  },
  ko: {
    title: '나에게 맞는 노와이어 브라는?',
    qCup: '평소 컵 사이즈는?',
    cups: { small: 'A~C컵', mid: 'D~E컵', large: 'F컵 이상' },
    qUse: '주로 어디에 입나요?',
    uses: { work: '출퇴근·업무', fitted: '몸에 붙는 옷 안', sleep: '집·잘 때', alone: '한 장으로 입고 싶을 때' },
    qNeed: '가장 중요한 것은?',
    needs: { side: '부유방 정리', lift: '모아 주는 라인', budget: '가격' },
    summary: (n) => <>답변 기준으로 컵 범위가 맞는 제품은 <strong>{n}종</strong>, 상위 3종은:</>,
    top: '가장 잘 맞음',
    range: '사이즈',
    more: (n) => `나머지 ${n}종 보기`,
    outTitle: (n) => `컵 범위가 맞지 않는 ${n}종`,
    foot: '컵과 사이즈 범위는 각 제품 페이지 표시를, 가격은 공식 정가를 따랐습니다. 브랜드마다 패턴이 다르니 주문 전에 밑가슴둘레와 윗가슴둘레를 재고 해당 제품의 사이즈표와 대조하세요. 속옷은 대부분 개봉 후 반품·교환이 안 됩니다.',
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

function score(b: Bra, cup: Cup, use: Use, need: Need) {
  return b.need[need].score * 2 + b.use[use] - (b.fit[cup] === 'edge' ? 2 : 0)
}

export default function WirelessBraPicker({ lang = 'zh' }: { lang?: Lang }) {
  const t = S[lang] ?? S.zh
  const [cup, setCup] = useState<Cup>('small')
  const [use, setUse] = useState<Use>('work')
  const [need, setNeed] = useState<Need>('side')
  const answer = (question: string, value: string) => track('bra_answer', { question, value, lang })

  const fits = BRAS.filter((b) => b.fit[cup] !== 'no')
    .map((b) => ({ b, s: score(b, cup, use, need) }))
    .sort((x, y) => y.s - x.s)
    .map((x) => x.b)
  const out = BRAS.filter((b) => b.fit[cup] === 'no')

  const renderItem = (b: Bra, i: number, ranked: boolean) => {
    const top = ranked && i < 3
    const note = b.fit[cup] !== 'ok' ? b.fitNote?.[cup]?.[lang] : null
    return (
      <li key={b.id} className={`rounded-lg border p-3.5 ${top ? 'border-[#7dd3fc] bg-[#f0f9ff]' : 'border-[#e6e2da] bg-white'}`}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {ranked && <span className="text-sm font-bold text-gray-400">{i + 1}</span>}
          <button
            type="button"
            onClick={() => {
              track('bra_product_click', { brand: b.id, position: ranked ? i + 1 : 0, cup, use, need, lang })
              jumpToCard(b.url)
            }}
            className="text-left text-[16px] font-bold text-[#0369a1] hover:underline"
          >
            {b.name[lang]}
          </button>
          {top && <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-xs font-medium text-emerald-700">{t.top}</span>}
        </div>
        <p className="m-0 mt-1.5 text-[14px] text-gray-600">
          {b.price[lang]}・{t.range} {b.range[lang]}
        </p>
        {ranked && <p className="m-0 mt-1 text-[15px] leading-relaxed text-gray-800">{b.need[need].why[lang]}</p>}
        {note && <p className="m-0 mt-1 text-[14px] leading-relaxed text-amber-700">{note}</p>}
      </li>
    )
  }

  return (
    <section className="not-prose my-8 rounded-2xl border border-[#bae6fd] bg-[#f8fcff] p-5 sm:p-6" aria-labelledby="bra-form-title">
      <h2 id="bra-form-title" className="m-0 mb-5 text-xl font-bold text-[#0369a1]">
        {t.title}
      </h2>

      <div className="space-y-5">
        <Step title={t.qCup}>
          {(Object.keys(t.cups) as Cup[]).map((k) => (
            <Chip key={k} on={k === cup} onClick={() => { answer('cup', k); setCup(k) }}>{t.cups[k]}</Chip>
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
        <p className="m-0 text-[15px] leading-relaxed text-gray-800">{t.summary(fits.length)}</p>
        <ol className="m-0 mt-4 list-none space-y-3 p-0">{fits.slice(0, 3).map((b, i) => renderItem(b, i, true))}</ol>
        {fits.length > 3 && (
          <details className="mt-4 text-[14px] text-gray-600">
            <summary className="cursor-pointer font-medium text-gray-700">{t.more(fits.length - 3)}</summary>
            <ol className="m-0 mt-3 list-none space-y-3 p-0">{fits.slice(3).map((b, i) => renderItem(b, i + 3, true))}</ol>
          </details>
        )}
        {out.length > 0 && (
          <details className="mt-3 text-[14px] text-gray-600">
            <summary className="cursor-pointer font-medium text-gray-700">{t.outTitle(out.length)}</summary>
            <ul className="m-0 mt-3 list-none space-y-3 p-0">{out.map((b, i) => renderItem(b, i, false))}</ul>
          </details>
        )}
      </div>

      <p className="mt-3 mb-0 text-[13px] leading-relaxed text-gray-500">{t.foot}</p>
    </section>
  )
}
