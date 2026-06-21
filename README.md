# MOKKOS — сайт ресторана (Кокшетау)

Production-ready проект на Next.js 16 (App Router) + TypeScript + Tailwind CSS + next-intl (RU/KZ).

## Быстрый старт

```bash
npm install
npm run dev
```

Откроется на http://localhost:3000 → автоматический редирект на /ru.

Для production-сборки:

```bash
npm run build
npm run start
```

## ⚠️ Важно перед публикацией

### 1. Замените placeholder-фото
Все фотографии блюд, интерьера и hero-фона сейчас временные (стоковые фото Unsplash) — нужно подменить на реальные фото MOKKOS. Места для замены:
- `components/sections/Hero.tsx` — фон первого экрана
- `components/sections/PopularDishes.tsx` — массив `placeholderImages`
- `components/sections/Atmosphere.tsx` — фон секции
- `components/sections/Gallery.tsx` — массив `galleryImages`
- `components/sections/InstagramFeed.tsx` — массив `feedImages`

Проще всего: положите реальные фото в `public/images/`, замените `src="https://images.unsplash.com/..."` на `src="/images/имя-файла.jpg"`.

### 2. Проверьте координаты карты
В `lib/restaurant.ts` указаны координаты с 2ГИС (53.278171, 69.389718). Если адрес/координаты изменятся — обновите там же.

### 3. Домен в SEO-метаданных
В `app/[locale]/layout.tsx` и `app/[locale]/page.tsx` используется домен-заглушка `mokkos-kokshetau.kz` (canonical, hreflang, Schema.org). Замените на реальный домен после покупки/настройки.

## Структура

```
app/
  [locale]/         — локализованные страницы (ru, kz)
  layout.tsx         — корневой layout
  globals.css        — глобальные стили
components/
  sections/          — секции лендинга (Hero, About, Reviews, ...)
  ui/                — переиспользуемые элементы (переключатель языка, WhatsApp-кнопка)
i18n/                — конфигурация next-intl (роутинг, навигация)
lib/restaurant.ts    — централизованные данные (адрес, телефон, команда, рейтинг)
messages/            — словари переводов ru.json / kz.json
proxy.ts             — middleware для определения локали (Next.js 16 переименовал middleware.ts → proxy.ts)
```

## Откуда взят контент

Контент (отзывы, имена сотрудников, популярные блюда, рейтинг, средний чек) взят из реальных публичных данных MOKKOS на 2ГИС (карточка организации, 190+ отзывов, меню-теги) — без выдуманных фактов, согласно требованию исходного брифа. Если у вас есть доступ к более актуальным отзывам/меню — обновите `messages/ru.json`, `messages/kz.json` и `lib/restaurant.ts`.

## Стек

- Next.js 16.2.7 (App Router, Turbopack, актуальная безопасная версия на момент сборки)
- React 19.2.6
- TypeScript
- Tailwind CSS
- next-intl 4.13.0 (RU/KZ, hreflang, локализованный роутинг)
- Framer Motion (анимации: fade-up, stagger, parallax, hover)
- Lucide Icons

## SEO

- Метаданные (title/description/keywords) на каждую локаль
- OpenGraph + Twitter Cards
- hreflang через `alternates.languages`
- Restaurant + LocalBusiness Schema.org (JSON-LD) на главной странице
