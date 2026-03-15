import { isValidPhoneNumber, type CountryCode } from "libphonenumber-js"

/**
 * Проверяет, является ли строка валидным номером телефона.
 *
 * Использует libphonenumber-js для проверки по правилам страны.
 *
 * @param phone - Строка для проверки
 * @param country - Код страны для парсинга (по умолчанию "RU")
 * @returns true, если номер валиден
 *
 * @example
 * ```typescript
 * isValidPhone("+79001234567") // true
 * isValidPhone("89001234567", "RU") // true
 * isValidPhone("invalid") // false
 * isValidPhone("123") // false
 * ```
 */
export function isValidPhone(phone: string, country?: CountryCode): boolean {
  return isValidPhoneNumber(phone, country ?? "RU")
}
