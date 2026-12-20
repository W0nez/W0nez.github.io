# W0nez — React MPA migration (v15)

React 19 + TypeScript + Vite + Tailwind CSS 4. Каждая страница имеет отдельный HTML entry point.

## Запуск
```bash
npm install
npm run dev
npm run build
```

Сборка создаёт `dist/` с отдельными страницами.

## Liquid Glass UI
Официальный проект: https://github.com/bilalgursen/liquid-glass
Требования: React 19, Tailwind CSS v4 и алиас `@/`. Установить компоненты из официального реестра:
```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json
```
В текущей среде не было сетевого доступа к GitHub/npm, поэтому исходники оригинальной библиотеки не скачаны. Workflow публикации автоматически устанавливает оригинальный набор из официального реестра. До установки в локальной копии кнопки и карточки остаются временными оболочками; не выдавай их за оригинальные компоненты. Не изменяй исходники библиотеки.

## Сохранено
`data/*.json`, SQL Supabase, Steam updater, workflow GitHub Actions, Supabase config и прежний JS гостевой книги сохранены. Steam updater направлен на `public/data/steam.json`, откуда Vite публикует данные.

## Незавершённые части миграции
- Гостевая книга пока заглушка; React-форма и авторизация администратора ещё не перенесены.
- Steam workflow сохранён, но после переноса нужно проверить, что он пишет JSON в `public/data/steam.json` (сейчас исходный updater ожидает прежнюю структуру `data/steam.json`).
- Перед публикацией настроить GitHub Pages на публикацию `dist/` через Actions.
- Установить оригинальные Liquid Glass компоненты и заменить временные оболочки.
