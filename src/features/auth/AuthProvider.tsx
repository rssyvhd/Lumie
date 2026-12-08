import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { isSupabaseConfigured, requireSupabase, supabase } from '@/lib/supabase'
import type { Profile } from '@/types'
import { translateAuthError } from './authErrors'

interface SignUpInput {
  fullName: string
  email: string
  password: string
}

interface AuthContextValue {
  configured: boolean
  initialising: boolean
  session: Session | null
  user: User | null
  profile: Profile | null
  profileLoading: boolean
  signUp: (input: SignUpInput) => Promise<{ needsEmailConfirmation: boolean; duplicate: boolean }>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  sendPasswordReset: (email: string) => Promise<void>
  updatePassword: (password: string) => Promise<void>
  updateProfile: (patch: Pick<Profile, 'full_name'>) => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

const AUTH_ERROR_MESSAGES = {
  missingClient: 'اتصال به Supabase هنوز تنظیم نشده است.',
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [initialising, setInitialising] = useState(true)
  const [profileLoading, setProfileLoading] = useState(false)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  const loadProfile = useCallback(async (user: User | null) => {
    if (!supabase || !user) {
      if (mounted.current) setProfile(null)
      return
    }

    setProfileLoading(true)
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, email, role, avatar_url, created_at, updated_at')
        .eq('id', user.id)
        .maybeSingle()

      if (error) throw error

      let row = data as Profile | null

      // The database trigger creates this row on signup; this fallback covers
      // accounts created before the trigger existed.
      if (!row) {
        const { data: created, error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            email: user.email,
            full_name: (user.user_metadata?.full_name as string | undefined) ?? null,
          })
          .select('id, full_name, email, role, avatar_url, created_at, updated_at')
          .maybeSingle()
        if (insertError && import.meta.env.DEV) console.warn('[lumie] profile bootstrap failed', insertError.message)
        row = (created as Profile | null) ?? {
          id: user.id,
          full_name: (user.user_metadata?.full_name as string | undefined) ?? null,
          email: user.email ?? null,
          role: 'customer',
        }
      }

      if (mounted.current) setProfile(row)
    } catch (error) {
      if (import.meta.env.DEV) console.warn('[lumie] profile load failed', translateAuthError(error))
      if (mounted.current) {
        setProfile({
          id: user.id,
          full_name: (user.user_metadata?.full_name as string | undefined) ?? null,
          email: user.email ?? null,
          role: 'customer',
        })
      }
    } finally {
      if (mounted.current) setProfileLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!supabase) {
      setInitialising(false)
      return
    }

    let active = true

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setSession(data.session)
      setInitialising(false)
      void loadProfile(data.session?.user ?? null)
    })

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return
      setSession(nextSession)
      setInitialising(false)
      void loadProfile(nextSession?.user ?? null)
    })

    return () => {
      active = false
      subscription.subscription.unsubscribe()
    }
  }, [loadProfile])

  const signUp = useCallback(async ({ fullName, email, password }: SignUpInput) => {
    if (!supabase) throw new Error(AUTH_ERROR_MESSAGES.missingClient)
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/login?verified=1`,
      },
    })
    if (error) throw error

    // Supabase hides "email already registered" behind an empty identities array
    // when email confirmation is enabled, so surface it explicitly.
    const duplicate = Boolean(data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0)

    return { needsEmailConfirmation: Boolean(data.user && !data.session), duplicate }
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) throw new Error(AUTH_ERROR_MESSAGES.missingClient)
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (error) throw error
  }, [])

  const signOut = useCallback(async () => {
    if (!supabase) return
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }, [])

  const sendPasswordReset = useCallback(async (email: string) => {
    if (!supabase) throw new Error(AUTH_ERROR_MESSAGES.missingClient)
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    if (error) throw error
  }, [])

  const updatePassword = useCallback(async (password: string) => {
    if (!supabase) throw new Error(AUTH_ERROR_MESSAGES.missingClient)
    const { error } = await supabase.auth.updateUser({ password })
    if (error) throw error
  }, [])

  const updateProfile = useCallback(
    async (patch: Pick<Profile, 'full_name'>) => {
      if (!supabase) throw new Error(AUTH_ERROR_MESSAGES.missingClient)
      const current = await supabase.auth.getUser()
      const user = current.data.user
      if (!user) throw new Error('برای ویرایش پروفایل باید وارد شوید.')

      const { data, error } = await supabase
        .from('profiles')
        .update({ full_name: patch.full_name, updated_at: new Date().toISOString() })
        .eq('id', user.id)
        .select('id, full_name, email, role, avatar_url, created_at, updated_at')
        .maybeSingle()

      if (error) throw error
      if (mounted.current && data) setProfile(data as Profile)
    },
    [],
  )

  const refreshProfile = useCallback(async () => {
    const { data } = supabase ? await supabase.auth.getUser() : { data: { user: null } }
    await loadProfile(data.user ?? null)
  }, [loadProfile])

  const value = useMemo<AuthContextValue>(
    () => ({
      configured: isSupabaseConfigured,
      initialising,
      session,
      user: session?.user ?? null,
      profile,
      profileLoading,
      signUp,
      signIn,
      signOut,
      sendPasswordReset,
      updatePassword,
      updateProfile,
      refreshProfile,
    }),
    [
      initialising,
      session,
      profile,
      profileLoading,
      signUp,
      signIn,
      signOut,
      sendPasswordReset,
      updatePassword,
      updateProfile,
      refreshProfile,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}

export { requireSupabase }
