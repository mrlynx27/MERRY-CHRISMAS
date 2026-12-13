import { useState } from 'react'
import { Copy, Heart, RefreshCw, Share2 } from 'lucide-react'

type Category = 'Famille' | 'Amis' | 'Couple' | 'Collègues' | 'Professionnel' | 'Humoristique' | 'Émotionnel' | 'Original'

const openings: Record<Category, string[]> = {
  Famille: ['Que cette fête vous réunisse dans la chaleur', 'Pour notre famille, chaque Noël est'],
  Amis: ['À mes amis, merci pour toutes ces belles aventures', 'Cette saison, je pense à vous'],
  Couple: ['Dans la magie de Noël, je veux te rappeler', 'À toi qui rends chaque jour plus lumineux'],
  Collègues: ['Merci pour cette année passée ensemble', 'À toute l’équipe, ces fêtes sont'],
  Professionnel: ['Je vous souhaite une excellente fin d’année', 'Au plaisir de poursuivre nos échanges'],
  Humoristique: ['Attention : un surplus de joie est prévu', 'Le Père Noël a confirmé'],
  Émotionnel: ['Au milieu des lumières, je garde une pensée', 'Cette saison me rappelle'],
  Original: ['Sous les étoiles d’hiver', 'Là où les flocons dessinent'],
}

const closings: Record<Category, string[]> = {
  Famille: ['avec tout mon amour.', 'dans la douceur de nos souvenirs.'],
  Amis: ['à très vite pour de nouveaux souvenirs !', 'avec toute mon affection.'],
  Couple: ['je t’aime encore plus à chaque saison.', 'à nous et à toute la magie à venir.'],
  Collègues: ['et une nouvelle année pleine de réussites.', 'avec mes meilleurs vœux.'],
  Professionnel: ['avec mes meilleurs vœux de réussite.', 'et une nouvelle année prospère.'],
  Humoristique: ['et n’oublie pas les cookies !', 'avec zéro calorie pour la magie.'],
  Émotionnel: ['avec toute la tendresse de mon cœur.', 'dans la lumière de beaux souvenirs.'],
  Original: ['que la magie reste avec toi.', 'pour écrire une histoire lumineuse.'],
}

export function MessageGeneratorPage() {
  const [category, setCategory] = useState<Category>('Famille')
  const [tone, setTone] = useState('Chaleureux')
  const [length, setLength] = useState('Court')
  const [recipient, setRecipient] = useState('la famille')
  const [firstName, setFirstName] = useState('')
  const [message, setMessage] = useState('')
  const [favorite, setFavorite] = useState(false)
  const [feedback, setFeedback] = useState('')

  const generate = () => {
    const opening = openings[category][Math.floor(Math.random() * openings[category].length)]
    const closing = closings[category][Math.floor(Math.random() * closings[category].length)]
    const name = firstName.trim() ? ` ${firstName.trim()}` : ''
    const short = `${opening} pour ${recipient}${name}, ${closing}`
    const long = `${opening} pour ${recipient}${name}. Que les lumières, les rires et les instants simples rendent cette saison encore plus belle. Je te souhaite ${closing}`
    setMessage(length === 'Court' ? short : long)
    setFavorite(false)
    setFeedback('')
  }

  const copy = async () => {
    if (!message) return
    try {
      await navigator.clipboard.writeText(message)
      setFeedback('Message copié.')
    } catch (error) {
      console.error('Impossible de copier le message.', error)
      setFeedback('La copie automatique est indisponible. Sélectionne le texte manuellement.')
    }
  }

  const share = async () => {
    if (!message) return
    try {
      if (navigator.share) {
        await navigator.share({ title: 'CHRISTMAS WORLD', text: message })
      } else {
        await navigator.clipboard.writeText(message)
        setFeedback('Lien de partage indisponible : message copié.')
      }
    } catch (error) {
      console.error('Impossible de partager le message.', error)
      setFeedback('Le partage a été annulé ou est indisponible.')
    }
  }

  return (
    <main className="message-generator">
      <section className="message-generator__intro">
        <p className="eyebrow">Christmas Message Generator</p>
        <h1>Le bon mot, pour la bonne personne.</h1>
        <p>
          Cette génération utilise des modèles locaux. Aucun modèle d’IA externe
          n’est utilisé.
        </p>
      </section>

      <div className="message-generator__layout">
        <section className="message-generator__controls">
          <label>
            Catégorie
            <select value={category} onChange={(event) => setCategory(event.target.value as Category)}>
              {Object.keys(openings).map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            Ton
            <select value={tone} onChange={(event) => setTone(event.target.value)}>
              <option>Chaleureux</option>
              <option>Joyeux</option>
              <option>Émotionnel</option>
              <option>Professionnel</option>
            </select>
          </label>
          <label>
            Longueur
            <select value={length} onChange={(event) => setLength(event.target.value)}>
              <option>Court</option>
              <option>Long</option>
            </select>
          </label>
          <label>
            Destinataire
            <input value={recipient} onChange={(event) => setRecipient(event.target.value)} />
          </label>
          <label>
            Prénom facultatif
            <input value={firstName} onChange={(event) => setFirstName(event.target.value)} />
          </label>
          <button className="button button--primary" type="button" data-audio-effect="confirm" onClick={generate}>
            <RefreshCw size={18} /> Générer une proposition
          </button>
        </section>

        <section className="message-generator__result">
          <p className="eyebrow">Votre message</p>
          <textarea
            aria-label="Message généré"
            value={message}
            placeholder="Choisis les options puis génère ton message."
            onChange={(event) => setMessage(event.target.value)}
          />
          <div className="message-generator__actions">
            <button type="button" disabled={!message} onClick={copy}><Copy /> Copier</button>
            <button type="button" disabled={!message} onClick={() => setFavorite((value) => !value)}>
              <Heart fill={favorite ? 'currentColor' : 'none'} /> {favorite ? 'Favori' : 'Favoriser'}
            </button>
            <button type="button" disabled={!message} onClick={share}><Share2 /> Partager</button>
          </div>
          {feedback && <p role="status">{feedback}</p>}
          <small>Style sélectionné : {tone} · {length}</small>
        </section>
      </div>
    </main>
  )
}
