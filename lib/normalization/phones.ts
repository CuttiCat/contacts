import { type CountryCode, parsePhoneNumberFromString } from "libphonenumber-js"

/**
 * Normalizes a phone number.
 *
 * On successful parse via libphonenumber-js returns E.164 format (+79001234567).
 * On failed parse — strips non-digit characters and adds "+" prefix.
 *
 * @param phone - Phone number to normalize
 * @param country - Country code for parsing (defaults to "RU")
 * @returns Normalized phone number
 * @example
 * ```typescript
 * normalizePhone("8 (900) 123-45-67") // "+79001234567"
 * normalizePhone("+7 900 123 45 67") // "+79001234567"
 * normalizePhone("123") // "+123" (fallback on failed parse)
 * ```
 */
export function normalizePhone(phone: string, country?: CountryCode): string {
  const parsed = parsePhoneNumberFromString(phone, country ?? "RU")
  return parsed?.format("E.164") ?? `+${phone.replace(/\D/g, "")}`
}
