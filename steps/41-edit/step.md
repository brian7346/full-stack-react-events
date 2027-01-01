---
chapter: Действия с событием
title: Правка события
open: src/components/EventForm.tsx
---
Вторая кнопка хозяина — «Изменить». Новая форма не нужна, возьмём готовую и заполним её.

## Форма с данными

Добавьте в `EventForm` необязательное свойство `event?: EventFormData` и передайте его форме: `initialValues={event}`. Вопросительный знак значит, что при создании его можно не указывать.

Поле даты понимает только вид `2031-03-08T18:30`, поэтому нужен обратный перевод:

```ts src/dates.ts
export const toFieldDate = (value: string) => dayjs(value).format('YYYY-MM-DDTHH:mm');
```

## Запрос

```ts src/api/events.ts
edit: (id: number, data: EventInput) => request(`/events/${id}`, 'PATCH', data),
```

## Страница

`EditEventPage` с адресом `/events/:id/edit` и заголовком «Изменить событие» — это смесь двух знакомых страниц. Загружает событие, как `EventPage`, сохраняет, как `AddEventPage`, и возвращает на страницу события.

```tsx src/pages/EditEventPage.tsx
<EventForm
  event={{ ...event, startsAt: toFieldDate(event.startsAt) }}
  busy={busy}
  onSubmit={save}
/>
```

Ошибок на ней снова две: при загрузке и при сохранении. Первую назовите `loadError`, как в `JoinButton`.

Кнопку «Изменить» поставьте в `OwnerActions` рядом с «Удалить», в ряд их выстроит `<Space>`.
