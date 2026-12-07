// 胺基酸洗面乳選擇器的資料：2026-12-07 post 1902 校稿時對過各家官網與成分表（定價、容量、洗淨成分排序）。
// 理由只寫官網或成分表查得到的事，不寫用後感。文字欄位四語並列，品牌名跟譯文卡片 h3 一致（1916／1917／1918）。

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
  { id: 'relove', name: { zh: 'Relove 全酵肌泌潔顏露', en: 'Relove Ultimate Future Facial Cleanser', ja: 'Relove 全酵肌泌洗顔ジェル', ko: 'Relove Ultimate Future 페이셜 클렌저' },
    url: 'https://www.foreverrelove.com.tw/products/nrf2-ultimate-future-facial-cleanser', price: { zh: '定價 NT$1,390／120ml', en: 'List price NT$1,390 / 120ml', ja: '定価 NT$1,390／120ml', ko: '정가 NT$1,390/120ml' }, per10: 116,
    skin: { dry: 2, normal: 1, oily: 0 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 3, why: { zh: '洗淨成分 25% 是胺基酸潔淨複方，pH 6.2', en: '25% of the cleansing agents is an amino acid complex; pH 6.2', ja: '洗浄成分の 25% がアミノ酸系複合成分、pH 6.2', ko: '세정 성분의 25%가 아미노산 복합 성분, pH 6.2' } },
      oil: { score: 0, why: { zh: '洗淨成分以胺基酸系為主，洗後會留一層皮脂', en: 'Mainly amino acid-based, so some sebum stays on after washing', ja: 'アミノ酸系が中心で、洗顔後も皮脂が少し残る', ko: '아미노산계 중심이라 세안 후 피지가 조금 남음' } },
      care: { score: 3, why: { zh: '加了比菲德氏菌發酵物、牛奶外泌體、益生菌', en: 'Adds bifidobacterium ferment, milk exosomes and probiotics', ja: 'ビフィズス菌発酵エキス、ミルクエクソソーム、プロバイオティクス配合', ko: '비피더스균 발효물, 우유 엑소좀, 프로바이오틱스 함유' } },
      budget: { score: 0, why: { zh: '每 10ml 約 NT$116，屬高價位', en: 'About NT$116 per 10ml, high-end', ja: '10ml あたり約 NT$116 で高価格帯', ko: '10ml당 약 NT$116, 고가' } },
    } },
  { id: 'skii', name: { zh: 'SK-II 全效活膚潔面乳', en: 'SK-II Facial Treatment Gentle Cleanser', ja: 'SK-II フェイシャル トリートメント ジェントル クレンザー', ko: 'SK-II 페이셜 트리트먼트 젠틀 클렌저' },
    url: 'https://sk-ii.com.tw/product/facial-treatment-gentle-cleanser', price: { zh: 'NT$2,210／120g（@cosme）', en: 'NT$2,210 / 120g (@cosme)', ja: 'NT$2,210／120g（@cosme）', ko: 'NT$2,210/120g(@cosme)' }, per10: 184,
    skin: { dry: 1, normal: 1, oily: 0 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 2, why: { zh: '洗淨成分是胺基酸系界面活性劑', en: 'Cleansing agents are amino acid surfactants', ja: '洗浄成分はアミノ酸系界面活性剤', ko: '세정 성분은 아미노산계 계면활성제' } },
      oil: { score: 1, why: { zh: '胺基酸系，要先加水搓出泡沫', en: 'Amino acid-based; lather with water first', ja: 'アミノ酸系で、水でしっかり泡立てて使う', ko: '아미노산계, 물로 먼저 거품을 내서 사용' } },
      care: { score: 3, why: { zh: '含 PITERA™ 發酵濾液', en: 'Contains PITERA™ ferment filtrate', ja: 'PITERA™（ガラクトミセス培養液）配合', ko: 'PITERA™ 발효 여과액 함유' } },
      budget: { score: 0, why: { zh: '每 10g 約 NT$184，8 款裡最貴', en: 'About NT$184 per 10g, the priciest of the 8', ja: '10g あたり約 NT$184 で 8 点中最も高い', ko: '10g당 약 NT$184, 8종 중 가장 비쌈' } },
    } },
  { id: 'frozhelen', name: { zh: 'Frozhelen 輕肌0胺基酸洗卸蜜', en: 'Frozhelen SkinZero Amino Acid Facial Cleanser', ja: 'Frozhelen 軽肌0 アミノ酸クレンジングジェル', ko: 'Frozhelen SkinZero 아미노산 페이셜 클렌저' },
    url: 'https://www.frozhelen.com/zh-TW/products/skinzero-amino-acid-facial-cleanser', price: { zh: 'NT$890／160ml', en: 'NT$890 / 160ml', ja: 'NT$890／160ml', ko: 'NT$890/160ml' }, per10: 56,
    skin: { dry: 0, normal: 1, oily: 1 }, use: { daily: 0, makeup: 4 },
    need: {
      gentle: { score: 1, why: { zh: '成分表第一個界面活性劑是磺基琥珀酸酯類，另含香料', en: 'The first surfactant listed is a sulfosuccinate, and it contains fragrance', ja: '成分表で最初の界面活性剤はスルホコハク酸系で、香料入り', ko: '첫 번째 계면활성제가 설포석시네이트계이고 향료 함유' } },
      oil: { score: 2, why: { zh: '第一個界面活性劑是磺基琥珀酸酯類，乾臉按摩可帶走淡妝', en: 'First surfactant is a sulfosuccinate; massaged on a dry face it lifts light makeup', ja: '最初の界面活性剤はスルホコハク酸系で、乾いた肌になじませると薄いメイクも落ちる', ko: '첫 계면활성제가 설포석시네이트계, 마른 얼굴에 마사지하면 옅은 화장도 지워짐' } },
      care: { score: 2, why: { zh: '加了洋甘菊、蘆薈、小黃瓜萃取', en: 'Adds chamomile, aloe and cucumber extracts', ja: 'カモミール・アロエ・キュウリエキス配合', ko: '캐모마일·알로에·오이 추출물 함유' } },
      budget: { score: 1, why: { zh: '每 10ml 約 NT$56，洗卸合一可以省一瓶卸妝', en: 'About NT$56 per 10ml, and it replaces a separate makeup remover', ja: '10ml あたり約 NT$56、メイク落とし兼用でクレンジングが 1 本減らせる', ko: '10ml당 약 NT$56, 클렌징 겸용이라 리무버 하나를 줄일 수 있음' } },
    } },
  { id: 'orbis', name: { zh: 'ORBIS 芯生悠淨透潔面乳', en: 'ORBIS Clarifying Facial Wash', ja: 'ORBIS クリア洗顔料', ko: 'ORBIS 클리어 페이셜 워시' },
    url: 'https://www.orbis.com.tw/prod.php?pid=5074', price: { zh: '原價 630 元／120g', en: 'Original price NT$630 / 120g', ja: '定価 NT$630／120g', ko: '정가 NT$630/120g' }, per10: 53,
    skin: { dry: -2, normal: 0, oily: 3 }, use: { daily: 1, makeup: 0 },
    skinNote: { dry: { zh: '成分表前段是皂基，乾肌洗完容易緊繃，可以只在晚上用', en: 'Soap is at the top of the ingredient list, so dry skin may feel tight; use it only at night', ja: '成分表の上位が石けん素地なので、乾燥肌はつっぱりやすく、夜だけ使うのがおすすめ', ko: '성분표 앞쪽이 비누 베이스라 건성 피부는 당기기 쉬우니 밤에만 사용' } },
    need: {
      gentle: { score: 0, why: { zh: '皂基為主、胺基酸為輔，去油力是 8 款裡最強', en: 'Mainly soap with amino acids as support; removes the most oil of the 8', ja: '石けん素地が主でアミノ酸は補助、8 点中で最も皮脂を落とす', ko: '비누 베이스가 주, 아미노산은 보조, 8종 중 세정력 최강' } },
      oil: { score: 3, why: { zh: '成分表前段是皂基，去油力是 8 款裡最強', en: 'Soap tops the ingredient list; removes the most oil of the 8', ja: '成分表の上位が石けん素地で、8 点中で最も皮脂を落とす', ko: '성분표 앞쪽이 비누 베이스, 8종 중 세정력 최강' } },
      care: { score: 1, why: { zh: '加了摩洛哥熔岩泥、甘草酸二鉀', en: 'Adds Moroccan lava clay and dipotassium glycyrrhizate', ja: 'モロッコ溶岩クレイ、グリチルリチン酸 2K 配合', ko: '모로코 화산 클레이, 디포타슘글리시리제이트 함유' } },
      budget: { score: 1, why: { zh: '每 10g 約 NT$53', en: 'About NT$53 per 10g', ja: '10g あたり約 NT$53', ko: '10g당 약 NT$53' } },
    } },
  { id: 'freeplus', name: { zh: 'freeplus 溫和淨潤洗面乳', en: 'freeplus Mild Soap a', ja: 'freeplus マイルドソープ a', ko: 'freeplus 마일드 소프 a' },
    url: 'https://www.freeplus-global.net/tw/lineup/skincare04/', price: { zh: '580 元／100g', en: 'NT$580 / 100g', ja: 'NT$580／100g', ko: 'NT$580/100g' }, per10: 58,
    skin: { dry: 2, normal: 1, oily: 0 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 3, why: { zh: '主要洗淨成分是椰油醯甘氨酸鉀，弱酸性', en: 'Main cleansing agent is potassium cocoyl glycinate; mildly acidic', ja: '主な洗浄成分はココイルグリシンカリウムで弱酸性', ko: '주 세정 성분은 포타슘코코일글리시네이트, 약산성' } },
      oil: { score: 0, why: { zh: '主要洗淨成分是椰油醯甘氨酸鉀，偏溫和', en: 'Main cleansing agent is potassium cocoyl glycinate, on the gentle side', ja: '主な洗浄成分はココイルグリシンカリウムで、マイルド寄り', ko: '주 세정 성분은 포타슘코코일글리시네이트, 순한 편' } },
      care: { score: 2, why: { zh: '加了菸鹼醯胺和甘油', en: 'Adds niacinamide and glycerin', ja: 'ナイアシンアミドとグリセリン配合', ko: '나이아신아마이드와 글리세린 함유' } },
      budget: { score: 1, why: { zh: '每 10g 約 NT$58', en: 'About NT$58 per 10g', ja: '10g あたり約 NT$58', ko: '10g당 약 NT$58' } },
    } },
  { id: 'ahc', name: { zh: 'AHC 淨光無瑕胺基酸潔顏乳', en: 'AHC Clear Flawless Amino Acid Cleansing Foam', ja: 'AHC クリアフローレス アミノ酸洗顔フォーム', ko: 'AHC 클리어 플로리스 아미노산 클렌징 폼' },
    url: 'https://tw.ahcbeauty.com/products/%E6%B7%A8%E5%85%89%E7%84%A1%E7%91%95%E8%83%BA%E5%9F%BA%E9%85%B8%E6%BD%94%E9%A1%8F%E4%B9%B3', price: { zh: 'NT$500／150ml（@cosme）', en: 'NT$500 / 150ml (@cosme)', ja: 'NT$500／150ml（@cosme）', ko: 'NT$500/150ml(@cosme)' }, per10: 33,
    skin: { dry: 1, normal: 1, oily: 1 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 2, why: { zh: '胺基酸潔顏因子搭配皂樹樹皮萃取', en: 'Amino acid cleansing agents with soapbark extract', ja: 'アミノ酸系洗浄成分とキラヤ樹皮エキス', ko: '아미노산 세정 성분과 퀼라야 껍질 추출물' } },
      oil: { score: 1, why: { zh: '胺基酸潔顏因子搭配皂樹樹皮萃取', en: 'Amino acid cleansing agents with soapbark extract', ja: 'アミノ酸系洗浄成分とキラヤ樹皮エキス', ko: '아미노산 세정 성분과 퀼라야 껍질 추출물' } },
      care: { score: 2, why: { zh: '加了菸鹼醯胺、小麥籽萃取', en: 'Adds niacinamide and wheat germ extract', ja: 'ナイアシンアミド、小麦胚芽エキス配合', ko: '나이아신아마이드, 밀배아 추출물 함유' } },
      budget: { score: 2, why: { zh: '每 10ml 約 NT$33，150ml 大容量', en: 'About NT$33 per 10ml, large 150ml tube', ja: '10ml あたり約 NT$33、150ml の大容量', ko: '10ml당 약 NT$33, 150ml 대용량' } },
    } },
  { id: 'innisfree', name: { zh: 'innisfree 綠茶保濕胺基酸潔面乳', en: 'innisfree Green Tea Amino Hydrating Cleansing Foam', ja: 'innisfree グリーンティー アミノ ハイドレーティング クレンジングフォーム', ko: 'innisfree 그린티 아미노 수분 클렌징 폼' },
    url: 'https://tw.innisfree.com/products/innisfree-green-tea-amino-hydrating-cleansing-foam', price: { zh: 'NT$380／150g', en: 'NT$380 / 150g', ja: 'NT$380／150g', ko: 'NT$380/150g' }, per10: 25,
    skin: { dry: 1, normal: 1, oily: 1 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 2, why: { zh: '洗淨成分是胺基酸複合物，官網標示所有膚質可用', en: 'Cleansing agent is an amino acid complex; labeled for all skin types', ja: '洗浄成分はアミノ酸複合成分で、公式にすべての肌質向けと表示', ko: '세정 성분은 아미노산 복합체, 모든 피부 타입용 표시' } },
      oil: { score: 1, why: { zh: '胺基酸複合物，官網標示所有膚質可用', en: 'Amino acid complex, labeled for all skin types', ja: 'アミノ酸複合成分で、すべての肌質向けと表示', ko: '아미노산 복합체, 모든 피부 타입용 표시' } },
      care: { score: 2, why: { zh: '加了濟州綠茶萃取和玻尿酸', en: 'Adds Jeju green tea extract and hyaluronic acid', ja: '済州グリーンティーエキスとヒアルロン酸配合', ko: '제주 녹차 추출물과 히알루론산 함유' } },
      budget: { score: 3, why: { zh: '每 10g 約 NT$25，8 款裡最便宜', en: 'About NT$25 per 10g, the cheapest of the 8', ja: '10g あたり約 NT$25 で 8 点中最も安い', ko: '10g당 약 NT$25, 8종 중 가장 저렴' } },
    } },
  { id: 'ezskin', name: { zh: 'ezskin 清透保濕胺基酸潔面霜', en: 'ezskin Clear Hydrating Amino Acid Cleansing Cream', ja: 'ezskin クリア保湿アミノ酸洗顔クリーム', ko: 'ezskin 클리어 수분 아미노산 클렌징 크림' },
    url: 'https://shop.ezskin.com.tw/products/ezskin%E8%BC%95%E9%AC%86%E7%BE%8E%E8%86%9A-%E6%B8%85%E9%80%8F%E4%BF%9D%E6%BA%BC%E8%83%BA%E5%9F%BA%E9%85%B8%E6%BD%94%E9%9D%A2%E9%9C%9C', price: { zh: 'NT$300／80g', en: 'NT$300 / 80g', ja: 'NT$300／80g', ko: 'NT$300/80g' }, per10: 38,
    skin: { dry: 2, normal: 1, oily: 0 }, use: { daily: 1, makeup: 0 },
    need: {
      gentle: { score: 3, why: { zh: '不含皂鹼和香精，標示不易致粉刺', en: 'No soap or fragrance; labeled non-comedogenic', ja: '石けん素地・香料不使用、ノンコメドジェニック表示', ko: '비누 베이스·향료 무첨가, 논코메도제닉 표시' } },
      oil: { score: 0, why: { zh: '不含皂鹼，起泡量偏少', en: 'Soap-free, with less lather', ja: '石けん素地不使用で、泡立ちは控えめ', ko: '비누 베이스 무첨가, 거품이 적은 편' } },
      care: { score: 0, why: { zh: '配方精簡，起泡量偏少', en: 'Short formula, with less lather', ja: '処方はシンプルで、泡立ちは控えめ', ko: '처방이 단순하고 거품이 적은 편' } },
      budget: { score: 2, why: { zh: '每 10g 約 NT$38', en: 'About NT$38 per 10g', ja: '10g あたり約 NT$38', ko: '10g당 약 NT$38' } },
    } },
]
