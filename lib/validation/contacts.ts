import type { ContactType } from "../types.js"
import { detectContactType } from "../detection/contacts.js"
import { isValidEmail } from "./emails.js"
import { isValidPhone } from "./phones.js"

/**
 * Проверяет, является ли контакт валидным.
 *
 * Автоматически определяет тип и вызывает соответствующую валидацию.
 * Для пустой строки возвращает false.
 *
 * @param contact - Контакт для проверки
 * @param contactType - Тип контакта (если не указан, определяется автоматически)
 * @returns true, если контакт валиден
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
