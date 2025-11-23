import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function NavBar() {
  const { user, logout } = useAuth()
  return (
    <header className="sticky top-0 z-30 bg-amber-500 text-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-white">TeknoEğitim</Link>
        <nav className="flex items-center gap-1">
          <NavLink to="/dashboard" className={({isActive})=>`px-3 py-2 rounded ${isActive?'bg-amber-600':'hover:bg-amber-400'}`}>Özet</NavLink>
          <NavLink to="/konular" className={({isActive})=>`px-3 py-2 rounded ${isActive?'bg-amber-600':'hover:bg-amber-400'}`}>Çalışma Planı</NavLink>
          <NavLink to="/denemeler" className={({isActive})=>`px-3 py-2 rounded ${isActive?'bg-amber-600':'hover:bg-amber-400'}`}>Sınav Sonuçları</NavLink>
          <NavLink to="/hatalar" className={({isActive})=>`px-3 py-2 rounded ${isActive?'bg-amber-600':'hover:bg-amber-400'}`}>Soru Kutum</NavLink>
          <NavLink to="/hedefler" className={({isActive})=>`px-3 py-2 rounded ${isActive?'bg-amber-600':'hover:bg-amber-400'}`}>Hedeflerim</NavLink>
          <NavLink to="/asistan" className={({isActive})=>`px-3 py-2 rounded ${isActive?'bg-amber-600':'hover:bg-amber-400'}`}>Asistan</NavLink>
          {user ? (
            <button onClick={logout} className="ml-2 px-3 py-2 rounded bg-red-600">Çıkış</button>
          ) : (
            <NavLink to="/login" className={({isActive})=>`px-3 py-2 rounded ${isActive?'bg-amber-600':'hover:bg-amber-400'}`}>Giriş</NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}