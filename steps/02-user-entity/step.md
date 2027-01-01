---
chapter: Сервер
title: Таблица людей
open: server/app.ts
---
Данные будем хранить в PostgreSQL. Писать SQL руками не придётся: возьмём TypeORM. В нём таблица — это обычный класс.

## Класс — это таблица

Такой класс называют сущностью. Каждое поле становится столбцом. Вот как выглядела бы таблица книг:

```ts
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'text', unique: true })
  isbn!: string;

  @Column({ type: 'text' })
  title!: string;
}
```

Слова с `@` — декораторы. Они рассказывают TypeORM, что значит поле:

- `@PrimaryGeneratedColumn()` — номер, который база раздаёт сама: 1, 2, 3…
- `@Column` — обычный столбец, `type` задаёт его тип в базе;
- `unique: true` — двух книг с одним номером база не примет.

Восклицательный знак говорит TypeScript: «значение будет, его поставит база».

## Ваша таблица

Создайте файл `server/entities/User.ts`. В нём класс `User`, таблица `users`: номер `id`, почта `email`, имя `name` и `passwordHash`. Почему не просто пароль, узнаем чуть позже. Подумайте, какое поле не должно повторяться у двух людей.
