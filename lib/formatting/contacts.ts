import type { ContactType } from "../types.js"
import { detectContactType } from "../detection/contacts.js"
import { formatEmail } from "./emails.js"
import { formatPhone, formatPhoneAsYouType } from "./phones.js"

/**
 * Форматирует контакт (email или телефон).
 *
 * Автоматически определяет тип контакта и применяет соответствующее форматирование:
 * - Для email: удаляет все пробельные символы и приводит к нижнему регистру
 * - Для телефона: форматирует в международном формате (libphonenumber-js)
 *
 * @param contact - Контакт для форматирования
 * @param type - Тип контакта (если не указан, определяется автоматически; для пустой строки — undefined)
 * @returns Отформатированный контакт; для пустой строки или неопределённого типа возвращает исходную строку
 * @example
 * ```typescript
 * formatContact("  User @ Example . COM  ") // "user@example.com"
 * formatContact("89001234567") // "+7 900 123 45 67"
 * ```
 */
export function formatContact(
  contact: string,
  type: ContactType | undefined = detectContactType(contact)
): string {
  switch (type) {
    case "email":
      return formatEmail(contact)

    case "phone":
      return formatPhone(contact)

    default:
      return contact
  }
}

/**
 * Форматирует контакт в процессе ввода (as-you-type форматирование).
 *
 * Автоматически определяет тип контакта и применяет соответствующее форматирование:
 * - Для email: удаляет все пробельные символы и приводит к нижнему регистру
 * - Для телефона: применяет as-you-type форматирование (libphonenumber-js)
 *
 * @param contact - Контакт для форматирования
 * @param type - Тип контакта (если не указан, определяется автоматически; для пустой строки — undefined)
 * @returns Отформатированный контакт; для пустой строки или неопределённого типа возвращает исходную строку
 * @example
 * ```typescript
 * formatContactAsYouType("  User @ Example . COM  ") // "user@example.com"
 * formatContactAsYouType("89001234567") // "7 900 123 45 67"
 * ```
 */
export function formatContactAsYouType(
  contact: string,
  type: ContactType | undefined = detectContactType(contact)
): string {
  switch (type) {
    case "email":
      return formatEmail(contact)

    case "phone":
      return formatPhoneAsYouType(contact)

    default:
      return contact
  }
}
