import { Link } from 'react-router-dom'

const copyrightYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link className="brand brand--footer" to="/">
          <span className="brand__mark">CW</span>
          <span>
            CHRISTMAS
            <strong>WORLD</strong>
          </span>
        </Link>
        <p>Une expérience de Noël moderne, créative et accessible à tous.</p>
      </div>
      <nav aria-label="Liens de pied de page">
        <Link to="/about">À propos</Link>
        <Link to="/privacy">Confidentialité</Link>
        <Link to="/terms">Conditions</Link>
        <Link to="/settings">Paramètres</Link>
      </nav>
      <p className="footer__copyright">
        © {copyrightYear} CHRISTMAS WORLD
      </p>
    </footer>
  )
}
