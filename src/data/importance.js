import { TytDist } from './tytDistribution'
import { AytDist } from './aytDistribution'

const groupKeyMapTYT = {
  'Türkçe':'Turkce', 'Matematik':'Matematik', 'Geometri':'Geometri', 'Fizik':'Fizik', 'Kimya':'Kimya',
  'Biyoloji':'Biyoloji', 'Tarih':'Tarih', 'Coğrafya':'Cografya', 'Felsefe':'Felsefe', 'Din K.':'DinKulturu'
}
const groupKeyMapAYT = { 'Matematik':'matematik', 'Fizik':'fizik', 'Kimya':'kimya', 'Biyoloji':'biyoloji' }

function normalize(s){ return s.toLowerCase().replace(/[^a-zçğıöşü0-9 ]/gi,'').trim() }
function findTopic(list, topic){
  const n = normalize(topic)
  return list.find(t=> normalize(t.name)===n || normalize(t.name).includes(n) || n.includes(normalize(t.name)))
}

export function computePercent(group, topic){
  const dist = groupKeyMapTYT[group] ? TytDist[groupKeyMapTYT[group]] : AytDist[groupKeyMapAYT[group]]
  if (!dist) return null
  const found = findTopic(dist, topic)
  if (!found) return null
  const avg = average(found)
  const total = dist.reduce((a,b)=> a + average(b), 0)
  if (total===0) return null
  return Math.round((avg/total)*100)
}

// Ortalama yıllık soru sayısı (yaklaşık) – basit örnek verileri
function average(row){
  const vals = Object.entries(row).filter(([k])=>k.startsWith('y')).map(([,v])=>Number(v)||0)
  const nonZero = vals.filter(v=> v>0)
  if (nonZero.length===0) return 0
  return Math.round((nonZero.reduce((a,b)=>a+b,0) / nonZero.length)*100)/100
}

export function computeAverageCount(groupLabel, topic){
  const dist = groupKeyMapTYT[groupLabel] ? TytDist[groupKeyMapTYT[groupLabel]] : AytDist[groupKeyMapAYT[groupLabel]]
  if (!dist) return null
  const found = findTopic(dist, topic)
  return found ? average(found) : null
}