import assert from "node:assert/strict"
import { test } from "node:test"
import {
  formatContact,
  formatContactAsYouType,
  formatEmail,
  formatPhone,
  formatPhoneAsYouType,
} from "#/formatting/index.ts"

test("formatEmail formats email addresses correctly", () => {
  assert.strictEqual(formatEmail("  User @ Example . COM  "), "user@example.com")
  assert.strictEqual(formatEmail("test@test.ru"), "test@test.ru")
  assert.strictEqual(formatEmail("  TEST @ DOMAIN . COM  "), "test@domain.com")
  assert.strictEqual(formatEmail("user name@example.co.uk"), "username@example.co.uk")
  assert.strictEqual(formatEmail("a @ b . c"), "a@b.c")
  assert.strictEqual(formatEmail("  "), "")
})

test("formatPhone formats phone numbers correctly", () => {
  // Russian numbers
  assert.strictEqual(formatPhone("89001234567"), "+7 900 123 45 67")
  assert.strictEqual(formatPhone("+79001234567"), "+7 900 123 45 67")
  assert.strictEqual(formatPhone("8 (900) 123-45-67"), "+7 900 123 45 67")

  // With explicit country
  assert.strictEqual(formatPhone("89001234567", "RU"), "+7 900 123 45 67")

  // If parsing fails, returns the original string
  assert.strictEqual(formatPhone("invalid"), "invalid")
})

test("formatPhoneAsYouType formats phone numbers as you type", () => {
  // Russian numbers
  assert.strictEqual(formatPhoneAsYouType("89001234567"), "7 900 123 45 67")
  assert.strictEqual(formatPhoneAsYouType("+79001234567"), "7 900 123 45 67")
  assert.strictEqual(formatPhoneAsYouType("8 (900) 123-45-67"), "7 900 123 45 67")

  // Partial input
  assert.strictEqual(formatPhoneAsYouType("8900"), "8 900")
  assert.strictEqual(formatPhoneAsYouType("8900123"), "8 900 123")

  // With explicit country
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
  // Email addresses
  assert.strictEqual(formatContact("  User @ Example . COM  "), "user@example.com")
  assert.strictEqual(formatContact("test@test.ru"), "test@test.ru")

  // Phones
  assert.strictEqual(formatContact("89001234567"), "+7 900 123 45 67")
  assert.strictEqual(formatContact("+79001234567"), "+7 900 123 45 67")

  // Unknown type returns the original string
  assert.strictEqual(formatContact("unknown"), "unknown")
})

test("formatContact formats contacts with explicit type", () => {
  // Email with explicit type
  assert.strictEqual(formatContact("  User @ Example . COM  ", "email"), "user@example.com")
  assert.strictEqual(formatContact("TEST@DOMAIN.COM", "email"), "test@domain.com")

  // Phone with explicit type
  assert.strictEqual(formatContact("89001234567", "phone"), "+7 900 123 45 67")
  assert.strictEqual(formatContact("+79001234567", "phone"), "+7 900 123 45 67")
})

test("formatContactAsYouType formats contacts as you type with auto-detection", () => {
  // Email addresses
  assert.strictEqual(formatContactAsYouType("  User @ Example . COM  "), "user@example.com")
  assert.strictEqual(formatContactAsYouType("test@test.ru"), "test@test.ru")

  // Phones
  assert.strictEqual(formatContactAsYouType("89001234567"), "7 900 123 45 67")
  assert.strictEqual(formatContactAsYouType("+79001234567"), "7 900 123 45 67")

  // Unknown type returns the original string
  assert.strictEqual(formatContactAsYouType("unknown"), "unknown")
})

test("formatContactAsYouType formats contacts as you type with explicit type", () => {
  // Email with explicit type
  assert.strictEqual(
    formatContactAsYouType("  User @ Example . COM  ", "email"),
    "user@example.com"
  )
  assert.strictEqual(formatContactAsYouType("TEST@DOMAIN.COM", "email"), "test@domain.com")

  // Phone with explicit type
  assert.strictEqual(formatContactAsYouType("89001234567", "phone"), "7 900 123 45 67")
  assert.strictEqual(formatContactAsYouType("+79001234567", "phone"), "7 900 123 45 67")
})
