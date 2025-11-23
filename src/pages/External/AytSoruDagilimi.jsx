import React, { useState, useMemo } from 'react';
import { Calculator, Dna, Search, BarChart3, FlaskConical, Zap, ChevronDown, ChevronUp, BookOpen } from 'lucide-react';

const DATA = {
  matematik: [
    { konu: "Temel Kavramlar", y2018: 3, y2019: 5, y2020: 7, y2021: 3, y2022: 4, y2023: 6, y2024: 3, y2025: "-" },
    { konu: "Mantık", y2018: 2, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Kümeler", y2018: "-", y2019: 2, y2020: 2, y2021: 1, y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Fonksiyonlar", y2018: 1, y2019: 1, y2020: 2, y2021: "-", y2022: 2, y2023: "-", y2024: "-", y2025: "-" },
    { konu: "Polinomlar", y2018: 1, y2019: 2, y2020: 2, y2021: 1, y2022: 1, y2023: 3, y2024: "-", y2025: "-" },
    { konu: "2. Dereceden Denklemler", y2018: 2, y2019: "-", y2020: 1, y2021: 3, y2022: 2, y2023: 3, y2024: 3, y2025: "-" },
    { konu: "Parabol", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Permütasyon, Kombinasyon, Olasılık", y2018: 3, y2019: 3, y2020: 3, y2021: 2, y2022: 2, y2023: 3, y2024: 2, y2025: "-" },
    { konu: "Trigonometri", y2018: 3, y2019: 3, y2020: 4, y2021: 5, y2022: 4, y2023: 3, y2024: 3, y2025: "-" },
    { konu: "Logaritma", y2018: 2, y2019: 3, y2020: 3, y2021: 1, y2022: 2, y2023: 3, y2024: 1, y2025: "-" },
    { konu: "Diziler", y2018: 1, y2019: 1, y2020: 2, y2021: 1, y2022: 1, y2023: 2, y2024: 1, y2025: "-" },
    { konu: "Limit ve Süreklilik", y2018: 2, y2019: 2, y2020: "-", y2021: 2, y2022: 2, y2023: "-", y2024: 2, y2025: "-" },
    { konu: "Türev", y2018: 3, y2019: 4, y2020: "-", y2021: 4, y2022: 4, y2023: "-", y2024: 3, y2025: "-" },
    { konu: "İntegral", y2018: 3, y2019: 4, y2020: "-", y2021: 4, y2022: 4, y2023: "-", y2024: 4, y2025: "-" },
  ],
  fizik: [
    { konu: "Newton'un Hareket Yasaları", y2018: 1, y2019: "-", y2020: 2, y2021: "-", y2022: 2, y2023: 1, y2024: "-", y2025: "-" },
    { konu: "Çembersel Hareket", y2018: 1, y2019: 1, y2020: 2, y2021: 1, y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Basit Harmonik Hareket", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Modern Fizik", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: "-", y2023: "-", y2024: 1, y2025: "-" },
  ],
  kimya: [
    { konu: "Modern Atom Teorisi", y2018: 1, y2019: 1, y2020: 2, y2021: "-", y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Gazlar", y2018: "-", y2019: 1, y2020: 1, y2021: "-", y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Sıvı Çözeltiler", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 2, y2024: 1, y2025: "-" },
    { konu: "Kimya ve Elektrik", y2018: 1, y2019: 1, y2020: 3, y2021: 1, y2022: 2, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Organik Bileşikler", y2018: 4, y2019: 3, y2020: "-", y2021: 3, y2022: 3, y2023: "-", y2024: 2, y2025: "-" },
  ],
  biyoloji: [
    { konu: "Sinir Sistemi ve Duyu Organları", y2018: 2, y2019: 1, y2020: 2, y2021: 1, y2022: 1, y2023: 3, y2024: 1, y2025: "-" },
    { konu: "Dolaşim Sistemi", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Nükleik Asitler ve Protein Sentezi", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
    { konu: "Canlılık ve Enerji", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1, y2025: "-" },
  ],
};

export default function AytSoruDagilimi() {
  const [activeTab, setActiveTab] = useState('matematik');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const years = ['y2018', 'y2019', 'y2020', 'y2021', 'y2022', 'y2023', 'y2024', 'y2025'];

  const calculateTotal = (row) => years.reduce((acc, year) => acc + (typeof row[year] === 'number' ? row[year] : 0), 0);

  const processedData = useMemo(() => {
    let data = DATA[activeTab].map(row => ({ ...row, toplam: calculateTotal(row) }));
    if (searchTerm) data = data.filter(item => item.konu.toLowerCase().includes(searchTerm.toLowerCase()));
    if (sortConfig.key) {
      data.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'ascending' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'ascending' ? 1 : -1;
        return 0;
      });
    } else {
      data.sort((a,b) => b.toplam - a.toplam);
    }
    return data;
  }, [activeTab, searchTerm, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') direction = 'descending';
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <div className="w-4 h-4" />;
    return sortConfig.direction === 'ascending' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />;
  };

  const tabClass = (tabName) => `flex items-center gap-2 px-6 py-3 font-medium transition-all duration-300 rounded-t-xl ${activeTab === tabName ? 'bg-white text-emerald-700 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] border-t-4 border-emerald-500' : 'bg-emerald-800 text-emerald-100 hover:bg-emerald-700'}`;

  const renderCell = (val) => (val === "-" || val === 0) ? <span className="text-gray-300">-</span> : <span className="font-semibold text-gray-800">{val}</span>;

  const getSubjectIcon = (tab) => {
    switch(tab) {
      case 'matematik': return <Calculator className="w-6 h-6" />;
      case 'fizik': return <Zap className="w-6 h-6" />;
      case 'kimya': return <FlaskConical className="w-6 h-6" />;
      case 'biyoloji': return <Dna className="w-6 h-6" />;
      default: return <BookOpen className="w-6 h-6" />;
    }
  };

  const getSubjectTitle = (tab) => tab.charAt(0).toUpperCase() + tab.slice(1);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <header className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white pb-20 pt-8 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2 opacity-80">
            <BarChart3 className="w-5 h-5" />
            <span className="text-sm font-medium tracking-wider uppercase">YKS / AYT Analiz Sistemi</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Konu Soru Dağılımı</h1>
          <p className="text-emerald-100 max-w-2xl text-lg">2018-2024 AYT sınav soruları ders ve konu bazlı detaylı analiz.</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 -mt-12 relative z-10 pb-20">
        <div className="flex overflow-x-auto gap-1 no-scrollbar pb-0">
          <button onClick={() => setActiveTab('matematik')} className={tabClass('matematik')}><Calculator className="w-4 h-4" /> Matematik</button>
          <button onClick={() => setActiveTab('fizik')} className={tabClass('fizik')}><Zap className="w-4 h-4" /> Fizik</button>
          <button onClick={() => setActiveTab('kimya')} className={tabClass('kimya')}><FlaskConical className="w-4 h-4" /> Kimya</button>
          <button onClick={() => setActiveTab('biyoloji')} className={tabClass('biyoloji')}><Dna className="w-4 h-4" /> Biyoloji</button>
        </div>
        <div className="bg-white rounded-b-xl rounded-tr-xl shadow-xl min-h-[500px] border border-slate-100">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3 text-emerald-800">
              <div className="p-3 bg-emerald-100 rounded-lg">{getSubjectIcon(activeTab)}</div>
              <div>
                <h2 className="text-xl font-bold">{getSubjectTitle(activeTab)} Konu Analizi</h2>
                <span className="text-sm text-slate-500">Toplam {processedData.length} konu listeleniyor</span>
              </div>
            </div>
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input type="text" className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500 transition-all duration-200" placeholder="Konu ara..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 text-sm uppercase tracking-wider border-b border-slate-200">
                  <th className="p-4 font-bold cursor-pointer hover:bg-slate-100 transition-colors group flex items-center gap-1 sticky left-0 bg-slate-50 z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]" onClick={() => requestSort('konu')}>Konu {getSortIcon('konu')}</th>
                  {years.map(year => (<th key={year} className="p-4 font-semibold text-center w-16 text-xs text-emerald-700">{year.replace('y', '')}</th>))}
                  <th className="p-4 font-bold text-center w-24 bg-emerald-50 text-emerald-800 cursor-pointer hover:bg-emerald-100 transition-colors" onClick={() => requestSort('toplam')}>
                    <div className="flex items-center justify-center gap-1">TOPLAM {getSortIcon('toplam')}</div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {processedData.length > 0 ? (
                  processedData.map((row, index) => (
                    <tr key={index} className="hover:bg-emerald-50/50 transition-colors duration-150 group">
                      <td className="p-4 font-medium text-slate-700 sticky left-0 bg-white group-hover:bg-emerald-50/50 transition-colors shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">{row.konu}</td>
                      {years.map(year => (<td key={year} className="p-4 text-center text-sm border-l border-transparent group-hover:border-slate-100">{renderCell(row[year])}</td>))}
                      <td className="p-4 text-center font-bold text-emerald-700 bg-emerald-50/30">{row.toplam}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className="p-12 text-center text-slate-400">Aradığınız kriterlere uygun konu bulunamadı.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-slate-50 text-xs text-slate-500 border-t border-slate-200 flex justify-between items-center rounded-b-xl">
            <span>* "-" işareti o yıl ilgili konudan soru gelmediğini belirtir.</span>
            <span>Veriler 2018-2024 AYT sınavlarını kapsar.</span>
          </div>
        </div>
      </main>
    </div>
  );
}