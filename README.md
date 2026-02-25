# Sales Plan Web

🚀 Веб-версия приложения Sales Plan для управления проектами и продажами.

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-blue)
![React](https://img.shields.io/badge/React-19.2.3-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06b6d4)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-black)

## 🎯 О приложении

Sales Plan Web - это полнофункциональное веб-приложение для управления проектами продаж, отслеживания расходов и доходов, с красивой визуализацией данных и поддержкой многоязычности.

Это веб-версия мобильного приложения iOS testCursor с тем же функционалом, оптимизированная для работы на большом экране.

## ✨ Основные функции

- 📊 **Dashboard** - Панель управления с ключевыми метриками
- 📋 **Управление проектами** - CRUD операции с проектами
- 💰 **Финансовый учёт** - Отслеживание доходов и расходов
- 📈 **Аналитика** - Интерактивные графики и диаграммы
- 🌍 **Многоязычность** - Поддержка русского и английского языков
- 🎨 **Темы оформления** - 5 цветовых схем на выбор
- 🔐 **Безопасность** - Аутентификация через Supabase с RLS
- 📱 **Адаптивный дизайн** - Работает на мобильных, планшетах и ПК

## 🚀 Быстрый старт

### Требования

- Node.js 18+
- npm или yarn
- Аккаунт Supabase

### Установка

1. **Клонируйте репозиторий и установите зависимости**

```bash
npm install
```

2. **Настройте Supabase**

Следуйте руководству в файле SETUP.md для настройки БД и создания таблиц.

3. **Создайте `.env.local` файл**

```bash
cp .env.example .env.local
```

Заполните переменные вашими Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

4. **Запустите приложение**

```bash
npm run dev
```

Откройте http://localhost:3000 в браузере.

## 📁 Структура проекта

```
sales-plan-web/
├── app/                    # Next.js App Router
│   ├── auth/              # Аутентификация (login, register)
│   ├── dashboard/         # Главная панель
│   ├── projects/          # Управление проектами
│   ├── analytics/         # Аналитика и графики
│   ├── settings/          # Параметры
│   └── layout.tsx         # Root layout
├── components/            # React компоненты
│   ├── ui/               # UI компоненты (Button, Input, Card и т.д.)
│   └── Navigation.tsx     # Навигация
├── lib/                   # Утилиты и сервисы
│   ├── types.ts          # TypeScript типы
│   ├── supabase.ts       # Supabase конфиг
│   ├── store.ts          # Zustand store
│   ├── i18n.ts           # Локализация
│   ├── utils.ts          # Утилиты
│   └── services/         # Сервисы для работы с API
├── public/               # Статические файлы
└── SETUP.md              # Руководство по настройке
```

## 🏗️ Технологический стек

### Frontend
- Next.js 16 - React фреймворк
- React 19 - UI библиотека
- TypeScript - Статическая типизация
- Tailwind CSS 4 - Утилиты для стилизации
- Zustand - Управление состоянием
- Recharts - Визуализация данных

### Backend & Database
- Supabase - Backend as a Service
- PostgreSQL - Реляционная БД
- Supabase Auth - Аутентификация

## 🚀 Деплой

### На Vercel

```bash
npm install -g vercel
vercel
```

### На свой сервер

```bash
npm run build
npm run start
```

## 📚 Документация

- SETUP.md - Подробное руководство по настройке
- FEATURES.md - Полный список функций

## 📄 Лицензия

MIT License

---

**Разработано:** февраль 2026
