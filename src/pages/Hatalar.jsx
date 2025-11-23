import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { addUserItem, listUserItems, deleteUserItem } from '../lib/firestore'

export default function Hatalar(){
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ konu: '', not: '' })

  const load = async ()=>{
    const data = await listUserItems(user.uid,'hatalar')
    setItems(data)
  }
  useEffect(()=>{ load() },[user])

  const submit = async (e)=>{
    e.preventDefault()
    await addUserItem(user.uid,'hatalar',{ ...form, createdAt: Date.now() })
    setForm({ konu:'', not:'' })
    await load()
  }

  const remove = async (id)=>{ await deleteUserItem(user.uid,'hatalar',id); await load() }

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold">Hatalı Soru Takibi</h1>
      <form onSubmit={submit} className="bg-white border rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <input value={form.konu} onChange={e=>setForm({ ...form, konu: e.target.value })} placeholder="Konu" className="border p-2 rounded"/>
        <input value={form.not} onChange={e=>setForm({ ...form, not: e.target.value })} placeholder="Not" className="border p-2 rounded md:col-span-2"/>
        <button className="bg-slate-900 text-white rounded px-3 py-2">Ekle</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map(i=> (
          <div key={i.id} className="bg-white border rounded-xl p-3 flex items-center justify-between">
            <div>
              <div className="font-semibold">{i.konu}</div>
              <div className="text-sm text-slate-500">{i.not}</div>
            </div>
            <button onClick={()=>remove(i.id)} className="px-2 py-1 rounded bg-red-600 text-white">Sil</button>
          </div>
        ))}
      </div>
    </div>
  )
}