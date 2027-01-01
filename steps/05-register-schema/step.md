---
chapter: Аккаунты
title: Проверяем данные
open: server/auth/routes.ts
---
Сейчас сервер верит всему, что прислали. Можно отправить пустое имя или пароль из одной буквы. Поставим проверку.

## Схема

Правила удобно описать через Zod. Это список полей и требований к ним:

```ts server/auth/schemas.ts
import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Некорректная почта')),
  name: z.string().trim().min(2, 'Имя — от 2 символов'),
  password: z.string().min(8, 'Пароль — от 8 символов'),
});
```

`trim` убирает пробелы по краям, `toLowerCase` делает буквы маленькими. Иначе `Anna@…` и `anna@…` стали бы разными людьми. Правило `pipe` передаёт уже исправленную почту на проверку.

## Применяем

```ts server/auth/routes.ts
const { email, name } = registerSchema.parse(request.body);
```

`parse` вернёт чистые данные, а если они не подходят, бросит ошибку. Подсказка `as { … }` больше не нужна: типы TypeScript возьмёт из схемы.

Отправьте плохие данные из [«Запросов»](ide:http). Придёт статус 500, будто сломался сервер. Это исправим на следующем шаге.
