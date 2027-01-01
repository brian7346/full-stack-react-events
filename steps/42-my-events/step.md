---
chapter: Действия с событием
title: Мои события
open: src/App.tsx
---
Последняя страница: события, которые человек создал, и те, на которые записан. Почти всё для неё уже есть.

## Два запроса сразу

```tsx src/pages/MyEventsPage.tsx
const { data, error } = useLoad(() => Promise.all([eventsApi.list(), eventsApi.joined()]));
```

`Promise.all` отправляет оба запроса вместе и ждёт, пока придут оба ответа. В `data` окажется пара списков:

```tsx
const [all, joined] = data;
const created = all.filter((event) => event.ownerId === user?.id);
```

## Вкладки

```tsx
<Tabs
  items={[
    { key: 'created', label: 'Созданные', children: <EventList events={created} /> },
    { key: 'joined', label: 'Участвую', children: <EventList events={joined} /> },
  ]}
/>
```

`Tabs` сам помнит, какая вкладка открыта. А `EventList` пригодился второй раз, ради этого мы его и выносили.

Адрес страницы — `/my`, заголовок — «Мои события». Ссылку на неё поставьте в шапку для тех, кто вошёл.

На этом приложение готово: от таблиц в базе до последней кнопки. Скачайте его и запустите у себя, что для этого нужно, написано в `README.md`.
