// 年菜選擇器的資料：2026-12-09 post 1920 校稿時對過各家官網（2027 年菜優惠價、人份、取貨方式、收單截止日）。
// 官網沒寫截止日的填 null，前台顯示「官網未標示」。文字欄位四語並列，品牌名跟譯文卡片 h3 一致（1943 en／1945 ja／1944 ko）。

import type { Lang } from '@/lib/i18n'

export type Pickup = 'delivery' | 'pickup'
export type T = { zh: string } & Partial<Record<Exclude<Lang, 'zh'>, string>>

export const tx = (t: T, lang: Lang) => t[lang] ?? t.zh

export interface NianCai {
  id: string // GA 事件用
  name: T
  url: string // 跟文章卡片的官方連結一致，點名稱時用來找卡片
  price: number
  /** 標示人份 */
  min: number
  max: number
  pickup: Pickup
  /** 收單截止日（台灣時間當天結束），官網沒寫填 null */
  deadline: string | null
  /** 補充一句：限量、加熱、出貨方式 */
  note: T
}

export const NIAN_CAI: NianCai[] = [
  {
    id: 'hongsan',
    name: { zh: '紅杉宅料理 小家庭年菜組合', en: 'Hongsan Small Family New Year Set', ja: '紅杉宅料理 少人数家庭向け年菜セット', ko: 'Hongsan 소가족 설 요리 세트' },
    url: 'https://www.hongsan.co/products/0021',
    price: 1999, min: 3, max: 4, pickup: 'delivery', deadline: '2027-01-27',
    note: {
      zh: '5 菜 1 湯共 14 包，冷凍宅配，正常 D+5 出貨；料理包要照說明煮熟。',
      en: '5 dishes and 1 soup in 14 packs, frozen delivery, normally ships 5 days after ordering; cook the packs through following the instructions.',
      ja: '5 品＋スープ 1 品で計 14 パック、冷凍宅配、通常は注文から 5 日後に出荷。パックは説明どおりに火を通すこと。',
      ko: '요리 5가지와 국 1가지 총 14팩, 냉동 택배, 보통 주문 후 5일 뒤 출고. 팩은 설명대로 완전히 익혀야 함.',
    },
  },
  {
    id: 'cpfoods',
    name: { zh: '卜蜂食品 尊爵年菜11件組', en: 'CP Foods Premium New Year Set (11 items)', ja: '卜蜂食品 尊爵年菜 11 点セット', ko: 'CP Foods 프리미엄 설 요리 11종 세트' },
    url: 'https://www.cpfoods.com.tw/products/6091005292',
    price: 3480, min: 5, max: 8, pickup: 'delivery', deadline: null,
    note: {
      zh: '有整尾龍虎斑和萬巒豬腳，全台限量 150 組；龍虎斑是生魚，要自己蒸熟。',
      en: 'Includes a whole grouper and a Wanluan pork knuckle, limited to 150 sets in Taiwan; the grouper is raw and must be steamed.',
      ja: 'タマカイ丸ごと 1 尾と萬巒豚足入り、台湾全体で 150 セット限定。タマカイは生魚なので自分で蒸す必要あり。',
      ko: '대왕바리 한 마리와 완롼 족발 포함, 대만 전체 150세트 한정. 대왕바리는 생선이라 직접 쪄야 함.',
    },
  },
  {
    id: 'booklet',
    name: { zh: '冊子 藏冊珍饌7件組', en: 'Booklet Treasures Feast Set (7 items)', ja: '冊子 藏冊珍饌 7 点セット', ko: 'Booklet 장책진찬 7종 세트' },
    url: 'https://shop.booklet.com.tw/products/yearset',
    price: 6888, min: 6, max: 8, pickup: 'delivery', deadline: null,
    note: {
      zh: '新竹物流低溫宅配，出貨日 1/12～1/26 共五梯，最晚一批估 1/27～1/30 到貨。',
      en: 'Chilled delivery via Hsinchu Logistics in five batches shipping 1/12–1/26; the last batch is estimated to arrive 1/27–1/30.',
      ja: '新竹物流の冷蔵便、出荷日は 1/12～1/26 の 5 回、最終便の到着見込みは 1/27～1/30。',
      ko: '신주물류 냉장 택배, 출고일 1/12~1/26 총 5회, 마지막 회차는 1/27~1/30 도착 예상.',
    },
  },
  {
    id: 'pengyuan',
    name: { zh: '彭園 福羊迎春富貴組', en: 'Pengyuan Spring Fortune Set', ja: '彭園 福羊迎春富貴セット', ko: 'Pengyuan 복양영춘 부귀 세트' },
    url: 'https://www.pengyuan.com.tw/news_detail/13',
    price: 6888, min: 6, max: 8, pickup: 'pickup', deadline: '2027-01-17',
    note: {
      zh: '各館主廚現做，只能門市自取，2027/2/4 起按時段取餐。',
      en: 'Cooked fresh by each branch’s chefs, in-store pickup only, at set time slots from 2027/2/4.',
      ja: '各店のシェフが作りたてを用意、店舗受け取りのみ、2027/2/4 から指定の時間帯に受け取り。',
      ko: '각 지점 셰프가 바로 조리, 매장 픽업만 가능, 2027/2/4부터 정해진 시간대에 픽업.',
    },
  },
  {
    id: 'laoxiezhen',
    name: { zh: '老協珍 賀歲年菜套組', en: 'Lao Xie Zhen New Year Feast Set', ja: '老協珍 賀歳年菜セット', ko: 'Lao Xie Zhen 하세 설 요리 세트' },
    url: 'https://lxz.com.tw/product/ccb2634',
    price: 12888, min: 10, max: 12, pickup: 'delivery', deadline: null,
    note: {
      zh: '8 菜 2 湯 1 主食加甜點，冷凍宅配；套組不附容器。',
      en: '8 dishes, 2 soups and 1 staple plus dessert, frozen delivery; serving dishes not included.',
      ja: '料理 8 品・スープ 2 品・主食 1 品＋デザート、冷凍宅配。器は付属しない。',
      ko: '요리 8가지·국 2가지·주식 1가지·디저트, 냉동 택배. 그릇 미포함.',
    },
  },
]
