---
chapter: События
title: Одно событие
open: server/events/routes.ts
---
Для страницы события нужен маршрут, который отдаёт его по номеру.

## Номер из адреса

Двоеточие в адресе значит «здесь может быть что угодно». Значение попадёт в `request.params`:

```ts
app.get<WithId>('/:id', async (request) => {
  return findEvent(request.params.id);
});
```

`WithId` рассказывает TypeScript, что в адресе есть `id`. Объявите его над `eventRoutes`:

```ts
type WithId = { Params: { id: string } };
```

## Поиск с отказом

Искать событие придётся ещё не раз: при правке, удалении, записи. Поэтому поиск сразу вынесем:

```ts server/events/find.ts
export async function findEvent(id: string) {
  const event = await events.findOneBy({ id: Number(id) || 0 });
  if (!event) throw new HttpError(404, 'Такого события нет');
  return event;
}
```

Из адреса всегда приходит строка, `Number` делает из неё число. Если там `abc`, числа не выйдет, и мы возьмём 0. События с номером 0 не бывает, значит, ответ будет честный: 404.
