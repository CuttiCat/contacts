import { detectContactType } from "../detection/contacts.ts"
import type { ContactType } from "../types.ts"
import { formatEmail } from "./emails.ts"
import { formatPhone, formatPhoneAsYouType } from "./phones.ts"

/**
 * Formats a contact (email or phone).
 *
 * Automatically detects contact type and applies the appropriate formatting:
 * - For email: removes all whitespace and converts to lowercase
 * - For phone: formats in international format (libphonenumber-js)
 *
 * @param contact - Contact to format
 * @param type - Contact type (auto-detected if omitted; `undefined` for empty strings)
 * @returns Formatted contact; returns the original string for empty strings or undefined type
 * @example
 * ```typescript
 * formatContact("  User @ Example . COM  ") // "user@example.com"
 * formatContact("89001234567") // "+7 900 123 45 67"
 * ```
 */
export function formatContact(
  contact: string,
  type: ContactType | undefined = detectContactType(contact)
): string {
  switch (type) {
    case "email":
      return formatEmail(contact)

    case "phone":
      return formatPhone(contact)

    default:
      return contact
  }
}

/**
 * Formats a contact as you type (as-you-type formatting).
 *
 * Automatically detects contact type and applies the appropriate formatting:
 * - For email: removes all whitespace and converts to lowercase
 * - For phone: applies as-you-type formatting (libphonenumber-js)
 *
 * @param contact - Contact to format
 * @param type - Contact type (auto-detected if omitted; `undefined` for empty strings)
 * @returns Formatted contact; returns the original string for empty strings or undefined type
 * @example
 * ```typescript
 * formatContactAsYouType("  User @ Example . COM  ") // "user@example.com"
 * formatContactAsYouType("89001234567") // "7 900 123 45 67"
 * ```
 */
export function formatContactAsYouType(
  contact: string,
  type: ContactType | undefined = detectContactType(contact)
): string {
  switch (type) {
    case "email":
      return formatEmail(contact)

    case "phone":
      return formatPhoneAsYouType(contact)

    default:
      return contact
  }
}
