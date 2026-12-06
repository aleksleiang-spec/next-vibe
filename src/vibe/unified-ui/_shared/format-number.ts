/** Localize a JS number without rounding any of its stored significant digits. */
export function exactNumberFormat(
  locale: string,
  options?: Intl.NumberFormatOptions,
): Intl.NumberFormat {
  return new Intl.NumberFormat(locale, {
    ...options,
    maximumSignificantDigits: 21,
  });
}
