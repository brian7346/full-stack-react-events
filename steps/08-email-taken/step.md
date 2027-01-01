---
chapter: Аккаунты
title: Почта уже занята
open: server/auth/routes.ts
---
Зарегистрируйтесь дважды с одной почтой: придёт 500. База не пустила повтор, ведь мы попросили `unique`. Но человеку нужен понятный ответ.

## Своя ошибка

Отказов со статусом и текстом будет много, поэтому сделаем для них класс:

```ts server/http-error.ts
export class HttpError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
  }
}
```

Обработчик ошибок в `app.ts` уже умеет с ним работать: он смотрит на `statusCode`.

## Проверяем почту

`findOneBy` ищет одну строку. Если её нет, вернёт `null`:

```ts
if (await users.findOneBy({ email })) {
  throw new HttpError(409, 'Эта почта уже занята');
}
```

409 значит «конфликт»: запрос правильный, но спорит с тем, что уже есть. Ставьте проверку до `bcrypt.hash`, чтобы не считать хеш зря.
