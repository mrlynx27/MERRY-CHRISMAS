import { motion, useReducedMotion } from 'framer-motion'
import {
  Check,
  Copy,
  Gift,
  LockKeyhole,
  RotateCcw,
  Send,
  Share2,
  Sparkles,
  Star,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { christmasAudio } from '../lib/audio'

export type Experience = 'christmas-world' | 'magic-gifts' | 'north-star' | 'santa-secret'

type ExperiencePageProps = {
  experience: Experience
}

const houses = [
  { id: 'bakery', name: 'The Gingerbread Bakery', detail: 'The ovens are warm and the windows smell of cinnamon.' },
  { id: 'post', name: 'The Christmas Post', detail: 'A tiny letter has been waiting for your name.' },
  { id: 'toy', name: 'The Toy Workshop', detail: 'A wooden train is ready for its midnight journey.' },
  { id: 'library', name: 'The Star Library', detail: 'A hidden book tells the story of the North Star.' },
]

const gifts = [
  {
    id: 'gold',
    name: 'Golden Hope',
    tone: 'gold',
    reward: 'Warm Christmas Message',
    text: 'May every snowy evening remind you that wonder is still close.',
  },
  {
    id: 'ice',
    name: 'Glacial Dream',
    tone: 'ice',
    reward: 'Animated Christmas Card',
    text: 'A sky full of stars sends you a bright Christmas wish.',
  },
  {
    id: 'violet',
    name: 'Violet Mystery',
    tone: 'violet',
    reward: 'Visual Surprise',
    text: 'The stars have chosen a quiet corner of the night for you.',
  },
  {
    id: 'red',
    name: 'Festive Joy',
    tone: 'red',
    reward: 'Mysterious Message',
    text: 'Look for the smallest light. It will lead you to the biggest magic.',
  },
  {
    id: 'secret',
    name: 'The Secret Gift',
    tone: 'secret',
    reward: 'Special Christmas Animation',
    text: 'LYNX has saved the final sparkle for your Christmas journey.',
  },
]

const wishGallery = [
  'May your Christmas be filled with gentle light and beautiful surprises.',
  'I wish for a year of courage, kindness and magical little moments.',
  'May the people you love always find their way home.',
]

const giftStorageKey = 'merry-christmas-opened-gifts'
const wishStorageKey = 'merry-christmas-wishes'
const missionStorageKey = 'merry-christmas-secret-missions'

function readStringArray(key: string) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) ?? '[]')
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

function ChristmasWorld() {
  const [selectedHouse, setSelectedHouse] = useState<string | null>(null)
  const [treeLit, setTreeLit] = useState(false)
  const [hiddenStar, setHiddenStar] = useState(false)

  const selectHouse = (id: string) => {
    setSelectedHouse(id)
    christmasAudio.playEffect('confirm')
  }

  const lightTree = () => {
    setTreeLit((value) => !value)
    christmasAudio.playEffect('magic')
  }

  const detail = houses.find((house) => house.id === selectedHouse)

  return (
    <section className="world-experience" aria-labelledby="christmas-world-title">
      <div className="world-experience__sky" aria-hidden="true">
        <span className="world-experience__moon" />
        {Array.from({ length: 28 }, (_, index) => (
          <i
            key={index}
            style={{
              '--star-top': `${(index * 37) % 72}%`,
              '--star-left': `${(index * 53) % 97}%`,
              '--star-delay': `${index * -0.17}s`,
            } as CSSProperties}
          />
        ))}
        {Array.from({ length: 18 }, (_, index) => (
          <i
            className="world-experience__snow"
            key={index}
            style={{
              '--snow-left': `${(index * 47) % 101}%`,
              '--snow-delay': `${index * -0.4}s`,
              '--snow-duration': `${6 + (index % 5)}s`,
              '--snow-drift': `${((index % 5) - 2) * 18}px`,
            } as CSSProperties}
          />
        ))}
      </div>

      <header className="experience-heading">
        <p className="experience-heading__eyebrow">THE MAGIC OF CHRISTMAS</p>
        <h1 id="christmas-world-title">CHRISTMAS WORLD</h1>
        <p>Where Christmas dreams come alive.</p>
        <span>Explore the magic of Christmas.</span>
      </header>

      <div className={`world-experience__scene ${treeLit ? 'world-experience__scene--lit' : ''}`}>
        <div className="world-experience__mountains" aria-hidden="true" />
        <div className="world-experience__street" aria-hidden="true" />
        <button
          className="world-experience__tree"
          type="button"
          aria-label={treeLit ? 'Éteindre le grand sapin' : 'Allumer le grand sapin'}
          onClick={lightTree}
        >
          <span className="world-experience__tree-star"><Star /></span>
          <span className="world-experience__tree-tier world-experience__tree-tier--one" />
          <span className="world-experience__tree-tier world-experience__tree-tier--two" />
          <span className="world-experience__tree-tier world-experience__tree-tier--three" />
          <span className="world-experience__tree-light world-experience__tree-light--one" />
          <span className="world-experience__tree-light world-experience__tree-light--two" />
          <span className="world-experience__tree-light world-experience__tree-light--three" />
        </button>

        {houses.map((house, index) => (
          <button
            key={house.id}
            className={`world-experience__house world-experience__house--${index + 1}`}
            type="button"
            aria-label={`Découvrir ${house.name}`}
            onClick={() => selectHouse(house.id)}
          >
            <span className="world-experience__roof" />
            <span className="world-experience__window" />
            <span className="world-experience__door" />
          </button>
        ))}

        <button
          className={`world-experience__hidden-star ${hiddenStar ? 'world-experience__hidden-star--found' : ''}`}
          type="button"
          aria-label="Découvrir l'étoile cachée"
          onClick={() => {
            setHiddenStar(true)
            christmasAudio.playEffect('sparkle')
          }}
        >
          <Star />
        </button>
      </div>

      <div className="world-experience__status" role="status" aria-live="polite">
        {detail ? (
          <>
            <strong>{detail.name}</strong>
            <span>{detail.detail}</span>
          </>
        ) : hiddenStar ? (
          <span>The hidden star is shining. A secret has been found.</span>
        ) : (
          <span>Choose a house or the central tree to discover the village.</span>
        )}
      </div>
    </section>
  )
}

function MagicGifts() {
  const [opened, setOpened] = useState<string[]>(() => readStringArray(giftStorageKey))
  const [selected, setSelected] = useState<(typeof gifts)[number] | null>(null)
  const [opening, setOpening] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  const openGift = (gift: (typeof gifts)[number]) => {
    if (opening) return
    setSelected(gift)
    setOpening(true)
    christmasAudio.playEffect('gift')
    timer.current = window.setTimeout(() => {
      setOpening(false)
      setOpened((current) => {
        const next = current.includes(gift.id) ? current : [...current, gift.id]
        window.localStorage.setItem(giftStorageKey, JSON.stringify(next))
        return next
      })
    }, 950)
  }

  const reset = () => {
    setOpened([])
    setSelected(null)
    window.localStorage.removeItem(giftStorageKey)
  }

  const allOpened = opened.length === gifts.length

  return (
    <section className="gifts-experience" aria-labelledby="magic-gifts-title">
      <header className="experience-heading">
        <p className="experience-heading__eyebrow">MYSTERIOUS TREASURES</p>
        <h1 id="magic-gifts-title">MAGIC GIFTS</h1>
        <p>Every gift holds a little Christmas wonder.</p>
        <span>Choose a gift and uncover its reward.</span>
      </header>

      <div className="gifts-experience__stage">
        {gifts.map((gift) => (
          <button
            key={gift.id}
            className={`magic-gift magic-gift--${gift.tone} ${opened.includes(gift.id) ? 'magic-gift--opened' : ''}`}
            type="button"
            onClick={() => openGift(gift)}
            aria-label={`Ouvrir ${gift.name}`}
          >
            <span className="magic-gift__lid" />
            <span className="magic-gift__box" />
            <span className="magic-gift__ribbon magic-gift__ribbon--vertical" />
            <span className="magic-gift__ribbon magic-gift__ribbon--horizontal" />
            <span className="magic-gift__bow" />
            <strong>{gift.name}</strong>
            {opened.includes(gift.id) && <Check aria-hidden="true" />}
          </button>
        ))}
      </div>

      {allOpened && (
        <div className="gifts-experience__complete" role="status">
          <Sparkles />
          <strong>Every mystery has been opened.</strong>
          <span>The final Christmas constellation is now complete.</span>
          <button type="button" onClick={reset}><RotateCcw /> Recommencer</button>
        </div>
      )}

      {selected && (
        <div className="gift-reveal" role="dialog" aria-modal="true" aria-labelledby="gift-reward-title">
          <div className={`gift-reveal__card ${opening ? 'gift-reveal__card--opening' : ''}`}>
            <span className="gift-reveal__light" />
            <Gift />
            <p>{opening ? 'The magic is unfolding...' : selected.reward}</p>
            <h2 id="gift-reward-title">{opening ? selected.name : selected.text}</h2>
            {!opening && (
              <>
                <button type="button" onClick={() => setSelected(null)}>Fermer</button>
                <button
                  type="button"
                  onClick={() => {
                    const current = gifts.findIndex((gift) => gift.id === selected.id)
                    openGift(gifts[(current + 1) % gifts.length])
                  }}
                >
                  Découvrir un autre cadeau
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

function NorthStar() {
  const [name, setName] = useState('')
  const [wish, setWish] = useState('')
  const [sentWish, setSentWish] = useState<{ name: string; wish: string } | null>(null)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')
  const timer = useRef<number | undefined>(undefined)

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  const sendWish = () => {
    if (!wish.trim() || sending) {
      setStatus('Write your wish before sending it.')
      return
    }
    setSending(true)
    setStatus('')
    christmasAudio.playEffect('sparkle')
    timer.current = window.setTimeout(() => {
      const next = { name: name.trim(), wish: wish.trim() }
      setSentWish(next)
      setSending(false)
      setStatus('Your wish has been added to this device.')
      try {
        const existing = readStringArray(wishStorageKey)
        window.localStorage.setItem(wishStorageKey, JSON.stringify([...existing, `${next.name ? `${next.name}: ` : ''}${next.wish}`]))
      } catch {
        setStatus('Your wish was displayed, but local storage is unavailable.')
      }
    }, 1100)
  }

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Message copied.')
    } catch {
      setStatus('Copy is not available in this browser.')
    }
  }

  const shareText = async (text: string) => {
    if (!navigator.share) {
      setStatus('Sharing is not available in this browser.')
      return
    }
    try {
      await navigator.share({ title: 'My Christmas wish', text })
      setStatus('Wish shared.')
    } catch {
      setStatus('Sharing was cancelled.')
    }
  }

  const preview = wish.trim() || 'Your Christmas wish will appear here.'

  return (
    <section className="star-experience" aria-labelledby="north-star-title">
      <div className="star-experience__sky" aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => (
          <i
            key={index}
            style={{
              '--star-top': `${(index * 41) % 85}%`,
              '--star-left': `${(index * 67) % 98}%`,
              '--star-delay': `${index * -0.12}s`,
            } as CSSProperties}
          />
        ))}
      </div>
      <header className="experience-heading">
        <p className="experience-heading__eyebrow">MAKE A WISH</p>
        <h1 id="north-star-title">NORTH STAR</h1>
        <p>Every wish deserves a star.</p>
      </header>

      <div className="star-experience__layout">
        <form className="wish-form" onSubmit={(event) => { event.preventDefault(); sendWish() }}>
          <label>
            <span>Prénom facultatif</span>
            <input value={name} onChange={(event) => setName(event.target.value)} maxLength={40} placeholder="Your name" />
          </label>
          <label>
            <span>Your Christmas wish</span>
            <textarea
              value={wish}
              onChange={(event) => setWish(event.target.value)}
              maxLength={180}
              placeholder="Write something magical..."
              required
            />
            <small>{wish.length}/180</small>
          </label>
          <button type="submit" disabled={sending}>
            <Send /> {sending ? 'Sending...' : 'SEND MY WISH'}
          </button>
        </form>

        <div className="wish-preview">
          <span className="wish-preview__star"><Star /></span>
          <p>{preview}</p>
          {name.trim() && <strong>— {name.trim()}</strong>}
        </div>
      </div>

      <div className={`wish-sent ${sending ? 'wish-sent--sending' : ''} ${sentWish ? 'wish-sent--visible' : ''}`} aria-live="polite">
        <span><Star /></span>
        {sentWish && (
          <>
            <strong>{sentWish.name ? `${sentWish.name}, your wish is in the sky.` : 'Your wish is in the sky.'}</strong>
            <p>{sentWish.wish}</p>
            <div>
              <button type="button" onClick={() => void copyText(sentWish.wish)}><Copy /> Copier</button>
              <button type="button" onClick={() => void shareText(sentWish.wish)}><Share2 /> Partager</button>
              <button type="button" onClick={() => { setSentWish(null); setWish(''); setName('') }}><RotateCcw /> Recommencer</button>
            </div>
          </>
        )}
      </div>

      <div className="wish-gallery">
        <h2>Christmas wishes to copy</h2>
        {wishGallery.map((message) => (
          <button key={message} type="button" onClick={() => void copyText(message)}>
            <span>{message}</span>
            <Copy />
          </button>
        ))}
      </div>
      <p className="experience-status" role="status">{status}</p>
    </section>
  )
}

function SantaSecret() {
  const [doorOpening, setDoorOpening] = useState(false)
  const [entered, setEntered] = useState(false)
  const [completed, setCompleted] = useState<string[]>(() => readStringArray(missionStorageKey))
  const [activeMission, setActiveMission] = useState<string | null>(null)
  const [puzzleAnswer, setPuzzleAnswer] = useState('')
  const [message, setMessage] = useState('')
  const timer = useRef<number | undefined>(undefined)

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  const enterSecret = () => {
    if (doorOpening) return
    setDoorOpening(true)
    christmasAudio.playEffect('enter')
    timer.current = window.setTimeout(() => setEntered(true), 1100)
  }

  const completeMission = (id: string) => {
    setCompleted((current) => {
      if (current.includes(id)) return current
      const next = [...current, id]
      window.localStorage.setItem(missionStorageKey, JSON.stringify(next))
      christmasAudio.playEffect('confirm')
      return next
    })
  }

  const solvePuzzle = () => {
    const normalized = puzzleAnswer.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
    if (normalized === 'etoile') {
      completeMission('message')
      setMessage('The secret message is unlocked: “The North Star knows the way.”')
    } else {
      setMessage('Not quite. Look for the word that shines in the night.')
    }
  }

  const reset = () => {
    setCompleted([])
    setEntered(false)
    setDoorOpening(false)
    setActiveMission(null)
    window.localStorage.removeItem(missionStorageKey)
  }

  return (
    <section className="secret-experience" aria-labelledby="secret-title">
      <header className="experience-heading">
        <p className="experience-heading__eyebrow">THE FORBIDDEN QUARTER</p>
        <h1 id="secret-title">SANTA'S SECRET</h1>
        <p>Some Christmas magic is meant to be discovered.</p>
      </header>

      {!entered ? (
        <div className={`secret-experience__entrance ${doorOpening ? 'secret-experience__entrance--opening' : ''}`}>
          <div className="secret-experience__snow" aria-hidden="true" />
          <div className="secret-experience__door" aria-hidden="true">
            <span />
            <i />
          </div>
          <div className="secret-experience__lantern secret-experience__lantern--left" aria-hidden="true" />
          <div className="secret-experience__lantern secret-experience__lantern--right" aria-hidden="true" />
          <button type="button" onClick={enterSecret}>
            <LockKeyhole /> {doorOpening ? 'OPENING...' : 'ENTER THE SECRET'}
          </button>
        </div>
      ) : (
        <div className="secret-experience__workshop">
          <div className="secret-experience__fireplace" aria-hidden="true"><span /></div>
          <div className="secret-experience__desk" aria-hidden="true" />
          <div className="secret-experience__shelves" aria-hidden="true">
            <span /><span /><span /><span />
          </div>
          <div className="secret-experience__lynx-guide">
            <Sparkles />
            <strong>LYNX GUIDE</strong>
            <span>Three secrets are hidden in the workshop.</span>
          </div>

          <button
            className={`secret-mission secret-mission--star ${completed.includes('star') ? 'secret-mission--complete' : ''}`}
            type="button"
            onClick={() => {
              setActiveMission('star')
              completeMission('star')
            }}
          >
            <Star /> THE LOST STAR
          </button>
          <button
            className={`secret-mission secret-mission--message ${completed.includes('message') ? 'secret-mission--complete' : ''}`}
            type="button"
            onClick={() => setActiveMission('message')}
          >
            <LockKeyhole /> THE SECRET MESSAGE
          </button>
          <button
            className={`secret-mission secret-mission--box ${completed.includes('box') ? 'secret-mission--complete' : ''}`}
            type="button"
            onClick={() => {
              setActiveMission('box')
              completeMission('box')
            }}
          >
            <Gift /> THE MAGIC BOX
          </button>

          {activeMission && (
            <div className="secret-mission__panel" role="dialog" aria-modal="true">
              {activeMission === 'star' && (
                <>
                  <Star />
                  <h2>The Lost Star</h2>
                  <p>You found the star hidden above the workshop desk.</p>
                </>
              )}
              {activeMission === 'message' && (
                <>
                  <LockKeyhole />
                  <h2>The Secret Message</h2>
                  <p>What word shines in the winter night?</p>
                  <input value={puzzleAnswer} onChange={(event) => setPuzzleAnswer(event.target.value)} placeholder="Your answer" />
                  <button type="button" onClick={solvePuzzle}>Déverrouiller</button>
                  <span>{message}</span>
                </>
              )}
              {activeMission === 'box' && (
                <>
                  <Gift />
                  <h2>The Magic Box</h2>
                  <p>A golden snowflake appears inside the box. Mission complete!</p>
                </>
              )}
              <button type="button" onClick={() => setActiveMission(null)}>Fermer</button>
            </div>
          )}

          <div className="secret-progress" aria-label="Progression des missions">
            <strong>{completed.length}/3 missions</strong>
            <span><i style={{ width: `${(completed.length / 3) * 100}%` }} /></span>
            {completed.length === 3 && (
              <div role="status">
                <Sparkles /> All secrets discovered. LYNX has unlocked the golden reward.
              </div>
            )}
          </div>
          <button className="secret-reset" type="button" onClick={reset}><RotateCcw /> Rejouer</button>
        </div>
      )}
    </section>
  )
}

export function ExperiencePage({ experience }: ExperiencePageProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.main
      className="experience-page"
      initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
      transition={{ duration: reducedMotion ? 0 : 0.35 }}
    >
      {experience === 'christmas-world' && <ChristmasWorld />}
      {experience === 'magic-gifts' && <MagicGifts />}
      {experience === 'north-star' && <NorthStar />}
      {experience === 'santa-secret' && <SantaSecret />}
    </motion.main>
  )
}
