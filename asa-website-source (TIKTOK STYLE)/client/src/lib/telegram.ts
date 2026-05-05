/**
 * Telegram URL utilities for pre-filled messages
 */

export const getTelegramUrl = (message: string): string => {
  const encoded = encodeURIComponent(message);
  return `https://t.me/Vivan_saikyo?text=${encoded}`;
};

export const getTelegramVIPUrl = (): string => {
  const message = 'အက်မင် VIP ဝင်ချင်လို့ပါဗျ။❤️';
  return getTelegramUrl(message);
};

export const getTelegramPremiumUrl = (): string => {
  const message = 'အက်မင် PREMIUM ဝင်ချင်လို့ပါဗျ။❤️';
  return getTelegramUrl(message);
};

export const getTelegramBasicUrl = (seriesName: string): string => {
  const message = `အက်မင် ဒီ ${seriesName} လေး ဝင်ချင်လို့ပါဗျ❤️`;
  return getTelegramUrl(message);
};
