import type { Recipe } from './catalog'
import { type Locale, strings, type Text, translate } from './localization'

export type DirectMethod = 'gather' | 'find' | 'event' | 'reward' | 'start' | 'salvage' | 'deploy'

type DirectSource = { method: DirectMethod; details?: Text }

const planets = {
  sylva: ['Sylva', 'シルヴァ', '실바', '希尔瓦'],
  desolo: ['Desolo', 'デソロ', '데솔로', '德索罗'],
  calidor: ['Calidor', 'カリドー', '칼리도르', '卡利多'],
  vesania: ['Vesania', 'ヴェサニア', '베사니아', '弗沙尼亚'],
  novus: ['Novus', 'ノヴース', '노부스', '诺福斯'],
  glacio: ['Glacio', 'グレイシオ', '글라시오', '格拉西欧'],
  atrox: ['Atrox', 'アトロクス', '아트록스', '阿特洛克斯'],
  aeoluz: ['Aeoluz', 'アイオルズ', '아이올루즈', '艾奥卢兹'],
} satisfies Record<string, Text>

type PlanetLocation = [planet: keyof typeof planets, terrainOrPpu?: Text | number]

const caves: Text = ['Cave layers', '洞窟層', '동굴층', '洞穴层']
const surface: Text = ['Surface', '地表', '지표', '地表']
const mountainsAndMantle: Text = [
  'Mountains and mantle layers',
  '山岳地帯とマントル層',
  '산악 지대와 맨틀층',
  '山地和地幔层',
]
const zetaPeaksAndCaves: Text = [
  'Zeta Storm Peaks and some caves',
  'ゼータ嵐の山岳地帯と一部の洞窟',
  '제타 폭풍 봉우리와 일부 동굴',
  '泽塔风暴山峰和部分洞穴',
]

// Planet, terrain and atmospheric PPU are supplementary data from the Astroneer Wiki.
const locations: Record<string, PlanetLocation[] | undefined> = {
  'alpha-storm-data': [['aeoluz']],
  argon: [
    ['vesania', 50],
    ['glacio', 100],
    ['aeoluz', 100],
  ],
  helium: [
    ['atrox', 25],
    ['aeoluz', 100],
  ],
  hematite: [
    ['novus', caves],
    [
      'glacio',
      ['Ice dunes and mantle layers', '氷の砂丘とマントル層', '얼음 사구와 맨틀층', '冰丘和地幔层'],
    ],
    ['aeoluz', zetaPeaksAndCaves],
  ],
  hydrogen: [
    ['sylva', 75],
    ['calidor', 50],
    ['vesania', 100],
    ['novus', 25],
    ['aeoluz', 100],
  ],
  lithium: [
    ['vesania', caves],
    ['novus', mountainsAndMantle],
    ['aeoluz', zetaPeaksAndCaves],
  ],
  malachite: [
    ['sylva', mountainsAndMantle],
    ['calidor', caves],
    [
      'aeoluz',
      [
        'Alpha Storm Peaks and some caves',
        'アルファ嵐の山岳地帯と一部の洞窟',
        '알파 폭풍 봉우리와 일부 동굴',
        '阿尔法风暴山峰和部分洞穴',
      ],
    ],
  ],
  methane: [
    ['novus', 75],
    ['atrox', 100],
    ['aeoluz', 100],
  ],
  'mutant-elegant-spewflower-seed': [['atrox', surface]],
  'mutant-spiny-attactus-seed': [['calidor', surface]],
  nitrogen: [
    ['sylva', 100],
    ['vesania', 75],
    ['atrox', 50],
    ['aeoluz', 100],
  ],
  sphalerite: [['sylva', caves], ['desolo', mountainsAndMantle], ['aeoluz']],
  'stone-figurine': [
    [
      'desolo',
      [
        'Surface craters and upper caves',
        '地表のクレーターと上層の洞窟',
        '지표 분화구와 상층 동굴',
        '地表陨坑和上层洞穴',
      ],
    ],
    [
      'novus',
      [
        'Surface craters and upper caves',
        '地表のクレーターと上層の洞窟',
        '지표 분화구와 상층 동굴',
        '地表陨坑和上层洞穴',
      ],
    ],
  ],
  'sturdysquash-sample': [['sylva'], ['calidor'], ['atrox']],
  sulfur: [
    ['calidor', 100],
    ['atrox', 75],
    ['aeoluz', 100],
  ],
  titanite: [
    ['vesania', mountainsAndMantle],
    ['glacio', caves],
    [
      'aeoluz',
      [
        'Delta Storm Peaks and the Nucleus',
        'デルタ嵐の山岳地帯とヌクレウス',
        '델타 폭풍 봉우리와 뉴클리어스',
        '德尔塔风暴山峰和核心区',
      ],
    ],
  ],
  wolframite: [['desolo', caves], ['calidor', mountainsAndMantle], ['aeoluz']],
}

const itemsOnAllPlanets = new Set([
  'ammonium',
  'astronium',
  'clay',
  'compound',
  'graphite',
  'laterite',
  'organic',
  'quartz',
  'resin',
  'small-squeaker-horn',
  'soil',
])

export type ItemLocation = {
  planet?: keyof typeof planets
  name: string
  dlc: boolean
  detail?: string
}

export function itemLocations(id: string, locale: Locale): ItemLocation[] {
  const found = locations[id]
  if (found) {
    return found.map(([planet, terrainOrPpu]) => ({
      planet,
      name: translate(planets[planet], locale),
      dlc: planet === 'aeoluz',
      detail:
        typeof terrainOrPpu === 'number'
          ? `${terrainOrPpu} PPU`
          : terrainOrPpu && translate(terrainOrPpu, locale),
    }))
  }
  if (itemsOnAllPlanets.has(id)) {
    return [{ name: strings(locale)('allPlanets'), dlc: false, detail: undefined }]
  }
  return []
}

export const directSources: Record<string, DirectSource | undefined> = {
  'alpha-storm-data': {
    method: 'gather',
    details: [
      'Use RUBY in an Alpha Storm hotspot on Aeoluz.',
      'アイオルズのアルファ嵐のホットスポットでルビーを使います。',
      '아이올루즈의 알파 폭풍 중심부에서 RUBY를 사용합니다.',
      '在艾奥卢兹的阿尔法风暴热点使用RUBY。',
    ],
  },
  ammonium: { method: 'gather' },
  astronium: {
    method: 'gather',
    details: [
      'Mine near the planet core.',
      '惑星のコア付近で採掘します。',
      '행성 핵 근처에서 채굴합니다.',
      '在行星核心附近开采。',
    ],
  },
  'backpack-printer': { method: 'start' },
  'automaton-009': {
    method: 'event',
    details: [
      'Check blue EXO Research Aids or icy specimens during Breakdown.',
      'Breakdownの期間に、青いEXO研究支援装置や凍結標本を調べます。',
      'Breakdown 기간에 파란 EXO 연구 지원 장치나 얼어붙은 표본을 조사합니다.',
      '在 Breakdown 活动期间搜索蓝色 EXO 研究辅助装置或冰封样本。',
    ],
  },
  cauldrangea: { method: 'event' },
  clay: { method: 'gather' },
  compound: { method: 'gather' },
  'cosmic-bauble': {
    method: 'event',
    details: [
      'Check frozen specimens in caves during Breakdown.',
      'Breakdownの期間に洞窟の凍結標本を調べます。',
      'Breakdown 기간에 동굴의 얼어붙은 표본을 조사합니다.',
      '在 Breakdown 活动期间搜索洞穴中的冰封样本。',
    ],
  },
  'exo-chip': {
    method: 'find',
    details: [
      'Recover from EXO Caches.',
      'EXOキャッシュから回収します。',
      'EXO 보관함에서 회수합니다.',
      '从EXO储藏箱中获取。',
    ],
  },
  graphite: { method: 'gather' },
  'gravity-globe': {
    method: 'find',
    details: ['Search wreckage.', '残骸を探します。', '난파 잔해를 수색합니다.', '搜索残骸。'],
  },
  hematite: { method: 'gather' },
  'large-starship-horn': {
    method: 'find',
    details: [
      'Search rover wrecks.',
      'ローバーの残骸を探します。',
      '로버 잔해를 수색합니다.',
      '搜索漫游车残骸。',
    ],
  },
  laterite: {
    method: 'gather',
    details: ['Mine in caves.', '洞窟で採掘します。', '동굴에서 채굴합니다.', '在洞穴中开采。'],
  },
  leek: {
    method: 'event',
    details: [
      'Find it in mantle specimens during Breakdown, or tap a Tuberyl during EXO F.A.R.M.',
      'Breakdownの期間はマントル層の凍結標本、EXO F.A.R.M.の期間はTuberylから入手できます。',
      'Breakdown 기간에는 맨틀층의 얼어붙은 표본에서, EXO F.A.R.M. 기간에는 Tuberyl에 채취기를 달아 얻습니다.',
      'Breakdown 活动期间可从地幔层的冰封样本获取，EXO F.A.R.M. 活动期间可用汲取器从 Tuberyl 获取。',
    ],
  },
  lithium: { method: 'gather' },
  malachite: { method: 'gather' },
  'mega-printer-platform': {
    method: 'deploy',
    details: [
      'Deploy a Construction Anchor launched from the Distribution Launcher System (DLS).',
      '射出型輸送システム（DLS）から発射した建造アンカーを展開します。',
      '분배 발사 시스템(DLS)에서 발사한 건설 앵커를 전개합니다.',
      '部署从配送发射系统（DLS）发射的建造锚。',
    ],
  },
  'mutant-elegant-spewflower-seed': {
    method: 'gather',
    details: [
      'Uproot Elegant Spewflowers for a chance to get seeds.',
      'エレガント・スピューフラワーを掘り起こすと種が手に入ることがあります。',
      '엘리건트 스퓨플라워를 뽑으면 씨앗을 얻을 수 있습니다.',
      '挖出优雅喷花有机会获得种子。',
    ],
  },
  'mutant-spiny-attactus-seed': {
    method: 'gather',
    details: [
      'Uproot Spiny Attacti for a chance to get seeds.',
      'トゲトゲアタクタスを掘り起こすと種が手に入ることがあります。',
      '가시 어택터스를 뽑으면 씨앗을 얻을 수 있습니다.',
      '挖出多刺攻击仙人掌有机会获得种子。',
    ],
  },
  organic: {
    method: 'gather',
    details: ['Harvest plants.', '植物から採取します。', '식물을 채집합니다.', '采集植物。'],
  },
  'portable-smelting-furnace': {
    method: 'find',
    details: [
      'Search wrecks.',
      '残骸を探します。',
      '난파 잔해에서 찾을 수 있습니다.',
      '在残骸中搜寻。',
    ],
  },
  'qt-rtg': { method: 'reward' },
  quartz: { method: 'gather' },
  resin: { method: 'gather' },
  resipound: {
    method: 'event',
    details: [
      'Check mantle EXO Research Aids during Breakdown, or tap an Amaize during EXO F.A.R.M.',
      'Breakdownの期間はマントル層のEXO研究支援装置、EXO F.A.R.M.の期間はAmaizeから入手できます。',
      'Breakdown 기간에는 맨틀층의 EXO 연구 지원 장치에서, EXO F.A.R.M. 기간에는 Amaize에 채취기를 달아 얻습니다.',
      'Breakdown 活动期间可从地幔层的 EXO 研究辅助装置获取，EXO F.A.R.M. 活动期间可用汲取器从 Amaize 获取。',
    ],
  },
  scrap: { method: 'salvage' },
  'small-squeaker-horn': {
    method: 'find',
    details: [
      'Search abandoned backpacks.',
      '放棄されたバックパックを探します。',
      '버려진 배낭을 수색합니다.',
      '搜索废弃背包。',
    ],
  },
  soil: {
    method: 'gather',
    details: [
      'Dig terrain with an empty canister attached.',
      '空のキャニスターを装着して地形を掘ります。',
      '빈 통을 장착하고 지형을 파냅니다.',
      '装备空罐后挖掘地形。',
    ],
  },
  sphalerite: { method: 'gather' },
  'stone-figurine': { method: 'find' },
  'sturdysquash-sample': { method: 'event' },
  titanite: { method: 'gather' },
  wolframite: { method: 'gather' },
  'wrecked-solar-array': { method: 'find' },
}

// The wiki lists exchanges as input and output amounts per trade.
const tradeRatios: Record<string, Record<string, [number, number] | undefined>> = {
  scrap: {
    ammonium: [1, 1],
    clay: [1, 2],
    compound: [1, 2],
    graphite: [1, 2],
    hematite: [3, 2],
    laterite: [1, 1],
    lithium: [4, 1],
    malachite: [1, 1],
    organic: [1, 2],
    quartz: [1, 2],
    resin: [1, 2],
    sphalerite: [1, 2],
    titanite: [2, 1],
    wolframite: [3, 2],
  },
  astronium: {
    dynamite: [3, 4],
    'exo-chip': [3, 1],
    'gravity-globe': [8, 1],
    hydrazine: [3, 4],
    packager: [1, 4],
    'portable-smelting-furnace': [8, 1],
    'solid-fuel-jump-jet': [1, 2],
  },
  'fault-finder': {
    'aluminum-alloy': [1, 4],
    'beach-ball': [1, 1],
    'blue-firework': [1, 8],
    diamond: [1, 1],
    'explosive-powder': [1, 2],
    graphene: [1, 1],
    'green-firework': [1, 8],
    hydrazine: [1, 2],
    'hybrid-rose-seed': [1, 2],
    'nanocarbon-alloy': [4, 1],
    'orange-firework': [1, 8],
    plastic: [1, 8],
    'qt-rtg': [4, 1],
    rubber: [1, 8],
    silicone: [1, 2],
    steel: [1, 2],
    'teal-firework': [1, 8],
    'titanium-alloy': [2, 1],
    'tungsten-carbide': [1, 4],
    'violet-firework': [1, 8],
    'yellow-firework': [1, 8],
  },
}

export function tradeRecipes(id: string): Recipe[] {
  const recipes: Recipe[] = []
  for (const [currency, targets] of Object.entries(tradeRatios)) {
    const ratio = targets[id]
    if (!ratio) continue
    const [cost, output] = ratio
    recipes.push({
      id: `wiki-trade-${currency}`,
      name: 'Trade Platform',
      alternate: true,
      outputs: [{ item: id, quantity: output }],
      ingredients: [{ options: [currency], quantity: cost }],
      stations: ['trade-platform'],
      note: currency === 'fault-finder' ? 'decryptedFaultFinder' : undefined,
    })
  }
  return recipes
}
