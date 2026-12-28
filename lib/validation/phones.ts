import { type CountryCode, isValidPhoneNumber } from "libphonenumber-js"

/**
 * Checks whether a string is a valid phone number.
 *
 * Uses libphonenumber-js to validate against country rules.
 *
 * @param phone - String to validate
 * @param country - Country code for parsing (defaults to "RU")
 * @returns true if the number is valid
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
