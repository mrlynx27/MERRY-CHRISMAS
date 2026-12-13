import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import {
  christmasAudio,
  type AudioEffect,
} from '../lib/audio'

const effects = new Set<AudioEffect>([
  'click',
  'hover',
  'gift',
  'close',
  'sparkle',
  'confirm',
  'navigate',
  'bells',
  'magic',
  'enter',
])

function getEffect(target: Element): AudioEffect {
  const requested = target.closest<HTMLElement>('[data-audio-effect]')
    ?.dataset.audioEffect
  return requested && effects.has(requested as AudioEffect)
    ? (requested as AudioEffect)
    : 'click'
}

export function AudioInteractionBridge() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    const unlock = () => {
      void christmasAudio.unlockFromGesture()
    }

    const click = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const interactive = target.closest('button,a,[data-audio-effect]')
      if (!interactive) return
      christmasAudio.playEffect(getEffect(interactive))
    }

    const hover = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const target = event.target
      if (!(target instanceof Element)) return
      const interactive = target.closest('button,a')
      if (!interactive) return
      christmasAudio.playEffect('hover')
    }

    window.addEventListener('pointerdown', unlock, true)
    document.addEventListener('click', click, true)
    document.addEventListener('pointerover', hover, true)
    return () => {
      window.removeEventListener('pointerdown', unlock, true)
      document.removeEventListener('click', click, true)
      document.removeEventListener('pointerover', hover, true)
    }
  }, [])

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname
      christmasAudio.playEffect('navigate')
    }
  }, [pathname])

  return null
}
