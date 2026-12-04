// 無鋼圈內衣選擇器的資料：2026-12-04 post 1775 校稿時對過各家商品頁（定價、罩杯／尺寸範圍、側邊、胸墊）。
// 理由只寫商品頁查得到的設計，不寫用後感。文字欄位四語並列，品牌名跟譯文卡片 h3 一致。

import type { Lang } from '@/lib/i18n'

export type Cup = 'small' | 'mid' | 'large'
export type Use = 'work' | 'fitted' | 'sleep' | 'alone'
export type Need = 'side' | 'lift' | 'budget'
export type T = Record<Lang, string>

export interface Bra {
  id: string // GA 事件用
  name: T
  url: string // 跟文章卡片的官方連結一致，點名稱時用來找卡片
  price: T
  /** 商品頁標的罩杯或尺寸範圍 */
  range: T
  /** 罩杯合不合：ok 在範圍內、edge 只涵蓋一部分、no 不在範圍內 */
  fit: Record<Cup, 'ok' | 'edge' | 'no'>
  /** fit 不是 ok 時顯示的說明 */
  fitNote?: Partial<Record<Cup, T>>
  use: Record<Use, number>
  need: Record<Need, { score: number; why: T }>
}

const same = (v: string): T => ({ zh: v, en: v.replaceAll('～', '–'), ja: v.replaceAll('～', '〜'), ko: v.replaceAll('～', '~') })

export const BRAS: Bra[] = [
  { id: 'medusa', name: { zh: 'MEDUSA美杜莎 Everyday無痕深Ｖ零副乳內衣', en: 'MEDUSA Everyday Seamless Deep-V No-Side-Bulge Bra', ja: 'MEDUSA Everyday シームレス深 V 脇肉ゼロブラ', ko: 'MEDUSA Everyday 심리스 딥V 부유방 커버 브라' },
    url: 'https://www.chaosmedusa.com/products/deep-v-seamless-bra', price: same('NT$1,380'),
    range: { zh: '32/70～38/85，標示 I 罩杯可穿', en: '32/70–38/85, labeled up to an I cup', ja: '32/70〜38/85、I カップまで対応と表示', ko: '32/70~38/85, I컵까지 착용 가능 표시' },
    fit: { small: 'ok', mid: 'ok', large: 'ok' },
    use: { work: 2, fitted: 2, sleep: 0, alone: 0 },
    need: {
      side: { score: 3, why: { zh: '側邊布料高 11.5 公分，十款裡唯一標出數字', en: '11.5 cm side panel, the only one of the ten to state a number', ja: 'サイドの高さ 11.5 cm。10 点の中で唯一数字を明記', ko: '옆판 높이 11.5 cm, 10종 중 유일하게 수치 명시' } },
      lift: { score: 1, why: { zh: '一體成型胸墊，深 V 領口', en: 'One-piece molded pad with a deep-V neckline', ja: '一体成型パッドと深 V の胸元', ko: '일체형 패드와 딥V 네크라인' } },
      budget: { score: 1, why: { zh: '定價 NT$1,380，屬中價位', en: 'List price NT$1,380, mid-range', ja: '定価 NT$1,380 で中価格帯', ko: '정가 NT$1,380, 중간 가격대' } },
    } },
  { id: 'veimia', name: { zh: 'Veimia 無痕・顯瘦內衣', en: 'Veimia Seamless Minimizer Bra', ja: 'Veimia シームレス・着やせブラ', ko: 'Veimia 심리스 슬림핏 브라' },
    url: 'https://veimia.com.tw/products/minimizer-bras-1012470543', price: same('NT$1,523'),
    range: { zh: 'M～3XL，依體重 45～100kg 分', en: 'M–3XL, sized by weight 45–100kg', ja: 'M〜3XL、体重 45〜100kg で区分', ko: 'M~3XL, 체중 45~100kg 기준' },
    fit: { small: 'ok', mid: 'ok', large: 'edge' },
    fitNote: { large: { zh: '尺寸依體重分、沒標罩杯，大罩杯要先對照尺寸表', en: 'Sized by weight with no cup labels; larger cups should check the size chart first', ja: '体重でサイズを分けカップ表示がないため、大きいカップはサイズ表を先に確認', ko: '체중으로 사이즈를 나누고 컵 표시가 없어 큰 컵은 사이즈표를 먼저 확인' } },
    use: { work: 1, fitted: 1, sleep: 1, alone: 1 },
    need: {
      side: { score: 0, why: { zh: '背心式套頭，背帶與後片加寬', en: 'Pullover tank style with a widened back band and back panel', ja: 'タンク型のかぶりタイプで、バックベルトと後ろ身頃が幅広', ko: '탱크톱형 오버헤드, 밑밴드와 뒤판 확대' } },
      lift: { score: 0, why: { zh: '主打顯瘦包覆，不強調集中', en: 'Focuses on a smoothing fit rather than gathering', ja: '着やせとカバーが中心で、寄せは重視しない', ko: '슬림한 커버 중심, 모아 주는 효과는 강조하지 않음' } },
      budget: { score: 1, why: { zh: '定價 NT$1,523', en: 'List price NT$1,523', ja: '定価 NT$1,523', ko: '정가 NT$1,523' } },
    } },
  { id: 'marcella', name: { zh: 'MarCella瑪榭 深杯包覆加強集中無痕無鋼圈內衣', en: 'MarCella Deep-Cup Push-Up Seamless Wireless Bra', ja: 'MarCella 深カップ寄せ上げシームレス ノンワイヤーブラ', ko: 'MarCella 딥컵 볼륨업 심리스 노와이어 브라' },
    url: 'https://www.marcella.com.tw/products/mx-81561', price: same('NT$680'),
    range: { zh: 'M／L／XL，建議 B～E 罩杯', en: 'M/L/XL, recommended for B–E cups', ja: 'M／L／XL、推奨 B〜E カップ', ko: 'M/L/XL, B~E컵 권장' },
    fit: { small: 'ok', mid: 'ok', large: 'no' },
    fitNote: { large: { zh: '建議 B～E 罩杯，F 以上不在範圍內', en: 'Recommended for B–E cups; F and above are outside the range', ja: '推奨は B〜E カップで、F 以上は対象外', ko: 'B~E컵 권장, F컵 이상은 범위 밖' } },
    use: { work: 2, fitted: 1, sleep: 0, alone: 0 },
    need: {
      side: { score: 2, why: { zh: '側邊加高，加上內外 W 型支撐', en: 'Raised side panels with inner and outer W-shaped support', ja: 'サイドを高くし、内外の W 型サポート', ko: '높은 옆판과 안팎 W자형 지지' } },
      lift: { score: 3, why: { zh: '內外 W 型支撐把胸部往中間收', en: 'Inner and outer W-shaped support gathers the bust toward the center', ja: '内外の W 型サポートでバストを中央に寄せる', ko: '안팎 W자형 지지로 가슴을 가운데로 모음' } },
      budget: { score: 3, why: { zh: '定價 NT$680，屬平價', en: 'List price NT$680, budget-friendly', ja: '定価 NT$680 で手ごろ', ko: '정가 NT$680, 저렴한 편' } },
    } },
  { id: 'mybra', name: { zh: 'myBRA 無可比擬超無痕機能無鋼圈內衣', en: 'myBRA Incomparable Ultra-Seamless Wireless Bra', ja: 'myBRA 無可比擬 超シームレス機能ノンワイヤーブラ', ko: 'myBRA 비교불가 울트라 심리스 기능성 노와이어 브라' },
    url: 'https://www.my-bras.com/product_detail?product_sn=7994', price: same('NT$1,480'),
    range: { zh: 'A～N 罩杯', en: 'A–N cups', ja: 'A〜N カップ', ko: 'A~N컵' },
    fit: { small: 'ok', mid: 'ok', large: 'ok' },
    use: { work: 2, fitted: 3, sleep: 0, alone: 0 },
    need: {
      side: { score: 1, why: { zh: '側邊穩定膠條，抬手不容易往上跑', en: 'Stabilizing side strips keep it from riding up when you raise your arms', ja: 'サイドの安定テープで腕を上げてもずり上がりにくい', ko: '옆면 고정 테이프로 팔을 들어도 잘 올라가지 않음' } },
      lift: { score: 1, why: { zh: '超集紗工藝，罩杯邊緣 0.2 公分', en: 'Gathering yarn construction with a 0.2 cm cup edge', ja: '寄せ糸の加工、カップの縁 0.2 cm', ko: '모아 주는 원사 가공, 컵 가장자리 0.2 cm' } },
      budget: { score: 1, why: { zh: '定價 NT$1,480，台灣製', en: 'List price NT$1,480, made in Taiwan', ja: '定価 NT$1,480、台湾製', ko: '정가 NT$1,480, 대만산' } },
    } },
  { id: 'triumph', name: { zh: 'Triumph黛安芬 自在系列無鋼圈魔術內衣 11-1387', en: 'Triumph Comfort Series Wireless Push-Up Bra 11-1387', ja: 'Triumph 自在シリーズ ノンワイヤー寄せ上げブラ 11-1387', ko: 'Triumph 자재 시리즈 노와이어 볼륨업 브라 11-1387' },
    url: 'https://www.triumphshop.com.tw/SalePage/Index/8050317', price: same('NT$1,980'),
    range: { zh: 'B～D 罩杯', en: 'B–D cups', ja: 'B〜D カップ', ko: 'B~D컵' },
    fit: { small: 'ok', mid: 'edge', large: 'no' },
    fitNote: { mid: { zh: '只做到 D 罩杯，E 罩杯不在範圍內', en: 'Goes only up to a D cup; E cups are outside the range', ja: 'D カップまでで、E カップは対象外', ko: 'D컵까지만 있어 E컵은 범위 밖' }, large: { zh: '只做 B～D 罩杯', en: 'Made only in B–D cups', ja: 'B〜D カップのみ', ko: 'B~D컵만 있음' } },
    use: { work: 1, fitted: 1, sleep: -1, alone: 0 },
    need: {
      side: { score: 0, why: { zh: '重點在集中，商品頁沒寫側邊高度', en: 'Focused on gathering; the product page does not mention side height', ja: '寄せが中心で、商品ページにサイドの高さの記載なし', ko: '모아 주는 데 중점, 제품 페이지에 옆판 높이 언급 없음' } },
      lift: { score: 3, why: { zh: '魔術襯墊加記憶枕襯墊，集中效果比一般軟杯明顯', en: 'Push-up and memory foam pads gather more than a regular soft cup', ja: '寄せ上げパッドと低反発パッドで、一般的なソフトカップよりしっかり寄せる', ko: '볼륨업 패드와 메모리폼 패드로 일반 소프트컵보다 뚜렷하게 모음' } },
      budget: { score: 0, why: { zh: '定價 NT$1,980，十款裡單件最高', en: 'List price NT$1,980, the highest single price of the ten', ja: '定価 NT$1,980 で、10 点の中で 1 枚あたり最高', ko: '정가 NT$1,980, 10종 중 단품 최고가' } },
    } },
  { id: 'mevels', name: { zh: 'Mevels瑪薇絲 涼感細肩軟支撐無鋼圈內衣（4 件組）', en: 'Mevels Cooling Thin-Strap Soft-Support Wireless Bra (4-pack)', ja: 'Mevels 接触冷感 細ストラップ ソフトサポート ノンワイヤーブラ（4 枚組）', ko: 'Mevels 냉감 얇은 끈 소프트 서포트 노와이어 브라(4장 세트)' },
    url: 'https://www.mevels.com.tw/products/ec26625', price: { zh: 'NT$2,970／4 件，每件約 NT$743', en: 'NT$2,970 for 4, about NT$743 each', ja: 'NT$2,970／4 枚、1 枚あたり約 NT$743', ko: 'NT$2,970/4장, 장당 약 NT$743' },
    range: { zh: 'M～XXL', en: 'M–XXL', ja: 'M〜XXL', ko: 'M~XXL' },
    fit: { small: 'ok', mid: 'ok', large: 'edge' },
    fitNote: { large: { zh: '軟支撐、商品頁沒標罩杯範圍，內衣不提供退換貨', en: 'Soft support with no cup range on the product page, and bras cannot be returned', ja: 'ソフトサポートで商品ページにカップ範囲の記載がなく、下着は返品・交換不可', ko: '소프트 서포트이고 제품 페이지에 컵 범위가 없으며 속옷은 반품·교환 불가' } },
    use: { work: 0, fitted: 1, sleep: 3, alone: 0 },
    need: {
      side: { score: 0, why: { zh: '細肩帶軟支撐，主打涼感輕薄', en: 'Thin straps and soft support, focused on light cooling fabric', ja: '細いストラップのソフトサポートで、接触冷感の薄手素材が中心', ko: '얇은 끈 소프트 서포트, 얇은 냉감 원단 중심' } },
      lift: { score: 0, why: { zh: '軟支撐，不強調集中', en: 'Soft support without a gathering focus', ja: 'ソフトサポートで寄せは重視しない', ko: '소프트 서포트, 모아 주는 효과는 강조하지 않음' } },
      budget: { score: 2, why: { zh: '4 件一組，每件約 NT$743', en: 'Sold as 4, about NT$743 each', ja: '4 枚組で 1 枚あたり約 NT$743', ko: '4장 세트, 장당 약 NT$743' } },
    } },
  { id: 'beaulace', name: { zh: 'Beaulace薄蕾絲 裸感呼吸透氣包覆無鋼圈內衣', en: 'Beaulace Bare Feel Breathable Full-Coverage Wireless Bra', ja: 'Beaulace 素肌感 通気 フルカバー ノンワイヤーブラ', ko: 'Beaulace 누드핏 통기 풀커버 노와이어 브라' },
    url: 'https://www.beaulace.com/SalePage/Index/10700839', price: same('NT$990'),
    range: { zh: 'M～6L，建議 70D～110E', en: 'M–6L, recommended 70D–110E', ja: 'M〜6L、推奨 70D〜110E', ko: 'M~6L, 권장 70D~110E' },
    fit: { small: 'ok', mid: 'ok', large: 'edge' },
    fitNote: { large: { zh: '建議尺寸表最大到 F 罩杯', en: 'The recommended size chart goes up to an F cup', ja: '推奨サイズ表は F カップまで', ko: '권장 사이즈표는 F컵까지' } },
    use: { work: 1, fitted: 1, sleep: 0, alone: 0 },
    need: {
      side: { score: 2, why: { zh: '側片加高，下緣用果凍膠條撐住', en: 'Raised side panels with a gel strip supporting the lower edge', ja: 'サイドを高くし、下側をジェルテープで支える', ko: '높은 옆판, 아랫선은 젤 테이프로 지지' } },
      lift: { score: 1, why: { zh: '3D 固定均薄杯，側片往中間收', en: '3D fixed cup with side panels that gather toward the center', ja: '3D 固定カップで、サイドが中央に寄せる', ko: '3D 고정 컵, 옆판이 가운데로 모음' } },
      budget: { score: 2, why: { zh: '定價 NT$990，大尺碼同價', en: 'List price NT$990, same price for larger sizes', ja: '定価 NT$990、大きいサイズも同じ価格', ko: '정가 NT$990, 빅사이즈도 같은 가격' } },
    } },
  { id: 'aimerfeel', name: { zh: 'aimerfeel 前扣式Bratop無鋼圈超盛內衣', en: 'aimerfeel Front-Closure Bratop Wireless Push-Up Bra', ja: 'aimerfeel フロントホック Bratop ノンワイヤー超盛ブラ', ko: 'aimerfeel 앞후크 Bratop 노와이어 초볼륨 브라' },
    url: 'https://www.aimerfeel.com.tw/product.php?id=40265&tpl=24', price: same('NT$1,480'),
    range: { zh: 'B65～E75', en: 'B65–E75', ja: 'B65〜E75', ko: 'B65~E75' },
    fit: { small: 'ok', mid: 'ok', large: 'no' },
    fitNote: { large: { zh: '只做到 E75', en: 'Goes only up to E75', ja: 'E75 まで', ko: 'E75까지만 있음' } },
    use: { work: 0, fitted: 0, sleep: 0, alone: 3 },
    need: {
      side: { score: 2, why: { zh: '下厚蓬鬆罩杯搭配高脇邊', en: 'Thick lower cups with high side panels', ja: '下厚のふっくらカップと高めのサイド', ko: '아래가 두툼한 컵과 높은 옆판' } },
      lift: { score: 2, why: { zh: '下厚罩杯往上托，前扣設計', en: 'Thick lower cups lift upward, with a front closure', ja: '下厚カップで持ち上げ、フロントホック', ko: '아래가 두툼한 컵이 받쳐 올리고 앞후크' } },
      budget: { score: 1, why: { zh: '定價 NT$1,480', en: 'List price NT$1,480', ja: '定価 NT$1,480', ko: '정가 NT$1,480' } },
    } },
  { id: 'deparee', name: { zh: '蒂巴蕾 寬肩無痕無鋼圈冰絲內衣', en: 'Deparee Wide-Strap Seamless Wireless Ice-Silk Bra', ja: 'Deparee 幅広ストラップ シームレス ノンワイヤー アイスシルクブラ', ko: 'Deparee 와이드 스트랩 심리스 노와이어 아이스실크 브라' },
    url: 'https://www.deparee.com.tw/products/%E8%92%82%E5%B7%B4%E8%95%BE-%E9%80%8F%E6%B0%A7%E7%B3%BB%E7%84%A1%E7%97%95%E5%86%B0%E7%B5%B2%E5%85%A7%E8%A1%A3%E5%AF%AC%E8%82%A9', price: same('NT$499'),
    range: { zh: 'M～XL，胸圍 72～102cm', en: 'M–XL, bust 72–102cm', ja: 'M〜XL、バスト 72〜102cm', ko: 'M~XL, 가슴둘레 72~102cm' },
    fit: { small: 'ok', mid: 'ok', large: 'no' },
    fitNote: { large: { zh: '只有 M～XL，胸圍超過 102 公分穿不下', en: 'Only M–XL; it will not fit a bust over 102 cm', ja: 'M〜XL のみで、バスト 102 cm 超は着られない', ko: 'M~XL뿐이라 가슴둘레 102 cm를 넘으면 입을 수 없음' } },
    use: { work: 2, fitted: 2, sleep: 1, alone: 0 },
    need: {
      side: { score: 1, why: { zh: '側邊加高，寬肩帶', en: 'Raised sides and wide straps', ja: 'サイドを高くし、幅広ストラップ', ko: '높은 옆판과 넓은 어깨끈' } },
      lift: { score: 0, why: { zh: '固定式胸墊，主打涼感無痕', en: 'Fixed pads, focused on cooling and seamless fabric', ja: '固定式パッドで、冷感とシームレスが中心', ko: '고정식 패드, 냉감과 심리스 중심' } },
      budget: { score: 3, why: { zh: '定價 NT$499，十款裡最低', en: 'List price NT$499, the lowest of the ten', ja: '定価 NT$499 で 10 点の中で最安', ko: '정가 NT$499, 10종 중 최저' } },
    } },
  { id: '24hrs', name: { zh: 'FashionForYes 24HRS無感棉柔內衣（高彈款）', en: 'FashionForYes 24HRS Weightless Soft-Touch Bra (High-Stretch)', ja: 'FashionForYes 24HRS 無感コットンタッチブラ（ハイストレッチ）', ko: 'FashionForYes 24HRS 무감 소프트터치 브라(하이 스트레치)' },
    url: 'https://www.fashionforyes.com/products/24hrs-weightless-soft-touch', price: same('NT$680'),
    range: { zh: 'S～XL，建議 30A～44F', en: 'S–XL, suggested 30A–44F', ja: 'S〜XL、推奨 30A〜44F', ko: 'S~XL, 권장 30A~44F' },
    fit: { small: 'ok', mid: 'ok', large: 'edge' },
    fitNote: { large: { zh: '建議罩杯最大到 F，而且只做輕支撐', en: 'Suggested cups go up to F, and it offers only light support', ja: '推奨カップは F までで、サポートは軽め', ko: '권장 컵은 F까지이고 지지력은 가벼운 편' } },
    use: { work: 0, fitted: 1, sleep: 3, alone: 0 },
    need: {
      side: { score: 0, why: { zh: '四向高彈布料包覆，輕支撐', en: 'Four-way stretch fabric with light support', ja: '4 方向ストレッチ素材で包み、サポートは軽め', ko: '4방향 스트레치 원단, 가벼운 지지' } },
      lift: { score: 0, why: { zh: '不刻意集中托高', en: 'Does not try to gather or lift', ja: '寄せたり持ち上げたりはしない', ko: '모아 주거나 올려 주지 않음' } },
      budget: { score: 3, why: { zh: '定價 NT$680，屬平價', en: 'List price NT$680, budget-friendly', ja: '定価 NT$680 で手ごろ', ko: '정가 NT$680, 저렴한 편' } },
    } },
]
