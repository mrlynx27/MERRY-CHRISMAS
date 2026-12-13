import { useState } from 'react'
import type { CSSProperties } from 'react'
import { RotateCcw, Save, Trash2 } from 'lucide-react'

type Decoration = {
  id: string
  symbol: string
  label: string
  x: number
  y: number
  color: string
}

const styles = [
  { id: 'classic', label: 'Classic Christmas', color: '#A72E35' },
  { id: 'luxury', label: 'Luxury Christmas', color: '#D8B875' },
  { id: 'snowy', label: 'Snowy Winter', color: '#B9D9F2' },
  { id: 'golden', label: 'Golden Christmas', color: '#D8B875' },
  { id: 'cozy', label: 'Cozy Christmas', color: '#C98D6A' },
  { id: 'modern', label: 'Modern Christmas', color: '#183D32' },
]

const decorationOptions = [
  { symbol: '✦', label: 'Étoile' },
  { symbol: '▲', label: 'Sapin' },
  { symbol: '❄', label: 'Flocon' },
  { symbol: '♢', label: 'Cloche' },
]

const STORAGE_KEY = 'christmas-world-house'

function readHouse() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return null
    return JSON.parse(stored) as { style: string; decorations: Decoration[] }
  } catch (error) {
    console.error('Impossible de lire la maison enregistrée.', error)
    return null
  }
}

export function MyChristmasHousePage() {
  const saved = readHouse()
  const [style, setStyle] = useState(saved?.style ?? 'classic')
  const [decorations, setDecorations] = useState<Decoration[]>(saved?.decorations ?? [])
  const [selected, setSelected] = useState(decorationOptions[0])
  const [color, setColor] = useState('#D8B875')
  const [feedback, setFeedback] = useState('')

  const addDecoration = () => {
    setDecorations((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        symbol: selected.symbol,
        label: selected.label,
        x: 20 + (previous.length * 17) % 60,
        y: 24 + (previous.length * 13) % 46,
        color,
      },
    ])
    setFeedback('')
  }

  const save = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ style, decorations }))
      setFeedback('Maison enregistrée sur cet appareil.')
    } catch (error) {
      console.error("Impossible d'enregistrer la maison.", error)
      setFeedback("La sauvegarde locale est indisponible.")
    }
  }

  const reset = () => {
    setStyle('classic')
    setDecorations([])
    setFeedback('Décoration remise à zéro.')
  }

  const activeStyle = styles.find((item) => item.id === style) ?? styles[0]

  return (
    <main className="house">
      <section className="house__intro">
        <p className="eyebrow">My Christmas House</p>
        <h1>Ta maison, ton univers.</h1>
        <p>
          Choisis un style, ajoute des décorations et sauvegarde ta maison sur cet appareil.
        </p>
      </section>

      <div className="house__layout">
        <aside className="house__controls">
          <label>
            Style
            <select value={style} onChange={(event) => setStyle(event.target.value)}>
              {styles.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label>
            Décoration
            <select
              value={selected.label}
              onChange={(event) =>
                setSelected(decorationOptions.find((item) => item.label === event.target.value) ?? decorationOptions[0])
              }
            >
              {decorationOptions.map((item) => <option key={item.label}>{item.label}</option>)}
            </select>
          </label>
          <label>
            Couleur
            <input type="color" value={color} onChange={(event) => setColor(event.target.value)} />
          </label>
          <button className="button button--primary" type="button" data-audio-effect="bells" onClick={addDecoration}>
            Ajouter la décoration
          </button>
          <button className="button button--ghost" type="button" data-audio-effect="confirm" onClick={save}>
            <Save size={17} /> Sauvegarder
          </button>
          <button className="button button--ghost" type="button" onClick={reset}>
            <RotateCcw size={17} /> Réinitialiser
          </button>
        </aside>

        <section
          className="house__preview"
          style={{ '--house-accent': activeStyle.color } as CSSProperties}
          aria-label="Prévisualisation de la maison"
        >
          <div className="house__roof" />
          <div className="house__wall">
            <span className="house__door" />
            <span className="house__window house__window--left" />
            <span className="house__window house__window--right" />
            <span className="house__tree">▲</span>
          </div>
          {decorations.map((item) => (
            <button
              className="house__decoration"
              style={{ left: `${item.x}%`, top: `${item.y}%`, color: item.color }}
              type="button"
              key={item.id}
              aria-label={`Retirer ${item.label}`}
              data-audio-effect="bells"
              onClick={() =>
                setDecorations((previous) => previous.filter((decoration) => decoration.id !== item.id))
              }
            >
              {item.symbol}
              <Trash2 />
            </button>
          ))}
        </section>
      </div>
      {feedback && <p className="house__feedback" role="status">{feedback}</p>}
    </main>
  )
}
