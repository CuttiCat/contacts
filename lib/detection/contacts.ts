import { isBlank } from "@cutticat/text"
import type { ContactType } from "../types.ts"

/**
 * Detects contact type (email or phone).
 *
 * Returns `undefined` for empty or whitespace-only strings.
 * Otherwise checks for characters typical of email (@, letters, dots, underscores).
 * If such characters are found — "email", otherwise "phone".
 *
 * @param contact - Contact to detect type for
 * @returns Contact type ("email" | "phone") or `undefined` for empty strings
 * @example
 * ```typescript
 * detectContactType("user@example.com") // "email"
 * detectContactType("+79001234567") // "phone"
 * detectContactType("") // undefined
 * detectContactType("   ") // undefined
 * ```
 */
export function detectContactType(contact: string): ContactType | undefined {
  return isBlank(contact) ? undefined : contact.match(/[@a-zA-Z_.]/g) != null ? "email" : "phone"
}
