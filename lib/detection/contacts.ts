import { isBlank } from "@moontalk/text"
import type { ContactType } from "../types.js"

/**
 * Определяет тип контакта (email или телефон).
 *
 * Для пустой или состоящей только из пробелов строки возвращает `undefined`.
 * Иначе проверяет наличие символов, характерных для email (@, буквы, точки, подчёркивания).
 * Если такие символы найдены — "email", иначе "phone".
 *
 * @param contact - Контакт для определения типа
 * @returns Тип контакта ("email" | "phone") или `undefined` для пустой строки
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
