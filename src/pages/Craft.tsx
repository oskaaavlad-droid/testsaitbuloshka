import { Link } from 'react-router-dom'
import { Icon, Photo, Reveal } from '../components/ui'

const STEPS = [
  {
    n: 1,
    title: 'Замешиваем тесто в 4 утра',
    text: 'Пока город спит, мы уже в фартуках. Тесто для круассанов замешиваем холодным — так масло не тает и слои получаются тонкими.',
    photo: 'kneading-dough',
    meta: '4:00 · каждый день',
  },
  {
    n: 2,
    title: 'Складываем 82 слоя',
    text: 'Тесто с масляным блоком раскатываем и складываем несколько раз. Между слоями — отдых в холоде. Всего 72 часа от замеса до печи.',
    photo: 'bakers-lamination',
    meta: '72 часа · 82 слоя',
  },
  {
    n: 3,
    title: 'Подкармливаем закваску',
    text: 'Закваске «Зое» уже 15 лет. Каждое утро её кормят мукой и водой, и именно она поднимает хлеб без капли промышленных дрожжей.',
    photo: 'rural-sourdough',
    meta: '15 лет · без дрожжей',
  },
  {
    n: 4,
    title: 'Выпекаем на камне',
    text: 'Ставим в разогретую до 240° печь на камень: корка мгновенно схватывается, а внутри остаётся влажный мякиш. Аромат — бесплатно.',
    photo: 'bakers-hands',
    meta: '240° · 18 минут',
  },
]

export default function Craft() {
  return (
    <div>
      <header className="page-intro">
        <div className="page-intro__bg" aria-hidden="true" />
        <div className="page page-intro__inner">
          <nav className="crumbs" aria-label="Хлебные крошки">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Как мы готовим</span>
          </nav>
          <span className="eyebrow">Процесс</span>
          <h1>
            Медленно, руками, <em>каждое утро</em>
          </h1>
          <p className="lead">
            Хорошая выпечка не любит спешки. Вот что происходит в нашей пекарне с 4 утра — и почему на круассан уходит
            три дня.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="page">
          <div className="craft-steps">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} as="article" className="craft-step" delay={i * 60}>
                <div className="craft-step__media">
                  <Photo name={step.photo} alt={step.title} sizes="(max-width: 760px) 92vw, 46vw" widths={[480, 720, 1080]} ratio="16 / 10" />
                  <span className="craft-step__num" aria-hidden="true">
                    {step.n}
                  </span>
                </div>
                <div className="craft-step__body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className="craft-step__meta">
                    <Icon name="clock" size={14} /> {step.meta}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(180deg, transparent, rgba(246,234,214,.55), transparent)' }}>
        <div className="page">
          <div className="craft-split">
            <Reveal className="craft-split__photo">
              <Photo name="ingredients-flour" alt="Ингредиенты для выпечки на столе" sizes="(max-width: 900px) 92vw, 46vw" widths={[960, 1440]} ratio="4 / 3" />
            </Reveal>
            <Reveal className="craft-split__copy">
              <span className="eyebrow">Секрет</span>
              <h2>
                На самом деле секрета <em>нет</em>
              </h2>
              <p className="lead">
                Есть четыре вещи, на которых нельзя экономить: мука, масло, время и руки. Мы не ускоряем тесто, не
                заменяем масло и не покупаем готовые смеси. Поэтому пекарня маленькая — на большее нас просто не хватит.
              </p>
              <ul className="craft-split__list">
                <li>
                  <Icon name="wheat" size={17} /> Мука от мельницы в Эльзасе, помол не старше двух недель
                </li>
                <li>
                  <Icon name="butter" size={17} /> Нормандское масло 82,5% — ни грамма растительного
                </li>
                <li>
                  <Icon name="jar" size={17} /> Живая закваска вместо промышленных дрожжей
                </li>
                <li>
                  <Icon name="clock" size={17} /> Долгая холодная ферментация вместо ускорителей
                </li>
              </ul>
              <Link to="/catalog" className="btn btn--caramel">
                Попробовать результат <Icon name="arrow" size={17} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="page">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Мастер-классы</span>
            <h2>
              Хотите <em>своими руками</em>?
            </h2>
            <p className="lead" style={{ marginInline: 'auto' }}>
              По субботам в 11:00 мы проводим мастер-классы для детей и взрослых. Лепим булочки-зверюшек, учимся
              складывать круассаны и пьём какао.
            </p>
          </Reveal>
          <div className="values">
            <Reveal className="value">
              <strong>Детский класс · 6+</strong>
              <p>90 минут, булочки-зверюшки, фартук и коробка с собой. Суббота, 11:00. 1 200 ₽.</p>
            </Reveal>
            <Reveal className="value" delay={70}>
              <strong>Круассан-класс · 16+</strong>
              <p>3 часа, слоение руками, дегустация. Воскресенье, 10:00. 3 800 ₽.</p>
            </Reveal>
            <Reveal className="value" delay={140}>
              <strong>Хлеб на закваске</strong>
              <p>2,5 часа, закваска в подарок и рецепт бабушки Зои. Суббота, 15:00. 2 900 ₽.</p>
            </Reveal>
          </div>
          <p style={{ textAlign: 'center', marginTop: 24 }}>
            <Link to="/contact" className="btn btn--ghost">
              Записаться в лист ожидания <Icon name="arrow" size={17} />
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}
