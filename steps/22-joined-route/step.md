---
chapter: Участие
title: Куда я записан
open: server/participants/routes.ts
---
Последний маршрут сервера: список событий, на которые человек записался. Его адрес — `/api/me/events`.

## Достаём связанное

В `participants` лежат только номера, а нам нужны сами события. Попросим TypeORM подтянуть их по связи `event`:

```ts
const rows = await participants.find({
  where: { userId: request.user.id },
  relations: { event: true },
  order: { event: { startsAt: 'ASC' } },
});
```

- `where` — только мои записи;
- `relations` — к каждой добавить её событие;
- `order` — сначала ближайшие.

Вернётся список записей, и в каждой есть поле `event`. Оставьте только события, поможет `map`.

Сервер готов целиком. Дальше займёмся тем, что видит человек.
