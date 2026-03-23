# 88dates — Интерактивное резюме в стиле Tinder

Swipe-резюме Рукавишниковой Марии. Проект экспортирован из Figma Make и собран как React + Vite + Tailwind CSS приложение.

## Быстрый старт

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev-сервер
npm run dev

# 3. Открыть в браузере
# http://localhost:5173
```

## Сборка для продакшена

```bash
npm run build
npm run preview
```

## Стек

- **React 18** + TypeScript
- **Vite 6** (бандлер)
- **Tailwind CSS 4** (стили)
- **Motion** (анимации свайпов)
- **Lucide React** (иконки)
- **shadcn/ui** (UI-компоненты)

## Структура

```
├── index.html          # Точка входа
├── vite.config.ts      # Конфиг Vite
├── package.json        # Зависимости
├── tsconfig.json       # TypeScript
└── src/
    ├── main.tsx        # React entry
    ├── App.tsx         # Главный компонент (свайп-приложение)
    ├── components/     # Компоненты
    │   ├── SwipeScreen.tsx
    │   ├── ResumeCard.tsx
    │   ├── MatchScreen.tsx
    │   ├── ContactScreen.tsx
    │   └── ui/         # shadcn/ui
    ├── data/           # Данные карточек
    ├── assets/         # Изображения
    └── styles/         # CSS
```

## Замена фото профиля

Положите своё фото в `src/assets/profile.svg` (или `.png`/`.jpg`) и обновите импорт в:
- `src/components/ResumeCard.tsx`
- `src/components/ContactScreen.tsx`
