import { Link } from 'react-router-dom'
import { Icon, Photo, Reveal } from '../components/ui'
import { TIMELINE } from '../data/products'

export default function Story() {
  return (
    <div className="story-page">
      <header className="page-intro">
        <div className="page-intro__bg" aria-hidden="true" />
        <div className="page page-intro__inner">
          <nav className="crumbs" aria-label="Хлебные крошки">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Наша история</span>
          </nav>
          <span className="eyebrow">С 1987 года</span>
          <h1>
            Три поколения, <em>одна печь</em> и очень много муки
          </h1>
          <p className="lead">
            Мы не сеть и не франшиза. Это маленькая семейная пекарня, где бабушкин рецепт маковой плетёнки до сих пор
            лежит в тетради за кассой — и мы печём по нему каждый день.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="page story-hero">
          <Reveal className="story-hero__photo">
            <Photo name="hero-shop" alt="Витрина пекарни с хлебом на деревянных полках" sizes="(max-width: 900px) 92vw, 58vw" widths={[960, 1440, 1920]} ratio="16 / 10" eager />
          </Reveal>
          <Reveal className="story-hero__quote" delay={140}>
            <span className="hand">«Если тесто не спешит — значит, всё идёт правильно»</span>
            <span>Зоя Ивановна, основательница</span>
          </Reveal>
        </div>

        <div className="page story-timeline">
          {TIMELINE.map((item, i) => (
            <Reveal key={item.year} className="tl-item" delay={i * 40}>
              <span className="tl-item__dot" aria-hidden="true" />
              <span className="tl-item__year">{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(180deg, transparent, rgba(246,234,214,.6), transparent)' }}>
        <div className="page">
          <Reveal className="section-head">
            <span className="eyebrow">Наши принципы</span>
            <h2>
              Что мы <em>никогда</em> не делаем
            </h2>
          </Reveal>
          <div className="values">
            <Reveal className="value" delay={0}>
              <strong>Не используем улучшители</strong>
              <p>
                Никаких разрыхлителей, стабилизаторов и «смесей для выпечки». Только мука, вода, соль, масло и закваска
                — и время.
              </p>
            </Reveal>
            <Reveal className="value" delay={70}>
              <strong>Не печём на несколько дней</strong>
              <p>
                Всё, что осталось к вечеру, мы отдаём в приют на соседней улице. На полке всегда только свежее — сегодняшнее.
              </p>
            </Reveal>
            <Reveal className="value" delay={140}>
              <strong>Не экономим на масле</strong>
              <p>
                Настоящее сливочное масло 82,5% дорогое. Но если заменить его маргарином, это будет уже не круассан, а
                обман.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page">
          <Reveal className="section-head section-head--center">
            <span className="eyebrow">Семья</span>
            <h2>
              Кто стоит <em>за печью</em>
            </h2>
          </Reveal>
          <div className="pgrid">
            {[
              { name: 'Зоя Ивановна', role: 'Основательница', photo: 'team-zoya', text: 'Хранительница тетради с рецептами и главный судья всех наших экспериментов.' },
              { name: 'Михаил', role: 'Отец, хлеб на закваске', photo: 'team-mikhail', text: 'Завёл закваску «Зою» в 2009-м и с тех пор ни разу не пропустил утреннее подкармливание.' },
              { name: 'Аня', role: 'Дочь, кондитер', photo: 'team-anya', text: 'Вернулась из Лиона с дипломом и привезла рецепт круассанов на 72 часа. Отвечает за слоение.' },
            ].map((person, i) => (
              <Reveal key={person.name} as="article" className="person" delay={i * 70}>
                <div className="person__photo">
                  <Photo name={person.photo} alt={`${person.name} — ${person.role}`} sizes="(max-width: 760px) 88vw, 30vw" widths={[320, 480, 720]} ratio="1 / 1" eager={i === 0} />
                </div>
                <div className="person__body">
                  <span className="person__role">{person.role}</span>
                  <h3>{person.name}</h3>
                  <p>{person.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="page">
          <Reveal className="story-cta">
            <div>
              <span className="hand">заходите на чай</span>
              <h2>Лучше один раз попробовать</h2>
              <p>Приходите к открытию — в 7 утра пекарня пахнет так, что сложно уйти без круассана.</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/catalog" className="btn btn--lg">
                Выбрать выпечку <Icon name="arrow" size={18} />
              </Link>
              <Link to="/craft" className="btn btn--ghost btn--lg">
                Как мы готовим
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
