/**
 * Checks whether a string is a valid email.
 *
 * Uses lenient validation: [^\s@]+@[^\s@]+
 * Leading and trailing whitespace is trimmed before validation.
 *
 * @param email - String to validate
 * @returns true if the string matches email format
 *
 * @example
 * ```typescript
 * isValidEmail("user@example.com") // true
 * isValidEmail("  a@b.c  ") // true
 * isValidEmail("invalid") // false
 * isValidEmail("") // false
 * ```
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+$/.test(email.trim())
}
