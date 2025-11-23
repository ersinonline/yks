export default function ProgressBar({ value, label }){
  const v = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div className="w-full">
      {label && <div className="flex justify-between text-xs mb-1"><span>{label}</span><span>%{v}</span></div>}
      <div className="h-2 bg-slate-200 rounded">
        <div className="h-2 bg-amber-500 rounded" style={{ width: `${v}%` }}></div>
      </div>
    </div>
  )
}