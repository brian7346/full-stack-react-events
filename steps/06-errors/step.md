---
chapter: Аккаунты
title: Ошибки в одном месте
open: server/app.ts
---
Если человек ошибся в форме, сервер должен ответить 400 и объяснить, что не так. Делать это в каждом маршруте утомительно, поэтому заведём одно место для всех ошибок.

## Обработчик

Любая ошибка, брошенная в маршруте, попадает сюда:

```ts server/app.ts
app.setErrorHandler((error: Error & { statusCode?: number }, request, reply) => {
  if (error instanceof ZodError) {
    return reply.code(400).send({ message: error.issues[0].message });
  }
  if (error.statusCode && error.statusCode < 500) {
    return reply.code(error.statusCode).send({ message: error.message });
  }
  console.error(error);
  return reply.code(500).send({ message: 'Что-то пошло не так' });
});
```

Здесь три случая:

- **данные не прошли схему** — 400 и текст первого нарушенного правила;
- **отказ с известным статусом** — отвечаем им же;
- **всё остальное** — наша поломка. Подробности печатаем себе в терминал, человеку говорим общими словами.

`ZodError` берём из `zod`. Обработчик ставьте сразу после `Fastify()`, до маршрутов.
