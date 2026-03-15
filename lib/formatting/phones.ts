import { AsYouType, type CountryCode, parsePhoneNumberFromString } from "libphonenumber-js"
import { countDigits } from "@moontalk/text"

/**
 * Форматирует номер телефона в международном формате.
 *
 * Использует библиотеку libphonenumber-js для парсинга и форматирования.
 * По умолчанию используется код страны "RU" (Россия).
 *
 * @param phone - Номер телефона для форматирования
 * @param country - Код страны для парсинга (по умолчанию "RU")
 * @returns Отформатированный номер телефона в международном формате или исходная строка, если парсинг не удался
 * @example
 * ```typescript
 * formatPhone("89001234567") // "+7 900 123 45 67"
 * formatPhone("+79001234567", "RU") // "+7 900 123 45 67"
 * ```
 */
export function formatPhone(phone: string, country?: CountryCode): string {
  return parsePhoneNumberFromString(phone, country ?? "RU")?.formatInternational() ?? phone
}

/**
 * Форматирует номер телефона в процессе ввода (as-you-type форматирование).
 *
 * Удаляет все нецифровые символы, применяет форматирование по мере ввода через AsYouType.
 * Если номер валиден и не международный — преобразует в международный формат.
 * В результате удаляются символы "+", "(" и ")", множественные дефисы заменяются на пробелы.
 *
 * @param phone - Номер телефона для форматирования
 * @param country - Код страны для парсинга (по умолчанию "RU")
 * @returns Отформатированный номер телефона
 * @example
 * ```typescript
 * formatPhoneAsYouType("89001234567") // "7 900 123 45 67"
 * formatPhoneAsYouType("+79001234567") // "7 900 123 45 67"
 * ```
 */
export function formatPhoneAsYouType(phone: string, country?: CountryCode): string {
  phone = phone.replaceAll(/\D/g, "")

  const asYouType = new AsYouType(country ?? "RU")

  phone = asYouType.input(phone)

  if (asYouType.isValid() && !asYouType.isInternational()) {
    const international = asYouType.getNumber()?.formatInternational()

    if (international != null && countDigits(international) === countDigits(phone))
      phone = international
  }

  return phone.replaceAll(/[+()]/g, "").replaceAll(/-+/g, " ")
}
