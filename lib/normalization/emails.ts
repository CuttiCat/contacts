/**
 * Normalizes an email address.
 *
 * Trims leading and trailing whitespace and converts to lowercase.
 *
 * @param email - Email address to normalize
 * @returns Normalized email address
 * @example
 * ```typescript
 * normalizeEmail("  User@Example.COM  ") // "user@example.com"
 * normalizeEmail("test@test.ru") // "test@test.ru"
 * ```
 */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}
