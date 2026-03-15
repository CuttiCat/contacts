import { removeWhiteSpace } from "@moontalk/text"

/**
 * Форматирует email адрес.
 *
 * Удаляет все пробельные символы (включая внутренние) и приводит к нижнему регистру.
 *
 * @param email - Email адрес для форматирования
 * @returns Отформатированный email адрес
 * @example
 * ```typescript
 * formatEmail("  User @ Example . COM  ") // "user@example.com"
 * formatEmail("test@test.ru") // "test@test.ru"
 * ```
 */
export function formatEmail(email: string): string {
  return removeWhiteSpace(email).toLowerCase()
}
