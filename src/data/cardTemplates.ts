export type CardTemplate = {
  id: string
  name: string
  category: string
  background: string
  accent: string
}

export const cardTemplates: CardTemplate[] = [
  { id: 'forest', name: 'Forêt de Noël', category: 'Elegant Christmas', background: '#102B24', accent: '#D8B875' },
  { id: 'snow', name: 'Neige minimale', category: 'Minimal Christmas', background: '#F8FAFC', accent: '#183D32' },
  { id: 'family', name: 'Cœur de famille', category: 'Family Christmas', background: '#A72E35', accent: '#F8FAFC' },
  { id: 'fun', name: 'Joyeux désordre', category: 'Funny Christmas', background: '#183D32', accent: '#D8B875' },
  { id: 'night', name: 'Nuit hivernale', category: 'Winter Night', background: '#101B2B', accent: '#B9D9F2' },
  { id: 'gold', name: 'Or champagne', category: 'Golden Christmas', background: '#312619', accent: '#D8B875' },
  { id: 'cute', name: 'Petit flocon', category: 'Cute Christmas', background: '#B9D9F2', accent: '#A72E35' },
  { id: 'luxury', name: 'Écrin de Noël', category: 'Luxury Christmas', background: '#0D1714', accent: '#D8B875' },
  { id: 'pine', name: 'Sapins profonds', category: 'Elegant Christmas', background: '#183D32', accent: '#F8FAFC' },
  { id: 'paper', name: 'Papier glacé', category: 'Minimal Christmas', background: '#E7F1F6', accent: '#101B2B' },
  { id: 'home', name: 'Maison chaleureuse', category: 'Family Christmas', background: '#5E2930', accent: '#D8B875' },
  { id: 'wink', name: 'Clin d’œil LYNX', category: 'Funny Christmas', background: '#A72E35', accent: '#D8B875' },
  { id: 'stars', name: 'Étoiles de minuit', category: 'Winter Night', background: '#0D1930', accent: '#F8FAFC' },
  { id: 'champagne', name: 'Champagne éternel', category: 'Golden Christmas', background: '#493721', accent: '#F2DDA7' },
  { id: 'frost', name: 'Givre pastel', category: 'Cute Christmas', background: '#DDEBF3', accent: '#183D32' },
  { id: 'velvet', name: 'Velours rouge', category: 'Luxury Christmas', background: '#551D24', accent: '#D8B875' },
  { id: 'silver', name: 'Argent polaire', category: 'Elegant Christmas', background: '#27353B', accent: '#B9D9F2' },
  { id: 'plain', name: 'Essentiel blanc', category: 'Minimal Christmas', background: '#FFFFFF', accent: '#A72E35' },
  { id: 'cozy', name: 'Soirée cosy', category: 'Family Christmas', background: '#4B3027', accent: '#D8B875' },
  { id: 'magic', name: 'Magie nocturne', category: 'Winter Night', background: '#122F34', accent: '#D8B875' },
]
