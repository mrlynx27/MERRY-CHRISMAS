export type NavigationItem = {
  label: string
  path: string
}

export const navigationItems: NavigationItem[] = [
  { label: 'CHRISTMAS WORLD', path: '/' },
  { label: 'MAGIC GIFTS', path: '/magic-gifts' },
  { label: 'NORTH STAR', path: '/north-star' },
  { label: "SANTA'S SECRET", path: '/santa-secret' },
]

export const utilityItems: NavigationItem[] = [
  { label: 'Paramètres', path: '/settings' },
  { label: 'À propos', path: '/about' },
]
