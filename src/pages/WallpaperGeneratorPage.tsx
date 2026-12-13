import { useRef, useState } from 'react'
import { Download, Sparkles } from 'lucide-react'
import { toPng } from 'html-to-image'

const themes = [
  { id: 'forest', label: 'Forêt enchantée', background: 'linear-gradient(145deg,#183D32,#102B24)', accent: '#D8B875' },
  { id: 'night', label: 'Nuit étoilée', background: 'linear-gradient(145deg,#101B2B,#203B55)', accent: '#B9D9F2' },
  { id: 'aurora', label: 'Aurore hivernale', background: 'linear-gradient(145deg,#183D32,#315A73,#102B24)', accent: '#E7F6FF' },
  { id: 'warm', label: 'Noël chaleureux', background: 'linear-gradient(145deg,#A72E35,#5C1D25)', accent: '#F0C981' },
] as const

const formats = [
  { id: 'desktop', label: 'Desktop · 16:9', ratio: '16 / 9' },
  { id: 'phone', label: 'Mobile · 9:16', ratio: '9 / 16' },
  { id: 'square', label: 'Carré · 1:1', ratio: '1 / 1' },
] as const

type ThemeId = (typeof themes)[number]['id']
type FormatId = (typeof formats)[number]['id']

export function WallpaperGeneratorPage() {
  const previewRef = useRef<HTMLDivElement>(null)
  const [themeId, setThemeId] = useState<ThemeId>('forest')
  const [formatId, setFormatId] = useState<FormatId>('desktop')
  const [title, setTitle] = useState('CHRISTMAS MAGIC')
  const [showStars, setShowStars] = useState(true)
  const [error, setError] = useState('')

  const theme = themes.find((item) => item.id === themeId) ?? themes[0]
  const format = formats.find((item) => item.id === formatId) ?? formats[0]

  const exportWallpaper = async () => {
    if (!previewRef.current) return
    setError('')
    try {
      const dataUrl = await toPng(previewRef.current, {
        cacheBust: true,
        pixelRatio: 2,
      })
      const link = document.createElement('a')
      link.download = `christmas-world-${formatId}.png`
      link.href = dataUrl
      link.click()
    } catch (exportError) {
      console.error("Impossible d'exporter le fond d'écran.", exportError)
      setError("L'export a échoué. Réessaie avec un autre navigateur.")
    }
  }

  return (
    <main className="creator">
      <section className="creator__intro">
        <p className="eyebrow">Wallpaper Generator</p>
        <h1>Une ambiance pour ton écran.</h1>
        <p>Choisis un univers, un format et personnalise le titre avant l’export.</p>
      </section>

      <div className="creator__layout">
        <aside className="creator__controls">
          <label>
            Ambiance
            <select value={themeId} onChange={(event) => setThemeId(event.target.value as ThemeId)}>
              {themes.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label>
            Format
            <select value={formatId} onChange={(event) => setFormatId(event.target.value as FormatId)}>
              {formats.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label>
            Titre
            <input value={title} maxLength={32} onChange={(event) => setTitle(event.target.value)} />
          </label>
          <label className="creator__check">
            <input type="checkbox" checked={showStars} onChange={(event) => setShowStars(event.target.checked)} />
            Afficher les étoiles
          </label>
        </aside>

        <section className="creator__preview">
          <div
            ref={previewRef}
            className={`wallpaper wallpaper--${formatId}`}
            style={{ aspectRatio: format.ratio, background: theme.background }}
          >
            <span className="wallpaper__glow" />
            {showStars && (
              <span className="wallpaper__stars" aria-hidden="true">
                ✦　·　✦　　·　✦
              </span>
            )}
            <div className="wallpaper__content" style={{ color: theme.accent }}>
              <Sparkles />
              <h2>{title || 'CHRISTMAS MAGIC'}</h2>
              <p>CHRISTMAS WORLD</p>
            </div>
            <span className="wallpaper__horizon" />
          </div>
          <button className="button button--primary" type="button" data-audio-effect="confirm" onClick={exportWallpaper}>
            <Download size={18} /> Exporter en PNG
          </button>
          {error && <p className="creator__error" role="alert">{error}</p>}
        </section>
      </div>
    </main>
  )
}
