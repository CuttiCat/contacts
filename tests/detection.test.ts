import assert from "node:assert/strict"
import { test } from "node:test"
import { detectContactType } from "#/detection/contacts.ts"

test("detectContactType detects email correctly", () => {
  assert.strictEqual(detectContactType("user@example.com"), "email")
  assert.strictEqual(detectContactType("test.email@domain.ru"), "email")
  assert.strictEqual(detectContactType("user_name@test.co.uk"), "email")
  assert.strictEqual(detectContactType("a@b.c"), "email")
  assert.strictEqual(detectContactType("test@test"), "email")
})

test("detectContactType detects phone correctly", () => {
  assert.strictEqual(detectContactType("+79001234567"), "phone")
  assert.strictEqual(detectContactType("89001234567"), "phone")
  assert.strictEqual(detectContactType("8 (900) 123-45-67"), "phone")
  assert.strictEqual(detectContactType("9001234567"), "phone")
  assert.strictEqual(detectContactType("+1 234 567 8900"), "phone")
})

test("detectContactType handles edge cases", () => {
  // String with digits and symbols but no @ — should be phone
  assert.strictEqual(detectContactType("1234567890"), "phone")
  // String with @ — should be email
  assert.strictEqual(detectContactType("@"), "email")
  // String with letters and @ — should be email
  assert.strictEqual(detectContactType("a@"), "email")
})

test("detectContactType returns undefined for blank strings", () => {
  assert.strictEqual(detectContactType(""), undefined)
  assert.strictEqual(detectContactType("   "), undefined)
  assert.strictEqual(detectContactType("\t"), undefined)
  assert.strictEqual(detectContactType("\n"), undefined)
  assert.strictEqual(detectContactType("  \t\n  "), undefined)
})
