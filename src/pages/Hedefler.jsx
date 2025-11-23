import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { addUserItem, listUserItems, deleteUserItem } from '../lib/firestore'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import ProgressBar from '../components/ui/ProgressBar'

export default function Hedefler(){
  const { user } = useAuth()
  const [targets, setTargets] = useState([])
  const [denemeler, setDenemeler] = useState([])
  const [form, setForm] = useState({ name:'', department:'', scholarship:'', tytTarget: '', aytMat: '', aytFiz: '', aytKim: '', aytBio: '', targetRank: '' })
  const [selectedTargetId, setSelectedTargetId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const load = async ()=>{
    const [t, d] = await Promise.all([
      listUserItems(user.uid,'hedefler'),
      listUserItems(user.uid,'denemeler')
    ])
    setTargets(t)
    setDenemeler(d)
  }
  useEffect(()=>{ load() },[user])

  const save = async (e)=>{
    e.preventDefault()
    const payload = {
      name: String(form.name||''),
      department: String(form.department||''),
      scholarship: String(form.scholarship||''),
      tytTarget: Number(form.tytTarget||0),
      aytMat: Number(form.aytMat||0), aytFiz: Number(form.aytFiz||0), aytKim: Number(form.aytKim||0), aytBio: Number(form.aytBio||0),
      targetRank: Number(form.targetRank||0)
    }
    await addUserItem(user.uid,'hedefler',payload)
    await load()
    setForm({ name:'', department:'', scholarship:'', tytTarget: '', aytMat: '', aytFiz: '', aytKim: '', aytBio: '', targetRank: '' })
  }

  const remove = async (id)=>{ await deleteUserItem(user.uid,'hedefler',id); await load(); if (selectedTargetId===id) setSelectedTargetId(null) }

  const latestTyt = useMemo(()=>{
    const tyt = denemeler.filter(d=>d.type==='TYT')
    if (tyt.length===0) return 0
    const last = tyt[tyt.length-1]
    const subs = last.subjects||{}
    return Object.values(subs).reduce((a,b)=> a + Number(b.net||0),0)
  },[denemeler])

  const latestAyt = useMemo(()=>{
    const ayt = denemeler.filter(d=>d.type==='AYT')
    if (ayt.length===0) return { mat:0,fiz:0,kim:0,bio:0 }
    const last = ayt[ayt.length-1]
    const subs = last.subjects||{}
    return { mat:Number(subs.mat?.net||0), fiz:Number(subs.fiz?.net||0), kim:Number(subs.kim?.net||0), bio:Number(subs.bio?.net||0) }
  },[denemeler])

  const closeness = useMemo(()=>{
    if (targets.length===0) return null
    const score = (t)=>{
      const diffTyt = Math.abs((t.tytTarget||0) - latestTyt)
      const diffAyt = Math.abs((t.aytMat||0) - latestAyt.mat) + Math.abs((t.aytFiz||0) - latestAyt.fiz) + Math.abs((t.aytKim||0) - latestAyt.kim) + Math.abs((t.aytBio||0) - latestAyt.bio)
      const diffRank = Math.abs((t.targetRank||0) - (denemeler[denemeler.length-1]?.rank||0))
      return diffTyt*2 + diffAyt + diffRank/1000
    }
    const sorted = [...targets].map((t,idx)=>({ idx, id:t.id, score:score(t) })).sort((a,b)=> a.score-b.score)
    const pos = sorted.findIndex(s=> s.id===selectedTargetId) >= 0 ? sorted.findIndex(s=> s.id===selectedTargetId)+1 : null
    return { sorted, position: pos }
  },[targets, latestTyt, latestAyt, denemeler, selectedTargetId])

  const activeTarget = selectedTargetId ? targets.find(t=>t.id===selectedTargetId) : null
  const chartData = [
    { name: 'TYT', hedef: activeTarget?.tytTarget ?? 0, mevcut: latestTyt },
    { name: 'AYT Mat', hedef: activeTarget?.aytMat ?? 0, mevcut: latestAyt.mat },
    { name: 'AYT Fiz', hedef: activeTarget?.aytFiz ?? 0, mevcut: latestAyt.fiz },
    { name: 'AYT Kim', hedef: activeTarget?.aytKim ?? 0, mevcut: latestAyt.kim },
    { name: 'AYT Bio', hedef: activeTarget?.aytBio ?? 0, mevcut: latestAyt.bio },
  ]

  const latestRank = useMemo(()=>{
    if (denemeler.length===0) return 0
    const last = denemeler[denemeler.length-1]
    return Number(last.rank||0)
  },[denemeler])

  const rankProgress = (t)=>{
    const target = Number(t.targetRank||0)
    const current = latestRank
    if (!target || !current) return 0
    if (current <= target) return 100
    return Math.min(100, Math.round(100 * (target / current)))
  }

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Hedef Takibi</h1>
      <div className="bg-white border rounded-xl p-4">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold">Hedef Ekle</h2>
          <button type="button" onClick={()=>setShowForm(s=>!s)} className="px-3 py-1 rounded bg-slate-900 text-white">{showForm? 'Kapat':'Ekle'}</button>
        </div>
        {showForm && (
          <form onSubmit={save} className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-3">
            <input type="text" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="border p-2 rounded" placeholder="Hedef İsmi"/>
            <input type="text" value={form.department} onChange={e=>setForm({...form,department:e.target.value})} className="border p-2 rounded" placeholder="Bölüm"/>
            <input type="text" value={form.scholarship} onChange={e=>setForm({...form,scholarship:e.target.value})} className="border p-2 rounded" placeholder="Burs"/>
            <input type="number" value={form.tytTarget} onChange={e=>setForm({...form,tytTarget:Number(e.target.value)})} className="border p-2 rounded" placeholder="TYT Hedef Net"/>
            <input type="number" value={form.aytMat} onChange={e=>setForm({...form,aytMat:Number(e.target.value)})} className="border p-2 rounded" placeholder="AYT Mat"/>
            <input type="number" value={form.aytFiz} onChange={e=>setForm({...form,aytFiz:Number(e.target.value)})} className="border p-2 rounded" placeholder="AYT Fiz"/>
            <input type="number" value={form.aytKim} onChange={e=>setForm({...form,aytKim:Number(e.target.value)})} className="border p-2 rounded" placeholder="AYT Kim"/>
            <input type="number" value={form.aytBio} onChange={e=>setForm({...form,aytBio:Number(e.target.value)})} className="border p-2 rounded" placeholder="AYT Bio"/>
            <input type="number" value={form.targetRank} onChange={e=>setForm({...form,targetRank:Number(e.target.value)})} className="border p-2 rounded" placeholder="Hedef Sıra"/>
            <button className="bg-slate-900 text-white rounded px-3 py-2">Ekle</button>
          </form>
        )}
      </div>

      <div className="bg-white border rounded-xl p-4">
        <h2 className="font-semibold mb-2">Hedef vs Mevcut</h2>
        {closeness?.position && <div className="mb-2 text-sm text-slate-700">Seçili hedef yakınlık sırası: {closeness.position} / {targets.length}</div>}
        {activeTarget && (
          <div className="mb-2">
            <ProgressBar value={rankProgress(activeTarget)} label={`Sıralama İlerleme (Şu an: ${latestRank || '-'} • Hedef: ${activeTarget.targetRank || '-'})`} />
          </div>
        )}
        <div className="mb-3">
          <select value={selectedTargetId||''} onChange={e=>setSelectedTargetId(e.target.value||null)} className="border p-2 rounded">
            <option value="">Hedef seçin</option>
            {targets.map(t=> (
              <option key={t.id} value={t.id}>TYT {t.tytTarget} • Sıra {t.targetRank}</option>
            ))}
          </select>
        </div>
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="hedef" stroke="#10b981" />
              <Line type="monotone" dataKey="mevcut" stroke="#ef4444" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-4">
        <h2 className="font-semibold">Kayıtlı Hedefler</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          {targets.map(t=> (
            <div key={t.id} className="border rounded-xl p-3 flex justify-between items-center">
              <div>
                <div className="font-semibold">{t.name || 'Hedef'} • {t.department || '-'} • {t.scholarship || '-'}</div>
                <div className="text-sm text-slate-500">TYT: {t.tytTarget} net, Sıra: {t.targetRank}</div>
                <div className="text-sm text-slate-500">AYT: Mat {t.aytMat}, Fiz {t.aytFiz}, Kim {t.aytKim}, Bio {t.aytBio}</div>
                <div className="mt-2 space-y-2">
                  <ProgressBar value={rankProgress(t)} label="Sıralama İlerleme" />
                  <ProgressBar value={Math.min(100, Math.round(((latestTyt||0)/((t.tytTarget||1)))*100))} label="TYT Net İlerleme" />
                </div>
              </div>
              <button onClick={()=>remove(t.id)} className="px-2 py-1 rounded bg-red-600 text-white">Sil</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}