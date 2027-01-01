---
chapter: Связь с сервером
title: Отправляем регистрацию
open: src/pages/RegisterPage.tsx
---
Регистрация отвечает тем же, что и вход: человеком и токеном. Поэтому повторим знакомый путь, в три остановки.

1. **Запрос.** В `src/api/auth.ts` добавьте тип `RegisterInput` и метод `register`. Тип удобно получить из готового:

```ts src/api/auth.ts
export interface RegisterInput extends LoginInput {
  name: string;
}
```

2. **Хранилище.** В `src/stores/auth.ts` добавьте `register`: он запоминает человека так же, как `login`.

3. **Страница.** `RegisterPage` берёт `register` из хранилища, запускает его через `useAction` и открывает главную. Ошибку показывает тем же `Alert`.

После регистрации человек сразу внутри, входить отдельно не нужно.
