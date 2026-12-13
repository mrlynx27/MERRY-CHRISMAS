import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

type SectionPageProps = {
  title: string
  eyebrow: string
  description: string
  actions?: { label: string; path: string }[]
}

export function SectionPage({
  title,
  eyebrow,
  description,
  actions = [],
}: SectionPageProps) {
  return (
    <main className="section-page">
      <div className="section-page__glow" />
      <div className="section-page__content">
        <span className="section-page__icon"><Sparkles /></span>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
        {actions.length > 0 && (
          <div className="section-page__actions">
            {actions.map((action) => (
              <Link className="button button--primary" to={action.path} key={action.path}>
                {action.label} <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
