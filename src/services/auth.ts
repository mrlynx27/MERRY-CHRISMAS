import { supabase } from '../lib/supabase'

export async function signUp(email: string, password: string) {
  if (!supabase) throw new Error('Supabase n’est pas configuré.')
  return supabase.auth.signUp({ email, password })
}

export async function signIn(email: string, password: string) {
  if (!supabase) throw new Error('Supabase n’est pas configuré.')
  return supabase.auth.signInWithPassword({ email, password })
}

export async function signOut() {
  if (!supabase) throw new Error('Supabase n’est pas configuré.')
  return supabase.auth.signOut()
}
