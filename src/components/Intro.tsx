import { motion, useReducedMotion } from 'framer-motion'
import { christmasAudio } from '../lib/audio'

type IntroProps = {
  onFinish: () => void
}

export function Intro({ onFinish }: IntroProps) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className="intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.5 }}
    >
      <div className="intro__glow" />
      <motion.div
        className="intro__content"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.7 }}
      >
        <span className="intro__mark">CW</span>
        <p>CHRISTMAS WORLD</p>
        <h1>ENTER THE MAGIC OF CHRISTMAS.</h1>
        <button
          type="button"
          data-audio-effect="enter"
          onClick={() => {
            void christmasAudio.unlockFromGesture()
            onFinish()
          }}
        >
          Entrer dans l'univers
        </button>
      </motion.div>
    </motion.div>
  )
}
