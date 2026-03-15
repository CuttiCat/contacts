import { test } from "node:test"
import assert from "node:assert"
import { normalizeEmail, normalizePhone, normalizeContact } from "@/normalization/index.js"

test("normalizeEmail normalizes email addresses correctly", () => {
  assert.strictEqual(normalizeEmail("  User@Example.COM  "), "user@example.com")
  assert.strictEqual(normalizeEmail("test@test.ru"), "test@test.ru")
  assert.strictEqual(normalizeEmail("  TEST@DOMAIN.COM  "), "test@domain.com")
  assert.strictEqual(normalizeEmail("user.name@example.co.uk"), "user.name@example.co.uk")
  assert.strictEqual(normalizeEmail("  a@b.c  "), "a@b.c")
})

test("normalizePhone normalizes phone numbers to E.164", () => {
  // Российские номера (default RU)
  assert.strictEqual(normalizePhone("8 (900) 123-45-67"), "+79001234567")
  assert.strictEqual(normalizePhone("+7 900 123 45 67"), "+79001234567")
  assert.strictEqual(normalizePhone("9001234567"), "+79001234567")
  assert.strictEqual(normalizePhone("89001234567"), "+79001234567")
  assert.strictEqual(normalizePhone("+79001234567"), "+79001234567")

  // Международные номера
  assert.strictEqual(normalizePhone("+1-234-567-8900"), "+12345678900")

  // Fallback при неудачном парсинге (нет цифр или невалидный номер)
  assert.strictEqual(normalizePhone("x"), "+")
  assert.strictEqual(normalizePhone("abc"), "+")

  // С указанием страны
  assert.strictEqual(normalizePhone("(123) 456-7890", "US"), "+11234567890")
})

test("normalizeContact normalizes contacts with auto-detection", () => {
  // Email cases
  assert.strictEqual(normalizeContact("  User@Example.COM  "), "user@example.com")
  assert.strictEqual(normalizeContact("test@test.ru"), "test@test.ru")

  // Phone cases
  assert.strictEqual(normalizeContact("8 (900) 123-45-67"), "+79001234567")
  assert.strictEqual(normalizeContact("+7 900 123 45 67"), "+79001234567")
})

test("normalizeContact returns original string for blank input", () => {
  assert.strictEqual(normalizeContact(""), "")
  assert.strictEqual(normalizeContact("   "), "   ")
  assert.strictEqual(normalizeContact("\t\n"), "\t\n")
})

test("normalizeContact normalizes contacts with explicit type", () => {
  // Email with explicit type
  assert.strictEqual(normalizeContact("  User@Example.COM  ", "email"), "user@example.com")
  assert.strictEqual(normalizeContact("TEST@DOMAIN.COM", "email"), "test@domain.com")

  // Phone with explicit type
  assert.strictEqual(normalizeContact("8 (900) 123-45-67", "phone"), "+79001234567")
  assert.strictEqual(normalizeContact("+7 900 123 45 67", "phone"), "+79001234567")
})
