---
chapter: Участие
title: Записываемся
open: server/app.ts
---
Теперь маршрут, который добавляет строку в `participants`: `POST /api/events/5/join` значит «я иду на событие 5».

## Отдельный файл

Участие — своя тема, поэтому маршруты положим в `server/participants/routes.ts`, в плагин `participantRoutes`. Подключите его в `app.ts` с адресом `/api`. Полный адрес маршрута тогда `/events/:id/join`.

Начало такое же, как у событий: `addHook` с охраной и тип `WithId`.

## Запись

```ts
const event = await findEvent(request.params.id);
await participants.insert({ eventId: event.id, userId: request.user.id });
return reply.code(201).send({ message: 'Вы участвуете' });
```

`insert` только добавляет новую строку, этим он и отличается от `save`.

## Своё событие

Хозяин и так там будет. Если он пробует записаться, отвечаем 400 «Это ваше событие». Проверку ставьте до `insert`.
