export interface Size {
  title: string;
  originalTitle: string;
  description: string;
}

// Словарь: ключ — это ID из ссылки (/sizes/fine), значение — данные для тултипа
export const sizes: Record<string, Size> = {
  fine: {
    title: "Мельчайший",
    originalTitle: "Fine",
    description: "Мельчайшее существо занимает 1/2 фута.",
  },
  diminutive: {
    title: "Миниатюрный",
    originalTitle: "Diminutive",
    description: "Миниатюрное существо занимает 1 фут.",
  },
  tiny: {
    title: "Крошечный",
    originalTitle: "Tiny",
    description: "Крошечное существо занимает 2-1/2 фута.",
  },
  small: {
    title: "Маленький",
    originalTitle: "Small",
    description: "Маленькое существо занимает 5 футов.",
  },
  medium: {
    title: "Средний",
    originalTitle: "Medium",
    description: "Среднее существо занимает 5 футов.",
  },
  large: {
    title: "Большой",
    originalTitle: "Large",
    description: "Большое существо занимает 10 футов.",
  },
  huge: {
    title: "Огромный",
    originalTitle: "Huge",
    description: "Огромное существо занимает 15 футов.",
  },
  gargantuan: {
    title: "Гигантский",
    originalTitle: "Gargantuan",
    description: "Гигантское существо занимает 20 футов.",
  },
  colossal: {
    title: "Колоссальный",
    originalTitle: "Colossal",
    description: "Колоссальное существо занимает 30 футов.",
  },
};
