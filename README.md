# Product Catalog (React + TypeScript)

Демо‑приложение: каталог товаров с фильтром по категориям, сортировкой, поиском, пагинацией и корзиной (с сохранением в `localStorage`).
Есть переключение темы **light/dark** и деплой на **GitHub Pages**.

## Демонстрация

https://vladislavtatur.github.io/product-catalog/

## Список технологий

- **React + TypeScript** — компонентный UI и типобезопасность.
- **Vite** — быстрый dev‑сервер и сборка, простая настройка для GitHub Pages.
- **Redux Toolkit** — предсказуемое состояние (корзина, фильтры, тема) без лишнего boilerplate.
- **RTK Query** — загрузка/кэширование данных и статус запросов “из коробки”.
- **React Router (HashRouter)** — маршрутизация, которая работает на GitHub Pages без дополнительной настройки `404.html`.
- **TailwindCSS** — быстрые и консистентные стили; `darkMode: 'class'` для темы.
- **Radix UI (Select, Toast)** — доступные (a11y) и стабильные UI‑примитивы.
- **Vitest + Testing Library** — юнит‑тесты компонентов и логики.
- **ESLint + Prettier + Husky/lint-staged** — качество кода и автоформатирование при коммите.

## Переключение темы (light/dark)

- Состояние темы хранится в Redux (`themeSlice`).
- Значение сохраняется в `localStorage` (`theme`).
- Если тема не сохранена — берётся системное предпочтение (`prefers-color-scheme`).
- Перед первым рендером добавляется класс `dark` на `<html>`, чтобы избежать “мигания” темы.

## Запуск локально

Требования: **Node.js** + **pnpm**.

```bash
pnpm i
pnpm dev
```

Открыть в браузере: http://localhost:5173

## Скрипты

- `pnpm dev` — dev‑сервер
- `pnpm build` — production build
- `pnpm preview` — локальный просмотр production сборки
- `pnpm lint` — lint (с авто‑фиксами)
- `pnpm format` — форматирование
- `pnpm test` — unit tests

## Примечания по реализации

- Корзина хранится в Redux и сохраняется в `localStorage` (persist только для cart slice).
- Товары загружаются из FakeStore API через RTK Query.
