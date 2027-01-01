---
chapter: Аккаунты
title: Защищённый маршрут
open: server/auth/routes.ts
---
Токен выдаём, теперь научимся его проверять. Клиент присылает его в заголовке:

```
Authorization: Bearer eyJhbGciOi…
```

## Охрана

Напишем функцию, которая сработает до маршрута. Она проверит токен и либо пропустит запрос, либо откажет:

```ts server/auth/guard.ts
import type { FastifyRequest } from 'fastify';
import { HttpError } from '../http-error';

export async function guard(request: FastifyRequest) {
  try {
    await request.jwtVerify();
  } catch {
    throw new HttpError(401, 'Нужно войти');
  }
}
```

`jwtVerify` проверяет подпись и срок, а содержимое токена кладёт в `request.user`. Что там лежит, расскажем TypeScript в том же файле:

```ts server/auth/guard.ts
declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { id: number };
    user: { id: number };
  }
}
```

Чтобы эта запись подействовала, сверху нужен `import '@fastify/jwt'`.

## Ставим на маршрут

Охрану пишут между адресом и обработчиком. Маршрут `/me` отвечает на вопрос «кто я»:

```ts server/auth/routes.ts
app.get('/me', { preHandler: guard }, async (request) => { … });
```

Найдите человека по `request.user.id` и верните `{ user }` без хеша. Если в базе его больше нет, ответьте 401.
