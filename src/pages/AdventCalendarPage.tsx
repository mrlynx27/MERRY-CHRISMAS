import { useState } from 'react'
import { LockKeyhole, Sparkles } from 'lucide-react'
import { adventSurprises } from '../data/advent'
import { getAdventAvailability } from '../lib/advent'

const STORAGE_KEY = 'christmas-world-advent-opened'

function readOpened() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? JSON.parse(stored) : []
    return Array.isArray(parsed)
      ? parsed.filter((item): item is number => typeof item === 'number')
      : []
  } catch (error) {
    console.error("Impossible de lire les cases de l'Avent.", error)
    return []
  }
}

export function AdventCalendarPage() {
  const [opened, setOpened] = useState<number[]>(readOpened)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const availability = getAdventAvailability()

  const openDay = (day: number) => {
    if (!availability.isAdvent || day > availability.availableDays) return
    setSelectedDay(day)
    setOpened((previous) => {
      const next = previous.includes(day) ? previous : [...previous, day]
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const selected = adventSurprises.find((surprise) => surprise.day === selectedDay)

  return (
    <main className="advent">
      <section className="advent__intro">
        <p className="eyebrow">Calendrier de l’Avent</p>
        <h1>24 jours de magie.</h1>
        <p>
          Les cases disponibles suivent la date réelle. Les cases futures restent
          verrouillées et ne peuvent pas être ouvertes depuis l’interface.
        </p>
      </section>

      {!availability.isAdvent && (
        <div className="advent__notice">
          Le calendrier reprend en décembre. Jusqu’alors, découvre sa présentation
          et les 24 surprises qui t’attendent.
        </div>
      )}

      <section className="advent__grid" aria-label="Cases du calendrier de l’Avent">
        {adventSurprises.map((surprise) => {
          const isAvailable =
            availability.isAdvent && surprise.day <= availability.availableDays
          const isOpened = opened.includes(surprise.day)

          return (
            <button
              className={`advent__day ${isAvailable ? 'advent__day--available' : ''} ${
                isOpened ? 'advent__day--opened' : ''
              }`}
              type="button"
              key={surprise.day}
              disabled={!isAvailable}
              onClick={() => openDay(surprise.day)}
              data-audio-effect={isAvailable ? 'sparkle' : undefined}
              aria-label={
                isAvailable
                  ? `Ouvrir la case ${surprise.day}`
                  : `Case ${surprise.day} verrouillée`
              }
            >
              <span>{surprise.day}</span>
              {isAvailable ? <Sparkles /> : <LockKeyhole />}
            </button>
          )
        })}
      </section>

      {selected && (
        <section className="advent__surprise" aria-live="polite">
          <p className="eyebrow">Case {selected.day} — {selected.category}</p>
          <h2>{selected.title}</h2>
          <p>{selected.content}</p>
        </section>
      )}
    </main>
  )
}
