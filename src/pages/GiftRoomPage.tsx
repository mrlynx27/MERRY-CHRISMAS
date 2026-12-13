import { useState } from 'react'
import { Gift, History, Sparkles } from 'lucide-react'
import { surprises, type Surprise } from '../data/surprises'
import { selectSurprise } from '../lib/giftSelection'
import { christmasAudio } from '../lib/audio'

const STORAGE_KEY = 'christmas-world-gift-history'

function readHistory() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? JSON.parse(stored) : []
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch (error) {
    console.error('Impossible de lire l’historique des cadeaux.', error)
    return []
  }
}

export function GiftRoomPage() {
  const [history, setHistory] = useState<string[]>(readHistory)
  const [current, setCurrent] = useState<Surprise | null>(null)
  const [isOpening, setIsOpening] = useState(false)

  const openGift = () => {
    setIsOpening(true)
    const selected = selectSurprise(history, current?.id)
    window.setTimeout(() => {
      setCurrent(selected)
      christmasAudio.playEffect('sparkle')
      setHistory((previous) => {
        const next = previous.includes(selected.id)
          ? previous
          : [...previous, selected.id]
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        return next
      })
      setIsOpening(false)
    }, 650)
  }

  const discovered = surprises.filter((surprise) => history.includes(surprise.id))

  return (
    <main className="gift-room">
      <section className="gift-room__intro">
        <p className="eyebrow">Gift Room</p>
        <h1>Une surprise t’attend.</h1>
        <p>
          Ouvre un cadeau virtuel. Les surprises non découvertes sont privilégiées
          et ton historique reste enregistré sur cet appareil.
        </p>
      </section>

      <section className="gift-room__stage" aria-live="polite">
        <div className={`gift ${isOpening ? 'gift--opening' : ''}`}>
          <span className="gift__ribbon gift__ribbon--vertical" />
          <span className="gift__ribbon gift__ribbon--horizontal" />
          <span className="gift__bow" />
          <span className="gift__lid" />
        </div>
        <button
          className="button button--primary"
          type="button"
          disabled={isOpening}
          data-audio-effect="gift"
          onClick={openGift}
        >
          <Gift size={18} />
          {isOpening ? 'Ouverture…' : current ? 'Open another gift' : 'Open a gift'}
        </button>
      </section>

      {current && (
        <section className="surprise-card">
          <span className="surprise-card__icon"><Sparkles /></span>
          <p className="eyebrow">{current.category}</p>
          <h2>{current.title}</h2>
          <p>{current.content}</p>
        </section>
      )}

      <section className="gift-history">
        <div>
          <History />
          <h2>Mes découvertes</h2>
          <p>{history.length} / {surprises.length} surprises</p>
        </div>
        {discovered.length === 0 ? (
          <p>Les surprises découvertes apparaîtront ici.</p>
        ) : (
          <ul>
            {discovered.map((surprise) => (
              <li key={surprise.id}>
                <strong>{surprise.title}</strong>
                <span>{surprise.category}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
