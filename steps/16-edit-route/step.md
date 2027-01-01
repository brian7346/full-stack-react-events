---
chapter: События
title: Правит только хозяин
open: server/events/find.ts
---
Событие могут перенести или переименовать. Но сделать это вправе только тот, кто его создал.

## Два разных отказа

- **401** — мы не знаем, кто вы. Этим занимается охрана.
- **403** — знаем, но вам нельзя. Это проверим сейчас.

```ts server/events/find.ts
export async function findOwnEvent(id: string, userId: number) {
  const event = await findEvent(id);
  if (event.ownerId !== userId) throw new HttpError(403, 'Это событие создали не вы');
  return event;
}
```

## Правим часть полей

Метод `PATCH` меняет только то, что прислали. Новая схема не нужна: `partial` делает все поля необязательными.

```ts server/events/routes.ts
const changes = eventSchema.partial().parse(request.body);
return events.save({ ...event, ...changes });
```

Берём старое событие и накладываем сверху изменения. У него уже есть `id`, поэтому `save` не создаст новую строку, а обновит прежнюю.
