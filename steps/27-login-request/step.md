---
chapter: Связь с сервером
title: Отправляем вход
open: src/pages/LoginPage.tsx
---
Форма собирает данные, сервер умеет их принимать. Соединим их.

## Одно место для запросов

Запрос из браузера отправляет `fetch`. Чтобы не повторять настройки каждый раз, обернём его в свою функцию:

```ts src/api/request.ts
export async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: JSON.stringify(body),
  });
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}
```

- `T` — что придёт в ответ, укажем при вызове;
- 204 значит, что тела у ответа нет, читать нечего;
- отказ сервера `fetch` ошибкой не считает. Поэтому смотрим на `response.ok` и бросаем её сами.

## Запросы про аккаунт

Страницам незачем знать адреса и методы. Сложим их в отдельный файл:

```ts src/api/auth.ts
export const authApi = {
  login: (data: LoginInput) => request<AuthAnswer>('/auth/login', 'POST', data),
};
```

Типы опишите тут же: `User` — это `id`, `email` и `name`, `AuthAnswer` — `user` и `token`, а `LoginInput` — почта и пароль.

## На странице

```tsx src/pages/LoginPage.tsx
const navigate = useNavigate();

const submit = async (data: LoginInput) => {
  await authApi.login(data);
  navigate('/');
};
```

`useNavigate` из `react-router-dom` даёт функцию, которая открывает другую страницу. Сработает она только после удачного ответа: при отказе `request` бросит ошибку, и до неё дело не дойдёт.
