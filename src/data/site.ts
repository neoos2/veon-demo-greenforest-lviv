// Facts from veon/client.json only (C-B005, C-B007, C-B008, C-B011, C-B013, C-001, company.contacts, socials).
export const contacts = {
  phone: { href: "tel:+380931702500", label: "+380 93 170 25 00" },
  viber: { href: "viber://chat?number=%2B380678999524", label: "+380 67 899 95 24" },
  telegram: { href: "https://t.me/GreenForest_friend_bot", label: "@GreenForest_friend_bot" },
  email: { href: "mailto:friends.greenforest@gmail.com", label: "friends.greenforest@gmail.com" },
  network: { href: "tel:+380800750167", label: "0 800 750 167" },
  addressShort: "вул. Театральна, 6, оф. 3",
  addressFull: "79006, Львів, вул. Театральна, 6, оф. 3",
  map: "https://www.google.com/maps/search/?api=1&query=%D0%B2%D1%83%D0%BB.%20%D0%A2%D0%B5%D0%B0%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%2C%206%2C%20%D0%9B%D1%8C%D0%B2%D1%96%D0%B2%2C%2079006",
} as const;

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/greenforest.english/" },
  { name: "Facebook", href: "https://www.facebook.com/GreenForestSchool" },
  { name: "TikTok", href: "https://www.tiktok.com/@greenforest.english" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UC3iggK1DN7M3u5xpFDigpmw" },
] as const;

export interface Course {
  id: string;
  name: string;
  note?: string;
  perWeek: number; // minutes per week (C-001)
  perWeekLabel: string;
  lessons: number; // lessons per week
  lessonLabel: string;
  term: string;
  total: string;
  schedules: string;
  price: string;
  priceNext: string;
  priceValue: number;
}

export const courses: Course[] = [
  { id: "standard", name: "Standard", perWeek: 270, perWeekLabel: "4 год 30 хв", lessons: 3, lessonLabel: "3 уроки по 1 год 30 хв", term: "4 місяці = 1 рівень", total: "50 уроків", schedules: "15+ графіків", price: "15 500 грн", priceNext: "16 500 грн", priceValue: 15500 },
  { id: "intensive", name: "Intensive", perWeek: 440, perWeekLabel: "7 год 20 хв", lessons: 4, lessonLabel: "4 уроки по 1 год 50 хв", term: "9 тижнів = 1 рівень", total: "36 уроків", schedules: "5 графіків", price: "15 500 грн", priceNext: "16 500 грн", priceValue: 15500 },
  { id: "light", name: "Light", perWeek: 120, perWeekLabel: "2 год", lessons: 2, lessonLabel: "2 уроки по 1 год", term: "4 місяці = 1 курс", total: "36 уроків", schedules: "7 графіків", price: "8 500 грн", priceNext: "9 500 грн", priceValue: 8500 },
  { id: "ielts", name: "IELTS", note: "для рівня B2 і вище", perWeek: 440, perWeekLabel: "7 год 20 хв", lessons: 4, lessonLabel: "4 уроки по 1 год 50 хв", term: "8 тижнів = 1 курс", total: "32 уроки", schedules: "1 графік", price: "15 500 грн", priceNext: "16 500 грн", priceValue: 15500 },
];

export const MAX_WEEK = 480; // axis 0–8 h
export const FUTURE = "Розділ у розробці";
