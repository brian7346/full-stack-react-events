---
chapter: Участие
title: Кто куда идёт
open: server/db.ts
---
Один человек ходит на много событий, и на одно событие приходит много людей. В один столбец это не записать, нужна отдельная таблица.

## Строка — это одна запись

«Анна идёт на встречу номер 5» — одна строка в таблице `participants`. Хватит двух столбцов: какое событие и какой человек.

```ts server/entities/Participant.ts
@Entity('participants')
export class Participant {
  @PrimaryColumn({ type: 'int' })
  eventId!: number;

  @PrimaryColumn({ type: 'int' })
  userId!: number;

  @ManyToOne(() => Event, { onDelete: 'CASCADE' })
  event!: Event;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user!: User;
}
```

## Два ключа вместе

`@PrimaryColumn` стоит дважды, значит, ключ составной: неповторимой должна быть пара. Анна может пойти на разные события, но записаться на одно и то же дважды база ей не даст.

Добавьте класс в `entities` и сделайте репозиторий `participants`. Связи между таблицами видно во вкладке [«База»](ide:db).
