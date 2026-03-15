import type { ContactType } from "../types.js"
import { detectContactType } from "../detection/contacts.js"
import { normalizeEmail } from "./emails.js"
import { normalizePhone } from "./phones.js"

/**
 * Нормализует контакт (email или телефон).
 *
 * Автоматически определяет тип контакта и применяет соответствующую нормализацию:
 * - Для email: удаляет пробелы и приводит к нижнему регистру
 * - Для телефона: нормализует в E.164 (при успешном парсинге) или "+" и цифры
 *
 * @param contact - Контакт для нормализации
 * @param contactType - Тип контакта (если не указан, определяется автоматически; для пустой строки — undefined)
 * @returns Нормализованный контакт; для пустой строки или неопределённого типа возвращает исходную строку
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
