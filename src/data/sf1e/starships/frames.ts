export type StarshipSize =
  | 'Крошечный'
  | 'Маленький'
  | 'Средний'
  | 'Большой'
  | 'Огромный'
  | 'Гигантский'
  | 'Колоссальный';

export type ManeuverabilityGrade =
  | 'Идеальная'
  | 'Хорошая'
  | 'Средняя'
  | 'Плохая'
  | 'Неуклюжая';

export interface StarshipSizeMeta {
  size: StarshipSize;
  categoryNum: number;
  length: string;
  weight: string;
  acTlMod: string;
  maxMountsPerArc: number;
}

export interface StarshipFrame {
  id: string;
  name: string;
  originalName: string;
  size: StarshipSize;
  maneuverability: ManeuverabilityGrade;
  pilotingMod: string;
  turn: number;
  hp: number;
  hpIncrement: number;
  dt: number | null;
  ct: number;
  mounts: {
    forward?: string;
    port?: string;
    starboard?: string;
    aft?: string;
    turret?: string;
  };
  expansionBays: number;
  expansionNote?: string;
  minCrew: number;
  maxCrew: number;
  cost: number;
  source: string;
}

export const SIZE_ORDER: StarshipSize[] = [
  'Крошечный',
  'Маленький',
  'Средний',
  'Большой',
  'Огромный',
  'Гигантский',
  'Колоссальный',
];

export const MANEUVERABILITY_ORDER: ManeuverabilityGrade[] = [
  'Идеальная',
  'Хорошая',
  'Средняя',
  'Плохая',
  'Неуклюжая',
];

export const SIZE_META: Record<StarshipSize, StarshipSizeMeta> = {
  Крошечный: {
    size: 'Крошечный',
    categoryNum: 1,
    length: '20–60 фт.',
    weight: '2–40 т',
    acTlMod: '+2',
    maxMountsPerArc: 2,
  },
  Маленький: {
    size: 'Маленький',
    categoryNum: 2,
    length: '60–120 фт.',
    weight: '30–250 т',
    acTlMod: '+1',
    maxMountsPerArc: 2,
  },
  Средний: {
    size: 'Средний',
    categoryNum: 3,
    length: '120–300 фт.',
    weight: '50–2 500 т',
    acTlMod: '+0',
    maxMountsPerArc: 3,
  },
  Большой: {
    size: 'Большой',
    categoryNum: 4,
    length: '300–800 фт.',
    weight: '2 000–50 000 т',
    acTlMod: '−1',
    maxMountsPerArc: 3,
  },
  Огромный: {
    size: 'Огромный',
    categoryNum: 5,
    length: '800–2 000 фт.',
    weight: '40 000–640 000 т',
    acTlMod: '−2',
    maxMountsPerArc: 4,
  },
  Гигантский: {
    size: 'Гигантский',
    categoryNum: 6,
    length: '2 000–15 000 фт.',
    weight: '600 000 т — 250 Мт',
    acTlMod: '−4',
    maxMountsPerArc: 4,
  },
  Колоссальный: {
    size: 'Колоссальный',
    categoryNum: 7,
    length: 'более 15 000 фт.',
    weight: '200–2 000 Мт',
    acTlMod: '−8',
    maxMountsPerArc: 4,
  },
};

export const STARSHIP_FRAMES: StarshipFrame[] = [
  {
    id: 'racer',
    name: 'Гонщик',
    originalName: 'Racer',
    size: 'Крошечный',
    maneuverability: 'Идеальная',
    pilotingMod: '+2',
    turn: 0,
    hp: 20,
    hpIncrement: 5,
    dt: null,
    ct: 4,
    mounts: {
      forward: '1 лёгкое',
      aft: '1 лёгкое',
    },
    expansionBays: 0,
    minCrew: 1,
    maxCrew: 1,
    cost: 4,
    source: 'Core Rulebook',
  },
  {
    id: 'interceptor',
    name: 'Перехватчик',
    originalName: 'Interceptor',
    size: 'Крошечный',
    maneuverability: 'Идеальная',
    pilotingMod: '+2',
    turn: 0,
    hp: 30,
    hpIncrement: 5,
    dt: null,
    ct: 6,
    mounts: {
      forward: '2 лёгких',
    },
    expansionBays: 0,
    minCrew: 1,
    maxCrew: 1,
    cost: 6,
    source: 'Core Rulebook',
  },
  {
    id: 'fighter',
    name: 'Истребитель',
    originalName: 'Fighter',
    size: 'Крошечный',
    maneuverability: 'Хорошая',
    pilotingMod: '+1',
    turn: 1,
    hp: 35,
    hpIncrement: 5,
    dt: null,
    ct: 7,
    mounts: {
      forward: '2 лёгких (1 должно быть самонаводящимся)',
      aft: '1 лёгкое',
    },
    expansionBays: 0,
    minCrew: 1,
    maxCrew: 2,
    cost: 8,
    source: 'Core Rulebook',
  },
  {
    id: 'shuttle',
    name: 'Шаттл',
    originalName: 'Shuttle',
    size: 'Маленький',
    maneuverability: 'Идеальная',
    pilotingMod: '+2',
    turn: 0,
    hp: 35,
    hpIncrement: 5,
    dt: null,
    ct: 7,
    mounts: {
      forward: '1 лёгкое',
    },
    expansionBays: 3,
    expansionNote: 'обычно грузовые трюмы или пассажирские кресла',
    minCrew: 1,
    maxCrew: 4,
    cost: 6,
    source: 'Core Rulebook',
  },
  {
    id: 'light-freighter',
    name: 'Лёгкий грузовик',
    originalName: 'Light Freighter',
    size: 'Маленький',
    maneuverability: 'Хорошая',
    pilotingMod: '+1',
    turn: 1,
    hp: 40,
    hpIncrement: 10,
    dt: null,
    ct: 8,
    mounts: {
      forward: '2 лёгких',
      port: '1 лёгкое',
      starboard: '1 лёгкое',
    },
    expansionBays: 3,
    minCrew: 1,
    maxCrew: 6,
    cost: 10,
    source: 'Core Rulebook',
  },
  {
    id: 'explorer',
    name: 'Исследователь',
    originalName: 'Explorer',
    size: 'Средний',
    maneuverability: 'Хорошая',
    pilotingMod: '+1',
    turn: 1,
    hp: 55,
    hpIncrement: 10,
    dt: null,
    ct: 11,
    mounts: {
      forward: '1 лёгкое',
      port: '1 лёгкое',
      starboard: '1 лёгкое',
      turret: '1 лёгкое',
    },
    expansionBays: 4,
    minCrew: 1,
    maxCrew: 6,
    cost: 12,
    source: 'Core Rulebook',
  },
  {
    id: 'transport',
    name: 'Транспорт',
    originalName: 'Transport',
    size: 'Средний',
    maneuverability: 'Средняя',
    pilotingMod: '+0',
    turn: 2,
    hp: 70,
    hpIncrement: 15,
    dt: null,
    ct: 14,
    mounts: {
      forward: '1 тяжёлое, 1 лёгкое',
      aft: '1 лёгкое',
      turret: '2 лёгких',
    },
    expansionBays: 5,
    minCrew: 1,
    maxCrew: 6,
    cost: 15,
    source: 'Core Rulebook',
  },
  {
    id: 'destroyer',
    name: 'Эсминец',
    originalName: 'Destroyer',
    size: 'Большой',
    maneuverability: 'Средняя',
    pilotingMod: '+0',
    turn: 2,
    hp: 150,
    hpIncrement: 20,
    dt: null,
    ct: 30,
    mounts: {
      forward: '2 тяжёлых',
      port: '1 лёгкое',
      starboard: '1 лёгкое',
      aft: '1 лёгкое',
      turret: '1 лёгкое',
    },
    expansionBays: 4,
    minCrew: 6,
    maxCrew: 20,
    cost: 30,
    source: 'Core Rulebook',
  },
  {
    id: 'heavy-freighter',
    name: 'Тяжёлый грузовик',
    originalName: 'Heavy Freighter',
    size: 'Большой',
    maneuverability: 'Средняя',
    pilotingMod: '+0',
    turn: 2,
    hp: 120,
    hpIncrement: 20,
    dt: null,
    ct: 24,
    mounts: {
      forward: '1 тяжёлое, 2 лёгких',
      port: '1 тяжёлое',
      starboard: '1 тяжёлое',
    },
    expansionBays: 8,
    minCrew: 6,
    maxCrew: 20,
    cost: 40,
    source: 'Core Rulebook',
  },
  {
    id: 'bulk-freighter',
    name: 'Массовый грузовик',
    originalName: 'Bulk Freighter',
    size: 'Огромный',
    maneuverability: 'Плохая',
    pilotingMod: '−1',
    turn: 3,
    hp: 160,
    hpIncrement: 20,
    dt: 5,
    ct: 32,
    mounts: {
      forward: '1 тяжёлое',
      aft: '1 тяжёлое',
      turret: '2 лёгких',
    },
    expansionBays: 10,
    minCrew: 20,
    maxCrew: 50,
    cost: 55,
    source: 'Core Rulebook',
  },
  {
    id: 'cruiser',
    name: 'Крейсер',
    originalName: 'Cruiser',
    size: 'Огромный',
    maneuverability: 'Средняя',
    pilotingMod: '+0',
    turn: 2,
    hp: 180,
    hpIncrement: 25,
    dt: 5,
    ct: 36,
    mounts: {
      forward: '1 крупнокалиберное',
      port: '1 лёгкое',
      starboard: '1 лёгкое',
      turret: '1 тяжёлое',
    },
    expansionBays: 6,
    minCrew: 20,
    maxCrew: 100,
    cost: 60,
    source: 'Core Rulebook',
  },
  {
    id: 'carrier',
    name: 'Авианосец',
    originalName: 'Carrier',
    size: 'Гигантский',
    maneuverability: 'Плохая',
    pilotingMod: '−1',
    turn: 3,
    hp: 240,
    hpIncrement: 30,
    dt: 10,
    ct: 48,
    mounts: {
      forward: '1 крупнокалиберное',
      port: '3 тяжёлых',
      starboard: '3 тяжёлых',
      turret: '2 лёгких',
    },
    expansionBays: 10,
    expansionNote: 'должен иметь как минимум 1 ангарный отсек',
    minCrew: 75,
    maxCrew: 200,
    cost: 120,
    source: 'Core Rulebook',
  },
  {
    id: 'battleship',
    name: 'Линкор',
    originalName: 'Battleship',
    size: 'Гигантский',
    maneuverability: 'Средняя',
    pilotingMod: '+0',
    turn: 2,
    hp: 280,
    hpIncrement: 40,
    dt: 10,
    ct: 56,
    mounts: {
      forward: '1 крупнокалиберное, 2 тяжёлых',
      port: '2 тяжёлых, 1 лёгкое',
      starboard: '2 тяжёлых, 1 лёгкое',
      aft: '1 лёгкое',
      turret: '2 тяжёлых',
    },
    expansionBays: 8,
    minCrew: 100,
    maxCrew: 300,
    cost: 150,
    source: 'Core Rulebook',
  },
  {
    id: 'dreadnought',
    name: 'Дредноут',
    originalName: 'Dreadnought',
    size: 'Колоссальный',
    maneuverability: 'Неуклюжая',
    pilotingMod: '−2',
    turn: 4,
    hp: 400,
    hpIncrement: 50,
    dt: 15,
    ct: 80,
    mounts: {
      forward: '2 крупнокалиберных, 2 тяжёлых',
      port: '1 крупнокалиберное, 3 тяжёлых',
      starboard: '1 крупнокалиберное, 3 тяжёлых',
      turret: '4 лёгких',
    },
    expansionBays: 20,
    minCrew: 125,
    maxCrew: 500,
    cost: 200,
    source: 'Core Rulebook',
  },
];