/**
 * Нормализует email адрес.
 *
 * Удаляет пробелы в начале и конце строки и приводит к нижнему регистру.
 *
 * @param email - Email адрес для нормализации
 * @returns Нормализованный email адрес
 * @example
 * ```typescript
 * normalizeEmail("  User@Example.COM  ") // "user@example.com"
 * normalizeEmail("test@test.ru") // "test@test.ru"
 * ```
 */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}
