export const site = {
  name: 'Tchombé Shop Import',
  short: 'TSI',
  whatsappNumber: '237688179712',
  whatsappDisplay: '+237 688 179 712',
  location: 'Yaoundé, Cameroun',
};

export function waLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatFcfa(amount: number): string {
  return new Intl.NumberFormat('fr-CM', {
    style: 'currency',
    currency: 'XAF',
    maximumFractionDigits: 0,
  }).format(amount);
}
