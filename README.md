# @cutticat/contacts

Библиотека для определения типа, нормализации и форматирования контактов (email, телефон) в проекте CuttiCat.

## Содержание

- [Обзор](#обзор)
- [Установка](#установка)
- [Быстрый старт](#быстрый-старт)
- [API](#api)
- [Документация](#документация)
- [Требования](#требования)

## Обзор

Библиотека предоставляет:

- **Определение типа** — автоматически распознаёт email или телефон по содержимому строки
- **Валидацию** — проверка формата email и телефона
- **Нормализацию** — приводит контакт к каноническому виду (E.164 для телефонов)
- **Форматирование** — отображает контакт в удобном для пользователя виде

Для пустой или состоящей только из пробелов строки `detectContactType` возвращает `undefined`; `normalizeContact` и `formatContact` в этом случае возвращают исходную строку без изменений.

## Установка

```bash
pnpm i @cutticat/contacts
```

## Быстрый старт

```typescript
import {
  detectContactType,
  isValidContact,
  isValidEmail,
  isValidPhone,
  normalizeContact,
  formatContact,
  formatContactAsYouType,
} from "@cutticat/contacts"

// Определение типа
detectContactType("user@example.com") // "email"
detectContactType("+79001234567") // "phone"
detectContactType("") // undefined

// Валидация
isValidEmail("user@example.com") // true
isValidPhone("+79001234567") // true
isValidContact("invalid") // false

// Нормализация (для хранения)
normalizeContact("  User@Example.COM  ") // "user@example.com"
normalizeContact("8 (900) 123-45-67") // "+79001234567"
normalizeContact("") // ""

// Форматирование (для отображения)
formatContact("89001234567") // "+7 900 123 45 67"
formatContact("  User @ Example . COM  ") // "user@example.com"

// As-you-type форматирование (для полей ввода)
formatContactAsYouType("89001234567") // "7 900 123 45 67"
```

## API

### Функции

- `detectContactType(contact)` — определяет тип контакта; для пустой строки — `undefined`
- `isValidEmail(email)` — проверяет формат email (мягкая валидация: `[^\s@]+@[^\s@]+`)
- `isValidPhone(phone, country?)` — проверяет номер телефона (libphonenumber-js)
- `isValidContact(contact, contactType?)` — проверяет контакт по типу
- `normalizeContact(contact, contactType?)` — нормализует контакт; при `undefined` типа возвращает исходную строку
- `formatContact(contact, type?)` — форматирует контакт для отображения
- `formatContactAsYouType(contact, type?)` — форматирует по мере ввода (телефоны)
- `normalizeEmail(email)` — нормализует email
- `normalizePhone(phone, country?)` — нормализует телефон в E.164
- `formatEmail(email)` — форматирует email
- `formatPhone(phone, country?)` — форматирует телефон в международном формате
- `formatPhoneAsYouType(phone, country?)` — as-you-type форматирование телефона

### Типы

- `ContactType` — `"email" | "phone"`; экспортируется для использования в типах и аннотациях

## Документация

Подробная документация:

- [Структура проекта](documents/STRUCTURE.md)
- [Скрипты](documents/SCRIPTS.md)
- [Руководство по стилю](documents/STYLE_GUIDE.md)

Полная документация API доступна в JSDoc-комментариях.

## Требования

- Node.js >= 22.0.0
- pnpm >= 10.17.0
- TypeScript >= 5.9.0
