import { removeWhiteSpace } from "@cutticat/text"

/**
 * Formats an email address.
 *
 * Removes all whitespace characters (including internal) and converts to lowercase.
 *
 * @param email - Email address to format
 * @returns Formatted email address
 * @example
 * ```typescript
 * formatEmail("  User @ Example . COM  ") // "user@example.com"
 * formatEmail("test@test.ru") // "test@test.ru"
 * ```
 */
export function formatEmail(email: string): string {
  return removeWhiteSpace(email)?.toLowerCase() ?? ""
}
