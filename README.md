# Булошка — семейная пекарня

Премиальный сайт семейной пекарни: каталог, корзина, оформление заказа, живые продукты-персонажи и фирменная
стартовая анимация с перелистыванием бумажной страницы.

## Стек

- **React 19 + TypeScript + Vite**
- **React Router** — 10 маршрутов со сплиттингом по страницам
- **GSAP** (`MotionPathPlugin`) — полёт персонажей по кривой, 3D-перелистывание в интро
- **Sharp** — пайплайн изображений (единый тёплый грейд, WebP + JPEG, blur-up LQIP)
- Шрифты self-hosted: Playfair Display, Manrope, Caveat (кириллица + латиница)

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview
```

## Структура

```
src/
  App.tsx                 маршруты, стартовое интро, слой полётов
  components/
    PageIntro.tsx         заставка: круассан-персонаж + 3D page-turn
    FlightLayer.tsx       «живые продукты»: маскоты летят по дуге в корзину
    Mascot.tsx            универсальные мультяшные ручки/ножки/лицо
    ProductCard.tsx       карточка каталога (источник полёта)
    CartDrawer.tsx        корзина (морфинг из кнопки)
    Layout.tsx            шапка, футер, мобильное меню
    ui.tsx                Photo/Reveal/Accordion/Icon/Logo
  lib/
    cart.tsx              состояние корзины + localStorage + синхронизация вкладок
    order.ts              шлюз заказов (демо-реализация, точка подключения API)
  data/products.ts        каталог, отзывы, FAQ, таймлайн
styles/                   дизайн-система и стили страниц
scripts/build-images.mjs  генерация изображений с единым грейдом
scripts/qa*.mjs, flow.mjs headless-проверки (Playwright + Chromium)
```

## Живые продукты

`launchFlight()` — универсальная шина событий: любая карточка отдаёт фото, тон конечностей и вариант
хореографии (`wave`, `spin`, `hop`, `wiggle`, `swoop`), а `FlightLayer` строит безье-траекторию до иконки
корзины, добавляет ручки/ножки/лицо, вращение и вспышки. Захватывается не более 6 одновременных полётов,
при `prefers-reduced-motion` анимация заменяется мгновенным добавлением.

## Заказы

`src/lib/order.ts` содержит `orderGateway` — единственную точку, которую нужно заменить на HTTP-клиент.
Демо-реализация сохраняет заказ в `localStorage`, возвращает номер `BUL-XXXX` и **не имитирует оплату**.
Страница подтверждения переживает перезагрузку, статус можно проверить на `/track`.

## Маршруты

`/` · `/catalog` · `/product/:id` · `/checkout` · `/order/:number` · `/story` · `/craft` · `/reviews` ·
`/contact` · `/track`

## Иллюстрации

Фотографии продуктов — сгенерированные редакционные кадры, остальные — стоковые снимки; все они проходят
через `scripts/build-images.mjs`, который приводит их к общей тёплой палитре и режет в адаптивные размеры.

## Публикация на GitHub Pages

Сайт рассчитан на project pages: он живёт по адресу `https://<user>.github.io/<repo>/`.

```bash
npm run build:pages   # BASE_PATH=/testsaitbuloshka/ + hash-роутинг
```

В репозитории лежит воркфлоу `.github/workflows/deploy-pages.yml`: на каждый пуш в `main` он собирает
сайт с правильным `base`, добавляет `404.html` и выкладывает артефакт на Pages.

Почему hash-роутинг (`/#/catalog`): GitHub Pages статичен и не умеет переписывать глубокие ссылки на
`index.html`. С хешем любая ссылка открывается после перезагрузки без 404.

**Включить Pages:** Settings → Pages → Source = *GitHub Actions* (или дать воркфлоу права
`pages: write` — он уже прописан). Для **приватного** репозитория Pages доступен только на платном
тарифе; для бесплатного аккаунта репозиторий должен быть публичным.

### Локальная проверка продакшен-сборки

```bash
npm run build:pages
mkdir -p /tmp/pub && cp -r dist /tmp/pub/testsaitbuloshka
npx serve /tmp/pub     # открыть http://localhost:3000/testsaitbuloshka/
```
