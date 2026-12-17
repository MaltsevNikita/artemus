# Артемус — футбольные видеоуроки для детей 4–9 лет

Лендинг школы «Артемус» на Next.js (App Router, TypeScript). Перенесён 1:1 из статической
страницы: весь контент, стили и интерактив сохранены.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
```

## Скрипты

| Команда | Что делает |
| --- | --- |
| `npm run dev` | dev-сервер на порту 3000 |
| `npm run build` | production-сборка |
| `npm run start` | запуск собранного приложения |
| `npm run lint` | ESLint |

## Структура

```
app/
  layout.tsx                 метаданные, viewport, lang="ru"
  page.tsx                   сборка секций
  globals.css                стили из исходной страницы (1:1)
  data/courses.ts            курсы: возрастные группы, цены, уроки
  lib/format.ts              форматирование цен (Intl, ru-RU)
  lib/purchases.ts           покупки в localStorage (useSyncExternalStore)
  components/
    Header.tsx
    Hero.tsx
    CourseSection.tsx        вкладки + контент курса + модалки
    LessonList.tsx
    PriceCard.tsx
    Modal.tsx                оверлей, блокировка скролла, Esc, клик по фону
    VideoModal.tsx
    PayModal.tsx             форма оплаты (мок)
    SuccessModal.tsx
    HowItWorks.tsx
    Footer.tsx
_source/Артемус-1.html       исходная статическая страница (эталон)
```

## Поведение

- Переключение вкладок 4–5 / 6–7 / 8–9 лет с плавным скроллом к блоку курса.
- Первый урок каждой группы открыт бесплатно; остальные — после оплаты.
- Оплата — прототип: 1,4 с «обработки», затем курс открывается, цена меняется на
  «Курс уже куплен ✓», данные сохраняются в `localStorage` (`artemus_purchases`).
- Модалка закрывается по Esc, клику по фону и кнопкам с `data-close`; фон не скроллится.
- Адаптив: 3 колонки вкладок → список на ≤480px, боковая карточка цены → вниз на ≤900px.
