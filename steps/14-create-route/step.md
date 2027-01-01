---
chapter: События
title: Создаём событие
open: server/events/routes.ts
---
Список есть, но он пустой. Научим сервер принимать новые события.

## Схема

```ts server/events/schemas.ts
export const eventSchema = z.object({
  title: z.string().trim().min(1, 'Введите название'),
  …
  startsAt: z.coerce.date('Укажите дату и время'),
  capacity: z.number().int().positive('Нужно хотя бы одно место'),
});
```

Дату в JSON не передать, она приходит строкой. `coerce` превратит строку в настоящую дату, а если не получится, сообщит об ошибке. Поля `description` и `address` допишите сами по образцу `title`.

## Кто хозяин

Номер хозяина берём из токена, а не из тела запроса. В теле можно написать чужой номер, а токен не подделать:

```ts
const event = await events.save({ ...data, ownerId: request.user.id });
```

Лишние поля схема отбросит сама: если кто-то пришлёт свой `ownerId`, в `data` его не будет.
