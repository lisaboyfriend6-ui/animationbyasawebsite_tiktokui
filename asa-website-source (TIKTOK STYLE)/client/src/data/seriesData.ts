/**
 * Series Data Structure
 * Contains all animation series with metadata, pricing, and Telegram links
 */

export interface Series {
  id: string;
  name: string;
  tmdbId?: number;
  posterUrl: string;
  description: string;
  genre: string[];
  type: 'free' | 'paid' | 'bonus';
  telegramPostUrl: string;
  seasons?: number;
  year?: number;
}

export interface PricingTier {
  id: string;
  name: string;
  nameKyar: string;
  price: number;
  currency: string;
  description: string[];
  descriptionKyar: string[];
  series: string[]; // Array of series IDs
  telegramMessage: string;
  telegramMessageKyar: string;
  badge: string;
}

// Free Series
export const FREE_SERIES: Series[] = [
  {
    id: 'captain-fall',
    name: 'Captain Fall',
    description: 'A legendary captain and his quirky crew embark on epic adventures.',
    genre: ['Adventure', 'Comedy', 'Animation'],
    type: 'free',
    telegramPostUrl: 'https://t.me/animationbyasa/528',
    posterUrl: 'https://image.tmdb.org/t/p/w500/5ggbI8OGHTOs4f4tAuqcK57IcJ9.jpg',
    seasons: 1,
    year: 2023,
  },
  {
    id: 'rick-and-morty',
    name: 'Rick and Morty',
    description: 'A genius scientist and his anxious grandson go on wild sci-fi adventures.',
    genre: ['Comedy', 'Sci-Fi', 'Animation'],
    type: 'free',
    telegramPostUrl: 'https://t.me/animationbyasa/717',
    posterUrl: 'https://image.tmdb.org/t/p/w500/qKTYlMu4c1EzIJI5jf5zfAv0LTo.jpg',
    tmdbId: 60573,
    year: 2013,
  },
  {
    id: 'scooby-doo',
    name: 'Scooby Doo',
    description: 'Mystery-solving gang and their talking dog uncover supernatural secrets.',
    genre: ['Mystery', 'Comedy', 'Animation'],
    type: 'free',
    telegramPostUrl: 'https://t.me/animationbyasa/16',
    posterUrl: 'https://image.tmdb.org/t/p/w500/1Qg0vV8YvYzKCJrKnPfKfcQKVVT.jpg',
    seasons: 1,
    year: 1969,
  },
  {
    id: 'common-side-effects',
    name: 'Common Side Effects',
    description: 'Darkly comedic anthology exploring absurd and surreal scenarios.',
    genre: ['Comedy', 'Dark Comedy', 'Animation'],
    type: 'free',
    telegramPostUrl: 'https://t.me/animationbyasa/14',
    posterUrl: 'https://image.tmdb.org/t/p/w500/8GCqn3h7Pu5Ydmqr0Qs7V5vKqVm.jpg',
    seasons: 1,
    year: 2022,
  },
  {
    id: 'the-big-lez-show',
    name: 'The Big Lez Show',
    description: 'Unique Australian animated series with absurd humor and unexpected depth.',
    genre: ['Comedy', 'Surreal', 'Animation'],
    type: 'free',
    telegramPostUrl: 'https://t.me/animationbyasa/463',
    posterUrl: 'https://image.tmdb.org/t/p/w500/8ixuU9kBuHWj0ztZvCKYqZvvVlI.jpg',
    seasons: 1,
    year: 2016,
  },
  {
    id: 'primal',
    name: 'Primal',
    description: 'A prehistoric warrior and a dinosaur form an unlikely bond in a dangerous world.',
    genre: ['Action', 'Adventure', 'Animation'],
    type: 'free',
    telegramPostUrl: 'https://t.me/animationbyasa/676',
    posterUrl: 'https://image.tmdb.org/t/p/w500/qzLlnT5tJI1Zj7pSrjVFMhKJiNm.jpg',
    seasons: 2,
    year: 2019,
  },
];

// Paid Series
export const PAID_SERIES: Series[] = [
  {
    id: 'the-boondocks',
    name: 'The Boondocks',
    description: 'Sharp social commentary through the lens of an African American family.',
    genre: ['Comedy', 'Drama', 'Animation'],
    type: 'paid',
    telegramPostUrl: 'https://t.me/animationbyasa/679',
    posterUrl: 'https://image.tmdb.org/t/p/w500/1XPJhXM6yV5kJMügD9NeeDlQnS5.jpg',
    seasons: 4,
    year: 2005,
  },
  {
    id: 'scavengers-reign',
    name: 'Scavengers Reign',
    description: 'Survivors explore a mysterious alien planet with stunning visuals and creatures.',
    genre: ['Sci-Fi', 'Adventure', 'Animation'],
    type: 'paid',
    telegramPostUrl: 'https://t.me/animationbyasa/681',
    posterUrl: 'https://image.tmdb.org/t/p/w500/zKhxBCzHhHxvTZKxDLgJQxCxPWm.jpg',
    seasons: 1,
    year: 2023,
  },
  {
    id: 'over-the-garden-wall',
    name: 'Over the Garden Wall',
    description: 'Two brothers navigate a mysterious forest filled with dark magic and secrets.',
    genre: ['Fantasy', 'Mystery', 'Animation'],
    type: 'paid',
    telegramPostUrl: 'https://t.me/animationbyasa/691',
    posterUrl: 'https://image.tmdb.org/t/p/w500/2MYwJGkLJlqaKQfRuLKdWXQYqMu.jpg',
    seasons: 1,
    year: 2014,
  },
  {
    id: 'fionna-and-cake',
    name: 'Fionna and Cake',
    description: 'Gender-swapped magical adventure in a whimsical fantasy world.',
    genre: ['Fantasy', 'Adventure', 'Animation'],
    type: 'paid',
    telegramPostUrl: 'https://t.me/animationbyasa/751',
    posterUrl: 'https://image.tmdb.org/t/p/w500/8ixuU9kBuHWj0ztZvCKYqZvvVlI.jpg',
    seasons: 1,
    year: 2023,
  },
  {
    id: 'adventure-time',
    name: 'Adventure Time',
    description: 'A boy and his magical dog explore a post-apocalyptic fantasy world.',
    genre: ['Fantasy', 'Adventure', 'Animation'],
    type: 'paid',
    telegramPostUrl: 'https://t.me/animationbyasa/683',
    posterUrl: 'https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg',
    seasons: 10,
    year: 2010,
  },
  {
    id: 'smiling-friends',
    name: 'Smiling Friends',
    description: 'Two optimistic friends run a company dedicated to bringing happiness.',
    genre: ['Comedy', 'Animation'],
    type: 'paid',
    telegramPostUrl: 'https://t.me/animationbyasa/#',
    posterUrl: 'https://image.tmdb.org/t/p/w500/lJRwWAKn300ZtWTrG2hWXwc7vIH.jpg',
    seasons: 1,
    year: 2020,
  },
];

// Bonus Series (VIP only)
export const BONUS_SERIES: Series[] = [
  {
    id: 'family-guy',
    name: 'Family Guy',
    description: 'A dysfunctional family navigates life with irreverent humor.',
    genre: ['Comedy', 'Animation'],
    type: 'bonus',
    telegramPostUrl: 'https://t.me/animationbyasa/258',
    posterUrl: 'https://image.tmdb.org/t/p/w500/7G2VvG1lU8q758uwtqJ5tVMO0f5.jpg',
    seasons: 23,
    year: 1999,
  },
  {
    id: 'bojack-horseman',
    name: 'Bojack Horseman',
    description: 'A washed-up actor horse navigates Hollywood with dark comedy and depth.',
    genre: ['Comedy', 'Drama', 'Animation'],
    type: 'bonus',
    telegramPostUrl: 'https://t.me/animationbyasa/675',
    posterUrl: 'https://image.tmdb.org/t/p/w500/1DLFtS99K5kKMUc1gVG6DyGWSuJ.jpg',
    seasons: 6,
    year: 2014,
  },
];

// Pricing Tiers
export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    nameKyar: 'အခြေခံ',
    price: 6000,
    currency: 'MMK',
    description: ['Choose any 1 series', 'Lifetime access'],
    descriptionKyar: ['မည်သည့်စီးရီးမျိုးမျိုးကိုမဆို ၁ ခုရွေးချယ်နိုင်', 'အသက်တာလုံးလုံး အသုံးပြုနိုင်'],
    series: [], // User chooses one
    telegramMessage: 'I want to buy BASIC plan for {SERIES_NAME}❤️',
    telegramMessageKyar: 'အက်မင် ဒီ {SERIES_NAME} လေး ဝင်ချင်လို့ပါဗျ❤️',
    badge: '🥉',
  },
  {
    id: 'premium',
    name: 'Premium',
    nameKyar: 'ပရီမီယံ',
    price: 15000,
    currency: 'MMK',
    description: [
      'Adventure Time',
      'Fionna and Cake',
      'The Boondocks',
      'Smiling Friends',
      'Scavengers Reign',
      'Over the Garden Wall',
      'Lifetime access',
      'One-time payment',
    ],
    descriptionKyar: [
      'Adventure Time',
      'Fionna and Cake',
      'The Boondocks',
      'Smiling Friends',
      'Scavengers Reign',
      'Over the Garden Wall',
      'အသက်တာလုံးလုံး အသုံးပြုနိုင်',
      'တစ်ကြိမ် ငွေပေးချေမှုသာ',
    ],
    series: ['adventure-time', 'fionna-and-cake', 'the-boondocks', 'smiling-friends', 'scavengers-reign', 'over-the-garden-wall'],
    telegramMessage: 'I want to buy PREMIUM plan❤️',
    telegramMessageKyar: 'အက်မင် PREMIUM ဝင်ချင်လို့ပါဗျ။❤️',
    badge: '🥈',
  },
  {
    id: 'vip',
    name: 'VIP',
    nameKyar: 'ဗီআိုပီ',
    price: 25000,
    currency: 'MMK',
    description: [
      'Everything in Premium PLUS:',
      'Bojack Horseman',
      'Family Guy S23',
      'Lifetime access',
      'Priority re-uploads',
    ],
    descriptionKyar: [
      'ပရီမီယံရှိအရာအားလုံး ပါဝင်သည့်အပြင်',
      'Bojack Horseman',
      'Family Guy S23',
      'အသက်တာလုံးလုံး အသုံးပြုနိုင်',
      'အဦးစားပေးဖြင့် အဆင့်မြှင့်တင်ခြင်း',
    ],
    series: [
      'adventure-time',
      'fionna-and-cake',
      'the-boondocks',
      'smiling-friends',
      'scavengers-reign',
      'over-the-garden-wall',
      'family-guy',
      'bojack-horseman',
    ],
    telegramMessage: 'I want to buy VIP plan❤️',
    telegramMessageKyar: 'အက်မင် VIP ဝင်ချင်လို့ပါဗျ။❤️',
    badge: '🥇',
  },
];

export const ALL_SERIES = [...FREE_SERIES, ...PAID_SERIES, ...BONUS_SERIES];

export const getSeriesById = (id: string): Series | undefined => {
  return ALL_SERIES.find((s) => s.id === id);
};

export const getSeriesByType = (type: 'free' | 'paid' | 'bonus'): Series[] => {
  return ALL_SERIES.filter((s) => s.type === type);
};

export const getPricingTierById = (id: string): PricingTier | undefined => {
  return PRICING_TIERS.find((t) => t.id === id);
};
