export default function StatCard({ title, value, subtitle }){
  return (
    <div className="bg-white rounded-xl p-4 shadow border">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="text-3xl font-bold">{value}</div>
      {subtitle && <div className="text-xs text-slate-400 mt-1">{subtitle}</div>}
    </div>
  )
}