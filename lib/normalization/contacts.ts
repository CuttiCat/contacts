import type { ContactType } from "../types.js"
import { detectContactType } from "../detection/contacts.js"
import { normalizeEmail } from "./emails.js"
import { normalizePhone } from "./phones.js"

/**
 * Normalizes a contact (email or phone).
 *
 * Automatically detects contact type and applies the appropriate normalization:
 * - For email: trims whitespace and converts to lowercase
 * - For phone: normalizes to E.164 (on successful parse) or "+" and digits
 *
 * @param contact - Contact to normalize
 * @param contactType - Contact type (auto-detected if omitted; `undefined` for empty strings)
 * @returns Normalized contact; returns the original string for empty strings or undefined type
 * @example
 * ```typescript
 * normalizeContact("  User@Example.COM  ") // "user@example.com"
 * normalizeContact("8 (900) 123-45-67") // "+89001234567"
 * normalizeContact("test@test.ru", "email") // "test@test.ru"
 * ```
 */
export function normalizeContact(
  contact: string,
  contactType: ContactType | undefined = detectContactType(contact)
): string {
  switch (contactType) {
    case "email":
      return normalizeEmail(contact)

    case "phone":
      return normalizePhone(contact)

    default:
      return contact
  }
}
