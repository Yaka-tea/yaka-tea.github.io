export interface AmmunitionItem {
  /** Название на русском */
  name: string;
  /** Оригинальное название на английском (участвует в поиске) */
  originalName: string;
  /** Группа для разделения на подтаблицы (например, «Стандартные боеприпасы», «Особые боеприпасы») */
  group: string;
  /** Уровень предмета */
  level: number | string;
  /** Цена в кредитах */
  price: number | string;
  /** Количество зарядов или патронов в комплекте */
  charges: number | string;
  /** Вес (Bulk): «—», «Л», «1», «2» и т.д. */
  bulk: string;
  /** Особые свойства (поддерживают Markdown-ссылки [Текст](/url) для тултипов) */
  special?: string;
  /** Необязательная короткая заметка под названием (пригодится для особых боеприпасов) */
  note?: string;
  /** Источник (CRB, Armory и т.д.) */
  source: string;
}

/** Порядок отображения групп на странице */
export const AMMO_GROUP_ORDER: string[] = [
  'Стандартные боеприпасы',
  'Особые боеприпасы',
];

export const AMMUNITION_LIST: AmmunitionItem[] = [
  {
    name: 'Стрелы',
    originalName: 'Arrows',
    group: 'Стандартные боеприпасы',
    level: 1,
    price: 50,
    charges: 20,
    bulk: 'Л',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Батарея',
    originalName: 'Battery',
    group: 'Стандартные боеприпасы',
    level: 1,
    price: 60,
    charges: 20,
    bulk: '—',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Батарея повышенной ёмкости',
    originalName: 'Battery, high-capacity',
    group: 'Стандартные боеприпасы',
    level: 4,
    price: 330,
    charges: 40,
    bulk: '—',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Батарея сверхвысокой ёмкости',
    originalName: 'Battery, super-capacity',
    group: 'Стандартные боеприпасы',
    level: 4,
    price: 390,
    charges: 80,
    bulk: '—',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Батарея ультравысокой ёмкости',
    originalName: 'Battery, ultra-capacity',
    group: 'Стандартные боеприпасы',
    level: 5,
    price: 445,
    charges: 100,
    bulk: 'Л',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Дротики',
    originalName: 'Darts',
    group: 'Стандартные боеприпасы',
    level: 1,
    price: 20,
    charges: 25,
    bulk: 'Л',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Сигнальная ракета',
    originalName: 'Flare',
    group: 'Стандартные боеприпасы',
    level: 1,
    price: 5,
    charges: 1,
    bulk: '—',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Мини-ракеты',
    originalName: 'Mini-rockets',
    group: 'Стандартные боеприпасы',
    level: 4,
    price: 300,
    charges: 10,
    bulk: 'Л',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Бак с горючим, стандартный',
    originalName: 'Petrol tank, standard',
    group: 'Стандартные боеприпасы',
    level: 1,
    price: 60,
    charges: 20,
    bulk: '1',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Бак с горючим повышенной ёмкости',
    originalName: 'Petrol tank, high-capacity',
    group: 'Стандартные боеприпасы',
    level: 3,
    price: 280,
    charges: 40,
    bulk: '2',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Патроны для лёгкого стрелкового оружия',
    originalName: 'Rounds, small arm',
    group: 'Стандартные боеприпасы',
    level: 1,
    price: 40,
    charges: 30,
    bulk: 'Л',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Патроны для длинноствольного и снайперского оружия',
    originalName: 'Rounds, longarm and sniper',
    group: 'Стандартные боеприпасы',
    level: 1,
    price: 75,
    charges: 25,
    bulk: 'Л',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Патроны для тяжёлого оружия',
    originalName: 'Rounds, heavy',
    group: 'Стандартные боеприпасы',
    level: 2,
    price: 90,
    charges: 20,
    bulk: 'Л',
    special: '—',
    source: 'CRB',
  },
  {
    name: 'Патроны для дробовика',
    originalName: 'Scattergun shells',
    group: 'Стандартные боеприпасы',
    level: 1,
    price: 55,
    charges: 25,
    bulk: 'Л',
    special: '—',
    source: 'CRB',
  },
];