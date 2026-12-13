import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Gift, Sparkles, TreePine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ChristmasCountdown } from '../components/ChristmasCountdown'
import { Snowfall } from '../components/Snowfall'

const features = [
  {
    title: 'Explore le village',
    description: 'Découvre sept zones, leurs secrets et leurs ambiances hivernales.',
    path: '/explore',
    icon: TreePine,
  },
  {
    title: 'Ouvre un cadeau',
    description: 'Trouve une surprise de Noël et garde la trace de tes découvertes.',
    path: '/gifts',
    icon: Gift,
  },
  {
    title: 'Crée ta magie',
    description: 'Conçois une carte, un fond d’écran ou un message personnalisé.',
    path: '/studio',
    icon: Sparkles,
  },
]

export function HomePage() {
  const reducedMotion = useReducedMotion()
  const [secretFound, setSecretFound] = useState(false)
  const secretTimeout = useRef<number | undefined>(undefined)

  useEffect(
    () => () => {
      if (secretTimeout.current) window.clearTimeout(secretTimeout.current)
    },
    [],
  )

  const revealSecret = () => {
    setSecretFound(true)
    if (secretTimeout.current) window.clearTimeout(secretTimeout.current)
    secretTimeout.current = window.setTimeout(() => setSecretFound(false), 3_200)
  }

  return (
    <>
      <section className="hero">
        <Snowfall />
        <div className="hero__aurora" />
        <button
          className={`hero__secret ${secretFound ? 'hero__secret--active' : ''}`}
          type="button"
          aria-label="Révéler une étoile magique"
          data-audio-effect="magic"
          onClick={revealSecret}
        >
          <span />
        </button>
        {secretFound && (
          <motion.p
            className="hero__secret-message"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
          >
            La magie était ici, juste devant toi.
          </motion.p>
        )}
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.8 }}
        >
          <p className="eyebrow">Bienvenue dans l'univers</p>
          <h1>
            THE MAGIC OF CHRISTMAS
            <span>STARTS HERE.</span>
          </h1>
          <p className="hero__subtitle">
            Explore a magical world, create unforgettable memories and share the
            spirit of Christmas.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/explore">
              Explore the world <ArrowRight size={18} />
            </Link>
            <Link className="button button--ghost" to="/studio">
              Create your Christmas
            </Link>
          </div>
        </motion.div>

        <div className="hero__landscape" aria-hidden="true">
          <div className="mountain mountain--one" />
          <div className="mountain mountain--two" />
          <div className="snow-hill snow-hill--back" />
          <div className="snow-hill snow-hill--front" />
          <div className="house house--one"><span /></div>
          <div className="house house--two"><span /></div>
          <div className="house house--three"><span /></div>
          <div className="tree tree--one" />
          <div className="tree tree--two" />
          <div className="tree tree--three" />
        </div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.55 }}
      >
        <ChristmasCountdown />
      </motion.div>

      <motion.section
        className="feature-grid"
        aria-labelledby="feature-title"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: reducedMotion ? 0 : 0.65 }}
      >
        <div className="section-heading">
          <p className="eyebrow">Commence ton voyage</p>
          <h2 id="feature-title">Trois portes vers la magie</h2>
          <p>
            Chaque expérience est pensée pour fonctionner immédiatement, sans
            compte obligatoire.
          </p>
        </div>
        <div className="feature-grid__items">
          {features.map(({ title, description, path, icon: Icon }) => (
            <Link className="feature-card" to={path} key={path}>
              <span className="feature-card__icon"><Icon /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="feature-card__link">
                Découvrir <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </motion.section>
    </>
  )
}
