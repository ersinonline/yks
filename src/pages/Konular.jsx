import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { addUserItem, listUserItems, updateUserItem } from '../lib/firestore'
import { computePercent, computeAverageCount } from '../data/importance'
import { TYT_TOPICS, AYT_TOPICS } from '../data/topics'

const tytTopics = TYT_TOPICS
const aytTopics = AYT_TOPICS

export default function Konular(){
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [activeExam, setActiveExam] = useState('TYT')
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const load = async ()=>{
      const data = await listUserItems(user.uid, 'konular')
      setItems(data)
      setLoading(false)
    }
    load()
  },[user])

  const ensureSeed = async ()=>{
    const existing = await listUserItems(user.uid, 'konular')
    const names = new Set(existing.map(e=>e.name))
    const all = [...tytTopics, ...aytTopics]
    const missing = all.filter(n=> !names.has(n))
    if (missing.length){
      for (const n of missing){
        await addUserItem(user.uid,'konular',{ name:n, status:'eksik', type: aytTopics.includes(n)?'AYT':'TYT' })
      }
    }
    const data = await listUserItems(user.uid,'konular')
    setItems(data)
  }

  const updateStatus = async (id, status)=>{
    await updateUserItem(user.uid,'konular',id,{ status })
    setItems(prev=>prev.map(i=> i.id===id? { ...i, status } : i))
  }

  const filtered = useMemo(()=>{
    return items
      .filter(i=> i.type===activeExam)
      .filter(i=> i.name.toLowerCase().includes(query.toLowerCase()))
  },[items, activeExam, query])

  useEffect(()=>{ ensureSeed() },[user])

  const groupOrderTYT = ['Türkçe','Matematik','Geometri','Fizik','Kimya','Biyoloji','Tarih','Coğrafya','Felsefe','Din K.']
  const groupOrderAYT = ['Matematik','Fizik','Kimya','Biyoloji']

  const grouped = useMemo(()=>{
    const list = filtered
    const map = {}
    list.forEach(i=>{
      const [group] = i.name.split(':').map(s=>s.trim())
      if (!map[group]) map[group] = []
      map[group].push(i)
    })
    const order = activeExam==='TYT'? groupOrderTYT : groupOrderAYT
    return order.filter(g=> map[g]).map(g=> ({ group:g, items: map[g] }))
  },[filtered, activeExam])

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Konu Takibi</h1>
        <div className="flex gap-2">
          <div className="bg-white border rounded-xl overflow-hidden">
            <button onClick={()=>setActiveExam('TYT')} className={`px-3 py-2 ${activeExam==='TYT'?'bg-amber-500 text-white':'text-slate-700'}`}>TYT</button>
            <button onClick={()=>setActiveExam('AYT')} className={`px-3 py-2 ${activeExam==='AYT'?'bg-amber-500 text-white':'text-slate-700'}`}>AYT</button>
          </div>
        </div>
      </div>
      <div className="mb-3">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Konu ara..." className="w-full border p-2 rounded"/>
      </div>
      {loading? (
        <div>Yükleniyor...</div>
      ): (
        <div className="space-y-6">
          {grouped.map(section=> (
            <div key={section.group} className="bg-white border rounded-xl">
              <div className="px-4 py-3 border-b flex items-center justify-between">
                <div className="font-semibold text-amber-700">{section.group}</div>
              </div>
              <div className="p-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                {section.items.map(item=> (
                  <div key={item.id} className="bg-white border rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-xs text-slate-500">{item.type}</div>
                      <div className="text-xs mt-1 flex gap-2 items-center">
                        {(()=>{
                          const [group, topic] = item.name.split(':').map(s=>s.trim())
                          const percent = computePercent(group, topic)
                          const avg = computeAverageCount(group, topic)
                          return (
                            <>
                              <span className="px-2 py-1 rounded bg-amber-100 text-amber-700">Önem: %{percent ?? 0}</span>
                              <span className="px-2 py-1 rounded bg-blue-100 text-blue-700">Ort. {avg ?? 0}/yıl</span>
                            </>
                          )
                        })()}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {['eksik','çalışıldı','tekrar'].map(s=> (
                        <button key={s} onClick={()=>updateStatus(item.id,s)} className={`px-2 py-1 rounded text-sm ${item.status===s? 'bg-emerald-600 text-white':'bg-slate-100'}`}>{s}</button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}