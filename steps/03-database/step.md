---
chapter: Сервер
title: Подключаем базу
open: server/app.ts
---
Таблица описана, но самой базы ещё нет. Подключим её.

## Postgres без установки

Обычно PostgreSQL — отдельная программа. Мы возьмём PGlite: тот же Postgres, но в виде пакета. Данные он сложит в папку `pgdata`.

```ts server/db.ts
import { DataSource } from 'typeorm';
import { PGliteDriver } from 'typeorm-pglite';
import { User } from './entities/User';

export const db = new DataSource({
  type: 'postgres',
  driver: new PGliteDriver({ dataDir: './pgdata' }).driver,
  entities: [User],
  synchronize: true,
});

export const users = db.getRepository(User);
```

- `entities` — список наших таблиц;
- `synchronize` — TypeORM сам создаст таблицы по классам;
- `users` — репозиторий: через него ищут и сохраняют людей.

> На настоящем сервере `synchronize` выключают и меняют таблицы миграциями: иначе неосторожная правка класса может стереть данные.

## Включаем при запуске

Первой строкой в `createApp`:

```ts server/app.ts
await db.initialize();
```

И пусть `/api/health` показывает, сколько людей в базе: `await users.count()`. Так видно, что база отвечает.

Когда сервер перезапустится, откройте вкладку [«База»](ide:db): там появится таблица `users`.
