---
chapter: События на странице
title: Страница события
open: src/App.tsx
---
В карточке только главное. Подробности покажем на отдельной странице.

## Номер в адресе

Как и на сервере, меняющуюся часть адреса пишем через двоеточие: `path="/events/:id"`. На странице её достаёт `useParams`:

```tsx src/pages/EventPage.tsx
const { id = '' } = useParams();
const { data: event, error } = useLoad(() => eventsApi.one(id));
```

Метод `one` добавьте в `eventsApi`: он берёт `/events/${id}`. Ошибку и ожидание покажите так же, как на главной. Если события нет, сервер сам пришлёт «Такого события нет».

## Что показать

Заголовок — название события, а ниже `Descriptions`, готовый список «подпись — значение»:

```tsx
<Descriptions
  column={1}
  items={[
    { key: 'when', label: 'Когда', children: formatDate(event.startsAt) },
    …
  ]}
/>
```

Допишите адрес, число мест и описание.

В `EventList` сделайте название ссылкой: `title={<Link to={…}>…</Link>}`.
