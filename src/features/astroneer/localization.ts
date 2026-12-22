import type { Catalog, Item } from './catalog'
import names from './data/names.json'

export const languages = {
  en: 'English',
  ja: '日本語',
  ko: '한국어',
  'zh-CN': '简体中文',
} as const

export type Locale = keyof typeof languages

export const languageOrder = ['en', 'ja', 'ko', 'zh-CN'] as const
const nameIndex = { ko: 0, ja: 1, 'zh-CN': 2 } as const
const localizedNames: Record<string, string[] | undefined> = names

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(languages, value)
}

export function itemName(catalog: Catalog, id: string, locale: Locale): string {
  const fallback = catalog.byId.get(id)?.name ?? id
  return locale === 'en' ? fallback : (localizedNames[id]?.[nameIndex[locale]] ?? fallback)
}

export function itemKeywords(item: Item) {
  return [item.name, ...(localizedNames[item.id] ?? []), ...(searchAliases[item.id] ?? [])]
}

const searchAliases: Record<string, string[]> = {
  'atmospheric-condenser': ['대기 응축기', '大气冷凝器'],
  'chemistry-lab': ['과학실험실', '화학 실험실', '化学実験室', '科学実験装置'],
  composter: ['컴포스터', '퇴비 제조기', '퇴비화기', '堆肥器'],
  compound: ['혼합물', '컴파운드', '복합물'],
  hydrazine: ['하이드라진', '肼'],
  'large-stacked-platform': [
    '2단 대형 플랫폼',
    '대형 2단 플랫폼',
    '대형 적층 플랫폼',
    '大型2段プラットフォーム',
    '大型段積みプラットフォーム',
  ],
  laterite: ['라테라이트 광석', '홍토'],
  'medium-gas-canister': ['中型气体罐'],
  'medium-printer': ['중형 프린터'],
  'medium-stacked-platform': [
    '2단 중형 플랫폼',
    '중형 2단 플랫폼',
    '중형 적층 플랫폼',
    '中型2段プラットフォーム',
    '中型段積みプラットフォーム',
  ],
  'mega-printer-platform': ['메가-프린터 플랫폼', 'メガ・プリンタープラットフォーム'],
  'mega-x-platform': ['메가X 플랫폼', '메가 X 플랫폼', 'メガ・Xプラットフォーム', '巨型X平台'],
  'nanocarbon-alloy': ['나노탄소 합금', '나노 카본 합금', '나노카본 합금'],
  organic: ['有機物'],
  'portable-smelting-furnace': ['휴대용 제련로', '휴대용 용광로'],
  resin: ['수지'],
  'small-solar': ['Small Solar Panel', ...(localizedNames['small-solar-panel'] ?? [])],
  'smelting-furnace': ['제련로', '용광로', '용해로', '溶解炉', '熔炉'],
  soil: ['토양', '土壌'],
  'space-port': ['스페이스 포트', '우주항', '航天港'],
  steel: ['철강', '鋼', 'スチール', '钢'],
  trailer: ['トレーラー'],
  'tungsten-carbide': ['텅스텐 탄화물', '碳化钨'],
  'vehicle-port': ['비히클 포트', '메가 차고', '차량 거치대', 'ビークルポート', '载具港'],
  vtol: ['垂直起降飞行器'],
  'walkway-bundle': ['Walkway', 'Walkways'],
}

export type Text = readonly [string, string, string, string]

export function translate(text: Text, locale: Locale) {
  return text[languageOrder.indexOf(locale)]
}

const messages = {
  search: ['Search items', 'アイテム検索', '아이템 검색', '搜索物品'],
  searchPlaceholder: [
    'Search by item name…',
    'アイテム名で検索…',
    '아이템 이름으로 검색…',
    '按物品名称搜索…',
  ],
  searchDescription: [
    'Select an item to show how to obtain it.',
    'アイテムを選ぶと入手方法を表示します。',
    '아이템을 선택하면 획득 경로가 표시됩니다.',
    '选择物品以查看获取方式。',
  ],
  noResults: [
    'No matching items.',
    '該当するアイテムがありません。',
    '일치하는 아이템이 없습니다.',
    '没有匹配的物品。',
  ],
  navigateResults: ['Move', '移動', '이동', '移动'],
  selectResult: ['Select', '選択', '선택', '选择'],
  language: ['Language', '表示言語', '표시 언어', '显示语言'],
  darkMode: ['Dark mode', 'ダークモード', '다크 모드', '深色模式'],
  verticalLayout: ['Vertical layout', '縦方向の配置', '세로 배치', '纵向布局'],
  close: ['Close', '閉じる', '닫기', '关闭'],
  graph: ['Acquisition graph', '入手経路のグラフ', '획득 경로 그래프', '获取路线图'],
  controls: ['Graph controls', 'グラフ操作', '그래프 조작', '图谱控件'],
  zoomIn: ['Zoom in', '拡大', '확대', '放大'],
  zoomOut: ['Zoom out', '縮小', '축소', '缩小'],
  fitView: ['Fit to view', '全体を表示', '전체 보기', '显示全图'],
  arranging: ['Arranging graph…', 'グラフを配置中…', '그래프를 배치하는 중…', '正在布局图谱…'],
  layoutError: [
    'Could not arrange the graph.',
    'グラフを配置できませんでした。',
    '그래프 배치에 실패했습니다.',
    '无法布局图谱。',
  ],
  retry: ['Retry', '再試行', '다시 시도', '重试'],
  method: ['Acquisition method', '入手方法', '획득 방법', '获取方式'],
  materials: ['Inputs per batch', '1回分の材料', '회당 투입 재료', '每次投入材料'],
  yields: ['Output', '生産数', '생산량', '产量'],
  breakdownRecipe: [
    'Craftable during Breakdown.',
    'Breakdownの期間中に作成できます。',
    'Breakdown 이벤트 기간에 제작할 수 있습니다.',
    '在 Breakdown 活动期间可制作。',
  ],
  cheerRecipe: [
    'Craftable during Project C.H.E.E.R. Delivery.',
    'Project C.H.E.E.R. 配送イベントの期間中に作成できます。',
    'Project C.H.E.E.R. 배송 이벤트 기간에 제작할 수 있습니다.',
    '在 Project C.H.E.E.R. 运送活动期间可制作。',
  ],
  composterSoil: [
    'Seeds and Mega Seeds yield more soil, and Ammonium doubles output for 10 items.',
    '種やメガ種子のほうが土砂の生成量が多く、アンモニウムを使うと10回分が2倍になります。',
    '씨앗과 메가 씨앗은 더 많은 흙을 생성하며, 암모늄을 투입하면 10회 동안 생성량이 2배가 됩니다.',
    '使用种子和巨型种子可产出更多土壤，投入铵可使接下来 10 次产量翻倍。',
  ],
  intermodalMission: [
    'The Intermodal Terminal missions unlock this schematic.',
    'インターモーダルターミナルのミッションで設計図を解放します。',
    '복합 운송 터미널 임무를 완료하면 설계도가 해금됩니다.',
    '完成多式联运终端任务后解锁蓝图。',
  ],
  decryptedFaultFinder: [
    'Trade decrypted Fault Finders after completing Chronos’s missions.',
    'クロノスのミッションを完了し、復号したフォルトファインダーを交換します。',
    '크로노스 임무를 완료한 뒤 해독된 결함 탐지기로 거래합니다.',
    '完成克罗诺斯的任务后，使用已解密的故障探测器交易。',
  ],
  megastructureAnchor: [
    'Launch its Construction Anchor from the Distribution Launcher System (DLS).',
    '射出型輸送システム（DLS）から建造アンカーを発射して展開します。',
    '분배 발사 시스템(DLS)에서 건설 앵커를 발사해 전개합니다.',
    '需通过配送发射系统（DLS）发射对应的建造锚来部署打印。',
  ],
  locations: ['Locations', '入手場所', '획득 위치', '获取地点'],
  modelView: ['3D view', '3D 表示', '3D 보기', '3D 预览'],
  resourceAppearance: ['Appearance', '外観を見る', '외형 보기', '查看外观'],
  resourceGameImage: [
    'In-game resource image',
    'ゲーム内の資源画像',
    '게임 속 자원 이미지',
    '游戏内资源图像',
  ],
  rotateModelLeft: ['Rotate left', '左に回転', '왼쪽으로 회전', '向左旋转'],
  rotateModelRight: ['Rotate right', '右に回転', '오른쪽으로 회전', '向右旋转'],
  resetModelView: ['Reset view', '視点をリセット', '시점 초기화', '重置视角'],
  modelLoading: ['Loading model…', 'モデルを読み込み中…', '모델 불러오는 중…', '正在加载模型…'],
  resourceImageLoading: [
    'Loading image…',
    '画像を読み込み中…',
    '이미지 불러오는 중…',
    '正在加载图像…',
  ],
  resourceImageError: [
    'Could not display this image.',
    '画像を表示できません。',
    '이미지를 표시할 수 없습니다.',
    '无法显示此图像。',
  ],
  modelControls: [
    'Drag to rotate. Scroll or pinch to zoom.',
    'ドラッグで回転、スクロールやピンチで拡大・縮小できます。',
    '드래그로 회전하고, 스크롤이나 핀치로 확대·축소합니다.',
    '拖动可旋转，滚动滚轮或双指捏合可缩放。',
  ],
  modelStillPreview: [
    'Still preview of the STL model.',
    'STL モデルの静止プレビューです。',
    'STL 모델의 고정 미리보기입니다.',
    '这是 STL 模型的静态预览。',
  ],
  modelRendererUnavailable: [
    'This browser cannot render an interactive STL.',
    'このブラウザーでは STL を操作できません。',
    '이 브라우저에서 STL을 회전해 볼 수 없습니다.',
    '此浏览器无法交互式显示 STL。',
  ],
  modelError: [
    'Could not display this STL. Check the file and try again.',
    'この STL を表示できません。ファイルを確認して再試行してください。',
    '이 STL을 표시할 수 없습니다. 파일을 확인하고 다시 시도해 주세요.',
    '无法显示此 STL。请检查文件后重试。',
  ],
  allPlanets: ['All planets', 'すべての惑星', '모든 행성', '所有星球'],
  gather: ['Gather', '採取', '채집', '采集'],
  find: ['Find', '探索', '발견', '探索'],
  event: ['Limited-time event', '期間限定イベント', '기간 한정 이벤트', '限时活动'],
  trade: ['Trade', '交易', '거래', '交易'],
  reward: ['Mission reward', 'ミッション報酬', '임무 보상', '任务奖励'],
  start: ['Starting equipment', '初期装備', '시작 장비', '初始装备'],
  salvage: ['Shred debris', 'デブリを処理', '잔해 파쇄', '粉碎废弃物'],
  deploy: ['Deploy anchor', 'アンカー展開', '앵커 전개', '部署建造锚'],
  unavailable: [
    'Acquisition info unavailable',
    '入手方法の情報なし',
    '획득 정보 없음',
    '暂无获取信息',
  ],
  sources: ['Sources', '出典', '출처', '来源'],
  bundled: ['Saved catalog', '保存済みカタログ', '저장된 카탈로그', '已保存的目录'],
  notFound: ['Page not found', 'ページが見つかりません', '페이지를 찾을 수 없습니다', '找不到页面'],
  home: ['Go to the graph', 'グラフに戻る', '그래프로 돌아가기', '返回图谱'],
} satisfies Record<string, Text>

export function strings(locale: Locale) {
  return (key: keyof typeof messages) => translate(messages[key], locale)
}
