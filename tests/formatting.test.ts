import { test } from "node:test"
import assert from "node:assert"
import {
  formatEmail,
  formatPhone,
  formatPhoneAsYouType,
  formatContact,
  formatContactAsYouType,
} from "@/formatting/index.js"

test("formatEmail formats email addresses correctly", () => {
  assert.strictEqual(formatEmail("  User @ Example . COM  "), "user@example.com")
  assert.strictEqual(formatEmail("test@test.ru"), "test@test.ru")
  assert.strictEqual(formatEmail("  TEST @ DOMAIN . COM  "), "test@domain.com")
  assert.strictEqual(formatEmail("user name@example.co.uk"), "username@example.co.uk")
  assert.strictEqual(formatEmail("a @ b . c"), "a@b.c")
})

test("formatPhone formats phone numbers correctly", () => {
  // Российские номера
  assert.strictEqual(formatPhone("89001234567"), "+7 900 123 45 67")
  assert.strictEqual(formatPhone("+79001234567"), "+7 900 123 45 67")
  assert.strictEqual(formatPhone("8 (900) 123-45-67"), "+7 900 123 45 67")

  // С указанием страны
  assert.strictEqual(formatPhone("89001234567", "RU"), "+7 900 123 45 67")

  // Если парсинг не удался, возвращается исходная строка
  assert.strictEqual(formatPhone("invalid"), "invalid")
})

test("formatPhoneAsYouType formats phone numbers as you type", () => {
  // Российские номера
  assert.strictEqual(formatPhoneAsYouType("89001234567"), "7 900 123 45 67")
  assert.strictEqual(formatPhoneAsYouType("+79001234567"), "7 900 123 45 67")
  assert.strictEqual(formatPhoneAsYouType("8 (900) 123-45-67"), "7 900 123 45 67")

  // Частичный ввод
  assert.strictEqual(formatPhoneAsYouType("8900"), "8 900")
  assert.strictEqual(formatPhoneAsYouType("8900123"), "8 900 123")

  // С указанием страны
  assert.strictEqual(formatPhoneAsYouType("89001234567", "RU"), "7 900 123 45 67")
})

test("formatContact returns original string for blank input", () => {
  assert.strictEqual(formatContact(""), "")
  assert.strictEqual(formatContact("   "), "   ")
  assert.strictEqual(formatContact("\t"), "\t")
})

test("formatContactAsYouType returns original string for blank input", () => {
  assert.strictEqual(formatContactAsYouType(""), "")
  assert.strictEqual(formatContactAsYouType("   "), "   ")
})

test("formatContact formats contacts with auto-detection", () => {
  // Email-адреса
  assert.strictEqual(formatContact("  User @ Example . COM  "), "user@example.com")
  assert.strictEqual(formatContact("test@test.ru"), "test@test.ru")

  // Телефоны
  assert.strictEqual(formatContact("89001234567"), "+7 900 123 45 67")
  assert.strictEqual(formatContact("+79001234567"), "+7 900 123 45 67")

  // Неизвестный тип возвращает исходную строку
  assert.strictEqual(formatContact("unknown"), "unknown")
})

test("formatContact formats contacts with explicit type", () => {
  // Email с явным типом
  assert.strictEqual(formatContact("  User @ Example . COM  ", "email"), "user@example.com")
  assert.strictEqual(formatContact("TEST@DOMAIN.COM", "email"), "test@domain.com")

  // Телефон с явным типом
  assert.strictEqual(formatContact("89001234567", "phone"), "+7 900 123 45 67")
  assert.strictEqual(formatContact("+79001234567", "phone"), "+7 900 123 45 67")
})

test("formatContactAsYouType formats contacts as you type with auto-detection", () => {
  // Email-адреса
  assert.strictEqual(formatContactAsYouType("  User @ Example . COM  "), "user@example.com")
  assert.strictEqual(formatContactAsYouType("test@test.ru"), "test@test.ru")

  // Телефоны
  assert.strictEqual(formatContactAsYouType("89001234567"), "7 900 123 45 67")
  assert.strictEqual(formatContactAsYouType("+79001234567"), "7 900 123 45 67")

  // Неизвестный тип возвращает исходную строку
  assert.strictEqual(formatContactAsYouType("unknown"), "unknown")
})

test("formatContactAsYouType formats contacts as you type with explicit type", () => {
  // Email с явным типом
  assert.strictEqual(
    formatContactAsYouType("  User @ Example . COM  ", "email"),
    "user@example.com"
  )
  assert.strictEqual(formatContactAsYouType("TEST@DOMAIN.COM", "email"), "test@domain.com")

  // Телефон с явным типом
  assert.strictEqual(formatContactAsYouType("89001234567", "phone"), "7 900 123 45 67")
  assert.strictEqual(formatContactAsYouType("+79001234567", "phone"), "7 900 123 45 67")
})
