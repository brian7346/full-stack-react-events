---
chapter: Страницы
title: Форма входа
open: src/pages/LoginPage.tsx
---
Соберём первую форму. В Ant Design форма сама помнит, что ввели, и сама показывает ошибки.

## Одно поле

```tsx
<Form.Item
  name="email"
  label="Почта"
  rules={[{ required: true, type: 'email', message: 'Введите почту' }]}
>
  <Input />
</Form.Item>
```

- `name` — под этим именем значение придёт в данных формы;
- `label` — подпись над полем;
- `rules` — правила. Не выполнено — под полем появится `message`.

## Вся форма

```tsx
<Form layout="vertical" onFinish={submit}>
  …поля…
  <Button type="primary" htmlType="submit">Войти</Button>
</Form>
```

`onFinish` сработает, только когда все правила выполнены. Он получит готовый объект, пока просто напечатаем его:

```tsx
const submit = (data: { email: string; password: string }) => console.log(data);
```

Для пароля возьмите `<Input.Password />`: в нём есть кнопка «показать». Правило одно, поле обязательное: «Введите пароль».

> Сервер всё равно проверит данные сам. Правила в форме нужны, чтобы человек увидел ошибку сразу.
