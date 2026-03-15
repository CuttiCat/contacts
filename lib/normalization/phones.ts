import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js"

/**
 * Нормализует номер телефона.
 *
 * При успешном парсинге через libphonenumber-js возвращает E.164 формат (+79001234567).
 * При неудачном парсинге — удаляет нецифровые символы и добавляет префикс "+".
 *
 * @param phone - Номер телефона для нормализации
 * @param country - Код страны для парсинга (по умолчанию "RU")
 * @returns Нормализованный номер телефона
 * @example
 * ```typescript
 * normalizePhone("8 (900) 123-45-67") // "+79001234567"
 * normalizePhone("+7 900 123 45 67") // "+79001234567"
 * normalizePhone("123") // "+123" (fallback при неудачном парсинге)
 * ```
 */
export function normalizePhone(phone: string, country?: CountryCode): string {
  const parsed = parsePhoneNumberFromString(phone, country ?? "RU")
  return parsed?.format("E.164") ?? `+${phone.replace(/\D/g, "")}`
}
