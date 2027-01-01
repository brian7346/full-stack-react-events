---
chapter: События на странице
title: Список событий
open: src/pages/EventsPage.tsx
---
Покажем события на главной. Нужны запрос, загрузка и карточки.

## Запрос

Заведите `src/api/events.ts` по образцу `auth.ts`. В нём тип `EventItem` с теми же полями, что в таблице, и `eventsApi` с методом `list`. Дата из JSON приходит строкой, поэтому `startsAt: string`.

## Загрузка

Загружать данные при открытии придётся на каждой странице, поэтому снова сделаем хук:

```ts src/hooks/useLoad.ts
export function useLoad<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = () =>
    load().then(setData, (e: Error) => setError(e.message));

  useEffect(() => {
    reload();
  }, []);

  return { data, error, reload };
}
```

Пустые скобки в `useEffect` значат «один раз, при открытии». `reload` пригодится, когда данные нужно обновить.

## Три состояния

```tsx src/pages/EventsPage.tsx
const { data, error } = useLoad(eventsApi.list);

if (error) return <Alert type="error" title={error} />;
if (!data) return <Spin />;
```

Сначала ошибка, потом ожидание, и только потом сам список. Его вынесем в `src/components/EventList.tsx`, он понадобится ещё на одной странице. Каждое событие — `<Card key={event.id} title={event.title}>` с адресом внутри. Если список пуст, напишите «Событий пока нет».
