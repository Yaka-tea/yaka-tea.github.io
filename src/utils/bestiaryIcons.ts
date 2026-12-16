export interface BestiaryIcon {
  src: string;
  label: string; // Текст для всплывающей подсказки (title) и alt
}

export type MonsterType =
  | 'aberration'
  | 'animal'
  | 'construct'
  | 'dragon'
  | 'fey'
  | 'humanoid'
  | 'magical-beast'
  | 'monstrous-humanoid'
  | 'ooze'
  | 'outsider'
  | 'plant'
  | 'undead'
  | 'vermin';

export type MonsterTerrain =
  | 'desert'
  | 'forest'
  | 'hill'
  | 'mountain'
  | 'plain'
  | 'ruins'
  | 'sky'
  | 'swamp'
  | 'underground'
  | 'urban'
  | 'water';

export type MonsterClimate =
  | 'cold'
  | 'extraplanar'
  | 'temperate'
  | 'tropical';

const BASE_PATH = '/icons/bestiary';
const EXT = '.png'; // Поменяй на '.webp' или '.svg', если у тебя другой формат
const DEFAULT_TYPE_COLOR = '#7f8c8d';

export const TYPE_LABELS: Record<MonsterType, string> = {
  aberration: 'Тип: Аберрация',
  animal: 'Тип: Животное',
  construct: 'Тип: Конструкт',
  dragon: 'Тип: Дракон',
  fey: 'Тип: Фея',
  humanoid: 'Тип: Гуманоид',
  'magical-beast': 'Тип: Волшебный зверь',
  'monstrous-humanoid': 'Тип: Чудовищный гуманоид',
  ooze: 'Тип: Слизь',
  outsider: 'Тип: Потусторонний',
  plant: 'Тип: Растение',
  undead: 'Тип: Нежить',
  vermin: 'Тип: Паразит',
};

export const TYPE_NAMES: Record<MonsterType, string> = {
  aberration: 'Аберрация',
  animal: 'Животное',
  construct: 'Конструкт',
  dragon: 'Дракон',
  fey: 'Фея',
  humanoid: 'Гуманоид',
  'magical-beast': 'Волшебный зверь',
  'monstrous-humanoid': 'Чудовищный гуманоид',
  ooze: 'Слизь',
  outsider: 'Потусторонний',
  plant: 'Растение',
  undead: 'Нежить',
  vermin: 'Паразит',
};

export const TYPE_COLORS: Record<MonsterType, string> = {
  aberration: '#7e22ce',          // Глубокий фиолетовый (чужеродность)
  animal: '#804800',              // Жжёная охра / терракота
  construct: '#6d809b',           // Стальной серо-синий (металл, камень)
  dragon: '#c20000',              // Насыщенный малиново-красный 
  fey: '#f768d3',                 // Плотная фуксия (магический, но читаемый)
  humanoid: '#e2c077',            // Тёплый коричневый (замена блёклому песочному)
  'magical-beast': '#21b1ff',     // Глубокий лазурный (замена вырвиглазному голубому)
  'monstrous-humanoid': '#ff7300',// Тёмный индиго 
  ooze: '#96cc00',                // Кислотно-оливковый (слизь, но читается на белом)
  outsider: '#fdd700',            // Античное золото (сохранили «небесную» идею, но дали контраст)
  plant: '#399c00',               // Насыщенный лесной зелёный
  undead: '#0bac7b',              // Тёмный мертвенно-бирюзовый
  vermin: '#693240',              // Тёмный хитиново-бордовый
};

export const TERRAIN_LABELS: Record<MonsterTerrain, string> = {
  desert: 'Местность: Пустыня',
  forest: 'Местность: Лес / Джунгли',
  hill: 'Местность: Холмы',
  mountain: 'Местность: Горы',
  plain: 'Местность: Равнины',
  ruins: 'Местность: Руины / Подземелья',
  sky: 'Местность: Небо',
  swamp: 'Местность: Болота',
  underground: 'Местность: Подземье',
  urban: 'Местность: Город',
  water: 'Местность: Вода',
};

export const CLIMATE_LABELS: Record<MonsterClimate, string> = {
  cold: 'Климат: Холодный',
  extraplanar: 'Климат: Внеплановый',
  temperate: 'Климат: Умеренный',
  tropical: 'Климат: Тропический',
};

function buildIcon(
  key: string | undefined,
  labels: Record<string, string>
): BestiaryIcon | null {
  if (!key) return null;

  const normalized = key.trim().toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(labels, normalized)) {
    return null;
  }

  return {
    src: `${BASE_PATH}/${normalized}${EXT}`,
    label: labels[normalized],
  };
}

function toArray<T>(value?: T | T[]): T[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

/**
 * Принимает строго типизированные ключи типа, местности и климата монстра
 * и возвращает готовый массив иконок без дубликатов.
 */
export function getMonsterIcons(
  type?: string,
  terrain?: string | string[],
  climate?: string | string[]
): BestiaryIcon[] {
  const result: BestiaryIcon[] = [];
  const seen = new Set<string>();

  const pushUnique = (icon: BestiaryIcon | null) => {
    if (icon && !seen.has(icon.src)) {
      seen.add(icon.src);
      result.push(icon);
    }
  };

  pushUnique(buildIcon(type, TYPE_LABELS));

  for (const t of toArray(terrain)) {
    pushUnique(buildIcon(t, TERRAIN_LABELS));
  }

  for (const c of toArray(climate)) {
    pushUnique(buildIcon(c, CLIMATE_LABELS));
  }

  return result;
}

export function getMonsterTypeName(type?: string): string {
  if (!type) return '';

  const normalized = type.trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(TYPE_NAMES, normalized)) {
    return TYPE_NAMES[normalized as MonsterType];
  }

  return type;
}

export function getMonsterTypeColor(type?: string): string {
  if (!type) return DEFAULT_TYPE_COLOR;

  const normalized = type.trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(TYPE_COLORS, normalized)) {
    return TYPE_COLORS[normalized as MonsterType];
  }

  return DEFAULT_TYPE_COLOR;
}

// =====================================================
// STARFINDER 1e (роли существ)
// =====================================================

export type SfMonsterRole = 'combatant' | 'expert' | 'spellcaster';

const SF_BASE_PATH = '/icons/bestiary/sf1e';

export const SF_ROLE_LABELS: Record<SfMonsterRole, string> = {
  combatant:
    'Боец — лучше всего подходит для физического боя (в ближнем бою, на дистанции или и там, и там).',
  expert:
    'Специалист — наиболее эффективен в использовании различных навыков.',
  spellcaster:
    'Заклинатель — в первую очередь полагается на заклинания или псевдозаклинания.',
};

const SF_ROLE_ALIASES: Record<string, SfMonsterRole> = {
  combatant: 'combatant',
  боец: 'combatant',
  expert: 'expert',
  специалист: 'expert',
  spellcaster: 'spellcaster',
  заклинатель: 'spellcaster',
};

export function getSfMonsterRoleIcon(role?: string): BestiaryIcon | null {
  if (!role) return null;

  const key = SF_ROLE_ALIASES[role.trim().toLowerCase()];
  if (!key) return null;

  return {
    src: `${SF_BASE_PATH}/${key}${EXT}`,
    label: SF_ROLE_LABELS[key],
  };
}

const SF_TYPES_BASE_PATH = '/icons/bestiary/sf1e/types';

// Обратный словарь: русское название -> ключ файла
const TYPE_NAME_TO_KEY: Record<string, MonsterType> = Object.fromEntries(
  (Object.entries(TYPE_NAMES) as [MonsterType, string][]).map(([key, name]) => [
    name.toLowerCase(),
    key,
  ])
) as Record<string, MonsterType>;

export function getSfMonsterTypeIcon(type?: string): string | null {
  if (!type) return null;
  const normalized = type.trim().toLowerCase();

  if (Object.prototype.hasOwnProperty.call(TYPE_NAMES, normalized)) {
    return `${SF_TYPES_BASE_PATH}/${normalized}.svg`;
  }

  const keyFromRu = TYPE_NAME_TO_KEY[normalized];
  if (keyFromRu) {
    return `${SF_TYPES_BASE_PATH}/${keyFromRu}.svg`;
  }

  return null;
}