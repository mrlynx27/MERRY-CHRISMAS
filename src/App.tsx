import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Intro } from './components/Intro'
import { LynxMascot } from './components/LynxMascot'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import { GiftRoomPage } from './pages/GiftRoomPage'
import { AdventCalendarPage } from './pages/AdventCalendarPage'
import { StudioLandingPage } from './pages/StudioLandingPage'
import { CardDesignerPage } from './pages/CardDesignerPage'
import { MessageGeneratorPage } from './pages/MessageGeneratorPage'
import { WallpaperGeneratorPage } from './pages/WallpaperGeneratorPage'
import { AvatarCreatorPage } from './pages/AvatarCreatorPage'
import { MyChristmasHousePage } from './pages/MyChristmasHousePage'
import { ChristmasGamesPage } from './pages/ChristmasGamesPage'
import { ProfilePage } from './pages/ProfilePage'
import { SettingsPage } from './pages/SettingsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SectionPage } from './pages/SectionPage'
import { AudioControl } from './components/AudioControl'
import { AudioInteractionBridge } from './components/AudioInteractionBridge'
import { MagicAtmosphere } from './components/MagicAtmosphere'
import { ExperiencePage } from './pages/ExperiencePage'

type SectionConfig = {
  title: string
  eyebrow: string
  description: string
  actions?: { label: string; path: string }[]
}

const sections: Record<string, SectionConfig> = {
  '/explore': {
    title: 'Explore CHRISTMAS WORLD',
    eyebrow: 'Univers interactif',
    description:
      'Choisis une zone du village et découvre ses ambiances, ses secrets et ses interactions.',
    actions: [{ label: 'Entrer dans le village', path: '/village' }],
  },
  '/village': {
    title: 'Le village de Noël',
    eyebrow: 'Attraction principale',
    description:
      'Sept zones reliées vous attendent : place centrale, maison du Père Noël, usine, marché, lac, forêt et montagne.',
    actions: [
      { label: 'Visiter la place', path: '/village/square' },
      { label: 'Voir les cadeaux', path: '/gifts' },
    ],
  },
  '/village/square': {
    title: 'Christmas Square',
    eyebrow: 'Place centrale',
    description:
      'La place centrale rassemble le grand sapin, la fontaine, les lumières et les premières surprises.',
  },
  '/village/santa-house': {
    title: "Santa's House",
    eyebrow: 'Maison du Père Noël',
    description:
      'Explorez un salon chaleureux, un bureau, une bibliothèque et des cadeaux à découvrir.',
  },
  '/village/factory': {
    title: 'Gift Factory',
    eyebrow: 'Usine de cadeaux',
    description:
      'Suivez les convoyeurs et les machines festives de cette usine où chaque cadeau est préparé.',
  },
  '/village/market': {
    title: 'Christmas Market',
    eyebrow: 'Marché de Noël',
    description:
      'Parcourez les stands, les décorations et les boissons chaudes du marché hivernal.',
  },
  '/village/lake': {
    title: 'Frozen Lake',
    eyebrow: 'Lac gelé',
    description:
      'Une ambiance calme, des reflets lumineux et une vue paisible sur les montagnes enneigées.',
  },
  '/village/forest': {
    title: 'Snowy Forest',
    eyebrow: 'Forêt enneigée',
    description:
      'Suivez les sentiers, observez les animaux stylisés et cherchez les zones cachées.',
  },
  '/village/mountain': {
    title: 'Magic Mountain',
    eyebrow: 'Montagne magique',
    description:
      'Admirez le panorama du village et découvrez les surprises accessibles depuis les hauteurs.',
  },
  '/studio/posters': {
    title: 'Christmas Poster Designer',
    eyebrow: 'Créateur d’affiches',
    description:
      'Compose une affiche festive avec du texte, des formes et des décorations.',
  },
  '/studio/wallpapers': {
    title: 'Wallpaper Generator',
    eyebrow: 'Fonds d’écran',
    description:
      'Génère une ambiance hivernale adaptée aux écrans mobiles et desktop.',
  },
  '/studio/avatars': {
    title: 'Christmas Avatar Creator',
    eyebrow: 'Créateur d’avatars',
    description:
      'Combine des accessoires, des couleurs et des cadres pour créer un avatar festif.',
  },
  '/journey': {
    title: 'Christmas Journey',
    eyebrow: 'Progression',
    description:
      'Suivez vos missions, vos étoiles et les récompenses obtenues grâce à vos activités réelles.',
  },
  '/community': {
    title: 'Christmas Community',
    eyebrow: 'Créations',
    description:
      'Découvrez les créations publiées, les favoris et les réactions dans un espace modéré.',
  },
  '/admin': {
    title: 'Administration',
    eyebrow: 'Accès réservé',
    description:
      'Cet espace sera accessible uniquement aux comptes disposant d’une autorisation administrateur vérifiée.',
  },
  '/about': {
    title: 'À propos',
    eyebrow: 'CHRISTMAS WORLD',
    description:
      'CHRISTMAS WORLD réunit exploration, création, jeux et partage dans un univers de Noël premium.',
  },
  '/privacy': {
    title: 'Confidentialité',
    eyebrow: 'Vos données',
    description:
      'Nous minimisons les données collectées et ne rendons jamais publiques les informations privées.',
  },
  '/terms': {
    title: "Conditions d'utilisation",
    eyebrow: 'Règles',
    description:
      'Les règles d’utilisation, les droits de publication et les principes de modération seront présentés ici.',
  },
}

const INTRO_STORAGE_KEY = 'christmas-world-intro-v2'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function App() {
  const location = useLocation()
  const { pathname } = location
  const reducedMotion = useReducedMotion()
  const [showIntro, setShowIntro] = useState(() => {
    const isMainPage =
      window.location.pathname ===
      (import.meta.env.BASE_URL === '/' ? '/' : import.meta.env.BASE_URL)
    return (
      isMainPage &&
      window.localStorage.getItem(INTRO_STORAGE_KEY) !== 'skipped'
    )
  })

  const finishIntro = () => {
    window.localStorage.setItem(INTRO_STORAGE_KEY, 'skipped')
    setShowIntro(false)
  }

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('christmas-world-settings')
      if (stored) {
        const settings = JSON.parse(stored) as {
          snow?: string
          reducedMotion?: boolean
        }
        if (settings.snow) document.documentElement.dataset.snow = settings.snow
        if (typeof settings.reducedMotion === 'boolean') {
          document.documentElement.dataset.reducedMotion =
            String(settings.reducedMotion)
        }
      }
    } catch {
      document.documentElement.dataset.reducedMotion = String(
        window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      )
    }
  }, [])

  return (
    <>
      <AnimatePresence>
        {showIntro && <Intro onFinish={finishIntro} />}
      </AnimatePresence>
      <Navbar />
      <AudioInteractionBridge />
      <AudioControl />
      <MagicAtmosphere />
      <LynxMascot key={pathname} />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.28 }}
        >
          <Routes location={location}>
            <Route path="/" element={<ExperiencePage experience="christmas-world" />} />
            <Route path="/christmas-world" element={<ExperiencePage experience="christmas-world" />} />
            <Route path="/magic-gifts" element={<ExperiencePage experience="magic-gifts" />} />
            <Route path="/north-star" element={<ExperiencePage experience="north-star" />} />
            <Route path="/santa-secret" element={<ExperiencePage experience="santa-secret" />} />
            <Route path="/legacy-home" element={<HomePage />} />
            <Route path="/gifts" element={<GiftRoomPage />} />
            <Route path="/advent-calendar" element={<AdventCalendarPage />} />
            <Route path="/studio" element={<StudioLandingPage />} />
            <Route path="/studio/cards" element={<CardDesignerPage />} />
            <Route path="/studio/messages" element={<MessageGeneratorPage />} />
            <Route path="/studio/wallpapers" element={<WallpaperGeneratorPage />} />
            <Route path="/studio/avatars" element={<AvatarCreatorPage />} />
            <Route path="/my-world" element={<MyChristmasHousePage />} />
            <Route path="/games" element={<ChristmasGamesPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            {Object.entries(sections).map(([path, config]) => (
              <Route
                key={path}
                path={path}
                element={
                  <SectionPage
                    title={config.title}
                    eyebrow={config.eyebrow}
                    description={config.description}
                    actions={config.actions}
                  />
                }
              />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
    </>
  )
}

export default App
