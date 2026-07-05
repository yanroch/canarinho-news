import { Link, useLocation } from 'react-router-dom'
import './Header.css'

const LINKS = [
  { to: '/', label: 'Início' },
  { to: '/convocados', label: 'Convocados' },
  { to: '/artilheiros', label: 'Artilheiros' },
]

export default function Header() {
  // useLocation: lê a URL atual para destacar o link ativo no menu
  const location = useLocation()

  return (
    <header className="header">
      <div className="container header__bar">
        <Link to="/" className="header__logo">
          <span className="header__logo-dot" aria-hidden="true">🐤</span>
          Canarinho<span className="header__logo-accent">News</span>
        </Link>

        <nav className="header__nav" aria-label="Navegação principal">
          {LINKS.map((link) => {
            const isActive =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to)

            return (
              <Link
                key={link.to}
                to={link.to}
                className={`header__link ${isActive ? 'header__link--active' : ''}`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
