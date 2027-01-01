---
chapter: Действия с событием
title: Иду или не иду
open: src/pages/EventPage.tsx
---
Добавим главное: кнопку записи. Кто уже записан, увидит «Не пойду», остальные — «Участвовать».

## Запросы

В `eventsApi` нужны три метода:

- `joined` — мои записи, `GET /me/events`;
- `join` — `POST /events/5/join`;
- `leave` — `DELETE` на тот же адрес.

У последних двух ответ нам не нужен, поэтому и тип указывать незачем:

```ts src/api/events.ts
join: (id: number) => request(`/events/${id}/join`, 'POST'),
```

## Кнопка отдельно

Страница уже большая, поэтому кнопку вынесем в `src/components/JoinButton.tsx`. Она сама узнает, записан ли человек:

```tsx src/components/JoinButton.tsx
const { data: joined, error: loadError, reload } = useLoad(eventsApi.joined);
const { run, busy, error } = useAction();

if (loadError) return <Alert type="error" title={loadError} />;
if (!joined) return <Spin />;
const isJoined = joined.some((event) => event.id === eventId);
```

Ошибок здесь две, при загрузке и при нажатии, поэтому первую назвали `loadError`. `some` отвечает, есть ли в списке хотя бы один подходящий.

По нажатию отправляем запрос и обновляем список через `reload`. Кнопка поменяется сама:

```tsx
const toggle = () =>
  run(async () => {
    await (isJoined ? eventsApi.leave(eventId) : eventsApi.join(eventId));
    await reload();
  });
```

Под кнопкой покажите `error`: последнее место могли занять раньше вас. Поставьте `<JoinButton eventId={event.id} />` в конец страницы.
