// 嬰兒濕紙巾選擇器的資料：2026-11-30 post 1730 校稿時對過各家官網（定價、抽數、不含清單、尺寸克重）。
// 理由只寫官網查得到的事實，不寫用後感。目前只有中文，英日韓等文章翻譯時再補。

export type Age = 'newborn' | 'solid'
export type Place = 'home' | 'out'
export type Need = 'ingredients' | 'price' | 'thick'

export interface Wipe {
  id: string // GA 事件用
  name: string
  url: string // 跟文章卡片的官方連結一致，點名稱時用來找卡片
  price: string
  /** 每抽價格（官網定價換算）；null = 官網沒標定價 */
  perSheet: number | null
  /** 硬蓋 2、貼片蓋 1、補充包或官網未寫 0 */
  lid: 0 | 1 | 2
  /** 官網或包裝標示可擦手口、溶液食品級 */
  mouth?: boolean
  /** 有香味（植物萃取等），新生兒排後面 */
  scent?: string
  need: Record<Need, { score: number; why: string }>
}

export const WIPES: Wipe[] = [
  { id: 'baan', name: '貝恩 嬰兒保養柔濕巾', url: 'https://www.baan.com.tw/products/baan-baby-wipes-classic-80wipes-24packs', price: '定價 NT$2,480／80 抽 × 24 包', perSheet: 1.29, lid: 2,
    need: { ingredients: { score: 3, why: 'SGS 檢驗不含 Paraben、MI、PG、酒精、致敏香料、螢光劑、甲醛' }, price: { score: 1, why: '整箱 24 包，官網常有活動價' }, thick: { score: 2, why: '超厚型紙張，單手抽不連張' } } },
  { id: 'huggies', name: '好奇 純水嬰兒濕巾加厚型', url: 'https://www.huggies.com.tw/wipes/huggies-pure-water-baby-wet-wipes-thick-type', price: '官網未標示定價', perSheet: null, lid: 2, mouth: true,
    need: { ingredients: { score: 2, why: '100% 飲用級純水，無香精、無酒精、無甲醛' }, price: { score: 0, why: '官網沒標定價，要用通路價自己換算' }, thick: { score: 1, why: '加厚型，附上蓋' } } },
  { id: 'hoppi', name: 'Hoppi 嬰兒純水濕紙巾加蓋款', url: 'https://www.heyhoppi.com.tw/products/baby-wipes-80-packs-3', price: '定價 NT$756／80 抽 × 12 包', perSheet: 0.79, lid: 2,
    need: { ingredients: { score: 1, why: '99% EDI 純水，無香料、無酒精' }, price: { score: 2, why: '每抽約 NT$0.79' }, thick: { score: 3, why: '標示 50gsm、20 × 15 公分' } } },
  { id: 'oma', name: '拭拭樂 加厚嬰兒超純水濕紙巾', url: 'https://shop-oimoind.com/products/babywipes8050', price: '定價 NT$1,320／80 抽 × 24 包', perSheet: 0.69, lid: 1,
    need: { ingredients: { score: 1, why: '不含酒精、香料、螢光劑，台灣製' }, price: { score: 3, why: '每抽約 NT$0.69，十款裡定價換算最低' }, thick: { score: 1, why: '比自家一般款加厚 25%，15 × 20 公分' } } },
  { id: 'nacnac', name: 'nac nac EDI 嬰兒潔膚柔濕巾', url: 'https://www.nacnac.com.tw/zh-TW/products/2540430900079', price: '定價 NT$390／88 抽 × 3 包', perSheet: 1.48, lid: 0,
    need: { ingredients: { score: 3, why: '不含酒精、香料、MI、Paraben、丙二醇，做過皮膚刺激性測試' }, price: { score: 0, why: '每抽約 NT$1.48' }, thick: { score: 1, why: '一包 88 抽，原生木漿不織布' } } },
  { id: 'knh', name: '康乃馨 水寶貝潔膚濕巾', url: 'https://www.knh.com.tw/product-detail-2152968.html', price: '官網未標示定價', perSheet: null, lid: 0,
    need: { ingredients: { score: 1, why: '成分只有不織布和純水，不含酒精、人工香料、螢光劑' }, price: { score: 0, why: '官網沒標定價，藥妝店、超市好補貨' }, thick: { score: 0, why: '官網沒標尺寸和厚度' } } },
  { id: 'usbaby', name: '優生 純淨柔濕巾超厚型', url: 'https://www.usbaby.com.tw/products/%E5%84%AA%E7%94%9F-%E7%B4%94%E6%B7%A8%E6%9F%94%E6%BF%95%E5%B7%BE-%E8%B6%85%E5%8E%9A%E5%9E%8B-88%E6%8A%BD-12%E5%8C%85', price: '定價 NT$900／88 抽 × 12 包', perSheet: 0.85, lid: 2,
    need: { ingredients: { score: 1, why: '不含酒精、人工香料、螢光劑，另加海洋深層水和蘆薈萃取' }, price: { score: 2, why: '每抽約 NT$0.85' }, thick: { score: 2, why: '超厚型，一包 88 抽' } } },
  { id: 'enblanc', name: 'ENBLANC 輕厚松針純水濕紙巾', url: 'https://www.ashababy.com/products/ngc1001', price: '定價 NT$115／72 抽', perSheet: 1.6, lid: 2, scent: '松針萃取的淡香',
    need: { ingredients: { score: 1, why: '濟州島水經 11 道過濾，添加植物萃取' }, price: { score: 0, why: '每抽約 NT$1.60，可以先買單包試' }, thick: { score: 3, why: '系列標示 58～82gsm，3D 壓紋' } } },
  { id: 'pigeon', name: '貝親 加厚型純水濕巾', url: 'http://www.pigeonbaby.com.tw/product_detail.asp?prod=1620', price: '建議售價 NT$195／80 抽 × 3 包', perSheet: 0.81, lid: 0,
    need: { ingredients: { score: 3, why: '未添加 Paraben、丙二醇、酒精、合成色素、合成香料，通過皮膚過敏測試' }, price: { score: 2, why: '每抽約 NT$0.81' }, thick: { score: 1, why: '加厚型，15 × 19 公分，表面有凹槽' } } },
  { id: 'mamypoko', name: '滿意寶寶 純水99濕毛巾厚型', url: 'https://www.mamypoko.com.tw/product_06.php', price: '官網未標示定價', perSheet: null, lid: 0, mouth: true,
    need: { ingredients: { score: 1, why: '無酒精、無香精' }, price: { score: 0, why: '官網沒標定價，要用通路價自己換算' }, thick: { score: 1, why: '厚型 80 張，另有一般型 100 張' } } },
]
