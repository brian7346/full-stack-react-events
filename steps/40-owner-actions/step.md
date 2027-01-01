---
chapter: Действия с событием
title: Кнопки хозяина
open: src/pages/EventPage.tsx
---
Хозяину записываться на своё событие незачем. Ему нужны другие кнопки, и первая из них — «Удалить».

## Кто смотрит

```tsx src/pages/EventPage.tsx
const user = useAuth((state) => state.user);
const isOwner = event.ownerId === user?.id;
```

Хук вызывайте в начале компонента, рядом с остальными, а `isOwner` считайте уже после проверки `event`.

```tsx
{isOwner ? <OwnerActions eventId={event.id} /> : <JoinButton eventId={event.id} />}
```

## Удаление с вопросом

Удалённое не вернуть, поэтому сначала переспросим. `Popconfirm` показывает вопрос рядом с кнопкой:

```tsx src/components/OwnerActions.tsx
<Popconfirm
  title="Удалить событие? Вернуть его не получится."
  okText="Да, удалить"
  cancelText="Отмена"
  onConfirm={remove}
>
  <Button danger loading={busy}>Удалить</Button>
</Popconfirm>
```

В `remove` вызовите `eventsApi.remove(eventId)` через `useAction` и вернитесь на главную. Сам метод `remove` добавьте по образцу `leave`: адрес `/events/5`.
