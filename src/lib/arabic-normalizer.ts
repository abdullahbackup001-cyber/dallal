/**
 * Arabic text normalizer for fuzzy search matching.
 * Handles diacritics, alef variants, taa marbuta, yaa, and mixed Arabic/English.
 */

// Remove tashkeel (diacritics/harakat)
const TASHKEEL_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/g

// Alef variants → ا
const ALEF_REGEX = /[\u0622\u0623\u0625\u0671]/g

// Taa marbuta → ه
const TAA_MARBUTA_REGEX = /\u0629/g

// Final/isolated yaa → ي
const YAA_REGEX = /\u0649/g

// Waw with hamza → و
const WAW_HAMZA_REGEX = /\u0624/g

// Yaa with hamza → ي
const YAA_HAMZA_REGEX = /\u0626/g

// Hamza above/below alef
const HAMZA_REGEX = /[\u0621]/g

export function normalizeArabic(text: string): string {
  if (!text) return ''
  return text
    .toLowerCase()
    .replace(TASHKEEL_REGEX, '')
    .replace(ALEF_REGEX, 'ا')
    .replace(TAA_MARBUTA_REGEX, 'ه')
    .replace(YAA_REGEX, 'ي')
    .replace(WAW_HAMZA_REGEX, 'و')
    .replace(YAA_HAMZA_REGEX, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
}

export function tokenize(text: string): string[] {
  const normalized = normalizeArabic(text)
  return normalized
    .split(/[\s\-_,،/|]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2)
}

/** Detect if text is primarily Arabic */
export function isArabic(text: string): boolean {
  const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length
  return arabicChars > text.length * 0.3
}

/** Format price in Arabic numerals with commas */
export function formatPriceAr(price: number): string {
  return price.toLocaleString('ar-SA', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
}

/** Relative time label in Arabic */
export function relativeTimeAr(isoDate: string): string {
  const then = new Date(isoDate)
  const now = new Date()
  const days = Math.floor((now.getTime() - then.getTime()) / (1000 * 60 * 60 * 24))
  if (days === 0) return 'اليوم'
  if (days === 1) return 'أمس'
  if (days < 7) return `منذ ${days} أيام`
  if (days < 30) return `منذ ${Math.floor(days / 7)} أسابيع`
  if (days < 365) return `منذ ${Math.floor(days / 30)} أشهر`
  return then.toLocaleDateString('ar-SA', { month: 'long', year: 'numeric' })
}
