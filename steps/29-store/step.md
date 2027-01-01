---
chapter: Связь с сервером
title: Кто вошёл
open: src/components/AppLayout.tsx
---
Вход работает, но шапка всё равно предлагает «Войти». Она не знает, что на другой странице кто-то вошёл.

## Общая память

Сведения о человеке нужны и шапке, и страницам. Положим их в хранилище, до которого дотянется любой компонент. Возьмём Zustand:

```ts src/stores/auth.ts
import { create } from 'zustand';

interface AuthState {
  user: User | null;
  login: (data: LoginInput) => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  login: async (data) => {
    const { user } = await authApi.login(data);
    set({ user });
  },
}));
```

`create` делает хук. `set` меняет данные, и все, кто ими пользуется, перерисуются.

## Читаем

В скобках говорим, что именно нужно:

```tsx
const user = useAuth((state) => state.user);
```

В шапке покажите имя, если человек вошёл, а иначе ссылку «Войти». На странице входа вызывайте `login` из хранилища вместо `authApi.login`.
