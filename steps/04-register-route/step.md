---
chapter: Аккаунты
title: Читаем тело запроса
open: server/app.ts
---
Начинаем регистрацию. Пока без базы: примем данные и вернём их обратно.

## Свой файл для аккаунтов

Чтобы `app.ts` не разрастался, маршруты про аккаунты вынесем. В Fastify это делает плагин: функция, которая получает `app` и добавляет в него маршруты.

```ts server/auth/routes.ts
import type { FastifyInstance } from 'fastify';

export async function authRoutes(app: FastifyInstance) {
  app.post('/register', async (request, reply) => { … });
}
```

```ts server/app.ts
await app.register(authRoutes, { prefix: '/api/auth' });
```

Вместе получается `/api/auth/register`.

## Тело запроса

Данные формы приходят в теле запроса, в виде JSON. Fastify читает его сам, данные лежат в `request.body`. Что именно прислали, TypeScript не знает, поэтому пока подскажем ему:

```ts
const { email, name } = request.body as { email: string; name: string };
```

Когда что-то создано, отвечают статусом 201:

```ts
return reply.code(201).send({ … });
```
