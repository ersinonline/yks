export default function ExamStats({ items }){
  const tytTotals = items.filter(i=>i.type==='TYT').map(i=>{
    const subs = i.subjects||{}
    return Object.values(subs).reduce((a,b)=> a + (Number(b.net)||0),0)
  })
  const aytTotals = items.filter(i=>i.type==='AYT').map(i=>{
    const subs = i.subjects||{}
    return ['mat','geo','fiz','kim','bio'].reduce((a,k)=> a + (Number(subs[k]?.net||0)),0)
  })
  const avg = arr => arr.length? (arr.reduce((a,b)=>a+b,0)/arr.length) : 0
  const max = arr => arr.length? Math.max(...arr) : 0
  const min = arr => arr.length? Math.min(...arr) : 0
  const tytAvg = avg(tytTotals)
  const aytAvg = avg(aytTotals)
  const tytMax = max(tytTotals)
  const aytMax = max(aytTotals)
  const tytMin = min(tytTotals)
  const aytMin = min(aytTotals)
  return (
    <div className="bg-white rounded-xl p-4 shadow border">
      <div className="font-semibold mb-2">İstatistikler</div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
        <div className="bg-amber-50 rounded p-3">TYT Ortalama: <span className="font-bold">{tytAvg.toFixed(2)}</span></div>
        <div className="bg-amber-50 rounded p-3">AYT Ortalama: <span className="font-bold">{aytAvg.toFixed(2)}</span></div>
        <div className="bg-emerald-50 rounded p-3">En Yüksek TYT: <span className="font-bold">{tytMax.toFixed(2)}</span></div>
        <div className="bg-emerald-50 rounded p-3">En Yüksek AYT: <span className="font-bold">{aytMax.toFixed(2)}</span></div>
        <div className="bg-red-50 rounded p-3">En Düşük TYT: <span className="font-bold">{tytMin.toFixed(2)}</span></div>
        <div className="bg-red-50 rounded p-3">En Düşük AYT: <span className="font-bold">{aytMin.toFixed(2)}</span></div>
      </div>
    </div>
  )
}