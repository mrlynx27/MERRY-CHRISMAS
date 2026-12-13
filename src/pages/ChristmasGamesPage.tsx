import { useEffect, useState } from 'react'
import { Clock3, Gift, RotateCcw, Sparkles } from 'lucide-react'

type GameName = 'catch' | 'memory' | 'hidden' | 'quiz' | 'tree'

const gameLabels: { id: GameName; label: string }[] = [
  { id: 'catch', label: 'Catch the Gifts' },
  { id: 'memory', label: 'Christmas Memory' },
  { id: 'hidden', label: 'Hidden Gift' },
  { id: 'quiz', label: 'Christmas Quiz' },
  { id: 'tree', label: 'Decorate the Tree' },
]

const memoryDeck = ['✦', '▲', '❄', '♢', '★', '☃', '★', '✦', '☃', '▲', '♢', '❄']

function CatchGame() {
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(20)
  const [score, setScore] = useState(0)
  const [position, setPosition] = useState({ left: 45, top: 30 })

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setTime((current) => {
        if (current <= 1) {
          setPlaying(false)
          return 0
        }
        return current - 1
      })
    }, 1_000)
    return () => window.clearInterval(timer)
  }, [playing])

  useEffect(() => {
    if (!playing) return
    const mover = window.setInterval(() => {
      setPosition({
        left: 8 + Math.random() * 84,
        top: 10 + Math.random() * 76,
      })
    }, Math.max(420, 900 - score * 18))
    return () => window.clearInterval(mover)
  }, [playing, score])

  const start = () => {
    setScore(0)
    setTime(20)
    setPlaying(true)
  }

  return (
    <section className="game-panel">
      <div className="game-panel__hud">
        <span><Gift /> Score : {score}</span>
        <span><Clock3 /> Temps : {time}s</span>
        <button type="button" data-audio-effect="confirm" onClick={start}><RotateCcw /> Recommencer</button>
      </div>
      <div className="catch-zone">
        {!playing && time === 0 && <p>Temps écoulé — score final : {score}</p>}
        {!playing && time !== 0 && <p>Attrape les cadeaux avant la fin du chrono.</p>}
        {playing && (
          <button
            className="catch-gift"
            type="button"
            style={{ left: `${position.left}%`, top: `${position.top}%` }}
            onClick={() => setScore((value) => value + 1)}
            aria-label="Attraper le cadeau"
          >
            <Gift />
          </button>
        )}
      </div>
      {!playing && <button className="button button--primary" type="button" data-audio-effect="confirm" onClick={start}>Démarrer</button>}
    </section>
  )
}

function MemoryGame() {
  const [deck] = useState(memoryDeck)
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [moves, setMoves] = useState(0)

  const flip = (index: number) => {
    if (open.length === 2 || open.includes(index) || matched.includes(index)) return
    const next = [...open, index]
    setOpen(next)
    setMoves((value) => value + 1)
    if (next.length === 2) {
      const [first, second] = next
      if (deck[first] === deck[second]) {
        setMatched((previous) => [...previous, first, second])
      }
      window.setTimeout(() => setOpen([]), 650)
    }
  }

  return (
    <section className="game-panel">
      <div className="game-panel__hud">
        <span>Essais : {moves}</span>
        <span>Paires : {matched.length / 2} / 6</span>
      </div>
      <div className="memory-grid">
        {deck.map((symbol, index) => (
          <button
            type="button"
            key={`${symbol}-${index}`}
            className={open.includes(index) || matched.includes(index) ? 'memory-card--open' : ''}
            onClick={() => flip(index)}
          >
            {open.includes(index) || matched.includes(index) ? symbol : '?'}
          </button>
        ))}
      </div>
    </section>
  )
}

function HiddenGiftGame() {
  const [found, setFound] = useState<number[]>([])
  const positions = [
    { left: 18, top: 30 },
    { left: 72, top: 24 },
    { left: 46, top: 66 },
    { left: 82, top: 72 },
  ]

  return (
    <section className="game-panel">
      <div className="game-panel__hud">
        <span>Cadeaux trouvés : {found.length} / 4</span>
        <span>Indice : regarde près des lumières.</span>
      </div>
      <div className="hidden-zone">
        {positions.map((position, index) => (
          <button
            type="button"
            key={index}
            className={found.includes(index) ? 'hidden-gift--found' : 'hidden-gift'}
            style={{ left: `${position.left}%`, top: `${position.top}%` }}
            onClick={() => setFound((previous) => previous.includes(index) ? previous : [...previous, index])}
            aria-label={`Cadeau caché ${index + 1}`}
          >
            <Gift />
          </button>
        ))}
      </div>
    </section>
  )
}

const quizQuestions = [
  { question: 'Dans quel mois célèbre-t-on Noël ?', answers: ['Décembre', 'Mars', 'Août'], correct: 0 },
  { question: 'Quel animal tire traditionnellement le traîneau ?', answers: ['Les rennes', 'Les lions', 'Les chats'], correct: 0 },
  { question: 'Quelle couleur est associée au bonnet du Père Noël ?', answers: ['Bleu', 'Rouge', 'Vert'], correct: 1 },
]

function QuizGame() {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const answer = (answerIndex: number) => {
    if (answerIndex === quizQuestions[index].correct) setScore((value) => value + 1)
    if (index === quizQuestions.length - 1) setFinished(true)
    else setIndex((value) => value + 1)
  }

  const restart = () => {
    setIndex(0)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <section className="game-panel game-panel--center">
        <Sparkles />
        <h2>Quiz terminé</h2>
        <p>Score : {score} / {quizQuestions.length}</p>
        <button className="button button--primary" type="button" onClick={restart}>Recommencer</button>
      </section>
    )
  }

  const question = quizQuestions[index]
  return (
    <section className="game-panel game-panel--quiz">
      <p>Question {index + 1} / {quizQuestions.length}</p>
      <h2>{question.question}</h2>
      {question.answers.map((answerText, answerIndex) => (
        <button type="button" key={answerText} onClick={() => answer(answerIndex)}>{answerText}</button>
      ))}
    </section>
  )
}

function TreeGame() {
  const [ornaments, setOrnaments] = useState<string[]>([])
  const options = ['●', '◆', '✦', '❄']

  return (
    <section className="game-panel">
      <div className="game-panel__hud">
        <span>Décorations : {ornaments.length}</span>
        <button type="button" onClick={() => setOrnaments([])}><RotateCcw /> Effacer</button>
      </div>
      <div className="tree-game">
        <span className="tree-game__star">★</span>
        <span className="tree-game__tree">▲</span>
        {ornaments.map((ornament, index) => (
          <span
            className="tree-game__ornament"
            key={`${ornament}-${index}`}
            style={{ left: `${34 + (index % 3) * 16}%`, top: `${38 + (index % 4) * 11}%` }}
          >
            {ornament}
          </span>
        ))}
      </div>
      <div className="tree-game__options">
        {options.map((option) => (
          <button type="button" key={option} onClick={() => setOrnaments((previous) => [...previous, option])}>{option}</button>
        ))}
      </div>
    </section>
  )
}

export function ChristmasGamesPage() {
  const [game, setGame] = useState<GameName>('catch')

  return (
    <main className="games">
      <section className="games__intro">
        <p className="eyebrow">Christmas Adventure</p>
        <h1>Prêt pour un défi ?</h1>
        <p>Choisis un jeu, joue au clavier ou au toucher et recommence autant de fois que tu veux.</p>
      </section>
      <div className="games__tabs" role="tablist">
        {gameLabels.map((item) => (
          <button
            type="button"
            role="tab"
            aria-selected={game === item.id}
            className={game === item.id ? 'active' : ''}
            key={item.id}
            onClick={() => setGame(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {game === 'catch' && <CatchGame />}
      {game === 'memory' && <MemoryGame />}
      {game === 'hidden' && <HiddenGiftGame />}
      {game === 'quiz' && <QuizGame />}
      {game === 'tree' && <TreeGame />}
    </main>
  )
}
