# 06-notehub-nextjs

NoteHub — застосунок для зберігання, створення, видалення та пошуку нотаток через [NoteHub API](https://notehub-public.goit.study/api/docs), перенесений на Next.js (App Router).
Домашнє завдання №6 «Заняття 12» (GoIT, React).

## Маршрути

- `/` — головна сторінка з описом застосунку;
- `/notes` — список нотаток із пошуком, пагінацією та створенням нової нотатки;
- `/notes/[id]` — сторінка з деталями однієї нотатки.

Сторінки `/notes` і `/notes/[id]` рендеряться на сервері: дані попередньо завантажуються через TanStack Query (`prefetchQuery`), а кеш гідратується на клієнті (`HydrationBoundary`). Клієнтська логіка — у `app/notes/Notes.client.tsx` та `app/notes/[id]/NoteDetails.client.tsx`.

## Запуск

1. Отримайте персональний токен у [документації бекенда](https://notehub-public.goit.study/api/docs) (`POST /auth`).
2. Скопіюйте `.env.example` у `.env` і впишіть токен:

   ```
   NEXT_PUBLIC_NOTEHUB_TOKEN=your_token
   ```

3. Встановіть залежності та запустіть:

   ```bash
   npm install
   npm run dev
   ```

На Vercel додайте `NEXT_PUBLIC_NOTEHUB_TOKEN` у Project Settings → Environment Variables.

## Скрипти

- `npm run dev` — сервер розробки;
- `npm run build` / `npm start` — production-збірка та її запуск;
- `npm run lint` — ESLint;
- `npm run format` / `npm run format:check` — Prettier.

## Стек

Next.js (App Router), React, TypeScript, TanStack Query, axios, React Paginate, Formik, Yup, use-debounce, react-hot-toast, CSS Modules.
