import type { ContactType } from "../types.js"
import { detectContactType } from "../detection/contacts.js"
import { isValidEmail } from "./emails.js"
import { isValidPhone } from "./phones.js"

/**
 * Checks whether a contact is valid.
 *
 * Automatically detects type and calls the appropriate validation.
 * Returns false for empty strings.
 *
 * @param contact - Contact to validate
 * @param contactType - Contact type (auto-detected if omitted)
 * @returns true if the contact is valid
 *
 * @example
 * ```typescript
 * isValidContact("user@example.com") // true
 * isValidContact("+79001234567") // true
 * isValidContact("") // false
 * isValidContact("invalid", "email") // false
 * ```
 */
export function isValidContact(
  contact: string,
  contactType: ContactType | undefined = detectContactType(contact)
): boolean {
  switch (contactType) {
    case "email":
      return isValidEmail(contact)

    case "phone":
      return isValidPhone(contact)

    default:
      return false
  }
}
