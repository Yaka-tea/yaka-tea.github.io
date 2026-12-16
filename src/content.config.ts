import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Значение характеристики: число, строка (например, "—") или null (для конструктов/нежити)
const abilityScore = z.union([z.number(), z.string()]).nullable();

// 1. ЗАКЛИНАНИЯ (уже готово)
const spells = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pf1e/spells" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string(),
    school: z.enum([
      'Ограждение', 'Вызов', 'Прорицание', 'Очарование',
      'Воплощение', 'Иллюзия', 'Некромантия', 'Преобразование', 'Универсальная'
    ]),
    subschool: z.string().optional(),
    descriptors: z.array(z.string()).default([]),
    levels: z.record(z.string(), z.number()),
    castingTime: z.string(),
    components: z.object({
      v: z.boolean().default(false),
      s: z.boolean().default(false),
      m: z.union([z.boolean(), z.string()]).default(false),
      f: z.union([z.boolean(), z.string()]).default(false),
      df: z.boolean().default(false),
    }),
    range: z.string(),
    targetOrArea: z.string(),
    duration: z.string(),
    dismissible: z.boolean().default(false),
    savingThrow: z.object({
      type: z.enum(['Стойкость', 'Реакция', 'Воля', 'Нет', 'Особое']),
      effect: z.string().optional(),
    }),
    spellResistance: z.boolean(),
    spellResistanceNote: z.string().optional(),
    source: z.string().default('Основная книга правил'),
  }),
});

// 2. ЧЕРТЫ
const feats = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pf1e/feats" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string(),
    // Массив, потому что черта в PF1e может быть одновременно ["Боевая", "Командная"]
    types: z.array(z.string()).default(['Общая']),
    prerequisites: z.string().optional(), // Требования (например, "Сил 13, ББА +1")
    shortDescription: z.string().optional(), // Короткая строка для таблицы-хаба
    source: z.string().default('Основная книга правил'),
  }),
});

// 3. КЛАССЫ
const classes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pf1e/classes" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    description: z.string().optional(), // Текст описания для карточки в списке
    image: z.string().optional(),       // Например: "/images/classes/fighter.webp"
    source: z.string().default('Основная книга правил'),
  }),
});

// 4. АРХЕТИПЫ
const archetypes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pf1e/archetypes" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string(),
    parentClass: z.string(), // Для какого класса архетип (например, "Воин", "Бард")
    replacedFeatures: z.array(z.string()).default([]), // Какие умения заменяет
    source: z.string().default('Основная книга правил'),
  }),
});

// 5. ПРЕСТИЖ-КЛАССЫ
const prestigeClasses = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pf1e/prestige-classes" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string(),
    hitDie: z.enum(['d6', 'd8', 'd10', 'd12']),
    bab: z.enum(['Полный', 'Средний', 'Низкий']),
    goodSaves: z.array(z.enum(['Стойкость', 'Реакция', 'Воля'])).default([]),
    skillRanks: z.number(),
    prerequisites: z.string().optional(),
    source: z.string().default('Основная книга правил'),
  }),
});

// 6. РАСЫ
const races = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pf1e/races" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string(),
    size: z.enum(['Крошечный', 'Маленький', 'Средний', 'Большой']).default('Средний'),
    speed: z.number().default(30), // Базовая скорость в футах
    abilityModifiers: z.string(), // Например: "+2 Лов, +2 Инт, -2 Вын"
    rp: z.number().optional(), // Очки расы (Race Points)
    image: z.string().optional(), // Путь к картинке, например "/images/races/elf.webp"
    source: z.string().default('Основная книга правил'),
  }),
});

// 7. БЕСТИАРИЙ
const bestiary = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pf1e/bestiary" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    cr: z.union([z.number(), z.string()]),
    alignment: z.string().optional(),
    size: z.string().optional(),
    type: z.string(),
    terrain: z.union([z.string(), z.array(z.string())]).optional(),
    climate: z.union([z.string(), z.array(z.string())]).optional(),
    hp: z.number().optional(),
    ac: z.number().optional(),
    // 6 характеристик для красивой плашки (как на dnd.su)
    abilities: z.object({
      str: abilityScore,
      dex: abilityScore,
      con: abilityScore,
      int: abilityScore,
      wis: abilityScore,
      cha: abilityScore,
    }).optional(),
    image: z.string().optional(),
    source: z.string().default('Бестиарий'),
  }),
});

// 8. СНАРЯЖЕНИЕ
const equipment = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pf1e/equipment" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string(),
    category: z.enum(['Оружие', 'Доспехи и щиты', 'Снаряжение', 'Алхимия', 'Магические предметы', 'Услуги']),
    cost: z.string().optional(),   // Например: "15 зм"
    weight: z.string().optional(), // Например: "4 фнт."
    source: z.string().default('Основная книга правил'),
  }),
});

// 9. ПРАВИЛА
const rules = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pf1e/rules" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    category: z.enum(['Бой', 'Магия', 'Навыки', 'Исследование', 'Создание персонажа', 'Общее']).default('Общее'),
    source: z.string().default('Основная книга правил'),
  }),
});

// =====================================================
// STARFINDER 1e
// =====================================================

const sfSpells = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/spells" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    school: z.enum([
      'Ограждение', 'Вызов', 'Прорицание', 'Очарование',
      'Воплощение', 'Иллюзия', 'Некромантия', 'Преобразование', 'Универсальная'
    ]),
    descriptors: z.array(z.string()).default([]),
    levels: z.record(z.string(), z.union([z.number(), z.string()])), // Например: { "Мистик": 1, "Техномант": 1 }
    castingTime: z.string(),
    range: z.string(),
    targetOrArea: z.string(),
    duration: z.string(),
    dismissible: z.boolean().default(false),
    savingThrow: z.object({
      type: z.enum(['Стойкость', 'Реакция', 'Воля', 'Нет', 'Особое']),
      effect: z.string().optional(),
    }),
    spellResistance: z.boolean(),
    source: z.string().default('Основная книга правил'),
  }),
});

const sfFeats = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/feats" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    combat: z.boolean().default(false), // В SF1e черты делятся на Боевые и Общие
    prerequisites: z.string().optional(),
    shortDescription: z.string().optional(),
    source: z.string().default('Основная книга правил'),
  }),
});


// 1. Новая коллекция для ВСЕХ опций всех классов (импровизации, трюки, откровения и т.д.)
const sfClassOptions = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/class-options" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    // Ключ, по которому опция привязывается к классу (как TARGET_TYPE в Obsidian)
    type: z.string(), 
    // Требуемый уровень (число). Если требования нет — просто не пишем поле в .md
    reqLevel: z.number().optional(),
    source: z.string().default('Основная книга правил'),
  }),
});

// 2. Обновляем существующую коллекцию sfClasses
const sfClasses = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/sf1e/classes" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    source: z.string().default('Основная книга правил'),
  }),
});

const sfThemes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/themes" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    abilityBonus: z.string().optional(), // Например: "+1 Лов" или "+1 любая"
    description: z.string().optional(),
    image: z.string().optional(),
    source: z.string().default('Основная книга правил'),
  }),
});

const sfArchetypes = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/sf1e/archetypes" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    description: z.string().optional(), // Краткая выжимка для списка/карточки
    image: z.string().optional(),       // Путь к арту, например: "/images/sf1e/archetypes/star-farer.webp"
    // В SF1e архетипы по умолчанию подходят всем классам, но некоторые требуют конкретных условий
    prerequisites: z.string().optional(), 
    source: z.string().default('Основная книга правил'),
  }),
});

const sfRaces = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/races" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    abilityModifiers: z.string(), // Например: "+2 Лов, +2 Инт, -2 Хар"
    hp: z.number().optional(),    // Расовые ПЗ в Starfinder
    size: z.string().default('Средний'),
    image: z.string().optional(),
    source: z.string().default('Основная книга правил'),
  }),
});

const sfBestiary = defineCollection({
loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/bestiary/creatures" }),
    schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    cr: z.union([z.number(), z.string()]),
    alignment: z.string().optional(),
    size: z.string().optional(),
    type: z.string(),
    subtype: z.string().optional(),
    role: z.string().optional(), // "Боец", "Эксперт", "Заклинатель" (или combatant / expert / spellcaster)
    hp: z.number().optional(),  // ПЗ
    rp: z.number().optional(),  // ПР (Пункты Решимости)
    eac: z.number().optional(), // ЭКД
    kac: z.number().optional(), // ККД
    abilities: z.object({
      str: abilityScore,
      dex: abilityScore,
      con: abilityScore,
      int: abilityScore,
      wis: abilityScore,
      cha: abilityScore,
    }).optional(),
    image: z.string().optional(),
    source: z.string().default('Архив пришельцев'),
  }),
});

const sfGrafts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/bestiary/grafts' }),
    schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    graftType: z.enum([
      'Тип существа',
      'Подтип существа',
      'Классовый шаблон',
      'Шаблон-темплейт',
      'Шаблон среды обитания',
    ]),
    // Для классовых шаблонов ("Боец", "Специалист", "Заклинатель")
    requiredArray: z.string().optional(),
    // Для темплейтов с требованием ПО (например, "ПО 4+")
    reqCr: z.string().optional(),
    // Краткие корректировки для таблицы (например, "+2 к Реакции")
    adjustments: z.string().optional(),
    // Краткая выжимка особенностей для таблицы-хаба
    shortDescription: z.string().optional(),
    source: z.string().default('Alien Archive'),
  }),
});

const sfCreatureRules = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/bestiary/universal-rules' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    // Тип способности: "ЭС", "СС", "ЗС", "ЭС или СС", "ЭС, ЗС или СС"
    abilityType: z.string().default('ЭС'),
    // Раздел статблока для логического разделения в хабе
    category: z.enum([
      'Атакующие способности',
      'Защитные способности',
      'Чувства',
      'Иммунитеты и сопротивления',
      'Слабости',
      'Прочие способности',
    ]).default('Прочие способности'),
    // Строка "Формат" из книги (пример записи в статблоке)
    format: z.string().optional(),
    // Строка "Рекомендации" для ведущего (Guidelines)
    guidelines: z.string().optional(),
    // Краткое описание для таблицы-хаба
    shortDescription: z.string().optional(),
    source: z.string().default('Alien Archive'),
  }),
});

const sfWeapons = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/equipment/weapons" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    group: z.enum([
      'Базовое оружие ближнего боя',
      'Продвинутое оружие ближнего боя',
      'Лёгкое стрелковое оружие',
      'Длинноствольное оружие',
      'Тяжёлое оружие',
      'Снайперское оружие',
      'Гранаты',
      'Специальное оружие',
      'Боеприпасы',
    ]),
    hands: z.enum(['Одноручное', 'Двуручное', '—']).default('Одноручное'),
    category: z.string().default('Без категории'), // Криогенное, Лазерное, Кинетическое и т.д.
    source: z.string().default('Основная книга правил'),
    // Массив конкретных моделей/тиров из твоих таблиц
    models: z.array(
      z.object({
        name: z.string(),
        level: z.union([z.number(), z.string()]).default('—'), // union нужен, т.к. у Безоружного удара уровень "-"
        price: z.union([z.number(), z.string()]).default('—'),
        damage: z.string().default('—'),
        range: z.string().default('—'),
        critical: z.string().default('—'),
        capacity: z.string().default('—'),
        usage: z.union([z.number(), z.string()]).default('—'),
        bulk: z.string().default('—'),
        special: z.string().default('—'),
      })
    ),
  }),
});

const sfSolarianCrystals = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/equipment/solarian-crystals" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    source: z.string().default('Основная книга правил'),
    models: z.array(
      z.object({
        name: z.string(),
        originalName: z.string().optional(),
        level: z.union([z.number(), z.string()]).default('—'),
        price: z.union([z.number(), z.string()]).default('—'),
        damage: z.string().default('—'),
        critical: z.string().default('—'),
        special: z.string().default('—'),
      })
    ),
  }),
});

const sfWeaponAccessories = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/equipment/weapon-accessories" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    source: z.string().default('Armory'),
    models: z.array(
      z.object({
        name: z.string(),
        originalName: z.string().optional(),
        level: z.union([z.number(), z.string()]).default('—'),
        price: z.union([z.number(), z.string()]).default('—'),
        bulk: z.union([z.number(), z.string()]).default('—'),
        capacity: z.union([z.number(), z.string()]).default('—'),
        usage: z.union([z.number(), z.string()]).default('—'),
        weaponType: z.string().default('Любое'),
      })
    ),
  }),
});

const sfFusions = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/equipment/fusions" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    level: z.number(),
    restrictions: z.string().optional(),     // Например: "Только дробящее"
    shortDescription: z.string().optional(), // Краткий эффект для таблицы-каталога
    source: z.string().default('Основная книга правил'),
  }),
});

const sfArmor = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/equipment/armor" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    group: z.enum([
      'Лёгкая броня',
      'Тяжёлая броня',
      'Силовая броня',
    ]),
    source: z.string().default('Основная книга правил'),
    models: z.array(
      z.object({
        name: z.string(),
        originalName: z.string().optional(),
        level: z.union([z.number(), z.string()]).default('—'),
        price: z.union([z.number(), z.string()]).default('—'),
        eac: z.string().default('—'),                          // Бонус ЭКБ ("+1", "+15")
        kac: z.string().default('—'),                          // Бонус ККБ ("+2", "+18")
        maxDex: z.string().default('—'),                       // Макс. бонус ЛОВ ("+5", "+0")
        acp: z.union([z.number(), z.string()]).default('—'),   // Штраф за доспехи ("-1", "—")
        speed: z.string().default('—'),                        // Изм. скорости ("-10 фт.") или базовая скорость для силовой ("30 фт.")
        upgradeSlots: z.union([z.number(), z.string()]).default(0), // Ячейки улучшений
        bulk: z.union([z.number(), z.string()]).default('—'),  // Громоздкость ("Л", 1, 2, 3)

        // Дополнительные поля только для Силовой брони (опциональны)
        strength: z.union([z.number(), z.string()]).optional(),    // Сила (например, 18)
        damage: z.string().optional(),                             // Урон (например, "1d10 Дрб")
        size: z.string().optional(),                               // Размер и досягаемость (например, "Большой (10 фт.)")
        capacity: z.union([z.number(), z.string()]).optional(),    // Ёмкость батареи
        usage: z.string().optional(),                              // Расход (например, "1/час")
        weaponSlots: z.union([z.number(), z.string()]).optional(), // Слоты оружия
        special: z.string().optional(),                            // Особые свойства (поддерживает Markdown-ссылки)
      })
    ),
  }),
});

const sfArmorUpgrades = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/equipment/armor-upgrades" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    source: z.string().default('Core Rulebook'),
    models: z.array(
      z.object({
        name: z.string(),
        originalName: z.string().optional(),
        level: z.union([z.number(), z.string()]).default('—'),
        price: z.union([z.number(), z.string()]).default('—'),
        slots: z.union([z.number(), z.string()]).default(1),
        armorType: z.string().default('Любая'), // "Любая", "Лёгкая, тяжёлая", "Тяжёлая, силовая", "Силовая"
        bulk: z.union([z.number(), z.string()]).default('—'),
        // Опциональные поля из статблоков (отображаются на [id].astro, только если заполнены)
        capacity: z.union([z.number(), z.string()]).optional(),
        usage: z.string().optional(),
        special: z.string().optional(),
      })
    ),
  }),
});

const sfAugmentations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/equipment/augmentations" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    group: z.enum([
      'Кибернетика',
      'Биотех',
      'Личные улучшения',
      'Некрографты',
      'Магитех',
      'Биомоды',
    ]),
    // Система организма по умолчанию для всей линейки (например: "Глаза", "Мозг", "Кожа")
    system: z.string().default('—'),
    // Необязательный тип для личных улучшений и особых аугментаций ("Магический", "Технологический", "Гибридный")
    itemType: z.string().optional(),
    source: z.string().default('Core Rulebook'),
    models: z.array(
      z.object({
        name: z.string(),
        originalName: z.string().optional(),
        level: z.union([z.number(), z.string()]).default('—'),
        price: z.union([z.number(), z.string()]).default('—'), // union нужен из-за "Варьируется" у адаптивных биоцепей
        // Можно переопределить систему для конкретной модели, если она отличается от базовой
        system: z.string().optional(),
        // Для Личных улучшений ("+2", "+4", "+6")
        ability: z.string().optional(),
        special: z.string().optional(),
      })
    ),
  }),
});

const sfItems = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/equipment/items" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    type: z.enum([
      'Технологический',
      'Магический',
      'Гибридный',
      'Обычный',
    ]).default('Технологический'),
    source: z.string().default('Core Rulebook'),
    models: z.array(
      z.object({
        name: z.string(),
        originalName: z.string().optional(),
        level: z.union([z.number(), z.string()]).default('—'),
        price: z.union([z.number(), z.string()]).default('—'),
        hands: z.union([z.number(), z.string()]).default('—'),
        bulk: z.union([z.number(), z.string()]).default('—'),
        capacity: z.union([z.number(), z.string()]).default('—'),
        usage: z.union([z.number(), z.string()]).default('—'),
        special: z.string().optional(),
      })
    ),
  }),
});

const sfVehicles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/sf1e/equipment/vehicles" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    level: z.number(),
    price: z.union([z.number(), z.string()]).default('—'),
    size: z.string(),                                    // "Средний", "Большой", "Огромный"
    dimensions: z.string().optional(),                   // "10 фт. × 10 фт. × 5 фт."
    type: z.string(),                                    // "Наземный", "Водный", "Наземный и воздушный" и т.д.
    speed: z.string(),                                   // "25 фт., полная 650 фт., 75 миль/ч (земля и полёт)"
    eac: z.number(),
    kac: z.number(),
    cover: z.string().default('Нет'),                    // "Нет", "Частичное", "Укрытие", "Улучшенное", "Полное"
    hp: z.string(),                                      // "50 (25)"
    hardness: z.number(),
    collision: z.string(),                               // "5к6 Дрб (СЛ 13)"
    attack: z.string().optional(),                       // "Автоотключатель (3к8 Эл)"
    modifiers: z.string(),                               // "+2 Пилотирование, -2 атака (-4 на полной скорости)"
    systems: z.string().optional(),                      // "Автопилот (Пилотирование +13), планетарный коммуникатор"
    passengers: z.union([z.number(), z.string()]).default(0),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfAfflictions = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/sf1e/equipment/afflictions' }),
    schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    type: z.enum(['Проклятие', 'Болезнь', 'Яд', 'Наркотик']),
    vector: z.string().optional(),       // "Контактный", "Раневой", "Пищевой или вдыхаемый"
    save: z.string().default('—'),       // "Стойкость СЛ 17", "Воля СЛ 20", "См. препарат"
    dc: z.number().optional(),           // Необязательно: парсится из save автоматически, нужно только для нестандартных строк
    track: z.string().optional(),        // "Физическая", "Выносливость (особая)", "Ловкость и Мудрость"
    onset: z.string().optional(),        // "1 минута", "10 минут"
    frequency: z.string().optional(),    // "1/день", "1/раунд (6 раундов)"
    addiction: z.string().optional(),    // Только для наркотиков: "Воля СЛ 18 (ментальная и физическая)"
    cure: z.string().optional(),         // "2 последовательных испытания", "1 испытание"
    shortEffect: z.string().optional(),  // Краткий эффект для таблицы (для проклятий и наркотиков)
    source: z.string().default('Core Rulebook'),
  }),
});

const sfStarships = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/ships' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    tier: z.union([z.number(), z.string()]),       // 5 или "1/2", "1/4"
    size: z.string(),                              // "Крошечный", "Средний" и т.д.
    frame: z.string(),                             // Можно писать как "Перехватчик", так и "[Перехватчик](/sf1e/starships/frames/interceptor)"
    image: z.string().optional(),                  // Например: "/images/sf1e/starships/necroglider.webp"
    speed: z.union([z.number(), z.string()]),
    maneuverability: z.string(),
    drift: z.union([z.number(), z.string()]).optional(),
    ac: z.union([z.number(), z.string()]),
    tl: z.union([z.number(), z.string()]),
    hp: z.union([z.number(), z.string()]),
    dt: z.union([z.number(), z.string()]).default('—'),
    ct: z.union([z.number(), z.string()]),
    shields: z.string().optional(),
    attacks: z
      .object({
        forward: z.string().optional(),
        port: z.string().optional(),
        starboard: z.string().optional(),
        aft: z.string().optional(),
        turret: z.string().optional(),
      })
      .optional(),
    powerCore: z.string().default('—'),
    driftEngine: z.string().default('нет'),
    systems: z.string().optional(),
    expansionBays: z.string().default('нет'),
    modifiers: z.string().optional(),
    complement: z.union([z.number(), z.string()]).optional(),
    specialAbilities: z.string().optional(),
    crew: z
      .array(
        z.object({
          role: z.string(),
          skills: z.string(),
        })
      )
      .optional(),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfPowerCores = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sf1e/starships/power-cores' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    sizes: z.array(z.string()),      // ['Крошечный', 'Маленький']
    sizeLabel: z.string(),           // 'К, М'
    pcu: z.number(),                 // ЕЭ
    cost: z.number(),                // ОП
    source: z.string().default('Core Rulebook'),
  }),
});

const sfThrusters = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/thrusters' }),
  schema: z.object({
    title: z.string(),               // 'T6'
    originalTitle: z.string().optional(),
    size: z.string(),                // 'Крошечный'
    sizeShort: z.string().optional(), // 'К'
    speed: z.number(),               // Скорость в гексах
    pilotingMod: z.string(),         // '+1', '+0', '−1'
    pcu: z.number(),                 // ЕЭ
    cost: z.number(),                // ОП
    source: z.string().default('Core Rulebook'),
  }),
});

const sfDriftEngines = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/drift-engines' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    rating: z.number(),                       // Рейтинг Дрейфа (1–5)
    minPcu: z.number(),                       // Мин. ЕЭ
    maxSize: z.string().nullable().optional(), // 'Огромный' или null (без ограничений)
    costMultiplier: z.number(),               // Множитель ОП (× кат. размера)
    source: z.string().default('Core Rulebook'),
  }),
});

const sfExpansionBays = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/expansion-bays' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    bays: z.union([z.number(), z.string()]).default(1),
    pcu: z.number().default(0),
    cost: z.number().default(0),
    minSize: z.string().nullable().optional(),
    shortDesc: z.string(),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfStarshipFrames = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/frames' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    size: z.string(),
    maneuverability: z.string(),
    pilotingMod: z.string(),
    turn: z.number(),
    hp: z.number(),
    hpIncrement: z.number(),
    dt: z.number().nullable().optional(),
    ct: z.number(),
    expansionBays: z.number().default(0),
    expansionNote: z.string().optional(),
    minCrew: z.number(),
    maxCrew: z.number(),
    cost: z.number(),
    mounts: z.object({
      forward: z.string().optional(),
      port: z.string().optional(),
      starboard: z.string().optional(),
      aft: z.string().optional(),
      turret: z.string().optional(),
    }).default({}),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfStarshipSecurity = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/security' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    costText: z.string(),
    costMultiplier: z.number().optional(),
    maxSize: z.string().nullable().optional(),
    shortDesc: z.string(),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfCrewQuarters = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/crew-quarters' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    cost: z.number().default(0),
    shortDesc: z.string(),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfStarshipArmor = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/armor' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    acBonus: z.string(),
    special: z.string().default('—'),
    costMultiplier: z.number(),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfStarshipShields = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/shields' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    totalSp: z.number(),
    regen: z.string(),
    pcu: z.number(),
    cost: z.number(),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfStarshipOtherSystems = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/other-systems' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    pcu: z.union([z.number(), z.string()]),
    cost: z.union([z.number(), z.string()]),
    shortDesc: z.string().optional(),
    source: z.string().default('Pact Worlds'),
  }),
});

const sfStarshipCountermeasures = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/countermeasures' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    tlBonus: z.string(),
    pcu: z.number(),
    cost: z.number(),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfStarshipComputers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/computers' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    bonus: z.string(),
    nodes: z.number(),
    pcu: z.number(),
    cost: z.number(),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfStarshipSensors = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/sensors' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    range: z.string(),
    modifier: z.string(),
    cost: z.number(),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfStarshipWeapons = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/sf1e/starships/weapons' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    weaponClass: z.string(),
    type: z.enum(['Прямой наводки', 'Самонаводящееся']),
    range: z.string(),
    speed: z.number().nullable().optional(),
    damage: z.string(),
    pcu: z.number(),
    cost: z.number(),
    special: z.string().default('—'),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfNews = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/sf1e/news" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(), 
  }),
});

const sfRules = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/sf1e/rules" }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    category: z.string().default('Общие правила'),
    order: z.number().default(999),
    source: z.string().default('Core Rulebook'),
  }),
});

const sfGlossary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sf1e/glossary' }),
  schema: z.object({
    title: z.string(),
    originalTitle: z.string().optional(),
    group: z.string().default('Общие термины'),
  }),
});

// Регистрируем все коллекции в Astro
export const collections = {
  // Pathfinder 1e
  spells,
  feats,
  classes,
  archetypes,
  prestigeClasses,
  races,
  bestiary,
  equipment,
  rules,
  // Starfinder 1e
  sfSpells,
  sfFeats,
  sfClassOptions,
  sfClasses,
  sfThemes,
  sfArchetypes,
  sfRaces,
  sfBestiary,
  sfGrafts,
  sfCreatureRules,
  sfWeapons,
  sfStarships,
  sfSolarianCrystals,
  sfWeaponAccessories,
  sfFusions,
  sfArmor,
  sfArmorUpgrades,
  sfAugmentations,
  sfItems,
  sfRules,
  sfNews,
  sfGlossary,
  sfVehicles,
  sfAfflictions,
  sfPowerCores,
  sfThrusters,
  sfDriftEngines,
  sfExpansionBays,
  sfStarshipFrames,
  sfStarshipSecurity,
  sfCrewQuarters,
  sfStarshipArmor,
  sfStarshipShields,
  sfStarshipCountermeasures,
  sfStarshipComputers,
  sfStarshipSensors,
  sfStarshipWeapons,
  sfStarshipOtherSystems,
};