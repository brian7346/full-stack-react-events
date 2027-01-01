---
chapter: Страницы
title: Страницы и адреса
open: src/App.tsx
---
Переходим к интерфейсу. Начнём с трёх почти пустых страниц: список событий, вход, регистрация.

## Папка pages

Каждому адресу — своя страница, каждой странице — свой файл в `src/pages`. Открыл папку и сразу видишь, из чего состоит приложение.

Кнопки, поля и карточки возьмём готовые, из библиотеки Ant Design. Заголовок тоже: `<Typography.Title>` из `antd`.

## Адреса

React Router показывает компонент по адресу и меняет страницу без перезагрузки:

```tsx src/App.tsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<EventsPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
  </Routes>
</BrowserRouter>
```

## Что на страницах

- `EventsPage.tsx` — заголовок «Все события»;
- `LoginPage.tsx` — «Вход» и ссылка «Зарегистрироваться»;
- `RegisterPage.tsx` — «Регистрация» и ссылка «Войти».

Ссылку пишем через `<Link to="/register">` из `react-router-dom`. Обычная `<a>` перезагрузила бы всё приложение.
