import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Download } from 'lucide-react'
import { toPng } from 'html-to-image'

const palettes = [
  { id: 'forest', label: 'Forêt', skin: '#E8C2A4', hair: '#3A251D', accent: '#D8B875' },
  { id: 'snow', label: 'Hiver', skin: '#F1D2BE', hair: '#C79A66', accent: '#B9D9F2' },
  { id: 'berry', label: 'Baie', skin: '#B77961', hair: '#231915', accent: '#A72E35' },
  { id: 'gold', label: 'Doré', skin: '#8F5D42', hair: '#16120F', accent: '#D8B875' },
] as const

const accessories = [
  { id: 'hat', label: 'Bonnet', symbol: '▲' },
  { id: 'star', label: 'Étoile', symbol: '✦' },
  { id: 'snow', label: 'Flocon', symbol: '❄' },
  { id: 'none', label: 'Sans accessoire', symbol: '' },
] as const

type PaletteId = (typeof palettes)[number]['id']
type AccessoryId = (typeof accessories)[number]['id']

export function AvatarCreatorPage() {
  const previewRef = useRef<HTMLDivElement>(null)
  const [paletteId, setPaletteId] = useState<PaletteId>('forest')
  const [accessoryId, setAccessoryId] = useState<AccessoryId>('hat')
  const [name, setName] = useState('MON AVATAR')
  const [error, setError] = useState('')

  const palette = palettes.find((item) => item.id === paletteId) ?? palettes[0]
  const accessory = accessories.find((item) => item.id === accessoryId) ?? accessories[0]

  const exportAvatar = async () => {
    if (!previewRef.current) return
    setError('')
    try {
      const dataUrl = await toPng(previewRef.current, { cacheBust: true, pixelRatio: 2 })
      const link = document.createElement('a')
      link.download = 'christmas-world-avatar.png'
      link.href = dataUrl
      link.click()
    } catch (exportError) {
      console.error("Impossible d'exporter l'avatar.", exportError)
      setError("L'export a échoué. Réessaie avec un autre navigateur.")
    }
  }

  return (
    <main className="creator">
      <section className="creator__intro">
        <p className="eyebrow">Christmas Avatar Creator</p>
        <h1>Ton visage de Noël.</h1>
        <p>Compose un avatar festif avec une palette et un accessoire personnalisé.</p>
      </section>

      <div className="creator__layout">
        <aside className="creator__controls">
          <label>
            Palette
            <select value={paletteId} onChange={(event) => setPaletteId(event.target.value as PaletteId)}>
              {palettes.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label>
            Accessoire
            <select value={accessoryId} onChange={(event) => setAccessoryId(event.target.value as AccessoryId)}>
              {accessories.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label>
            Nom
            <input value={name} maxLength={18} onChange={(event) => setName(event.target.value)} />
          </label>
        </aside>

        <section className="creator__preview">
          <div
            ref={previewRef}
            className="avatar-preview"
            style={{
              '--avatar-skin': palette.skin,
              '--avatar-hair': palette.hair,
              '--avatar-accent': palette.accent,
            } as CSSProperties}
          >
            <span className="avatar-preview__sparkles" aria-hidden="true">✦　·　✦</span>
            <div className="avatar-preview__head">
              <span className="avatar-preview__hair" />
              <span className="avatar-preview__eye avatar-preview__eye--left" />
              <span className="avatar-preview__eye avatar-preview__eye--right" />
              <span className="avatar-preview__smile" />
              {accessory.symbol && (
                <span className="avatar-preview__accessory">{accessory.symbol}</span>
              )}
            </div>
            <span className="avatar-preview__body" />
            <p>{name || 'MON AVATAR'}</p>
          </div>
          <button className="button button--primary" type="button" data-audio-effect="confirm" onClick={exportAvatar}>
            <Download size={18} /> Exporter en PNG
          </button>
          {error && <p className="creator__error" role="alert">{error}</p>}
        </section>
      </div>
    </main>
  )
}
