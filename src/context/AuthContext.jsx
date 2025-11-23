import { createContext, useContext, useEffect, useState } from 'react'
import { auth } from '../firebase'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'

export const allowedEmail = 'clk.ersinnn@gmail.com'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!auth) { setLoading(false); return }
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u && u.email === allowedEmail) setUser(u)
      else setUser(null)
      setLoading(false)
    })
    return () => unsub()
  }, [])

  const login = async (email, password) => {
    if (!auth) throw new Error('Firebase konfigürasyonu eksik. .env dosyasını doldurun.')
    setError(null)
    const cred = await signInWithEmailAndPassword(auth, email, password)
    if (cred.user.email !== allowedEmail) {
      await signOut(auth)
      throw new Error('Bu uygulamaya sadece belirlenen e-posta ile giriş yapılabilir.')
    }
  }

  const logout = async () => { if (auth) await signOut(auth) }

  const value = { user, loading, error, setError, login, logout }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)