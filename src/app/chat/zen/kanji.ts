const DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九']

/** 0–99 as Chinese numerals, e.g. 24 → 二十四. */
export function toKanji(n: number): string {
  if (n < 10) return DIGITS[n]
  const tens = Math.floor(n / 10)
  const ones = n % 10
  return `${tens === 1 ? '' : DIGITS[tens]}十${ones === 0 ? '' : DIGITS[ones]}`
}

/** Elapsed time for the vertical label, e.g. 134 → 二小時十四分. */
export function studyTimeLabel(totalMinutes: number): string {
  const hours = Math.min(99, Math.floor(totalMinutes / 60))
  const minutes = totalMinutes % 60
  if (hours === 0) return minutes === 0 ? '剛剛開始' : `${toKanji(minutes)}分鐘`
  const hourLabel = `${hours === 2 ? '兩' : toKanji(hours)}小時`
  return minutes === 0 ? hourLabel : `${hourLabel}${toKanji(minutes)}分`
}
