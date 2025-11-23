import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listUserItems } from '../lib/firestore'

export default function Dashboard(){
  const { user } = useAuth()
  const [stats, setStats] = useState({ denemeler: 0, konular: 0, hatalar: 0 })
  const [latest, setLatest] = useState({ tyt:0, ayt:{ mat:0, geo:0, fiz:0, kim:0, bio:0 } })

  useEffect(()=>{
    const load = async ()=>{
      const [den, kon, hat] = await Promise.all([
        listUserItems(user.uid, 'denemeler'),
        listUserItems(user.uid, 'konular'),
        listUserItems(user.uid, 'hatalar')
      ])
      setStats({ denemeler: den.length, konular: kon.length, hatalar: hat.length })
      const tyt = den.filter(d=>d.type==='TYT')
      const ayt = den.filter(d=>d.type==='AYT')
      const tytLast = tyt[tyt.length-1]
      const aytLast = ayt[ayt.length-1]
      const tytNet = tytLast ? Object.values(tytLast.subjects||{}).reduce((a,b)=> a + (Number(b.net)||0),0) : 0
      const aytSubs = aytLast?.subjects||{}
      setLatest({ tyt: tytNet, ayt: { mat:Number(aytSubs.mat?.net||0), geo:Number(aytSubs.geo?.net||0), fiz:Number(aytSubs.fiz?.net||0), kim:Number(aytSubs.kim?.net||0), bio:Number(aytSubs.bio?.net||0) } })
    }
    load()
  },[user])

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Merhaba, {user.email}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow border">
          <div className="text-sm text-slate-500">Toplam Deneme</div>
          <div className="text-3xl font-bold">{stats.denemeler}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow border">
          <div className="text-sm text-slate-500">Konu Sayısı</div>
          <div className="text-3xl font-bold">{stats.konular}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow border">
          <div className="text-sm text-slate-500">Hatalı Soru</div>
          <div className="text-3xl font-bold">{stats.hatalar}</div>
        </div>
      </div>
      <div className="bg-white rounded-xl p-4 shadow border">
        <div className="font-semibold mb-2">Son Performans</div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          <div className="bg-amber-50 rounded p-3 text-sm">TYT Net: <span className="font-bold">{latest.tyt.toFixed(2)}</span></div>
          <div className="bg-amber-50 rounded p-3 text-sm">AYT Mat: <span className="font-bold">{latest.ayt.mat.toFixed(2)}</span></div>
          <div className="bg-amber-50 rounded p-3 text-sm">AYT Geo: <span className="font-bold">{latest.ayt.geo.toFixed(2)}</span></div>
          <div className="bg-amber-50 rounded p-3 text-sm">AYT Fiz: <span className="font-bold">{latest.ayt.fiz.toFixed(2)}</span></div>
          <div className="bg-amber-50 rounded p-3 text-sm">AYT Kim: <span className="font-bold">{latest.ayt.kim.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  )
}