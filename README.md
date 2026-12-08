# Stellar Burgers — конструктор бургеров

[Публичное демо](https://richbanker.github.io/react-burger/) · [Открыть проект](https://rebrand.ly/richbanker-burger)

[![Просмотры README](https://vbr.nathanchung.dev/badge?page_id=Richbanker.react-burger&text=README_Views)](https://github.com/Richbanker/react-burger)

Интерактивный конструктор бургеров на React и TypeScript с drag-and-drop, управлением состоянием через Redux Toolkit, маршрутизацией и проверками Vitest и Playwright.

## Основные возможности

- сборка заказа из ингредиентов с drag-and-drop;
- управление состоянием через Redux Toolkit;
- маршрутизация и модальные сценарии;
- адаптивный интерфейс;
- Playwright-сценарии конструктора с имитацией API;
- автоматические проверки кода перед коммитом.

## Стек

- React 19;
- TypeScript;
- Redux Toolkit и React Redux;
- React Router;
- React DnD;
- Vite;
- Vitest и Testing Library;
- Playwright;
- ESLint, Stylelint и Prettier;
- Husky и lint-staged.

## Качество кода

Проект использует строгую типизацию TypeScript, линтинг JavaScript/TypeScript и CSS, форматирование Prettier, а также проверки перед коммитом.

```bash
npm run check
npm test -- --run
npm run e2e
npm run build
```

Vitest проверяет Redux-редьюсеры. Playwright проверяет перетаскивание ингредиентов, карточки ингредиентов и создание заказа, используя записанные ответы API.

## Локальный запуск

```bash
git clone https://github.com/Richbanker/react-burger.git
cd react-burger
npm ci
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Структура проекта

Основной код расположен в `src`. Компоненты интерфейса, страницы, Redux-логика, утилиты и тесты разделены по зонам ответственности.

## Архитектура

- Redux Toolkit хранит ингредиенты, состояние конструктора, пользователя и заказы;
- React DnD отвечает за добавление и перестановку ингредиентов;
- React Router разделяет каталог, ленту заказов, профиль и модальные сценарии. Маршруты после `#` поддерживают прямые ссылки и перезагрузку на GitHub Pages;
- API-вызовы и обновление токена вынесены в сервисный слой;
- WebSocket обновляет публичную ленту заказов и историю заказов пользователя.

## Статус

Учебный проект, используемый как демонстрация современного React-стека, управления состоянием, drag-and-drop и базового end-to-end тестирования.
