---
chapter: События на странице
title: Форма события
open: src/App.tsx
---
Чтобы создавать события, нужна форма. Сделаем её отдельным компонентом: позже она пригодится и для правки.

## Форма не знает, что будет дальше

Она собирает данные и отдаёт их наружу. Отправить их или напечатать, решает страница:

```tsx src/components/EventForm.tsx
export interface EventFormData {
  title: string;
  description: string;
  address: string;
  startsAt: string;
  capacity: number;
}

interface Props {
  busy: boolean;
  onSubmit: (data: EventFormData) => void;
}
```

Внутри — знакомая `Form`, где `onFinish={onSubmit}`. Поля такие:

- `title` — «Введите название», обычный `<Input />`;
- `description` — «Добавьте описание», многострочный `<Input.TextArea />`;
- `address` — «Укажите адрес»;
- `startsAt` — «Укажите дату и время», `<Input type="datetime-local" />`;
- `capacity` — «Укажите, сколько мест», `<InputNumber min={1} />`. Он отдаёт число, а не строку.

Все поля обязательные. На кнопке — «Сохранить».

## Страница

Создайте `AddEventPage` с заголовком «Новое событие» и адресом `/events/new`, внутри `Private`. Пока пусть печатает данные в консоль. На главную поставьте кнопку «Создать», которая сюда ведёт.
