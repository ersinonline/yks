import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { addUserItem, listUserItems, deleteUserItem } from '../lib/firestore'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import ExamStats from '../components/ui/ExamStats'

export default function Denemeler(){
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ type: 'TYT', date: new Date().toISOString().slice(0,10), rank: '' })
  const SUBJECTS = {
    TYT: [
      { key:'turkce', label:'Türkçe', questions:40 },
      { key:'matematik', label:'Matematik', questions:32 },
      { key:'geometri', label:'Geometri', questions:8 },
      { key:'fizik', label:'Fizik', questions:7 },
      { key:'kimya', label:'Kimya', questions:7 },
      { key:'biyoloji', label:'Biyoloji', questions:6 },
      { key:'tarih', label:'Tarih', questions:5 },
      { key:'cografya', label:'Coğrafya', questions:5 },
      { key:'felsefe', label:'Felsefe', questions:5 },
      { key:'din', label:'Din', questions:5 },
    ],
    AYT: [
      { key:'mat', label:'Matematik', questions:30 },
      { key:'geo', label:'Geometri', questions:10 },
      { key:'fiz', label:'Fizik', questions:14 },
      { key:'kim', label:'Kimya', questions:13 },
      { key:'bio', label:'Biyoloji', questions:13 },
    ]
  }
  const [answers, setAnswers] = useState({})
  const onAnswer = (k, field, val)=> setAnswers(prev=>({ ...prev, [k]: { ...(prev[k]||{}), [field]: Number(val||0) } }))
  const netOf = (k)=>{
    const a = answers[k]||{}
    const d = Number(a.dogru||0)
    const y = Number(a.yanlis||0)
    return (Number.isFinite(d) && Number.isFinite(y)) ? (d - y/4) : 0
  }

  const [showForm, setShowForm] = useState(false)

  const load = async ()=>{
    const data = await listUserItems(user.uid,'denemeler')
    setItems(data.sort((a,b)=> (a.date> b.date?1:-1)))
  }

  useEffect(()=>{ load() },[user])

  const submit = async (e)=>{
    e.preventDefault()
    const payload = { type: form.type, date: form.date, rank: Number(form.rank||0), subjects: {} }
    SUBJECTS[form.type].forEach(s=>{ payload.subjects[s.key] = { dogru: Number((answers[s.key]?.dogru)||0), yanlis: Number((answers[s.key]?.yanlis)||0), net: netOf(s.key) } })
    await addUserItem(user.uid,'denemeler',payload)
    await load()
    setAnswers({})
  }

  const tytSeries = items.filter(i=>i.type==='TYT').map((i,idx)=>{
    const subs = i.subjects||{}
    const total = Object.values(subs).reduce((a,b)=> a + Number(b.net||0),0)
    return { name:`TYT ${idx+1}`, net: total }
  })

  const aytSeries = items.filter(i=>i.type==='AYT').map((i,idx)=>{
    const subs = i.subjects||{}
    return { name:`AYT ${idx+1}`, mat:Number(subs.mat?.net||0), geo:Number(subs.geo?.net||0), fiz:Number(subs.fiz?.net||0), kim:Number(subs.kim?.net||0), bio:Number(subs.bio?.net||0) }
  })

  const remove = async (id)=>{ await deleteUserItem(user.uid,'denemeler',id); await load() }

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Deneme Takibi</h1>

      <ExamStats items={items} />

      <div className="bg-white border rounded-xl p-4">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold">Deneme Ekle</h2>
          <button type="button" onClick={()=>setShowForm(s=>!s)} className="px-3 py-1 rounded bg-slate-900 text-white">{showForm? 'Kapat':'Ekle'}</button>
        </div>
        {showForm && (
          <form onSubmit={submit} className="mt-3 space-y-3">
            <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className="border p-2 rounded">
              <option>TYT</option>
              <option>AYT</option>
            </select>
            <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} className="border p-2 rounded"/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SUBJECTS[form.type].map(s=> (
                <div key={s.key} className="border rounded-xl p-3">
                  <div className="font-semibold">{s.label} • {s.questions} soru</div>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <input placeholder="Doğru" type="number" value={(answers[s.key]?.dogru)||''} onChange={e=>onAnswer(s.key,'dogru',e.target.value)} className="border p-2 rounded"/>
                    <input placeholder="Yanlış" type="number" value={(answers[s.key]?.yanlis)||''} onChange={e=>onAnswer(s.key,'yanlis',e.target.value)} className="border p-2 rounded"/>
                  </div>
                  <div className="text-sm text-slate-600 mt-1">Net: {Number.isFinite(netOf(s.key)) ? netOf(s.key).toFixed(2) : '0.00'}</div>
                </div>
              ))}
            </div>
            <input placeholder="Sıralama" type="number" value={form.rank} onChange={e=>setForm({...form,rank:e.target.value})} className="border p-2 rounded"/>
            <button className="bg-slate-900 text-white rounded px-3 py-2">Ekle</button>
          </form>
        )}
      </div>

      <div className="bg-white border rounded-xl p-4">
        <h2 className="font-semibold mb-2">Deneme Listesi</h2>
        <div className="space-y-2">
          {items.map(i=> {
            const subs = i.subjects||{}
            const total = Object.values(subs).reduce((a,b)=> a + (Number(b?.net)||0),0)
            return (
              <details key={i.id} className="flex flex-col border rounded p-2">
                <summary className="flex justify-between items-center cursor-pointer">
                  <div className="text-sm">
                    <div className="font-semibold">{i.type} • {i.date}</div>
                    <div>Toplam Net: {Number.isFinite(total)? total.toFixed(2): '0.00'} • Sıra: {i.rank||0}</div>
                  </div>
                  <button onClick={()=>remove(i.id)} className="px-2 py-1 rounded bg-red-600 text-white">Sil</button>
                </summary>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                  {Object.entries(subs).map(([k,v])=> (
                    <div key={k} className="bg-slate-50 rounded p-2 text-sm">
                      <div className="font-medium">{k.toUpperCase()}</div>
                      <div>Doğru: {v.dogru||0} Yanlış: {v.yanlis||0} Net: {(Number(v.net)||0).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </details>
            )
          })}
          {items.length===0 && <div className="text-slate-500">Henüz deneme eklenmedi.</div>}
        </div>
      </div>

      <div className="bg-white border rounded-xl p-4">
        <h2 className="font-semibold mb-2">TYT Net İlerleme</h2>
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={tytSeries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="net" stroke="#0ea5e9" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-4">
        <h2 className="font-semibold mb-2">AYT Ders Bazlı İlerleme</h2>
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={aytSeries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="mat" stroke="#22c55e" />
              <Line type="monotone" dataKey="geo" stroke="#0ea5e9" />
              <Line type="monotone" dataKey="fiz" stroke="#ef4444" />
              <Line type="monotone" dataKey="kim" stroke="#3b82f6" />
              <Line type="monotone" dataKey="bio" stroke="#a855f7" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}