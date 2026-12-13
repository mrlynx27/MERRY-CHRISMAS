import { useEffect, useState } from 'react'
import { Menu, Settings, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navigationItems, utilityItems } from '../data/navigation'

export function Navbar() {
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 24)
  const { pathname } = useLocation()
  const isOpen = openForPath === pathname

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <Link className="brand" to="/" aria-label="CHRISTMAS WORLD — Accueil">
        <span className="brand__mark">CW</span>
        <span>
          CHRISTMAS
          <strong>WORLD</strong>
        </span>
      </Link>

      <nav className="navbar__desktop" aria-label="Navigation principale">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="navbar__actions">
        <Link className="icon-link" to="/settings" aria-label="Ouvrir les paramètres">
          <Settings size={18} />
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          data-audio-effect={isOpen ? 'close' : 'confirm'}
          onClick={() => setOpenForPath(isOpen ? null : pathname)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`navbar__mobile ${isOpen ? 'navbar__mobile--open' : ''}`}
        aria-label="Navigation mobile"
      >
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={() => setOpenForPath(null)}
          >
            {item.label}
          </NavLink>
        ))}
        {utilityItems.map((item) => (
          <NavLink key={item.path} to={item.path} onClick={() => setOpenForPath(null)}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
