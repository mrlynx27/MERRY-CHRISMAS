import { useRef, useState } from 'react'
import { Download, Redo2, Undo2 } from 'lucide-react'
import { toJpeg, toPng } from 'html-to-image'
import { cardTemplates } from '../data/cardTemplates'

type CardState = {
  templateId: string
  title: string
  recipient: string
  message: string
  signature: string
  textColor: string
  font: 'serif' | 'sans'
  decoration: 'star' | 'tree' | 'snow' | 'bell'
  scale: number
  rotation: number
  offsetX: number
  offsetY: number
}

const initialCard: CardState = {
  templateId: 'forest',
  title: 'JOYEUX NOËL',
  recipient: 'À quelqu’un de spécial',
  message: 'Que la magie de Noël illumine tes jours.',
  signature: 'Avec toute ma tendresse',
  textColor: '#F8FAFC',
  font: 'serif',
  decoration: 'star',
  scale: 1,
  rotation: 0,
  offsetX: 0,
  offsetY: 0,
}

const decorationSymbols = {
  star: '✦',
  tree: '▲',
  snow: '❄',
  bell: '♢',
}

export function CardDesignerPage() {
  const previewRef = useRef<HTMLDivElement>(null)
  const [card, setCard] = useState<CardState>(initialCard)
  const [undoStack, setUndoStack] = useState<CardState[]>([])
  const [redoStack, setRedoStack] = useState<CardState[]>([])
  const [error, setError] = useState('')

  const template =
    cardTemplates.find((item) => item.id === card.templateId) ?? cardTemplates[0]

  const updateCard = (patch: Partial<CardState>) => {
    setUndoStack((previous) => [...previous.slice(-19), card])
    setRedoStack([])
    setCard((previous) => ({ ...previous, ...patch }))
  }

  const undo = () => {
    const previous = undoStack.at(-1)
    if (!previous) return
    setRedoStack((stack) => [...stack, card])
    setCard(previous)
    setUndoStack((stack) => stack.slice(0, -1))
  }

  const redo = () => {
    const next = redoStack.at(-1)
    if (!next) return
    setUndoStack((stack) => [...stack, card])
    setCard(next)
    setRedoStack((stack) => stack.slice(0, -1))
  }

  const exportCard = async (format: 'png' | 'jpeg') => {
    if (!previewRef.current) return
    setError('')
    try {
      const options = { cacheBust: true, pixelRatio: 2 }
      const dataUrl =
        format === 'png'
          ? await toPng(previewRef.current, options)
          : await toJpeg(previewRef.current, { ...options, quality: 0.92 })
      const link = document.createElement('a')
      link.download = `christmas-world-card.${format === 'jpeg' ? 'jpg' : 'png'}`
      link.href = dataUrl
      link.click()
    } catch (exportError) {
      console.error("Impossible d'exporter la carte.", exportError)
      setError("L'export a échoué. Réessaie ou utilise un autre navigateur.")
    }
  }

  return (
    <main className="designer">
      <section className="designer__intro">
        <p className="eyebrow">Christmas Card Designer</p>
        <h1>Ta carte, ton histoire.</h1>
        <p>Personnalise le texte, la couleur, la police et les éléments de ta carte.</p>
      </section>

      <div className="designer__layout">
        <aside className="designer__controls">
          <div className="designer__history">
            <button type="button" onClick={undo} disabled={!undoStack.length}>
              <Undo2 /> Annuler
            </button>
            <button type="button" onClick={redo} disabled={!redoStack.length}>
              <Redo2 /> Rétablir
            </button>
          </div>

          <label>
            Modèle
            <select
              value={card.templateId}
              onChange={(event) => updateCard({ templateId: event.target.value })}
            >
              {cardTemplates.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} — {item.category}
                </option>
              ))}
            </select>
          </label>

          {[
            ['title', 'Titre'],
            ['recipient', 'Destinataire'],
            ['message', 'Message'],
            ['signature', 'Signature'],
          ].map(([key, label]) => (
            <label key={key}>
              {label}
              <input
                value={card[key as keyof CardState] as string}
                onChange={(event) =>
                  updateCard({ [key]: event.target.value } as Partial<CardState>)
                }
              />
            </label>
          ))}

          <div className="designer__row">
            <label>
              Couleur
              <input
                type="color"
                value={card.textColor}
                onChange={(event) => updateCard({ textColor: event.target.value })}
              />
            </label>
            <label>
              Police
              <select
                value={card.font}
                onChange={(event) =>
                  updateCard({ font: event.target.value as CardState['font'] })
                }
              >
                <option value="serif">Playfair</option>
                <option value="sans">Inter</option>
              </select>
            </label>
          </div>

          <label>
            Décoration
            <select
              value={card.decoration}
              onChange={(event) =>
                updateCard({ decoration: event.target.value as CardState['decoration'] })
              }
            >
              {Object.keys(decorationSymbols).map((item) => (
                <option value={item} key={item}>{item}</option>
              ))}
            </select>
          </label>

          {[
            ['scale', 'Taille', 0.7, 1.6, 0.1],
            ['rotation', 'Rotation', -45, 45, 1],
            ['offsetX', 'Position X', -120, 120, 1],
            ['offsetY', 'Position Y', -120, 120, 1],
          ].map(([key, label, min, max, step]) => (
            <label key={key}>
              {label}
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={card[key as keyof CardState] as number}
                onChange={(event) =>
                  updateCard({ [key]: Number(event.target.value) } as Partial<CardState>)
                }
              />
            </label>
          ))}
        </aside>

        <section className="designer__preview">
          <div
            className={`card-preview card-preview--${card.font}`}
            ref={previewRef}
            style={{ background: template.background, color: card.textColor }}
          >
            <span
              className="card-preview__decoration"
              style={{
                color: template.accent,
                transform: `translate(${card.offsetX}px, ${card.offsetY}px) scale(${card.scale}) rotate(${card.rotation}deg)`,
              }}
            >
              {decorationSymbols[card.decoration]}
            </span>
            <div>
              <p>{card.recipient}</p>
              <h2>{card.title}</h2>
              <span>{card.message}</span>
              <small>{card.signature}</small>
            </div>
          </div>
          <div className="designer__actions">
            <button type="button" data-audio-effect="confirm" onClick={() => exportCard('png')}>
              <Download /> Export PNG
            </button>
            <button type="button" data-audio-effect="confirm" onClick={() => exportCard('jpeg')}>
              <Download /> Export JPG
            </button>
          </div>
          {error && <p className="designer__error" role="alert">{error}</p>}
        </section>
      </div>
    </main>
  )
}
