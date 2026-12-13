import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, Sparkles } from 'lucide-react'
import { useLocation } from 'react-router-dom'

type AnimationName =
  | 'wave'
  | 'wink'
  | 'jump'
  | 'hat'
  | 'dance'
  | 'bow'
  | 'nod'
  | 'surprise'
  | 'celebrate'
  | 'pose'

const animations: AnimationName[] = [
  'wave',
  'wink',
  'jump',
  'hat',
  'dance',
  'bow',
  'nod',
  'surprise',
  'celebrate',
  'pose',
]

const routeMessages: Record<string, string> = {
  '/': 'Bienvenue dans la magie de Noël !',
  '/explore': 'Viens découvrir ce magnifique village !',
  '/village': 'Viens découvrir ce magnifique village !',
  '/gifts': 'Tu veux ouvrir un cadeau ?',
  '/advent-calendar': "Une nouvelle surprise t'attend !",
  '/studio': 'Créons quelque chose de magique !',
  '/my-world': 'Bienvenue dans ton petit univers !',
  '/games': 'Prêt à relever un défi ?',
  '/community': 'Découvrons les créations des autres !',
  '/christmas-world': 'Explore ce village de Noël !',
  '/magic-gifts': 'Choisis un cadeau mystérieux !',
  '/north-star': 'Dépose ton vœu sous l’étoile !',
  '/santa-secret': 'Bienvenue dans mon atelier secret !',
}

function getInitialBubble(pathname: string) {
  if (window.localStorage.getItem('lynx-first-seen') !== 'true') {
    return 'JOYEUX NOËL'
  }

  return routeMessages[pathname] ?? 'La magie est partout !'
}

export function LynxMascot() {
  const { pathname } = useLocation()
  const [bubble, setBubble] = useState(() => getInitialBubble(pathname))
  const [animation, setAnimation] = useState<AnimationName | null>(null)
  const [isHidden, setIsHidden] = useState(
    () => window.localStorage.getItem('lynx-hidden') === 'true',
  )
  const interactionCount = useRef(0)
  const lastInteraction = useRef(0)

  useEffect(() => {
    window.localStorage.setItem('lynx-first-seen', 'true')
    const timeout = window.setTimeout(() => setBubble(''), 4_200)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const syncVisibility = () =>
      setIsHidden(window.localStorage.getItem('lynx-hidden') === 'true')
    window.addEventListener('christmas-world-settings', syncVisibility)
    return () => window.removeEventListener('christmas-world-settings', syncVisibility)
  }, [])

  useEffect(() => {
    if (!animation) return
    const timeout = window.setTimeout(() => setAnimation(null), 1_150)
    return () => window.clearTimeout(timeout)
  }, [animation])

  const interact = () => {
    const now = Date.now()
    if (now - lastInteraction.current < 1_000) return
    lastInteraction.current = now
    interactionCount.current += 1

    if (interactionCount.current === 7) {
      setAnimation('celebrate')
      setBubble('YOU FOUND THE CHRISTMAS MAGIC!')
      return
    }

    const nextAnimation =
      animations[(interactionCount.current - 1) % animations.length]
    setAnimation(nextAnimation)
    setBubble('LYNX est heureux de te voir !')
  }

  const hide = () => {
    window.localStorage.setItem('lynx-hidden', 'true')
    setIsHidden(true)
  }

  const show = () => {
    window.localStorage.removeItem('lynx-hidden')
    setIsHidden(false)
  }

  if (isHidden) {
    return (
      <button
        className="lynx-reveal"
        type="button"
        aria-label="Réafficher LYNX"
        onClick={show}
      >
        <Eye size={18} />
        <span>LYNX</span>
      </button>
    )
  }

  return (
    <aside className="lynx" aria-label="Mascotte LYNX">
      {bubble && (
        <div className="lynx__bubble" role="status">
          <Sparkles size={14} />
          <span>{bubble}</span>
        </div>
      )}
      <button
        className={`lynx__button lynx--${animation ?? 'idle'}`}
        type="button"
        aria-label="Interagir avec LYNX"
        data-audio-effect="magic"
        onClick={interact}
      >
        <span className="lynx__hat">
          <i />
        </span>
        <span className="lynx__head">
          <i className="lynx__eye lynx__eye--left" />
          <i className="lynx__eye lynx__eye--right" />
          <i className="lynx__nose" />
          <i className="lynx__beard" />
        </span>
        <span className="lynx__body">
          <i className="lynx__belt" />
          <i className="lynx__button-dot lynx__button-dot--one" />
          <i className="lynx__button-dot lynx__button-dot--two" />
        </span>
        <span className="lynx__arm lynx__arm--left" />
        <span className="lynx__arm lynx__arm--right" />
        <span className="lynx__boot lynx__boot--left" />
        <span className="lynx__boot lynx__boot--right" />
      </button>
      <button className="lynx__hide" type="button" aria-label="Masquer LYNX" onClick={hide}>
        <EyeOff size={15} />
      </button>
      <span className="lynx__name">LYNX</span>
    </aside>
  )
}
