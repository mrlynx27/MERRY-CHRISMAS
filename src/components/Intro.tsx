import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { christmasAudio } from '../lib/audio'

type IntroProps = {
  onFinish: () => void
}

type AudioState = ReturnType<typeof christmasAudio.getState>

const stars = Array.from({ length: 42 }, (_, index) => ({
  left: (index * 37) % 97,
  top: (index * 61) % 78,
  size: 1 + (index % 4),
  delay: (index % 9) * 0.38,
}))

const snow = Array.from({ length: 44 }, (_, index) => ({
  left: (index * 43) % 101,
  size: 2 + (index % 5) * 1.8,
  duration: 7 + (index % 8),
  delay: -(index % 11) * 0.8,
  drift: ((index % 5) - 2) * 14,
}))

const buildings = [
  { left: 0, width: 12, height: 38, tone: 1 },
  { left: 10, width: 13, height: 52, tone: 2 },
  { left: 21, width: 11, height: 44, tone: 3 },
  { left: 30, width: 14, height: 57, tone: 1 },
  { left: 71, width: 14, height: 55, tone: 2 },
  { left: 82, width: 10, height: 43, tone: 3 },
  { left: 89, width: 12, height: 50, tone: 1 },
]

const ornaments = Array.from({ length: 24 }, (_, index) => ({
  left: 24 + ((index * 19) % 52),
  top: 18 + ((index * 29) % 64),
  tone: index % 3,
  delay: (index % 7) * 0.16,
}))

function customStyle(values: Record<string, string | number>) {
  return values as CSSProperties
}

function SantaSleigh() {
  return (
    <svg
      className="intro__sleigh-svg"
      viewBox="0 0 760 300"
      role="img"
      aria-label="LYNX déguisé en Père Noël dans un traîneau rouge tiré par des rennes"
    >
      <defs>
        <linearGradient id="sleigh-red" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ef5a62" />
          <stop offset="1" stopColor="#7d1822" />
        </linearGradient>
        <linearGradient id="sleigh-gold" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff0a8" />
          <stop offset="0.45" stopColor="#d6a63b" />
          <stop offset="1" stopColor="#8d5c12" />
        </linearGradient>
        <filter id="sleigh-glow">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g className="intro__trail" filter="url(#sleigh-glow)">
        <path d="M28 144 C120 124 190 132 282 153" />
        <path d="M42 168 C148 150 208 158 278 172" />
      </g>

      <g className="intro__reindeer intro__reindeer--one">
        <path d="M96 123 C123 101 161 103 181 124 L166 153 L114 151 Z" />
        <path d="M170 118 L195 91 L208 98 L190 128 Z" />
        <path d="M198 94 L220 68 M201 92 L223 93 M194 89 L184 68" />
        <path d="M116 147 L99 185 M145 149 L151 184 M162 145 L181 177" />
        <path d="M102 185 L87 190 M151 184 L163 191 M181 177 L194 181" />
        <path d="M91 128 C75 129 66 137 61 148" />
        <path d="M126 110 L139 91" />
        <circle cx="181" cy="101" r="4" fill="#ffd36a" />
      </g>
      <g className="intro__reindeer intro__reindeer--two">
        <path d="M242 139 C268 117 305 119 326 140 L311 169 L259 167 Z" />
        <path d="M315 134 L340 107 L353 114 L335 144 Z" />
        <path d="M343 110 L365 84 M346 108 L368 109 M339 105 L329 84" />
        <path d="M261 163 L244 201 M290 165 L296 200 M307 161 L326 193" />
        <path d="M244 201 L229 206 M296 200 L308 207 M326 193 L339 197" />
        <path d="M236 144 C220 145 211 153 206 164" />
        <circle cx="326" cy="117" r="4" fill="#ffd36a" />
      </g>
      <g className="intro__reindeer intro__reindeer--three">
        <path d="M390 151 C416 129 453 131 474 152 L459 181 L407 179 Z" />
        <path d="M463 146 L488 119 L501 126 L483 156 Z" />
        <path d="M491 122 L513 96 M494 120 L516 121 M487 117 L477 96" />
        <path d="M409 175 L392 213 M438 177 L444 212 M455 173 L474 205" />
        <path d="M392 213 L377 218 M444 212 L456 219 M474 205 L487 209" />
        <path d="M384 156 C368 157 359 165 354 176" />
        <circle cx="474" cy="129" r="4" fill="#ffd36a" />
      </g>

      <g className="intro__harness">
        <path d="M201 149 C225 151 241 158 266 169" />
        <path d="M345 165 C369 167 385 174 410 185" />
        <path d="M177 145 L190 173 M323 161 L336 189" />
      </g>

      <g className="intro__gift-bag">
        <path d="M531 105 C558 75 618 73 648 109 C665 131 656 170 628 187 L550 181 C526 163 513 128 531 105 Z" />
        <path d="M548 103 C569 72 615 74 637 103" />
        <rect x="558" y="78" width="25" height="23" rx="4" fill="#5e9c71" />
        <rect x="597" y="72" width="31" height="28" rx="4" fill="#d8b875" />
        <rect x="619" y="91" width="24" height="22" rx="4" fill="#dd4b59" />
        <path d="M570 78 V101 M558 89 H583 M613 72 V100 M597 86 H628 M631 91 V113" />
      </g>

      <g className="intro__sleigh-body">
        <path d="M464 178 C523 173 612 173 667 186 C690 192 712 211 710 227 C691 238 665 239 641 228 C625 220 611 215 594 215 L500 218 C481 218 465 210 456 199 Z" fill="url(#sleigh-red)" />
        <path d="M461 184 C525 180 625 180 681 197" fill="none" stroke="url(#sleigh-gold)" strokeWidth="7" />
        <path d="M474 226 C515 248 630 249 699 228" fill="none" stroke="url(#sleigh-gold)" strokeWidth="8" />
        <path d="M469 229 C523 263 660 263 719 233" fill="none" stroke="#ffd36a" strokeWidth="4" />
        <circle cx="496" cy="200" r="5" fill="#ffd36a" />
        <circle cx="638" cy="205" r="5" fill="#ffd36a" />
      </g>

      <g className="intro__santa">
        <path d="M560 155 C544 113 563 76 601 70 C637 64 660 86 655 121 C652 145 632 165 607 170 Z" fill="#bf343d" />
        <path d="M567 115 C576 91 592 83 610 84 C632 85 648 104 644 124 C632 115 618 110 603 111 C591 111 579 112 567 115 Z" fill="#f1c7a6" />
        <path d="M570 121 C578 111 589 108 603 110 C619 109 635 115 644 126 C636 146 623 158 606 160 C589 158 577 147 570 121 Z" fill="#f5f1e8" />
        <path d="M568 113 C579 81 598 64 623 68 C644 72 653 88 648 103 C626 91 595 91 568 113 Z" fill="#c63b43" />
        <path d="M573 102 C594 92 620 93 646 105" fill="none" stroke="#f5f1e8" strokeWidth="10" />
        <circle cx="646" cy="91" r="10" fill="#f5f1e8" />
        <circle cx="592" cy="124" r="3" fill="#2d2630" />
        <circle cx="619" cy="124" r="3" fill="#2d2630" />
        <path d="M600 137 Q607 142 614 137" fill="none" stroke="#8e4a46" strokeWidth="2" />
        <path d="M548 155 C569 147 589 151 606 171 L578 187 L540 173 Z" fill="#bf343d" />
        <path d="M597 151 C616 145 637 150 651 169 L625 187 L592 176 Z" fill="#bf343d" />
        <path d="M536 168 C547 167 556 173 558 183 C548 189 538 186 531 179 Z" fill="#f5f1e8" />
        <path d="M647 166 C657 165 666 171 668 181 C658 187 648 184 641 177 Z" fill="#f5f1e8" />
      </g>

      <g className="intro__bells">
        <circle cx="188" cy="158" r="5" />
        <circle cx="334" cy="174" r="5" />
        <circle cx="482" cy="186" r="5" />
      </g>
    </svg>
  )
}

function MagicStar() {
  return (
    <svg viewBox="0 0 140 140" aria-hidden="true">
      <defs>
        <radialGradient id="star-core">
          <stop stopColor="#fff" />
          <stop offset="0.35" stopColor="#fff4b4" />
          <stop offset="1" stopColor="#dca527" />
        </radialGradient>
        <filter id="star-glow">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M70 5 L84 48 L129 48 L93 75 L106 119 L70 92 L34 119 L47 75 L11 48 L56 48 Z"
        fill="url(#star-core)"
        filter="url(#star-glow)"
      />
      <circle cx="70" cy="70" r="12" fill="#fff" opacity=".8" />
    </svg>
  )
}

function CityScene() {
  return (
    <div className="intro__city" aria-hidden="true">
      <div className="city__moon-glow" />
      <div className="city__buildings">
        {buildings.map((building, index) => (
          <div
            className={`city__building city__building--${building.tone}`}
            key={`${building.left}-${building.height}`}
            style={customStyle({
              '--building-left': `${building.left}%`,
              '--building-width': `${building.width}%`,
              '--building-height': `${building.height}%`,
              '--building-delay': `${index * 0.15}s`,
            })}
          >
            <span />
            <span />
            <span />
            <span />
          </div>
        ))}
      </div>
      <div className="city__street">
        <span className="city__lamp city__lamp--one" />
        <span className="city__lamp city__lamp--two" />
        <span className="city__lamp city__lamp--three" />
      </div>
      <div className="intro__tree">
        <div className="tree__star">
          <MagicStar />
        </div>
        <div className="tree__tier tree__tier--top" />
        <div className="tree__tier tree__tier--middle" />
        <div className="tree__tier tree__tier--lower" />
        <div className="tree__tier tree__tier--base" />
        <div className="tree__trunk" />
        {ornaments.map((ornament, index) => (
          <span
            className={`tree__ornament tree__ornament--${ornament.tone}`}
            key={index}
            style={customStyle({
              '--ornament-left': `${ornament.left}%`,
              '--ornament-top': `${ornament.top}%`,
              '--ornament-delay': `${ornament.delay}s`,
            })}
          />
        ))}
        <span className="tree__garland tree__garland--one" />
        <span className="tree__garland tree__garland--two" />
        <span className="tree__garland tree__garland--three" />
      </div>
      <div className="city__people">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="city__gifts">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

function speakSanta() {
  if (!('speechSynthesis' in window)) return

  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance('HO HO HOOO ! JOYEUX NOËL !')
  utterance.lang = 'fr-FR'
  utterance.pitch = 0.58
  utterance.rate = 0.72
  utterance.volume = 0.86

  const frenchVoice = window.speechSynthesis
    .getVoices()
    .find((voice) => voice.lang.toLowerCase().startsWith('fr'))
  if (frenchVoice) utterance.voice = frenchVoice

  window.speechSynthesis.speak(utterance)
}

export function Intro({ onFinish }: IntroProps) {
  const reducedMotion = useReducedMotion()
  const [stage, setStage] = useState(0)
  const [audioState, setAudioState] = useState<AudioState>(() =>
    christmasAudio.getState(),
  )
  const finished = useRef(false)

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    onFinish()
  }, [onFinish])

  useEffect(() => christmasAudio.subscribe(setAudioState), [])

  useEffect(() => {
    const durations = reducedMotion
      ? [260, 420, 340, 420, 260, 440, 420, 520, 520, 420]
      : [900, 3600, 1800, 2500, 900, 3300, 2500, 3200, 2800, 1700]

    if (stage >= durations.length - 1) {
      const timeout = window.setTimeout(finish, durations[stage])
      return () => window.clearTimeout(timeout)
    }

    const timeout = window.setTimeout(
      () => setStage((current) => current + 1),
      durations[stage],
    )
    return () => window.clearTimeout(timeout)
  }, [finish, reducedMotion, stage])

  useEffect(() => {
    if (stage !== 2 || !audioState.effectsEnabled) return
    christmasAudio.playEffect('bells')
    speakSanta()
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    }
  }, [audioState.effectsEnabled, stage])

  const activateSound = () => {
    void christmasAudio.unlockFromGesture()
  }

  const skipIntro = () => {
    finish()
  }

  return (
    <motion.div
      className={`intro intro--stage-${stage}`}
      role="dialog"
      aria-label="Introduction cinématographique de Christmas World"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.65 }}
    >
      <div className="intro__sky" aria-hidden="true">
        <div className="intro__moon" />
        <div className="intro__stars">
          {stars.map((star, index) => (
            <span
              key={index}
              style={customStyle({
                '--star-left': `${star.left}%`,
                '--star-top': `${star.top}%`,
                '--star-size': `${star.size}px`,
                '--star-delay': `${star.delay}s`,
              })}
            />
          ))}
        </div>
        <div className="intro__cloud intro__cloud--one" />
        <div className="intro__cloud intro__cloud--two" />
        <div className="intro__cloud intro__cloud--three" />
        <div className="intro__snow">
          {snow.map((flake, index) => (
            <span
              key={index}
              style={customStyle({
                '--snow-left': `${flake.left}%`,
                '--snow-size': `${flake.size}px`,
                '--snow-duration': `${flake.duration}s`,
                '--snow-delay': `${flake.delay}s`,
                '--snow-drift': `${flake.drift}px`,
              })}
            />
          ))}
        </div>
      </div>

      <div className="intro__sleigh-wrap" aria-hidden="true">
        <div className="intro__sleigh-trail" />
        <SantaSleigh />
      </div>

      <div className="intro__star" aria-hidden="true">
        <MagicStar />
        <span className="intro__star-trail" />
      </div>

      <CityScene />

      <div className="intro__vignette" aria-hidden="true" />
      <div className="intro__transition" aria-hidden="true" />

      <div className="intro__controls">
        <button
          className="intro__sound"
          type="button"
          onClick={activateSound}
          aria-label={
            audioState.unlocked ? 'Son activé' : 'Activer le son de l’introduction'
          }
        >
          {audioState.unlocked ? 'SON ACTIVÉ' : 'ACTIVER LE SON'}
        </button>
        <button className="intro__skip" type="button" onClick={skipIntro}>
          SKIP INTRO
        </button>
      </div>

      <p className="intro__stage" aria-live="polite">
        {stage === 2 ? 'HO HO HOOO ! JOYEUX NOËL !' : ''}
      </p>
    </motion.div>
  )
}
