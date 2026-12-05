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
  vermin: 'Тип: Насекомое',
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
  vermin: 'Насекомое',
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

// =====================================================
// STARFINDER 1e (роли существ)
// =====================================================

export type SfMonsterRole = 'combatant' | 'expert' | 'spellcaster';

const SF_BASE_PATH = '/icons/bestiary/sf1e';

export const SF_ROLE_LABELS: Record<SfMonsterRole, string> = {
  combatant:
    'Боец — лучше всего подходит для физического боя (в ближнем бою, на дистанции или и там, и там).',
  expert:
    'Эксперт — наиболее эффективен в использовании различных навыков.',
  spellcaster:
    'Заклинатель — в первую очередь полагается на заклинания или псевдозаклинания.',
};

const SF_ROLE_ALIASES: Record<string, SfMonsterRole> = {
  combatant: 'combatant',
  боец: 'combatant',
  expert: 'expert',
  эксперт: 'expert',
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