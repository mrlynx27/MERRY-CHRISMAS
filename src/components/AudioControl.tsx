import { useEffect, useState } from 'react'
import { Music2, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react'
import { christmasAudio } from '../lib/audio'

type AudioState = ReturnType<typeof christmasAudio.getState>

export function AudioControl() {
  const [state, setState] = useState<AudioState>(() => christmasAudio.getState())
  const [open, setOpen] = useState(false)

  useEffect(
    () => {
      const unsubscribe = christmasAudio.subscribe(setState)
      return () => unsubscribe()
    },
    [],
  )

  const togglePanel = () => {
    setOpen((value) => !value)
  }

  return (
    <aside className="audio-control" aria-label="Contrôles audio">
      <button
        className="audio-control__toggle"
        type="button"
        aria-expanded={open}
        aria-controls="audio-control-panel"
        aria-label={open ? 'Fermer les contrôles audio' : 'Ouvrir les contrôles audio'}
        data-audio-effect={open ? 'close' : 'confirm'}
        onClick={togglePanel}
      >
        {state.musicEnabled ? <Volume2 /> : <VolumeX />}
      </button>

      <div
        id="audio-control-panel"
        className={`audio-control__panel ${open ? 'audio-control__panel--open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="audio-control__heading">
          <span><Music2 /> Atmosphère de Noël</span>
          <button
            type="button"
            aria-label="Fermer le panneau audio"
            data-audio-effect="close"
            onClick={() => setOpen(false)}
          >
            <X />
          </button>
        </div>

        <p className="audio-control__status" aria-live="polite">
          {state.unavailable
            ? 'Audio indisponible sur cet appareil'
            : state.unlocked
              ? 'Audio prêt'
              : 'Cliquez pour activer'}
        </p>

        <label className="audio-control__switch">
          <span>Musique</span>
          <input
            type="checkbox"
            checked={state.musicEnabled}
            onChange={() => void christmasAudio.toggleMusic()}
          />
          <i aria-hidden="true" />
        </label>

        <label className="audio-control__switch">
          <span>Effets sonores</span>
          <input
            type="checkbox"
            checked={state.effectsEnabled}
            onChange={() => christmasAudio.toggleEffects()}
          />
          <i aria-hidden="true" />
        </label>

        <label className="audio-control__range">
          <span><SlidersHorizontal /> Volume général <b>{state.generalVolume}%</b></span>
          <input
            type="range"
            min="0"
            max="100"
            value={state.generalVolume}
            onChange={(event) => christmasAudio.setGeneralVolume(Number(event.target.value))}
          />
        </label>

        <label className="audio-control__range">
          <span>Musique <b>{state.musicVolume}%</b></span>
          <input
            type="range"
            min="0"
            max="100"
            value={state.musicVolume}
            onChange={(event) => christmasAudio.setMusicVolume(Number(event.target.value))}
          />
        </label>

        <label className="audio-control__range">
          <span>Effets <b>{state.effectsVolume}%</b></span>
          <input
            type="range"
            min="0"
            max="100"
            value={state.effectsVolume}
            onChange={(event) => christmasAudio.setEffectsVolume(Number(event.target.value))}
          />
        </label>
      </div>
    </aside>
  )
}
