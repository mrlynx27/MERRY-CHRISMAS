import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'
import { LogIn, LogOut, UserRound } from 'lucide-react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { signIn, signOut, signUp } from '../services/auth'

export function ProfilePage() {
  const [session, setSession] = useState<Session | null>(null)
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) return
    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (active) setSession(data.session)
    })

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (active) setSession(nextSession)
    })

    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setMessage('')
    try {
      const result = mode === 'signin'
        ? await signIn(email, password)
        : await signUp(email, password)
      if (result.error) {
        setError(result.error.message)
      } else if (mode === 'signup') {
        setMessage('Compte créé. Vérifie ta boîte de réception si la confirmation est requise.')
      }
    } catch (authError) {
      console.error("Impossible d'authentifier le compte.", authError)
      setError("L'authentification est indisponible.")
    }
  }

  const logout = async () => {
    setError('')
    try {
      const { error: signOutError } = await signOut()
      if (signOutError) setError(signOutError.message)
    } catch (authError) {
      console.error('Impossible de fermer la session.', authError)
      setError('La déconnexion a échoué.')
    }
  }

  if (!isSupabaseConfigured) {
    return (
      <main className="profile">
        <section className="profile__card">
          <UserRound />
          <p className="eyebrow">Profil</p>
          <h1>Connexion non configurée.</h1>
          <p>
            Ajoute les variables publiques Supabase dans ton environnement pour
            activer l’authentification. Aucun secret n’est placé dans le frontend.
          </p>
        </section>
      </main>
    )
  }

  if (session) {
    return (
      <main className="profile">
        <section className="profile__card">
          <UserRound />
          <p className="eyebrow">Session active</p>
          <h1>Bienvenue.</h1>
          <p>{session.user.email}</p>
          <button className="button button--ghost" type="button" onClick={logout}>
            <LogOut size={18} /> Se déconnecter
          </button>
          {error && <p role="alert">{error}</p>}
        </section>
      </main>
    )
  }

  return (
    <main className="profile">
      <form className="profile__card" onSubmit={submit}>
        <LogIn />
        <p className="eyebrow">Profil</p>
        <h1>{mode === 'signin' ? 'Reviens dans la magie.' : 'Crée ton compte.'}</h1>
        <label>
          Adresse e-mail
          <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Mot de passe
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        <button className="button button--primary" type="submit">
          {mode === 'signin' ? 'Se connecter' : 'Créer le compte'}
        </button>
        <button
          className="profile__switch"
          type="button"
          onClick={() => setMode((value) => value === 'signin' ? 'signup' : 'signin')}
        >
          {mode === 'signin' ? 'Créer un compte' : 'J’ai déjà un compte'}
        </button>
        {message && <p role="status">{message}</p>}
        {error && <p role="alert">{error}</p>}
      </form>
    </main>
  )
}
