export interface SchoolInfo {
  key: string;    // Английский ключ для data-school и имени файла иконки
  label: string;  // Русское название для отображения пользователю
}

// Основной список школ (отсортирован по русскому алфавиту для фильтров и легенды)
export const ALL_SCHOOLS: SchoolInfo[] = [
  { key: 'evocation',     label: 'Воплощение' },
  { key: 'conjuration',   label: 'Вызов' },
  { key: 'illusion',      label: 'Иллюзия' },
  { key: 'necromancy',    label: 'Некромантия' },
  { key: 'abjuration',    label: 'Ограждение' },
  { key: 'enchantment',   label: 'Очарование' },
  { key: 'transmutation', label: 'Преобразование' },
  { key: 'divination',    label: 'Прорицание' },
  { key: 'universal',     label: 'Универсальная' },
];

// Таблица соответствий в нижнем регистре: понимает и английский YAML, и русский фоллбэк
const SCHOOL_LOOKUP: Record<string, SchoolInfo> = {};
for (const item of ALL_SCHOOLS) {
  SCHOOL_LOOKUP[item.key] = item;
  SCHOOL_LOOKUP[item.label.toLowerCase()] = item;
}

/**
 * Приводит любое значение поля school из YAML (например, "Evocation", "evocation" или "Воплощение")
 * к единому объекту { key, label }.
 */
export function normalizeSchool(raw: string): SchoolInfo {
  const normalized = (raw ?? '').trim().toLowerCase();
  return SCHOOL_LOOKUP[normalized] ?? { key: normalized, label: raw };
}