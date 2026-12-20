# W0nez — React MPA migration (v15)

React 19 + TypeScript + Vite + Tailwind CSS 4. Каждая страница имеет отдельный HTML entry point.

## Запуск
```bash
npm install
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json --yes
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
В приложении используются оригинальные `GlassButton` и `GlassCard` из `@/components/liquid-glass`. GitHub Actions устанавливает их из официального реестра перед сборкой. Для локальной разработки выполни команду установки выше. Исходники библиотеки не изменяй.

## Гостевая книга Supabase
1. В Supabase открой SQL Editor и выполни `supabase/guestbook.sql`.
2. В GitHub открой Settings → Secrets and variables → Actions → Variables → New repository variable.
3. Создай переменную `SUPABASE_PUBLISHABLE_KEY` и вставь туда публичный Publishable key из Supabase → Project Settings → API Keys. Допустим также legacy `anon` key. Не используй `service_role` или Secret key.
4. В Supabase → Authentication → Users создай пользователя администратора.
5. В SQL Editor выдай ему права, заменив email на адрес созданного пользователя:
   ```sql
   insert into public.guestbook_admins (user_id)
   select id from auth.users where email = 'admin@example.com'
   on conflict (user_id) do nothing;
   ```
6. После добавления переменной запусти GitHub Actions → Build and deploy React site → Run workflow. Ключ встраивается в клиентскую сборку и является публичным; безопасность удаления обеспечивает RLS, а не сокрытие ключа.

## Музыкальная страница и Supabase Storage

1. В Supabase SQL Editor выполни файл supabase/music-storage.sql после настройки гостевой книги.
2. Скрипт создаёт публичный bucket music для прослушивания, но разрешает загрузку и замену файлов только пользователям из guestbook_admins.
3. Войди как администратор на странице гостевой книги, затем открой страницу «Музыка».
4. В блоке управления аудиофайлом выбери MP3. Файл сохранится в music/KYLÖM.mp3; загрузка поддерживает возобновление и показывает прогресс.

Публичный bucket означает, что посетители смогут прослушивать и скачивать файл. Ключ service_role не используется в браузере.

Для гостевой книги используется таблица `guestbook_messages` и `guestbook_admins` с политиками из `supabase/guestbook.sql`. Форма поддерживает публикацию, обновление списка, вход/выход администратора и удаление сообщений только для аккаунтов из `guestbook_admins`.

## Сохранено
`data/*.json`, SQL Supabase, Steam updater и workflow GitHub Actions сохранены. Старые JS-файлы гостевой книги оставлены в репозитории как историческая версия; React-страница использует `src/lib/supabase.ts`.
