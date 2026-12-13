import { ArrowRight, Image, MessageSquareText, Palette, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const tools = [
  { title: 'Cartes de Noël', description: '20 modèles, texte, couleurs, décorations et export.', path: '/studio/cards', icon: Palette },
  { title: 'Messages de Noël', description: 'Compose un message selon le destinataire et le ton.', path: '/studio/messages', icon: MessageSquareText },
  { title: 'Fonds d’écran', description: 'Prépare une ambiance hivernale pour ton écran.', path: '/studio/wallpapers', icon: Image },
  { title: 'Avatars festifs', description: 'Crée une identité de Noël avec des accessoires.', path: '/studio/avatars', icon: Sparkles },
]

export function StudioLandingPage() {
  return (
    <main className="studio">
      <section className="studio__intro">
        <p className="eyebrow">Christmas Studio</p>
        <h1>Crée ta magie.</h1>
        <p>
          Un atelier simple pour personnaliser une carte, composer un message ou
          préparer une création festive.
        </p>
      </section>
      <section className="studio__grid">
        {tools.map(({ title, description, path, icon: Icon }) => (
          <Link className="studio__tool" to={path} key={path}>
            <Icon />
            <h2>{title}</h2>
            <p>{description}</p>
            <span>Ouvrir <ArrowRight size={15} /></span>
          </Link>
        ))}
      </section>
    </main>
  )
}
