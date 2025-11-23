import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import NavBar from './components/NavBar'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Konular from './pages/Konular'
import Denemeler from './pages/Denemeler'
import Hatalar from './pages/Hatalar'
import Hedefler from './pages/Hedefler'
// Admin kaldırıldı
import Asistan from './pages/Asistan'
import TytSoruDagilimi from './pages/External/TytSoruDagilimi'
import AytSoruDagilimi from './pages/External/AytSoruDagilimi'
import UniversiteTablosu from './pages/External/UniversiteTablosu'

export default function App(){
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-50">
        <NavBar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
          <Route path="/konular" element={<ProtectedRoute><Konular/></ProtectedRoute>} />
          <Route path="/denemeler" element={<ProtectedRoute><Denemeler/></ProtectedRoute>} />
          <Route path="/hatalar" element={<ProtectedRoute><Hatalar/></ProtectedRoute>} />
          <Route path="/hedefler" element={<ProtectedRoute><Hedefler/></ProtectedRoute>} />
          <Route path="/asistan" element={<ProtectedRoute><Asistan/></ProtectedRoute>} />
          <Route path="/tyt-analiz" element={<ProtectedRoute><TytSoruDagilimi/></ProtectedRoute>} />
          <Route path="/ayt-analiz" element={<ProtectedRoute><AytSoruDagilimi/></ProtectedRoute>} />
          <Route path="/uni-hedefler" element={<ProtectedRoute><UniversiteTablosu/></ProtectedRoute>} />
        </Routes>
      </div>
    </AuthProvider>
  )
}