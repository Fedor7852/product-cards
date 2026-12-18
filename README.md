# product-cards

Практическая работа **«Стилизация компонента карточки товара с помощью Tailwind CSS»**.
Проект создан через `create-next-app` (Next.js **16.5.2**, React 19, TypeScript, ESLint,
App Router, **Tailwind CSS 4.3.3**, без `src/`).

![Десктоп 1280px — 4 карточки в ряд](docs/desktop-1280.png)

## Запуск

```bash
npm install        # или pnpm install
npm run dev        # http://localhost:3000
npm run build      # production-сборка
npm run start      # запуск собранного приложения
npm run lint       # проверка ESLint
```

Tailwind подключён так, как это делает `create-next-app@latest` для Next.js 16.5:
в `next.config.ts` настроен загрузчик `@tailwindcss/turbopack`, а **первая строка**
`app/globals.css` — `@import "tailwindcss";`.

## Структура

```
product-cards/
├── app/
│   ├── layout.tsx            корневой layout (html lang="ru", подключение globals.css)
│   ├── globals.css           @import "tailwindcss"; + базовые стили body
│   ├── page.tsx              / — сетка карточек + кнопка «Смотреть всю коллекцию»
│   └── favicon.ico
├── components/
│   └── ProductCard.tsx       переиспользуемая карточка (props: { product })
├── data/
│   └── products.ts           тип Product и массив из 4 товаров
├── public/
│   └── images/               plate-deep.jpg, mug.jpg, vase.jpg, plate-flower.jpg
├── docs/                     скриншоты 375 / 768 / 1280
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Данные о товарах — `data/products.ts`

```ts
export interface Product {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
}

export const products: Product[] = [
  {
    id: 1,
    image: "/images/plate-deep.jpg",
    title: "тарелка глубокая",
    description: "тарелка диаметром 30 см с высокими бортиками",
    price: 2500,
  },
  {
    id: 2,
    image: "/images/mug.jpg",
    title: "кружка",
    description: "350 мл для самого вкусного кофе",
    price: 2000,
  },
  {
    id: 3,
    image: "/images/vase.jpg",
    title: "ваза",
    description: "2 литра для ваших ярких букетов",
    price: 4000,
  },
  {
    id: 4,
    image: "/images/plate-flower.jpg",
    title: "тарелка объемная",
    description: "блюдце 20 см под разные вкусности",
    price: 3500,
  },
];
```

> Изображения товаров в `public/images/` — подготовленные иллюстрации (исходных
> картинок макета в задании не было). Чтобы использовать свои фото, достаточно
> заменить файлы с теми же именами — код менять не нужно.

## Компонент карточки — `components/ProductCard.tsx`

```tsx
import Image from "next/image";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full w-full flex-col rounded-3xl bg-white p-4 shadow-sm">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-slate-100">
        <Image
          src={product.image}
          alt={product.title}
          width={400}
          height={400}
          className="h-full w-full object-contain"
        />
      </div>

      <h2 className="mt-4 text-xl font-bold text-neutral-900">
        {product.title}
      </h2>
      <p className="mt-2 text-sm leading-5 text-gray-600">
        {product.description}
      </p>
      <p className="mt-auto pt-2 text-sm text-neutral-900">{product.price} ₽</p>

      <button
        type="button"
        className="mt-4 self-start rounded-full bg-blue-900 px-6 py-2 text-xs font-medium tracking-wide text-white uppercase transition-colors duration-200 hover:bg-blue-800"
      >
        в корзину
      </button>
    </article>
  );
}
```

Карточка не знает, откуда пришли данные: она получает `product` через props и
перерисовывается при любом изменении массива `products`.

## Страница — `app/page.tsx`

```tsx
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="sr-only">Коллекция посуды</h1>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>

      <div className="mt-10 flex justify-center sm:mt-12">
        <button
          type="button"
          className="w-full rounded-full bg-blue-900 px-14 py-4 text-sm font-medium tracking-wide text-white uppercase transition-colors duration-200 hover:bg-blue-800 sm:w-auto"
        >
          Смотреть всю коллекцию
        </button>
      </div>
    </main>
  );
}
```

## Соответствие требованиям

| Требование | Классы Tailwind |
|---|---|
| Белая карточка, скругление 24–32 px, отступы | `bg-white rounded-3xl p-4 shadow-sm` (24 px) |
| Подложка изображения серо-голубая, скругление, квадрат | `bg-slate-100 rounded-2xl aspect-square` |
| Изображение вписано по центру без обрезки | `next/image` + `w-full h-full object-contain`, `width={400} height={400}` |
| Название: жирное, 20–24 px, нижний регистр | `text-xl font-bold` (20 px), текст в данных в нижнем регистре |
| Описание: меньше, серое, межстрочный интервал | `text-sm leading-5 text-gray-600` |
| Цена: как описание | `text-sm text-neutral-900` |
| Кнопка «в корзину»: тёмно-синяя, белый текст, «таблетка», uppercase | `bg-blue-900 text-white rounded-full px-6 py-2 text-xs uppercase hover:bg-blue-800` |
| Сетка 1 → 2 → 4 колонки, gap 16–24 px | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6` (24 px) |
| Контейнер ограничен и отцентрирован | `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` |
| Ключ списка | `key={product.id}` |
| Кнопка «Смотреть всю коллекцию»: по центру, тёмно-синяя, uppercase, pill, большие гор. отступы | обёртка `flex justify-center`; кнопка `rounded-full bg-blue-900 text-white uppercase px-14 py-4`; на мобильном `w-full`, с `sm:w-auto` |
| Hover-эффект и плавность | `hover:bg-blue-800 transition-colors duration-200` |

## Проверка адаптивности (инструменты разработчика)

Замеры выполнялись в браузере (Chrome DevTools, режим адаптивного дизайна) по
вычисленным стилям:

| Устройство | Ширина | `grid-template-columns` | Карточки | Кнопка «Смотреть всю коллекцию» |
|---|---|---|---|---|
| iPhone SE | 375 px | `343px` — **1 колонка** | 343 px | **343 px = ширина контейнера** (на всю ширину) |
| iPad Mini | 768 px | `348px 348px` — **2 колонки** | 348 px | 320 px, по центру |
| Laptop | 1280 px | `286px ×4` — **4 колонки** | 286 px | 320 px, по центру |

Промежуток между карточками — 24 px (`gap-6`). Наведение на кнопку меняет фон с
`blue-900` (#1e3a8a) на `blue-800` (#1e40af) плавно (`transition-colors duration-200`).

Скриншоты трёх состояний:

**Мобильный 375 px**

![Мобильный 375px](docs/mobile-375.png)

**Планшет 768 px**

![Планшет 768px](docs/tablet-768.png)

**Десктоп 1280 px**

![Десктоп 1280px](docs/desktop-1280.png)

## Типичные ошибки

| Ошибка | Решение |
|---|---|
| Фиксированная ширина карточки (`w-[400px]`) | `w-full` + `h-full`, ширину задаёт колонка сетки |
| `sm:grid-cols-1` вместо базового `grid-cols-1` | базовые классы — без префикса (mobile-first) |
| Забыт `key` в `.map()` | стабильный ключ `key={product.id}` |
| Нет `object-contain` / `object-cover` | для товара на подложке — `object-contain`, иначе пропорции искажаются/обрезается |
| Кнопка без `transition` | `transition-colors duration-200` + `hover:*` |
| Кнопка прижата к правому краю на мобильном | блок карточки `flex-col items-start`, кнопка `self-start` + `mt-4` |
| `@import "tailwindcss";` не первая строка / отсутствует | вернуть строку в начало `app/globals.css` — иначе утилиты не генерируются |

## Вопросы для самопроверки

1. **Почему карточка товара должна быть отдельным компонентом, а не частью страницы?**
   Она переиспользуемая: одна и та же разметка с разными `props` выводится для любого
   количества товаров. Компонент отвечает только за отображение, данные приходят
   извне (`Product[]`), поэтому изменение массива не требует правок карточки. Код
   проще тестировать, поддерживать и менять стили в одном месте.

2. **Какие классы Tailwind задают адаптивную сетку 1 → 2 → 4 колонки?**
   `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6` — базовая одна колонка,
   с 640 px две, с 1024 px четыре.

3. **Чем отличается `object-contain` от `object-cover` и что выбрать для товара на
   однотонной подложке?**
   `contain` вписывает изображение целиком, сохраняя пропорции (по краям остаётся фон
   подложки). `cover` заполняет контейнер с обрезкой лишнего. Для товара на однотонной
   подложке лучше `object-contain` — предмет не обрезается.

4. **Как задать произвольное скругление, которого нет в стандартной шкале Tailwind?**
   Через arbitrary value: `rounded-[20px]` (или, например, `rounded-[28px]`); так же
   работают произвольные цвета/размеры — `bg-[#1e3a8a]`, `text-[22px]`.

5. **Зачем нужен атрибут `key` при рендере списка карточек?**
   React сопоставляет элементы старого и нового списка по ключу. Стабильный
   `key={product.id}` помогает корректно обновлять/переставлять карточки и избавляет от
   предупреждений в консоли; без ключа возможны баги при изменении порядка.

6. **Как проверить, что сетка действительно адаптивна, не открывая код?**
   Открыть DevTools (F12) → режим адаптивного дизайна (Ctrl+Shift+M) и менять ширину
   окна: 375 px — одна карточка в ряд, 768 px — две, 1280 px — четыре. Либо просто
   тянуть окно браузера и наблюдать перестроение карточек.

7. **Что произойдёт, если убрать `@import 'tailwindcss'` из глобального CSS?**
   Tailwind не сгенерирует утилитарные классы: `grid`, `rounded-3xl`, `bg-blue-900`
   и остальные перестанут действовать, страница останется почти без стилей (только
   пользовательский CSS из `globals.css`).

## Краткое описание: самые полезные классы

Наиболее полезными оказались утилиты **flex** и **grid**: `flex flex-col` упорядочивает
содержимое карточки, а `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6` одной строкой
задаёт адаптивную сетку без медиазапросов. Классы скруглений (`rounded-3xl`,
`rounded-2xl`, `rounded-full`) и фонов (`bg-white`, `bg-slate-100`, `bg-blue-900`) сразу
задают нужную геометрию и палитру макета, а `p-4`, `px-6`, `py-2`, `gap-6` — отступы.
Для типографики хватило `text-xl font-bold`, `text-sm leading-5 text-gray-600` и
`uppercase` — они точно воспроизводят иерархию «название → описание → цена». Утилиты
состояний и адаптивности (`hover:bg-blue-800`, `transition-colors`, `w-full sm:w-auto`,
`sm:grid-cols-2`) позволили добавить интерактивность и поведение кнопки на мобильных
без отдельного CSS. Благодаря mobile-first префиксам (`sm:`, `lg:`) код остаётся
компактным и читаемым: базовые классы отвечают за телефон, префиксы — за большие экраны.
Важно и то, что `object-contain` вместе с `aspect-square` сохраняет пропорции
изображений на всех ширинах.

## Источники

- Tailwind CSS Documentation — https://tailwindcss.com/docs
- Next.js: Styling — https://nextjs.org/docs/app/building-your-application/styling
- React: Rendering Lists — https://react.dev/learn/rendering-lists
- MDN: CSS Grid Layout — https://developer.mozilla.org/ru/docs/Web/CSS/CSS_grid_layout
- next/image — https://nextjs.org/docs/app/api-reference/components/image
