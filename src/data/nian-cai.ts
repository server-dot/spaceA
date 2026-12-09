// 年菜選擇器的資料：2026-12-09 post 1920 校稿時對過各家官網（2027 年菜優惠價、人份、取貨方式、收單截止日）。
// 官網沒寫截止日的填 null，前台顯示「官網未標示」。目前只有中文版。

export type Pickup = 'delivery' | 'pickup'

export interface NianCai {
  id: string // GA 事件用
  name: string
  url: string // 跟文章卡片的官方連結一致，點名稱時用來找卡片
  price: number
  /** 標示人份 */
  min: number
  max: number
  pickup: Pickup
  /** 收單截止日（台灣時間當天結束），官網沒寫填 null */
  deadline: string | null
  /** 補充一句：限量、加熱、出貨方式 */
  note: string
}

export const NIAN_CAI: NianCai[] = [
  {
    id: 'hongsan', name: '紅杉宅料理 小家庭年菜組合', url: 'https://www.hongsan.co/products/0021',
    price: 1999, min: 3, max: 4, pickup: 'delivery', deadline: '2027-01-27',
    note: '5 菜 1 湯共 14 包，宅配正常 D+5 出貨；料理包要照說明煮熟。',
  },
  {
    id: 'cpfoods', name: '卜蜂食品 尊爵年菜11件組', url: 'https://www.cpfoods.com.tw/products/6091005292',
    price: 3480, min: 5, max: 8, pickup: 'delivery', deadline: null,
    note: '有整尾龍虎斑和萬巒豬腳，全台限量 150 組；龍虎斑是生魚，要自己蒸熟。',
  },
  {
    id: 'booklet', name: '冊子 藏冊珍饌7件組', url: 'https://shop.booklet.com.tw/products/yearset',
    price: 6888, min: 6, max: 8, pickup: 'delivery', deadline: null,
    note: '新竹物流低溫宅配，下單時選的是出貨日，到貨要再加物流天數。',
  },
  {
    id: 'pengyuan', name: '彭園 福羊迎春富貴組', url: 'https://www.pengyuan.com.tw/news_detail/13',
    price: 6888, min: 6, max: 8, pickup: 'pickup', deadline: '2027-01-17',
    note: '各館主廚現做，只能門市自取，2027/2/4 起按時段取餐。',
  },
  {
    id: 'laoxiezhen', name: '老協珍 賀歲年菜套組', url: 'https://lxz.com.tw/product/ccb2634',
    price: 12888, min: 10, max: 12, pickup: 'delivery', deadline: null,
    note: '8 菜 2 湯 1 主食加甜點，冷凍宅配；套組不附容器。',
  },
]
