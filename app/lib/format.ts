const numberFormat = new Intl.NumberFormat('ru-RU');

/** 1990 → «1 990» (как в исходной странице) */
export function formatPrice(value: number): string {
  return numberFormat.format(value);
}
