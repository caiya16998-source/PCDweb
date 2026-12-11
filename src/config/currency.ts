export type CurrencyCode = 'USD' | 'EUR' | 'JPY' | 'KRW' | 'IDR' | 'SGD';

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  regionLabel: string;
}

export const CURRENCIES: CurrencyOption[] = [
  { code: 'USD', symbol: '$', regionLabel: 'US & Global Default' },
  { code: 'EUR', symbol: '€', regionLabel: 'Europe' },
  { code: 'JPY', symbol: '¥', regionLabel: 'Japan' },
  { code: 'KRW', symbol: '₩', regionLabel: 'South Korea' },
  { code: 'IDR', symbol: 'Rp', regionLabel: 'Indonesia' },
  { code: 'SGD', symbol: 'S$', regionLabel: 'Singapore / SEA' },
];

export const DEFAULT_CURRENCY: CurrencyCode = 'USD';

/**
 * Recommends a reference currency based on visitor timezone / browser locale
 * without altering the selected website language.
 */
export function detectRecommendedCurrency(): CurrencyCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const lang = (navigator.language || '').toLowerCase();

    if (tz.includes('Tokyo') || lang.startsWith('ja')) return 'JPY';
    if (tz.includes('Seoul') || lang.startsWith('ko')) return 'KRW';
    if (tz.includes('Jakarta') || tz.includes('Makassar') || tz.includes('Jayapura') || lang.startsWith('id')) {
      return 'IDR';
    }
    if (tz.includes('Singapore') || lang === 'en-sg') return 'SGD';
    if (
      tz.startsWith('Europe/') ||
      ['de', 'fr', 'es', 'it', 'nl', 'pl', 'sv', 'fi', 'pt'].some((p) => lang.startsWith(p))
    ) {
      return 'EUR';
    }
  } catch {
    // Fallback to default USD
  }
  return DEFAULT_CURRENCY;
}
