import assert from "node:assert/strict"
import { test } from "node:test"
import { isValidContact, isValidEmail, isValidPhone } from "#/validation/index.ts"

test("isValidEmail validates email format", () => {
  assert.strictEqual(isValidEmail("user@example.com"), true)
  assert.strictEqual(isValidEmail("a@b.c"), true)
  assert.strictEqual(isValidEmail("  user@test.ru  "), true)
  assert.strictEqual(isValidEmail("user.name+tag@domain.co.uk"), true)
  assert.strictEqual(isValidEmail("123@456"), true)
})

test("isValidEmail rejects invalid format", () => {
  assert.strictEqual(isValidEmail(""), false)
  assert.strictEqual(isValidEmail("   "), false)
  assert.strictEqual(isValidEmail("invalid"), false)
  assert.strictEqual(isValidEmail("@domain.com"), false)
  assert.strictEqual(isValidEmail("user@"), false)
  assert.strictEqual(isValidEmail("user domain@test.com"), false)
})

test("isValidPhone validates phone numbers", () => {
  assert.strictEqual(isValidPhone("+79001234567"), true)
  assert.strictEqual(isValidPhone("89001234567", "RU"), true)
  assert.strictEqual(isValidPhone("8 (900) 123-45-67", "RU"), true)
  assert.strictEqual(isValidPhone("+1-234-567-8900"), true)
})

test("isValidPhone rejects invalid numbers", () => {
  assert.strictEqual(isValidPhone(""), false)
  assert.strictEqual(isValidPhone("123"), false)
  assert.strictEqual(isValidPhone("invalid"), false)
  assert.strictEqual(isValidPhone("12345678901234567890"), false)
})

test("isValidContact validates with auto-detection", () => {
  assert.strictEqual(isValidContact("user@example.com"), true)
  assert.strictEqual(isValidContact("+79001234567"), true)
  assert.strictEqual(isValidContact("89001234567"), true)
})

test("isValidContact validates with explicit type", () => {
  assert.strictEqual(isValidContact("user@example.com", "email"), true)
  assert.strictEqual(isValidContact("+79001234567", "phone"), true)
  assert.strictEqual(isValidContact("invalid", "email"), false)
  assert.strictEqual(isValidContact("123", "phone"), false)
})

test("isValidContact returns false for blank input", () => {
  assert.strictEqual(isValidContact(""), false)
  assert.strictEqual(isValidContact("   "), false)
})
