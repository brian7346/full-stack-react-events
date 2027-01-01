---
chapter: Аккаунты
title: Выдаём токен
open: server/app.ts
---
Сервер не помнит, кто присылал прошлый запрос. Поэтому после регистрации выдадим человеку токен, вроде пропуска. Дальше он будет показывать его в каждом запросе.

## Что внутри

JWT — это данные и подпись. Прочитать их может кто угодно, а подделать нельзя: для подписи нужен секрет, который знает только сервер. Поэтому внутрь кладём номер человека, но ничего тайного.

## Подключаем

```ts server/app.ts
import jwt from '@fastify/jwt';

await app.register(jwt, {
  secret: process.env.JWT_SECRET ?? 'dev-secret-only-for-learning',
});
```

Эта строка стоит до `authRoutes`. Плагин добавляет `app.jwt`, и токен получается так:

```ts
app.jwt.sign({ id: user.id }, { expiresIn: '30d' })
```

Верните его рядом с `user`. Вход ответит так же, поэтому удобно сразу собрать весь ответ в одной функции внутри `authRoutes`:

```ts server/auth/routes.ts
const answer = (user: User) => ({
  user: toPublic(user),
  token: app.jwt.sign({ id: user.id }, { expiresIn: '30d' }),
});
```
