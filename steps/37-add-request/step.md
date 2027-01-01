---
chapter: События на странице
title: Сохраняем событие
open: src/pages/AddEventPage.tsx
---
Форма готова, осталось отправить данные на сервер.

## Время без часового пояса

Поле даёт `2031-03-08T18:30`. В чьём это часовом поясе, из строки не понять. Браузер знает, где находится человек, поэтому точный момент посчитаем здесь:

```ts src/dates.ts
export const toServerDate = (value: string) => dayjs(value).toISOString();
```

## Запрос

```ts src/api/events.ts
export type EventInput = Omit<EventItem, 'id' | 'ownerId'>;
```

`Omit` берёт готовый тип и убирает лишнее: номер и хозяина назначит сервер. Добавьте в `eventsApi` метод `add`: он шлёт `POST` на `/events`.

## Страница

Здесь всё знакомо по форме входа: `useAction`, `navigate('/')` и `Alert` с ошибкой. Перед отправкой замените дату:

```tsx src/pages/AddEventPage.tsx
await eventsApi.add({ ...data, startsAt: toServerDate(data.startsAt) });
```
