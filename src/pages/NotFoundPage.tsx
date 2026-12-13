import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="section-page section-page--404">
      <div className="section-page__content">
        <p className="eyebrow">Erreur 404</p>
        <h1>Cette route est perdue dans la neige.</h1>
        <p>La page demandée n'existe pas encore ou a été déplacée.</p>
        <Link className="button button--primary" to="/">
          <ArrowLeft size={18} /> Retour à l'accueil
        </Link>
      </div>
    </main>
  )
}
