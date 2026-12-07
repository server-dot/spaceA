// 胺基酸洗面乳選擇器的資料：2026-12-07 post 1902 校稿時對過各家官網與成分表（定價、容量、洗淨成分排序）。
// 理由只寫官網或成分表查得到的事，不寫用後感。目前只有中文，譯文上線時補 en／ja／ko（缺的語言會退回中文）。

import type { Lang } from '@/lib/i18n'

export type Skin = 'dry' | 'normal' | 'oily'
export type Use = 'daily' | 'makeup'
export type Need = 'gentle' | 'oil' | 'care' | 'budget'
export type T = { zh: string } & Partial<Record<Exclude<Lang, 'zh'>, string>>

export const tx = (t: T, lang: Lang) => t[lang] ?? t.zh

export interface Cleanser {
  id: string // GA 事件用
  name: T
  url: string // 跟文章卡片的官方連結一致，點名稱時用來找卡片
  price: T
  /** 每 10g（或 10ml）約多少錢，排序與顯示用 */
  per10: number
  skin: Record<Skin, number>
  /** 膚質不太合時顯示的提醒 */
  skinNote?: Partial<Record<Skin, T>>
  use: Record<Use, number>
  need: Record<Need, { score: number; why: T }>
}

export const CLEANSERS: Cleanser[] = [
  { id: 'relove', name: { zh: 'Relove 全酵肌泌潔顏露' },
    url: 'https://www.foreverrelove.com.tw/products/nrf2-ultimate-future-facial-cleanser', price: { zh: '定價 NT$1,390／120ml' }, per10: 116,
    skin: { dry: 2, normal: 1, oily: 0 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 3, why: { zh: '洗淨成分 25% 是胺基酸潔淨複方，pH 6.2' } },
      oil: { score: 0, why: { zh: '洗淨成分以胺基酸系為主，洗後會留一層皮脂' } },
      care: { score: 3, why: { zh: '加了比菲德氏菌發酵物、牛奶外泌體、益生菌' } },
      budget: { score: 0, why: { zh: '每 10ml 約 NT$116，屬高價位' } },
    } },
  { id: 'skii', name: { zh: 'SK-II 全效活膚潔面乳' },
    url: 'https://sk-ii.com.tw/product/facial-treatment-gentle-cleanser', price: { zh: 'NT$2,210／120g（@cosme）' }, per10: 184,
    skin: { dry: 1, normal: 1, oily: 0 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 2, why: { zh: '洗淨成分是胺基酸系界面活性劑' } },
      oil: { score: 1, why: { zh: '胺基酸系，要先加水搓出泡沫' } },
      care: { score: 3, why: { zh: '含 PITERA™ 發酵濾液' } },
      budget: { score: 0, why: { zh: '每 10g 約 NT$184，8 款裡最貴' } },
    } },
  { id: 'frozhelen', name: { zh: 'Frozhelen 輕肌0胺基酸洗卸蜜' },
    url: 'https://www.frozhelen.com/zh-TW/products/skinzero-amino-acid-facial-cleanser', price: { zh: 'NT$890／160ml' }, per10: 56,
    skin: { dry: 0, normal: 1, oily: 1 }, use: { daily: 0, makeup: 4 },
    need: {
      gentle: { score: 1, why: { zh: '成分表第一個界面活性劑是磺基琥珀酸酯類，另含香料' } },
      oil: { score: 2, why: { zh: '第一個界面活性劑是磺基琥珀酸酯類，乾臉按摩可帶走淡妝' } },
      care: { score: 2, why: { zh: '加了洋甘菊、蘆薈、小黃瓜萃取' } },
      budget: { score: 1, why: { zh: '每 10ml 約 NT$56，洗卸合一可以省一瓶卸妝' } },
    } },
  { id: 'orbis', name: { zh: 'ORBIS 芯生悠淨透潔面乳' },
    url: 'https://www.orbis.com.tw/prod.php?pid=5074', price: { zh: '原價 630 元／120g' }, per10: 53,
    skin: { dry: -2, normal: 0, oily: 3 }, use: { daily: 1, makeup: 0 },
    skinNote: { dry: { zh: '成分表前段是皂基，乾肌洗完容易緊繃，可以只在晚上用' } },
    need: {
      gentle: { score: 0, why: { zh: '皂基為主、胺基酸為輔，去油力是 8 款裡最強' } },
      oil: { score: 3, why: { zh: '成分表前段是皂基，去油力是 8 款裡最強' } },
      care: { score: 1, why: { zh: '加了摩洛哥熔岩泥、甘草酸二鉀' } },
      budget: { score: 1, why: { zh: '每 10g 約 NT$53' } },
    } },
  { id: 'freeplus', name: { zh: 'freeplus 溫和淨潤洗面乳' },
    url: 'https://www.freeplus-global.net/tw/lineup/skincare04/', price: { zh: '580 元／100g' }, per10: 58,
    skin: { dry: 2, normal: 1, oily: 0 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 3, why: { zh: '主要洗淨成分是椰油醯甘氨酸鉀，弱酸性' } },
      oil: { score: 0, why: { zh: '主要洗淨成分是椰油醯甘氨酸鉀，偏溫和' } },
      care: { score: 2, why: { zh: '加了菸鹼醯胺和甘油' } },
      budget: { score: 1, why: { zh: '每 10g 約 NT$58' } },
    } },
  { id: 'ahc', name: { zh: 'AHC 淨光無瑕胺基酸潔顏乳' },
    url: 'https://tw.ahcbeauty.com/products/%E6%B7%A8%E5%85%89%E7%84%A1%E7%91%95%E8%83%BA%E5%9F%BA%E9%85%B8%E6%BD%94%E9%A1%8F%E4%B9%B3', price: { zh: 'NT$500／150ml（@cosme）' }, per10: 33,
    skin: { dry: 1, normal: 1, oily: 1 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 2, why: { zh: '胺基酸潔顏因子搭配皂樹樹皮萃取' } },
      oil: { score: 1, why: { zh: '胺基酸潔顏因子搭配皂樹樹皮萃取' } },
      care: { score: 2, why: { zh: '加了菸鹼醯胺、小麥籽萃取' } },
      budget: { score: 2, why: { zh: '每 10ml 約 NT$33，150ml 大容量' } },
    } },
  { id: 'innisfree', name: { zh: 'innisfree 綠茶保濕胺基酸潔面乳' },
    url: 'https://tw.innisfree.com/products/innisfree-green-tea-amino-hydrating-cleansing-foam', price: { zh: 'NT$380／150g' }, per10: 25,
    skin: { dry: 1, normal: 1, oily: 1 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 2, why: { zh: '洗淨成分是胺基酸複合物，官網標示所有膚質可用' } },
      oil: { score: 1, why: { zh: '胺基酸複合物，官網標示所有膚質可用' } },
      care: { score: 2, why: { zh: '加了濟州綠茶萃取和玻尿酸' } },
      budget: { score: 3, why: { zh: '每 10g 約 NT$25，8 款裡最便宜' } },
    } },
  { id: 'ezskin', name: { zh: 'ezskin 清透保濕胺基酸潔面霜' },
    url: 'https://shop.ezskin.com.tw/products/ezskin%E8%BC%95%E9%AC%86%E7%BE%8E%E8%86%9A-%E6%B8%85%E9%80%8F%E4%BF%9D%E6%BA%BC%E8%83%BA%E5%9F%BA%E9%85%B8%E6%BD%94%E9%9D%A2%E9%9C%9C', price: { zh: 'NT$300／80g' }, per10: 38,
    skin: { dry: 2, normal: 1, oily: 0 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 3, why: { zh: '不含皂鹼和香精，標示不易致粉刺' } },
      oil: { score: 0, why: { zh: '不含皂鹼，起泡量偏少' } },
      care: { score: 0, why: { zh: '配方精簡，起泡量偏少' } },
      budget: { score: 2, why: { zh: '每 10g 約 NT$38' } },
    } },
]
