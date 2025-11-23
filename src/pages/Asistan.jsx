import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { listUserItems } from '../lib/firestore'

export default function Asistan(){
  const { user } = useAuth()
  const [context, setContext] = useState(null)
  const [input, setInput] = useState('Bugünkü çalışma önerim nedir?')
  const [answer, setAnswer] = useState('')
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    const load = async ()=>{
      const [konular, denemeler, hatalar, hedefler] = await Promise.all([
        listUserItems(user.uid,'konular'),
        listUserItems(user.uid,'denemeler'),
        listUserItems(user.uid,'hatalar'),
        listUserItems(user.uid,'hedefler')
      ])
      setContext({ konular, denemeler, hatalar, hedefler })
    }
    load()
  },[user])

  const localSuggest = ()=>{
    if (!context) return 'Veri yükleniyor...'
    const eksikKonular = context.konular.filter(k=>k.status==='eksik').slice(0,3).map(k=>k.name)
    const sonDeneme = context.denemeler[context.denemeler.length-1]
    const tytNet = sonDeneme && sonDeneme.type==='TYT' ? (sonDeneme.turkce+sonDeneme.matematik+sonDeneme.sosyal+sonDeneme.fen) : null
    const hedef = context.hedefler[context.hedefler.length-1]
    const hedefSira = hedef?.targetRank
    let txt = ''
    if (eksikKonular.length) txt += `Öncelik: ${eksikKonular.join(', ')}. `
    if (tytNet!==null) txt += `Son TYT netin ${tytNet}. `
    if (hedefSira) txt += `Hedef sıran ${hedefSira}. `
    return txt || 'Veriler sınırlı, önce konuları ve denemeleri doldurun.'
  }

  const ask = async ()=>{
    if (!context){ setAnswer('Veriler yükleniyor...'); return }
    if (!apiKey){ setAnswer(localSuggest()); return }
    setLoading(true)
    try{
      const prompt = `Kullanıcı verileri: ${JSON.stringify(context)}\nSoru: ${input}\nKişiye özel ve uygulanabilir çalışma önerisi üret.`
      const res = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash-latest:generateContent?key=${apiKey}`,{
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ contents:[{ role:'user', parts:[{ text: prompt }]}] })
      })
      const json = await res.json()
      const text = json?.candidates?.[0]?.content?.parts?.map(p=>p.text).join('\n')
      setAnswer(text || ('Yanıt üretilemedi, yerel öneri: '+localSuggest()))
    }catch(err){
      setAnswer('LLM hatası, yerel öneri: '+localSuggest())
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">Kişisel Asistan</h1>
      {!apiKey && <div className="bg-amber-50 text-amber-700 p-2 rounded">API anahtarı yok, yerel öneri verilecektir. .env içine VITE_GEMINI_API_KEY ekleyebilirsiniz.</div>}
      <div className="bg-white border rounded-xl p-4 space-y-3">
        <textarea value={input} onChange={e=>setInput(e.target.value)} className="w-full border p-2 rounded" rows={3} />
        <button onClick={ask} disabled={loading} className="px-3 py-2 rounded bg-slate-900 text-white">{loading? 'Üretiliyor...' : 'Gönder'}</button>
      </div>
      {answer && <div className="bg-white border rounded-xl p-4 whitespace-pre-wrap">{answer}</div>}
    </div>
  )
}