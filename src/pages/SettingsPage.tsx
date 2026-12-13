import { useState } from 'react'
import { Save } from 'lucide-react'

type Settings = {
  snow: 'off' | 'light' | 'medium'
  reducedMotion: boolean
  showLynx: boolean
  language: 'fr' | 'en'
}

const STORAGE_KEY = 'christmas-world-settings'

function readSettings(): Settings {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return {
        snow: 'medium',
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        showLynx: true,
        language: 'fr',
      }
    }
    return JSON.parse(stored) as Settings
  } catch (error) {
    console.error('Impossible de lire les paramètres.', error)
    return { snow: 'medium', reducedMotion: false, showLynx: true, language: 'fr' }
  }
}

export function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(readSettings)
  const [saved, setSaved] = useState(false)

  const update = <Key extends keyof Settings>(key: Key, value: Settings[Key]) => {
    setSettings((previous) => ({ ...previous, [key]: value }))
    setSaved(false)
  }

  const save = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
      document.documentElement.dataset.snow = settings.snow
      document.documentElement.dataset.reducedMotion = String(settings.reducedMotion)
      document.documentElement.lang = settings.language
      window.localStorage.setItem('lynx-hidden', settings.showLynx ? 'false' : 'true')
      window.dispatchEvent(new Event('christmas-world-settings'))
      setSaved(true)
    } catch (error) {
      console.error('Impossible de sauvegarder les paramètres.', error)
      setSaved(false)
    }
  }

  return (
    <main className="settings">
      <section className="settings__intro">
        <p className="eyebrow">Paramètres</p>
        <h1>Adapte la magie à ton appareil.</h1>
        <p>Les préférences sont mémorisées localement sur cet appareil.</p>
      </section>

      <section className="settings__panel">
        <label>
          Intensité de la neige
          <select
            value={settings.snow}
            onChange={(event) => update('snow', event.target.value as Settings['snow'])}
          >
            <option value="off">Aucune</option>
            <option value="light">Légère</option>
            <option value="medium">Moyenne</option>
          </select>
        </label>
        <label>
          Langue
          <select
            value={settings.language}
            onChange={(event) => update('language', event.target.value as Settings['language'])}
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
        </label>
        <label className="settings__toggle">
          <span>Réduction des animations</span>
          <input
            type="checkbox"
            checked={settings.reducedMotion}
            onChange={(event) => update('reducedMotion', event.target.checked)}
          />
        </label>
        <label className="settings__toggle">
          <span>Afficher LYNX</span>
          <input
            type="checkbox"
            checked={settings.showLynx}
            onChange={(event) => update('showLynx', event.target.checked)}
          />
        </label>
        <button className="button button--primary" type="button" data-audio-effect="confirm" onClick={save}>
          <Save size={18} /> Sauvegarder
        </button>
        {saved && <p role="status">Préférences enregistrées.</p>}
      </section>
    </main>
  )
}
