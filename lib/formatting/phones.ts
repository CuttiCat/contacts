import { AsYouType, type CountryCode, parsePhoneNumberFromString } from "libphonenumber-js"
import { countDigits } from "@cutticat/text"

/**
 * Formats a phone number in international format.
 *
 * Uses libphonenumber-js for parsing and formatting.
 * Defaults to country code "RU" (Russia).
 *
 * @param phone - Phone number to format
 * @param country - Country code for parsing (defaults to "RU")
 * @returns Formatted phone number in international format, or the original string if parsing fails
 * @example
 * ```typescript
 * formatPhone("89001234567") // "+7 900 123 45 67"
 * formatPhone("+79001234567", "RU") // "+7 900 123 45 67"
 * ```
 */
export function formatPhone(phone: string, country?: CountryCode): string {
  return parsePhoneNumberFromString(phone, country ?? "RU")?.formatInternational() ?? phone
}

/**
 * Formats a phone number as you type (as-you-type formatting).
 *
 * Removes all non-digit characters, applies formatting as you type via AsYouType.
 * If the number is valid and not international — converts to international format.
 * Removes "+", "(", and ")" from the result; multiple hyphens are replaced with spaces.
 *
 * @param phone - Phone number to format
 * @param country - Country code for parsing (defaults to "RU")
 * @returns Formatted phone number
 * @example
 * ```typescript
 * formatPhoneAsYouType("89001234567") // "7 900 123 45 67"
 * formatPhoneAsYouType("+79001234567") // "7 900 123 45 67"
 * ```
 */
export function formatPhoneAsYouType(phone: string, country?: CountryCode): string {
  phone = phone.replaceAll(/\D/g, "")

  const asYouType = new AsYouType(country ?? "RU")

  phone = asYouType.input(phone)

  if (asYouType.isValid() && !asYouType.isInternational()) {
    const international = asYouType.getNumber()?.formatInternational()

    if (international != null && countDigits(international) === countDigits(phone))
      phone = international
  }

  return phone.replaceAll(/[+()]/g, "").replaceAll(/-+/g, " ")
}
