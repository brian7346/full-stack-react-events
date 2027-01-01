---
chapter: Связь с сервером
title: Если сервер отказал
open: src/pages/LoginPage.tsx
---
Введите неверный пароль: на экране ничего не произойдёт. Сервер ответил отказом, но человек об этом не узнал.

## А если нет связи

Отказ сервера `request` уже превращает в ошибку с понятным текстом. Но когда пропал интернет, `fetch` падает сам, и текст у него английский. Заменим его:

```ts src/api/request.ts
const response = await fetch(…).catch(() => {
  throw new Error('Не получилось связаться с сервером');
});
```

## Общая работа форм

Каждому действию нужно одно и то же: показать, что идёт отправка, и поймать ошибку. Вынесем это в свой хук:

```ts src/hooks/useAction.ts
export function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return { run, busy, error };
}
```

Блок `finally` выполнится в любом случае, и кнопка не останется крутиться навсегда.

## На странице

```tsx src/pages/LoginPage.tsx
const { run, busy, error } = useAction();

const submit = (data: LoginInput) =>
  run(async () => {
    await authApi.login(data);
    navigate('/');
  });
```

Кнопке передайте `loading={busy}`, а под формой покажите ошибку: `{error && <Alert type="error" title={error} />}`. `Alert` — из `antd`.
