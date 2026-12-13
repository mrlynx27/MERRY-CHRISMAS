export type AudioEffect =
  | 'click'
  | 'hover'
  | 'gift'
  | 'close'
  | 'sparkle'
  | 'confirm'
  | 'navigate'
  | 'bells'
  | 'magic'
  | 'enter'

export type AudioSettings = {
  musicEnabled: boolean
  effectsEnabled: boolean
  generalVolume: number
  musicVolume: number
  effectsVolume: number
}

type AudioState = AudioSettings & {
  unlocked: boolean
  unavailable: boolean
}

const STORAGE_KEY = 'christmas-world-audio'
const DEFAULT_SETTINGS: AudioSettings = {
  musicEnabled: true,
  effectsEnabled: true,
  generalVolume: 80,
  musicVolume: 40,
  effectsVolume: 65,
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

function readSettings(): AudioSettings {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return DEFAULT_SETTINGS
    const parsed = JSON.parse(stored) as Partial<AudioSettings>
    return {
      musicEnabled:
        typeof parsed.musicEnabled === 'boolean'
          ? parsed.musicEnabled
          : DEFAULT_SETTINGS.musicEnabled,
      effectsEnabled:
        typeof parsed.effectsEnabled === 'boolean'
          ? parsed.effectsEnabled
          : DEFAULT_SETTINGS.effectsEnabled,
      generalVolume:
        typeof parsed.generalVolume === 'number'
          ? clamp(parsed.generalVolume, 0, 100)
          : DEFAULT_SETTINGS.generalVolume,
      musicVolume:
        typeof parsed.musicVolume === 'number'
          ? clamp(parsed.musicVolume, 0, 100)
          : DEFAULT_SETTINGS.musicVolume,
      effectsVolume:
        typeof parsed.effectsVolume === 'number'
          ? clamp(parsed.effectsVolume, 0, 100)
          : DEFAULT_SETTINGS.effectsVolume,
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

class ChristmasAudio {
  private settings = readSettings()
  private listeners = new Set<(state: AudioState) => void>()
  private music: HTMLAudioElement
  private context?: AudioContext
  private effectsGain?: GainNode
  private unlocked = false
  private unavailable = false
  private fadeFrame?: number
  private lastEffectAt = 0
  private wasPlayingBeforeHidden = false

  constructor() {
    this.music = new Audio(`${import.meta.env.BASE_URL}audio/christmas-loop.wav`)
    this.music.loop = true
    this.music.preload = 'auto'
    this.music.volume = 0
    this.music.addEventListener('error', () => {
      this.unavailable = true
      this.emit()
    })
    document.addEventListener('visibilitychange', this.handleVisibility)
  }

  getState(): AudioState {
    return {
      ...this.settings,
      unlocked: this.unlocked,
      unavailable: this.unavailable,
    }
  }

  subscribe(listener: (state: AudioState) => void) {
    this.listeners.add(listener)
    listener(this.getState())
    return () => {
      this.listeners.delete(listener)
    }
  }

  async unlockFromGesture() {
    try {
      if (!this.context) {
        const AudioContextClass =
          window.AudioContext ??
          (window as typeof window & {
            webkitAudioContext?: typeof AudioContext
          }).webkitAudioContext
        if (!AudioContextClass) {
          this.unavailable = true
          this.emit()
          return
        }
        this.context = new AudioContextClass()
        this.effectsGain = this.context.createGain()
        this.effectsGain.connect(this.context.destination)
        this.updateEffectsGain()
      }

      if (this.context.state === 'suspended') {
        await this.context.resume()
      }
      this.unlocked = true
      this.emit()
      await this.playMusic()
    } catch {
      this.unavailable = true
      this.emit()
    }
  }

  async toggleMusic() {
    this.updateSettings({ musicEnabled: !this.settings.musicEnabled })
    if (this.settings.musicEnabled) {
      await this.unlockFromGesture()
    } else {
      this.fadeMusic(0, 220)
    }
  }

  toggleEffects() {
    this.updateSettings({ effectsEnabled: !this.settings.effectsEnabled })
  }

  setGeneralVolume(value: number) {
    this.updateSettings({ generalVolume: clamp(value, 0, 100) })
  }

  setMusicVolume(value: number) {
    this.updateSettings({ musicVolume: clamp(value, 0, 100) })
  }

  setEffectsVolume(value: number) {
    this.updateSettings({ effectsVolume: clamp(value, 0, 100) })
  }

  playEffect(effect: AudioEffect) {
    if (!this.settings.effectsEnabled || !this.context || !this.effectsGain) return
    const now = performance.now()
    const minimumGap = effect === 'hover' ? 180 : 70
    if (now - this.lastEffectAt < minimumGap) return
    this.lastEffectAt = now

    const context = this.context
    const nowAt = context.currentTime
    const master = context.createGain()
    master.gain.setValueAtTime(0.0001, nowAt)
    master.gain.exponentialRampToValueAtTime(
      this.getEffectsVolume(),
      nowAt + 0.008,
    )
    master.gain.exponentialRampToValueAtTime(0.0001, nowAt + 0.42)
    master.connect(this.effectsGain)

    const createTone = (
      frequency: number,
      start: number,
      duration: number,
      volume: number,
      type: OscillatorType = 'sine',
    ) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = type
      oscillator.frequency.setValueAtTime(frequency, nowAt + start)
      gain.gain.setValueAtTime(0.0001, nowAt + start)
      gain.gain.exponentialRampToValueAtTime(volume, nowAt + start + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, nowAt + start + duration)
      oscillator.connect(gain)
      gain.connect(master)
      oscillator.start(nowAt + start)
      oscillator.stop(nowAt + start + duration + 0.02)
    }

    switch (effect) {
      case 'hover':
        createTone(1400, 0, 0.08, 0.065, 'sine')
        break
      case 'click':
        createTone(980, 0, 0.1, 0.11, 'sine')
        createTone(1470, 0.015, 0.07, 0.035, 'triangle')
        break
      case 'close':
        createTone(620, 0, 0.22, 0.09, 'sine')
        createTone(490, 0.06, 0.19, 0.055, 'triangle')
        break
      case 'navigate':
        createTone(520, 0, 0.18, 0.07, 'sine')
        createTone(660, 0.08, 0.23, 0.055, 'triangle')
        break
      case 'confirm':
        createTone(880, 0, 0.2, 0.09, 'sine')
        createTone(1320, 0.07, 0.23, 0.07, 'triangle')
        break
      case 'sparkle':
        createTone(1320, 0, 0.24, 0.07, 'sine')
        createTone(1980, 0.06, 0.27, 0.055, 'sine')
        createTone(2640, 0.13, 0.22, 0.035, 'triangle')
        break
      case 'bells':
        createTone(1244, 0, 0.34, 0.085, 'sine')
        createTone(1866, 0.03, 0.28, 0.052, 'triangle')
        break
      case 'magic':
      case 'gift':
        createTone(880, 0, 0.34, 0.08, 'sine')
        createTone(1320, 0.08, 0.38, 0.07, 'sine')
        createTone(1760, 0.16, 0.36, 0.055, 'triangle')
        break
      case 'enter':
        createTone(660, 0, 0.24, 0.08, 'sine')
        createTone(990, 0.09, 0.28, 0.065, 'triangle')
        createTone(1320, 0.18, 0.27, 0.045, 'sine')
        break
    }
  }

  private async playMusic() {
    if (!this.settings.musicEnabled || this.unavailable) return
    try {
      if (this.music.paused) await this.music.play()
      this.fadeMusic(this.getMusicVolume(), 700)
    } catch {
      this.unlocked = false
      this.emit()
    }
  }

  private fadeMusic(targetVolume: number, duration: number) {
    if (this.fadeFrame) cancelAnimationFrame(this.fadeFrame)
    const startVolume = this.music.volume
    const startedAt = performance.now()
    const animate = (now: number) => {
      const progress = clamp((now - startedAt) / duration, 0, 1)
      const eased = progress * progress * (3 - 2 * progress)
      this.music.volume = startVolume + (targetVolume - startVolume) * eased
      if (progress < 1) {
        this.fadeFrame = requestAnimationFrame(animate)
      } else {
        this.fadeFrame = undefined
        if (targetVolume === 0 && !this.settings.musicEnabled) {
          this.music.pause()
        }
      }
    }
    this.fadeFrame = requestAnimationFrame(animate)
  }

  private updateSettings(patch: Partial<AudioSettings>) {
    this.settings = { ...this.settings, ...patch }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings))
    } catch {
      // The current session remains usable when local storage is unavailable.
    }
    this.updateMusicVolume()
    this.updateEffectsGain()
    this.emit()
  }

  private updateMusicVolume() {
    if (this.music.volume > 0) {
      this.music.volume = this.getMusicVolume()
    }
  }

  private updateEffectsGain() {
    if (this.effectsGain) {
      this.effectsGain.gain.setTargetAtTime(
        this.getEffectsVolume(),
        this.context?.currentTime ?? 0,
        0.025,
      )
    }
  }

  private getMusicVolume() {
    return (
      (this.settings.generalVolume / 100) *
      (this.settings.musicVolume / 100)
    )
  }

  private getEffectsVolume() {
    return (
      (this.settings.generalVolume / 100) *
      (this.settings.effectsVolume / 100) *
      0.28
    )
  }

  private emit() {
    const state = this.getState()
    this.listeners.forEach((listener) => listener(state))
  }

  private handleVisibility = () => {
    if (document.hidden) {
      this.wasPlayingBeforeHidden = !this.music.paused
      this.music.pause()
      return
    }
    if (this.wasPlayingBeforeHidden && this.settings.musicEnabled) {
      void this.playMusic()
    }
  }
}

export const christmasAudio = new ChristmasAudio()
