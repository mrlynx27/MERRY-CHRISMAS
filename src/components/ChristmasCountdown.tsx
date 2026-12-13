import { useEffect, useState } from 'react'
import { getCountdown, type Countdown } from '../lib/christmas'

const units = [
  ['days', 'Jours'],
  ['hours', 'Heures'],
  ['minutes', 'Minutes'],
  ['seconds', 'Secondes'],
] as const

export function ChristmasCountdown() {
  const [countdown, setCountdown] = useState<Countdown>(() => getCountdown())

  useEffect(() => {
    const interval = window.setInterval(() => setCountdown(getCountdown()), 1_000)
    return () => window.clearInterval(interval)
  }, [])

  if (countdown.isChristmasDay) {
    return (
      <section className="countdown countdown--christmas" aria-live="polite">
        <p className="eyebrow">Aujourd'hui</p>
        <h2>JOYEUX NOËL !</h2>
        <p>La magie de Noël est ici.</p>
      </section>
    )
  }

  return (
    <section className="countdown" aria-labelledby="countdown-title">
      <div>
        <p className="eyebrow">Compte à rebours intelligent</p>
        <h2 id="countdown-title">Le prochain Noël arrive</h2>
      </div>
      <div className="countdown__grid" aria-live="polite">
        {units.map(([key, label]) => (
          <div className="countdown__unit" key={key}>
            <strong>{String(countdown[key]).padStart(2, '0')}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
