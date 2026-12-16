# Kanban Desk [Тестовое задание]

Канбан-доска с перетаскиванием задач между колонками, поиском и формой создания/редактирования задач.

## Деплой

[https://snitchik.github.io/kanban-board](https://snitchik.github.io/kanban-board)

## Архитектура и структура

По мотивам `alan2207/bulletproof-react`:

- `app/` — точка входа и глобальные стили
- `pages/` — страницы приложения
- `features/` — фичи по доменам (kanban: API, компоненты, типы, утилиты)
- `components/ui/` — переиспользуемый UI-кит (кнопка, инпут)
- `libs/` — helpers (storage, иконки)
- `utils/` — чистые утилиты (даты, дебаунс, query-параметры)

Сборка попадает в `dist/`, исходники — в `src/`.

## Технологии

React 18 + TypeScript, Webpack, `@dnd-kit/core`, `@tanstack/react-query`, `react-hook-form`, Jest.

Node.js **v18.18.0**

## Команды

Установить зависимости:
```
npm i
```

Запустить dev-сервер:
```
npm start
```

Собрать для продакшена:
```
npm run build
```

Запустить тесты:
```
npm run test
```

Проверить линтер (ESLint + Stylelint):
```
npm run lint
```

Автофикс линтера:
```
npm run lint:fix
```
