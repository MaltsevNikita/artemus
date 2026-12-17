# AGENTS.md

## Project Overview

Лендинг футбольной школы «Артемус» — видеоуроки для детей 4–9 лет. Перенесён 1:1 из статической
страницы `_source/Артемус-1.html` (эталон разметки, стилей и поведения — не удалять).

## Commands

- `npm run dev` — dev-сервер на http://localhost:3000
- `npm run build` — production-сборка
- `npm run start` — запуск production-сборки на http://localhost:3000
- `npm run lint` — ESLint (next core-web-vitals + typescript)

Окружение: SSH-туннель к Eggent слушает `localhost:3200` (не 3000), поэтому порт 3000
свободен для dev-сервера проекта.

## Architecture

- App Router, TypeScript, чистый CSS без Tailwind (`app/globals.css` — стили из исходника, 1:1)
- Контент курсов — `app/data/courses.ts` (3 возрастные группы, цены, списки уроков)
- Состояние покупок — `app/lib/purchases.ts` (`useSyncExternalStore` + `localStorage`,
  ключ `artemus_purchases`), SSR-safe: на сервере покупок нет, после гидрации подтягиваются из браузера
- Интерактив сосредоточен в `app/components/CourseSection.tsx`: вкладки групп, модалки
  (видео / оплата / успех), блокировка скролла в `Modal.tsx`
- `Header`, `Hero`, `HowItWorks`, `Footer` — статические серверные компоненты

## Conventions

- Классы и структура DOM повторяют исходный HTML: `container`, `block`, `lesson`, `price-card`,
  `overlay`/`modal`. Не переименовывать без причины — на этих классах держится CSS
- Цены форматируются через `formatPrice()` (`app/lib/format.ts`, `Intl.NumberFormat('ru-RU')`)
- Оплата — прототип: `setTimeout` 1400 мс, реальный платёж не проводится
- Все тексты на русском, `<html lang="ru">`

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
