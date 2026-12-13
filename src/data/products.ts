import type { MascotTone } from '../components/Mascot'

export type CategoryId = 'buns' | 'croissants' | 'pies' | 'bread' | 'cakes' | 'drinks'

export interface Category {
  id: CategoryId
  title: string
  short: string
  blurb: string
  icon: string
}

export const CATEGORIES: Category[] = [
  { id: 'buns', title: 'Булочки', short: 'Булочки', blurb: 'Мягкие, тёплые, с корицей и маком', icon: 'bun' },
  { id: 'croissants', title: 'Круассаны', short: 'Круассаны', blurb: '72 часа слоения и настоящий французский вкус', icon: 'croissant' },
  { id: 'pies', title: 'Пироги', short: 'Пироги', blurb: 'Открытые, плетёные и с ягодной начинкой', icon: 'pie' },
  { id: 'bread', title: 'Хлеб', short: 'Хлеб', blurb: 'На живой закваске, с хрустящей коркой', icon: 'bread' },
  { id: 'cakes', title: 'Торты и десерты', short: 'Десерты', blurb: 'Для праздника и просто для счастья', icon: 'cake' },
  { id: 'drinks', title: 'Напитки', short: 'Напитки', blurb: 'Кофе на зерне, какао и чай на травах', icon: 'cup' },
]

export interface Product {
  id: string
  name: string
  short: string
  description: string
  price: number
  category: CategoryId
  image: string
  /** limb tint so each character feels like part of the same family */
  tone: MascotTone
  /** per-product flight choreography */
  variant: 'wave' | 'spin' | 'hop' | 'wiggle' | 'swoop'
  badge?: 'Хит' | 'Новинка' | 'С закваской' | 'Веган'
  weight: string
  allergens: string
  /** true for hot drinks that cannot be stored overnight */
  fresh?: boolean
}

export const PRODUCTS: Product[] = [
  /* ---------------- булочки ---------------- */
  {
    id: 'cinnamon-bun',
    name: 'Коричная булочка',
    short: 'Сливочная карамель и корица',
    description:
      'Наша визитная карточка: мягкое дрожжевое тесто, тёмная корица и сливочная глазурь, которая тает на языке. Печём каждое утро в 6:30.',
    price: 190,
    category: 'buns',
    image: 'bun-cinnamon',
    tone: 'caramel',
    variant: 'wave',
    badge: 'Хит',
    weight: '140 г',
    allergens: 'Глютен, молоко, яйца',
  },
  {
    id: 'poppy-bun',
    name: 'Маковая плетёнка',
    short: 'Мак, изюм и белая глазурь',
    description:
      'Бабушкин рецепт 1987 года. Плетёная косичка с густой маковой начинкой, которую мы варим сами из отборного мака и мёда.',
    price: 160,
    category: 'buns',
    image: 'bun-poppy',
    tone: 'cream',
    variant: 'wiggle',
    weight: '120 г',
    allergens: 'Глютен, молоко, яйца, мёд',
  },
  {
    id: 'cardamom-bun',
    name: 'Кардамоновая булочка',
    short: 'По-скандинавски, с жемчужным сахаром',
    description:
      'Аромат кардамона, мягкий узел из теста и хрустящий жемчужный сахар сверху. Идеальна с чёрным кофе.',
    price: 210,
    category: 'buns',
    image: 'bun-cardamom',
    tone: 'butter',
    variant: 'spin',
    badge: 'Новинка',
    weight: '130 г',
    allergens: 'Глютен, молоко, яйца',
  },
  {
    id: 'cheese-bun',
    name: 'Сырная булочка',
    short: 'Три сыра и кунжут',
    description:
      'Бриошь с чеддером, грюйером и сливочным сыром. Тёплая — лучшее, что можно взять на завтрак по дороге на работу.',
    price: 180,
    category: 'buns',
    image: 'bun-cheese',
    tone: 'butter',
    variant: 'hop',
    weight: '150 г',
    allergens: 'Глютен, молоко, яйца, кунжут',
  },

  /* ---------------- круассаны ---------------- */
  {
    id: 'butter-croissant',
    name: 'Круассан классический',
    short: '72 часа и 82 слоя',
    description:
      'Французское масло 82,5%, длинная холодная ферментация и 72 часа работы. Хрустит снаружи, остаётся нежным внутри.',
    price: 220,
    category: 'croissants',
    image: 'croissant-butter',
    tone: 'caramel',
    variant: 'wave',
    badge: 'Хит',
    weight: '90 г',
    allergens: 'Глютен, молоко',
  },
  {
    id: 'almond-croissant',
    name: 'Круассан с миндалём',
    short: 'Франжипан и сахарная пудра',
    description:
      'Вчерашний круассан, пропитанный сиропом, с миндальным кремом и лепестками миндаля. Так во Франции спасают вчерашнюю выпечку — и получается лучше, чем было.',
    price: 260,
    category: 'croissants',
    image: 'croissant-almond',
    tone: 'cream',
    variant: 'swoop',
    weight: '110 г',
    allergens: 'Глютен, молоко, яйца, миндаль',
  },
  {
    id: 'pain-au-chocolat',
    name: 'Пен-о-шоколад',
    short: 'Бельгийский шоколад 64%',
    description:
      'Два бруска горького шоколада внутри слоёного теста. Надкусываешь — и шоколад тянется. Мы предупреждали.',
    price: 240,
    category: 'croissants',
    image: 'croissant-chocolate',
    tone: 'chocolate',
    variant: 'spin',
    weight: '100 г',
    allergens: 'Глютен, молоко, соя',
  },
  {
    id: 'raspberry-croissant',
    name: 'Круассан с малиной',
    short: 'Малиновый крем и свежая ягода',
    description:
      'Слоёный круассан с нежным малиновым кремом, свежими ягодами и тонкой сахарной глазурью. Розовый — но не приторный.',
    price: 270,
    category: 'croissants',
    image: 'croissant-raspberry',
    tone: 'strawberry',
    variant: 'wiggle',
    badge: 'Новинка',
    weight: '115 г',
    allergens: 'Глютен, молоко, яйца',
  },

  /* ---------------- пироги ---------------- */
  {
    id: 'apple-pie',
    name: 'Яблочный пирог',
    short: 'Антоновка, корица, решётка',
    description:
      'Песочное тесто на сливочном масле, яблоки антоновка с корицей и решётка сверху. Подаём тёплым, можно с шариком мороженого.',
    price: 420,
    category: 'pies',
    image: 'pie-apple',
    tone: 'caramel',
    variant: 'hop',
    badge: 'Хит',
    weight: '900 г',
    allergens: 'Глютен, молоко, яйца',
  },
  {
    id: 'berry-galette',
    name: 'Ягодная галетта',
    short: 'Ежевика, клубника, сливочный крем',
    description:
      'Открытый пирог со свободными краями — так печёт бабушка, когда не хочется возиться с формой. Внутри — летние ягоды и ванильный крем.',
    price: 460,
    category: 'pies',
    image: 'pie-berry',
    tone: 'strawberry',
    variant: 'wiggle',
    weight: '750 г',
    allergens: 'Глютен, молоко',
  },
  {
    id: 'quiche-lorraine',
    name: 'Киш лорен',
    short: 'Бекон, сливки, тимьян',
    description:
      'Французский несладкий пирог на песочной основе: копчёный бекон, сливки 33%, сыр грюйер и щепотка тимьяна. Отличный обед.',
    price: 380,
    category: 'pies',
    image: 'pie-quiche',
    tone: 'butter',
    variant: 'swoop',
    weight: '700 г',
    allergens: 'Глютен, молоко, яйца',
  },
  {
    id: 'lemon-tart',
    name: 'Лимонный тарт',
    short: 'Лимонный курд и меренга',
    description:
      'Тонкая песочная основа, кисло-сладкий лимонный курд и обожжённая итальянская меренга. Баланс, ради которого стоит прийти.',
    price: 320,
    category: 'pies',
    image: 'pie-lemon',
    tone: 'butter',
    variant: 'spin',
    weight: '160 г',
    allergens: 'Глютен, молоко, яйца',
  },

  /* ---------------- хлеб ---------------- */
  {
    id: 'sourdough',
    name: 'Хлеб на закваске',
    short: 'Пшенично-ржаной, 24 часа',
    description:
      'Наша закваска живёт с 2009 года. Долгая холодная расстойка, толстая карамельная корка и влажный мякиш с крупными порами.',
    price: 260,
    category: 'bread',
    image: 'bread-sourdough',
    tone: 'caramel',
    variant: 'hop',
    badge: 'С закваской',
    weight: '700 г',
    allergens: 'Глютен',
  },
  {
    id: 'rye-bread',
    name: 'Ржаной с семечками',
    short: 'Тыквенные семечки и солод',
    description:
      'Плотный деревенский хлеб на ржаной закваске с тыквенными и подсолнечными семечками. Держит форму идеального тоста.',
    price: 240,
    category: 'bread',
    image: 'bread-rye',
    tone: 'chocolate',
    variant: 'wiggle',
    badge: 'Веган',
    weight: '650 г',
    allergens: 'Глютен, семечки',
  },
  {
    id: 'challah',
    name: 'Плетёный хлеб',
    short: 'Бриошь на мёде',
    description:
      'Сдобная косичка на мёде и яйцах, с глянцевой корочкой. Красиво на столе, вкусно с маслом и мёдом.',
    price: 300,
    category: 'bread',
    image: 'bread-challah',
    tone: 'butter',
    variant: 'wave',
    weight: '500 г',
    allergens: 'Глютен, молоко, яйца, мёд',
  },

  /* ---------------- торты и десерты ---------------- */
  {
    id: 'chocolate-tart',
    name: 'Шоколадный тарт',
    short: 'Тёмный шоколад и морская соль',
    description:
      'Ганаш из шоколада 70% на песочной основе, щепотка fleur de sel. Один кусочек — и вы уже наш человек.',
    price: 380,
    category: 'cakes',
    image: 'cake-chocolate',
    tone: 'chocolate',
    variant: 'spin',
    badge: 'Хит',
    weight: '180 г',
    allergens: 'Глютен, молоко, яйца, соя',
  },
  {
    id: 'caramel-cake',
    name: 'Карамельный торт',
    short: 'Три коржа, солёная карамель',
    description:
      'Воздушные коржи, крем на сливочном сыре и солёная карамель между слоями. Наш самый заказываемый торт на день рождения.',
    price: 520,
    category: 'cakes',
    image: 'cake-caramel',
    tone: 'caramel',
    variant: 'wave',
    weight: '220 г',
    allergens: 'Глютен, молоко, яйца',
  },
  {
    id: 'cheesecake',
    name: 'Черничный чизкейк',
    short: 'Сливочный сыр и черника',
    description:
      'Нежный чизкейк на песочной крошке с черничным соусом, который мы варим без сахара — только ягоды и немного мёда.',
    price: 340,
    category: 'cakes',
    image: 'cake-cheesecake',
    tone: 'strawberry',
    variant: 'swoop',
    weight: '170 г',
    allergens: 'Глютен, молоко, яйца',
  },

  /* ---------------- напитки ---------------- */
  {
    id: 'cappuccino',
    name: 'Капучино',
    short: 'Обжарка недели, 200 мл',
    description:
      'Зерно обжариваем каждую неделю у маленького роастера в Риге. Плотное молоко, мягкая пенка и рисунок от бариста.',
    price: 210,
    category: 'drinks',
    image: 'drink-cappuccino',
    tone: 'cream',
    variant: 'wave',
    fresh: true,
    weight: '200 мл',
    allergens: 'Молоко',
  },
  {
    id: 'chai',
    name: 'Чай масала',
    short: 'Кардамон, анис, корица',
    description:
      'Молоко, чёрный чай и семь специй, которые мы толчём в ступке перед каждой варкой. Согревает лучше пледа.',
    price: 230,
    category: 'drinks',
    image: 'drink-chai',
    tone: 'caramel',
    variant: 'wiggle',
    fresh: true,
    weight: '250 мл',
    allergens: 'Молоко',
  },
  {
    id: 'hot-chocolate',
    name: 'Горячий шоколад',
    short: 'Бельгийский шоколад, маршмеллоу',
    description:
      'Растапливаем настоящий шоколад в молоке — без порошка. Сверху воздушные маршмеллоу и какао.',
    price: 240,
    category: 'drinks',
    image: 'drink-hotchoc',
    tone: 'chocolate',
    variant: 'hop',
    fresh: true,
    weight: '250 мл',
    allergens: 'Молоко, соя',
  },
  {
    id: 'orange-juice',
    name: 'Апельсиновый фреш',
    short: 'Свежевыжатый, без сахара',
    description:
      'Выжимаем при вас из спелых апельсинов. Просто апельсины и лёд, если попросите.',
    price: 190,
    category: 'drinks',
    image: 'drink-orange',
    tone: 'butter',
    variant: 'swoop',
    badge: 'Веган',
    weight: '250 мл',
    allergens: 'Нет',
  },
]

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id)

export type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'name'

export interface Review {
  id: string
  name: string
  city: string
  rating: number
  text: string
  date: string
  product: string
  tone: MascotTone
  initials: string
}

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Мария Ковалёва',
    city: 'Франкфурт',
    rating: 5,
    text: 'Забегаю каждое утро за коричной булочкой, и мне кажется, что день складывается именно из-за неё. Персонал помнит, что я люблю без глазури — это дорогого стоит.',
    date: '12 ноября',
    product: 'Коричная булочка',
    tone: 'caramel',
    initials: 'МК',
  },
  {
    id: 'r2',
    name: 'Илья Штерн',
    city: 'Дармштадт',
    rating: 5,
    text: 'Хлеб на закваске — лучший в городе. Корка хрустит так, что слышно на кухне, а мякиш влажный и не крошится. Беру по субботам две буханки, одну не доношу до дома.',
    date: '3 ноября',
    product: 'Хлеб на закваске',
    tone: 'chocolate',
    initials: 'ИШ',
  },
  {
    id: 'r3',
    name: 'Анна-София Ланг',
    city: 'Висбаден',
    rating: 5,
    text: 'Заказывала карамельный торт на день рождения дочки. Гости спрашивали, из какой кондитерской. А дети весь вечер играли с коробкой, на которой нарисован круассан с ручками.',
    date: '28 октября',
    product: 'Карамельный торт',
    tone: 'strawberry',
    initials: 'АЛ',
  },
  {
    id: 'r4',
    name: 'Павел Дорошенко',
    city: 'Франкфурт',
    rating: 5,
    text: 'Круассаны действительно как в Париже — слоистые, масляные, не приторные. И отдельное спасибо за то, что можно прийти с ноутбуком и никто не торопит.',
    date: '19 октября',
    product: 'Круассан классический',
    tone: 'butter',
    initials: 'ПД',
  },
  {
    id: 'r5',
    name: 'Клара Вайс',
    city: 'Оффенбах',
    rating: 5,
    text: 'Лимонный тарт — это маленький праздник. Кислинка ровно такая, чтобы захотелось ещё. И упаковка красивая, не стыдно принести в гости.',
    date: '7 октября',
    product: 'Лимонный тарт',
    tone: 'cream',
    initials: 'КВ',
  },
  {
    id: 'r6',
    name: 'Дмитрий Орлов',
    city: 'Франкфурт',
    rating: 5,
    text: 'Заказал доставку на 8 утра — привезли в 7:50, всё тёплое. Киш лорен разошёлся за десять минут в офисе. Теперь заказываем командой каждую пятницу.',
    date: '2 октября',
    product: 'Киш лорен',
    tone: 'sage',
    initials: 'ДО',
  },
]

export interface Faq {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: 'Когда вы печёте выпечку?',
    a: 'Первая партия выходит из печи в 6:00, вторая — в 13:00. Хлеб на закваске печём вечером, он готов к 8:00. Если нужен тёплый круассан, приходите до 10 утра — это лучшее время.',
  },
  {
    q: 'Можно ли заказать доставку?',
    a: 'Да, доставляем по Франкфурту и ближайшим пригородам ежедневно с 8:00 до 20:00. Бесплатно от 2 500 ₽, иначе — 250 ₽. Хлеб и выпечку везём в крафтовых коробках, горячие напитки — только самовывоз.',
  },
  {
    q: 'Есть ли выпечка без глютена или веганская?',
    a: 'В ассортименте всегда есть веганский ржаной хлеб и апельсиновый фреш. Безглютеновую выпечку готовим под заказ за 48 часов — напишите нам, и мы согласуем состав.',
  },
  {
    q: 'Сколько хранится ваша выпечка?',
    a: 'Мы не используем консерванты, поэтому круассаны лучше съесть в день покупки, булочки — в течение двух дней, хлеб на закваске остаётся свежим 3–4 дня в бумажном пакете. Пироги храним в холодильнике до 48 часов.',
  },
  {
    q: 'Можно ли прийти с детьми и с ноутбуком?',
    a: 'Конечно. У нас есть детский уголок с книжками, розетки у окон и бесплатный Wi-Fi. По субботам в 11:00 проводим мастер-класс для детей — лепим булочки-зверюшек.',
  },
  {
    q: 'Как оплатить заказ?',
    a: 'Самовывоз — картой или наличными в пекарне. Доставка — картой курьеру или переводом по счёту для юридических лиц. Сайт в демонстрационном режиме: заказ сохраняется и передаётся в пекарню, оплата на этом этапе не списывается.',
  },
  {
    q: 'Вы готовите торты на заказ?',
    a: 'Да, торты на 8–30 порций делаем за 3 дня. Можно выбрать начинку, надпись и декор. Напишите нам на hello@buloshka.eu или позвоните — обсудим детали.',
  },
]

export interface StoryChapter {
  year: string
  title: string
  text: string
}

export const TIMELINE: StoryChapter[] = [
  {
    year: '1987',
    title: 'Одна печь на кухне',
    text: 'Бабушка Зоя пекла маковые плетёнки в маленькой кухне на окраине и продавала их соседям. Рецепт записан от руки в тетради, которую мы храним до сих пор.',
  },
  {
    year: '2009',
    title: 'Закваска по имени Зоя',
    text: 'Отец завёл закваску по бабушкиному рецепту. Ей уже больше пятнадцати лет — каждое утро её подкармливают, и именно она делает наш хлеб таким.',
  },
  {
    year: '2016',
    title: 'Наша первая витрина',
    text: 'Открыли пекарню на тихой улице с деревянными полками и большим окном. Столы сделал дедушка — из старого дуба, который нашёлся на чердаке.',
  },
  {
    year: '2021',
    title: 'Дети подхватили',
    text: 'Аня вернулась из Лиона с дипломом кондитера и привезла рецепт круассанов на 72 часа. Теперь за выпечку отвечают три поколения сразу.',
  },
  {
    year: '2024',
    title: 'Больше, чем пекарня',
    text: 'Мы начали проводить мастер-классы для детей и печь хлеб для соседнего приюта. Хотим, чтобы тепло расходилось дальше, чем на нашу улицу.',
  },
]

export const INGREDIENTS = [
  {
    title: 'Мука от мельницы в Эльзасе',
    text: 'Свежемолотая пшеничная и ржаная мука, помол не старше двух недель. Забираем сами каждую пятницу.',
    icon: 'wheat',
  },
  {
    title: 'Масло 82,5% из Нормандии',
    text: 'Настоящее сливочное масло без растительных добавок. Именно оно даёт те самые 82 слоя в круассане.',
    icon: 'butter',
  },
  {
    title: 'Живая закваска «Зоя»',
    text: 'С 2009 года, без дрожжей и улучшителей. Только мука и вода — и немного терпения.',
    icon: 'jar',
  },
  {
    title: 'Яйца со свободного выгула',
    text: 'Небольшая ферма в 40 км от города. Желтки такие яркие, что тесто само просится в печь.',
    icon: 'egg',
  },
  {
    title: 'Бельгийский шоколад 64–70%',
    text: 'Без пальмового масла и лишнего сахара. Мы пробовали восемь сортов, пока не нашли тот самый.',
    icon: 'cocoa',
  },
  {
    title: 'Сезонные ягоды и фрукты',
    text: 'Летом — с местного рынка, зимой — замороженные в сезон. Никаких сиропов и ароматизаторов.',
    icon: 'berry',
  },
]
