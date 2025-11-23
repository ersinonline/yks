import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, ChevronUp, ChevronDown, GraduationCap, School, MapPin, Trophy, Calculator } from 'lucide-react';

const rawData = [
  { id: 1, uni: "Koç Üniversitesi", faculty: "Mühendislik Fak.", dept: "Bilgisayar Müh.", lang: "İngilizce", type: "Vakıf", scholarship: "Burslu", rank2025: 113, score2025: 547.69, rank2024: 122, score2024: 550.88 },
  { id: 2, uni: "İstanbul Teknik Üniversitesi", faculty: "Bilgisayar ve Bilişim Fak.", dept: "Bilgisayar Müh.", lang: "İngilizce", type: "Devlet", scholarship: "Ücretsiz", rank2025: 1435, score2025: 533.13, rank2024: 1348, score2024: 536.30 },
  { id: 3, uni: "Boğaziçi Üniversitesi", faculty: "Mühendislik Fak.", dept: "Bilgisayar Müh.", lang: "İngilizce", type: "Devlet", scholarship: "Ücretsiz", rank2025: 1448, score2025: 533.05, rank2024: 1008, score2024: 539.31 },
  { id: 4, uni: "Özyeğin Üniversitesi", faculty: "Mühendislik Fak.", dept: "Bilgisayar Müh.", lang: "İngilizce", type: "Vakıf", scholarship: "Burslu", rank2025: 2615, score2025: 526.43, rank2024: 1734, score2024: 533.51 },
  { id: 5, uni: "Galatasaray Üniversitesi", faculty: "Müh. ve Teknoloji Fak.", dept: "Bilgisayar Müh.", lang: "Fransızca", type: "Devlet", scholarship: "Ücretsiz", rank2025: 7113, score2025: 509.93, rank2024: 4886, score2024: 517.63 },
  // ... kalan verileri kestik
];

export default function UniversiteTablosu() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("Tümü");
  const [filterScholarship, setFilterScholarship] = useState("Tümü");
  const [filterDept, setFilterDept] = useState("Tümü");
  const [sortConfig, setSortConfig] = useState({ key: 'rank2025', direction: 'ascending' });

  const sortedData = useMemo(() => {
    let sortableItems = [...rawData];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] === null) return 1;
        if (b[sortConfig.key] === null) return -1;
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'ascending' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'ascending' ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [sortConfig]);

  const filteredData = sortedData.filter(item => {
    const matchesSearch = item.uni.toLowerCase().includes(searchTerm.toLowerCase()) || item.dept.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "Tümü" || item.type === filterType;
    const matchesScholarship = filterScholarship === "Tümü" || item.scholarship === filterScholarship;
    const matchesDept = filterDept === "Tümü" || item.dept.includes(filterDept);
    return matchesSearch && matchesType && matchesScholarship && matchesDept;
  });

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') direction = 'descending';
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <ArrowUpDown size={14} className="text-gray-400" />;
    if (sortConfig.direction === 'ascending') return <ChevronUp size={14} className="text-blue-600" />;
    return <ChevronDown size={14} className="text-blue-600" />;
  };

  const getScholarshipBadge = (type) => {
    if (type === "Burslu") return <span className="px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">Burslu</span>;
    if (type === "Ücretsiz") return <span className="px-2 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded-full">Devlet (Ücretsiz)</span>;
    if (type?.includes("%50")) return <span className="px-2 py-1 text-xs font-semibold text-orange-700 bg-orange-100 rounded-full">%50 İndirimli</span>;
    if (type === "M.T.O.K.") return <span className="px-2 py-1 text-xs font-semibold text-purple-700 bg-purple-100 rounded-full">M.T.O.K.</span>;
    return <span className="px-2 py-1 text-xs font-semibold text-gray-700 bg-gray-100 rounded-full">{type}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
          <GraduationCap className="text-blue-600" size={32} />
          YKS 2025 İstanbul Verileri
        </h1>
        <p className="text-gray-500">Bilgisayar/Yazılım Müh. yerleştirme istatistikleri</p>
      </div>
      <div className="max-w-7xl mx-auto bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="text" placeholder="Üniversite veya bölüm ara..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white" value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
            <option value="Tümü">Tüm Bölümler</option>
            <option value="Bilgisayar">Bilgisayar Mühendisliği</option>
            <option value="Yazılım">Yazılım Mühendisliği</option>
          </select>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="Tümü">Tüm Üniversite Türleri</option>
            <option value="Devlet">Devlet</option>
            <option value="Vakıf">Vakıf</option>
          </select>
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white" value={filterScholarship} onChange={(e) => setFilterScholarship(e.target.value)}>
            <option value="Tümü">Tüm Burs Tipleri</option>
            <option value="Ücretsiz">Ücretsiz (Devlet)</option>
            <option value="Burslu">Tam Burslu</option>
            <option value="%50 İndirimli">%50 İndirimli</option>
          </select>
        </div>
      </div>
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider border-b border-gray-200">
              <th className="p-4 font-semibold w-1/3">Üniversite / Bölüm</th>
              <th className="p-4 font-semibold text-center">Burs</th>
              <th className="p-4 font-semibold text-right cursor-pointer hover:bg-blue-50 transition-colors group bg-blue-50/50 border-l border-blue-100" onClick={() => requestSort('rank2025')}>
                <div className="flex items-center justify-end gap-1 text-blue-800">
                  <Trophy size={16} className="text-blue-600 mb-1" /> 2025 Sıra {getSortIcon('rank2025')}
                </div>
              </th>
              <th className="p-4 font-semibold text-right cursor-pointer hover:bg-gray-100 transition-colors group border-r border-blue-100 bg-blue-50/50" onClick={() => requestSort('score2025')}>
                <div className="flex items-center justify-end gap-1 text-blue-800">2025 Puan {getSortIcon('score2025')}</div>
              </th>
              <th className="p-4 font-semibold text-right cursor-pointer hover:bg-gray-100 transition-colors group text-gray-500" onClick={() => requestSort('rank2024')}>
                <div className="flex items-center justify-end gap-1">2024 Sıra {getSortIcon('rank2024')}</div>
              </th>
              <th className="p-4 font-semibold text-right cursor-pointer hover:bg-gray-100 transition-colors group text-gray-500" onClick={() => requestSort('score2024')}>
                <div className="flex items-center justify-end gap-1">2024 Puan {getSortIcon('score2024')}</div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredData.map((item) => (
              <tr key={item.id} className="hover:bg-blue-50/30 transition-colors group">
                <td className="p-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-800 text-lg group-hover:text-blue-700 transition-colors">{item.uni}</span>
                    <span className="text-sm text-gray-500">{item.faculty}</span>
                    <div className="flex gap-2 mt-1">
                      <span className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">{item.dept}</span>
                      <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">{item.lang}</span>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-center">{getScholarshipBadge(item.scholarship)}</td>
                <td className="p-4 text-right border-l border-blue-50 bg-blue-50/10">
                  <span className="font-bold text-blue-700 block text-lg">{item.rank2025 ? item.rank2025.toLocaleString('tr-TR') : <span className="text-gray-300">-</span>}</span>
                </td>
                <td className="p-4 text-right border-r border-blue-50 bg-blue-50/10 font-mono text-blue-900 font-medium">{item.score2025 ? item.score2025.toFixed(2) : <span className="text-gray-300">-</span>}</td>
                <td className="p-4 text-right text-gray-500">{item.rank2024 ? item.rank2024.toLocaleString('tr-TR') : '-'}</td>
                <td className="p-4 text-right text-gray-400 font-mono text-sm">{item.score2024 ? item.score2024.toFixed(2) : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}