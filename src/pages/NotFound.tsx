import { Link } from 'react-router-dom'
import { Icon, Photo } from '../components/ui'

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found__art" aria-hidden="true">
        <span className="not-found__ring" />
        <span className="not-found__photo">
          <Photo name="bun-cinnamon" alt="" sizes="150px" widths={[480]} ratio="1 / 1" eager />
        </span>
        <span className="not-found__crumb not-found__crumb--1" />
        <span className="not-found__crumb not-found__crumb--2" />
        <span className="not-found__crumb not-found__crumb--3" />
      </div>
      <span className="eyebrow" style={{ justifyContent: 'center' }}>Ошибка 404</span>
      <h1>Такой страницы не испекли</h1>
      <p>Возможно, ссылка устарела или мы переставили полки. Зато булочки на месте — загляните в каталог.</p>
      <div className="not-found__actions">
        <Link to="/catalog" className="btn btn--lg">В каталог <Icon name="arrow" size={18} /></Link>
        <Link to="/" className="btn btn--ghost btn--lg">На главную</Link>
      </div>
    </div>
  )
}
