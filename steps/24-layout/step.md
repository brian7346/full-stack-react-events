---
chapter: Страницы
title: Общая шапка
open: src/App.tsx
---
Шапка нужна на каждой странице. Чтобы не повторять её трижды, сделаем общую рамку.

## Папка components

В `src/components` лежит то, из чего собраны страницы. Рамка — первый такой компонент:

```tsx src/components/AppLayout.tsx
<Layout>
  <Layout.Header className="header">…</Layout.Header>
  <Layout.Content className="page">
    <Outlet />
  </Layout.Content>
</Layout>
```

`Layout` берём из `antd`. `<Outlet />` из `react-router-dom` — место, куда подставится страница. Классы `header` и `page` уже описаны в `styles.css`, других стилей не понадобится.

В шапку поставьте две ссылки: «События» на главную и «Войти» на вход.

## Подключаем

Маршрут без адреса становится рамкой для вложенных:

```tsx src/App.tsx
<Route element={<AppLayout />}>
  <Route path="/" element={<EventsPage />} />
  …
</Route>
```
