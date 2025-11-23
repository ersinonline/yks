import { useState } from 'react'
import { useAuth, allowedEmail } from '../context/AuthContext'
import { auth } from '../firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'

export default function Login(){
  const { login, error, setError } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e)=>{
    e.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async ()=>{
    setLoading(true)
    try{
      if (email !== allowedEmail) throw new Error('Sadece izinli e-posta ile hesap oluşturulabilir.')
      await createUserWithEmailAndPassword(auth, email, password)
    }catch(err){
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow w-full max-w-sm">
        <h1 className="text-xl font-bold mb-4">Giriş Yap</h1>
        {error && <div className="bg-red-50 text-red-700 p-2 rounded mb-3 text-sm">{error}</div>}
        <label className="block text-sm mb-1">E-posta</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="w-full border p-2 rounded mb-3" placeholder="clk.ersinnn@gmail.com"/>
        <label className="block text-sm mb-1">Şifre</label>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full border p-2 rounded mb-4"/>
        <button disabled={loading} className="w-full bg-slate-900 text-white py-2 rounded">{loading? 'Giriş yapılıyor...' : 'Giriş Yap'}</button>
        <button type="button" disabled={loading} onClick={handleRegister} className="w-full bg-emerald-600 text-white py-2 rounded mt-2">Hesap Oluştur</button>
        <p className="text-xs text-slate-500 mt-3">Sadece yetkili e-posta ile giriş yapılabilir.</p>
      </form>
    </div>
  )
}