---
chapter: Связь с сервером
title: Запоминаем вход
open: src/stores/auth.ts
---
Обновите страницу после входа: сайт вас забыл. Память хранилища живёт до перезагрузки, а токен мы вообще не сохраняли.

## Сохраняем токен

`localStorage` — память браузера, она перезагрузку переживает. Вход и регистрация теперь делают два дела, поэтому вынесем их в одну функцию внутри `create`:

```ts src/stores/auth.ts
export const useAuth = create<AuthState>((set) => {
  const enter = ({ user, token }: AuthAnswer) => {
    localStorage.setItem('token', token);
    set({ user });
  };

  return {
    user: null,
    login: async (data) => enter(await authApi.login(data)),
    …
  };
});
```

## Прикладываем к запросам

Все запросы проходят через `request`, поэтому заголовок достаточно добавить в одном месте:

```ts src/api/request.ts
const headers: Record<string, string> = {};
if (body) headers['Content-Type'] = 'application/json';

const token = localStorage.getItem('token');
if (token) headers.Authorization = `Bearer ${token}`;
```

А в `fetch` теперь передаём готовые `headers`.

## Вспоминаем при запуске

Добавьте в `authApi` метод `me`: он спрашивает `/auth/me` и возвращает `{ user }`. А в хранилище — `restore`:

```ts src/stores/auth.ts
restore: async () => {
  try {
    if (localStorage.getItem('token')) set(await authApi.me());
  } catch {
    localStorage.removeItem('token');
  }
},
```

Если токен устарел, сервер откажет, и мы его выбросим. Вызвать `restore` нужно один раз, при запуске приложения:

```tsx src/App.tsx
const restore = useAuth((state) => state.restore);
useEffect(() => {
  restore();
}, [restore]);
```
