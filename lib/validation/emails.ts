/**
 * Проверяет, является ли строка валидным email.
 *
 * Использует мягкую валидацию: [^\s@]+@[^\s@]+
 * Пробелы в начале и конце отсекаются перед проверкой.
 *
 * @param email - Строка для проверки
 * @returns true, если строка соответствует формату email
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
