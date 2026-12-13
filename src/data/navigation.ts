export type NavigationItem = {
  label: string
  path: string
}

export const navigationItems: NavigationItem[] = [
  { label: 'Accueil', path: '/' },
  { label: 'Explorer', path: '/explore' },
  { label: 'Mon monde', path: '/my-world' },
  { label: 'Cadeaux', path: '/gifts' },
  { label: 'Studio', path: '/studio' },
  { label: 'Jeux', path: '/games' },
  { label: 'Communauté', path: '/community' },
]

export const utilityItems: NavigationItem[] = [
  { label: 'Paramètres', path: '/settings' },
  { label: 'À propos', path: '/about' },
]
