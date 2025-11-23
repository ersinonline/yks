import React, { useState } from 'react';
import { BookOpen, Calculator, Beaker, Zap, Dna, Globe, Landmark, ScrollText, BarChart3, Moon } from 'lucide-react';

const QuestionAnalysis = () => {
  const [activeTab, setActiveTab] = useState('Turkce');
  const data = {
    Turkce: { title: 'Türkçe', icon: <BookOpen className="w-5 h-5" />, headerColor: 'bg-purple-600', topics: [
      { name: "Sözcükte Anlam", y2018: 3, y2019: 3, y2020: 3, y2021: 3, y2022: 3, y2023: 3, y2024: 3 },
      { name: "Cümlede Anlam", y2018: 7, y2019: 3, y2020: 6, y2021: 4, y2022: 4, y2023: 4, y2024: 4 },
      { name: "Paragrafta Anlam", y2018: 20, y2019: 22, y2020: 22, y2021: 25, y2022: 26, y2023: 26, y2024: 26 },
      { name: "Ses Bilgisi", y2018: 3, y2019: 1, y2020: 0, y2021: 1, y2022: 0, y2023: 1, y2024: 0 },
      { name: "Yazım Kuralları", y2018: 2, y2019: 2, y2020: 2, y2021: 2, y2022: 2, y2023: 2, y2024: 2 },
      { name: "Noktalama İşaretleri", y2018: 1, y2019: 2, y2020: 2, y2021: 2, y2022: 2, y2023: 2, y2024: 2 },
      { name: "Sözcük Türleri (İsim/Fiil)", y2018: 1, y2019: 3, y2020: 2, y2021: 1, y2022: 1, y2023: 0, y2024: 1 },
      { name: "Cümlenin Öğeleri", y2018: 1, y2019: 2, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Anlatım Bozukluğu", y2018: 1, y2019: 0, y2020: 0, y2021: 0, y2022: 0, y2023: 0, y2024: 0 },
      { name: "Dil Bilgisi (Karma)", y2018: 1, y2019: 2, y2020: 2, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
    ]},
    Matematik: { title: 'Matematik', icon: <Calculator className="w-5 h-5" />, headerColor: 'bg-blue-600', topics: [
      { name: "Sayı Kümeleri / Temel Kavramlar", y2018: 4, y2019: 4, y2020: 3, y2021: 3, y2022: 4, y2023: 5, y2024: 6 },
      { name: "Rasyonel Sayılar", y2018: 1, y2019: 1, y2020: 2, y2021: 2, y2022: 2, y2023: 1, y2024: 1 },
      { name: "Bölünebilme Kuralları", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 2 },
      { name: "Üslü ve Köklü Sayılar", y2018: 2, y2019: 2, y2020: 3, y2021: 3, y2022: 2, y2023: 2, y2024: 2 },
      { name: "Birinci Dereceden Denklemler", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 2, y2023: 2, y2024: 2 },
      { name: "Problemler", y2018: 11, y2019: 12, y2020: 13, y2021: 13, y2022: 13, y2023: 13, y2024: 11 },
      { name: "Mantık", y2018: 0, y2019: 0, y2020: 0, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Kümeler ve Kartezyen", y2018: 2, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Fonksiyonlar", y2018: 1, y2019: 2, y2020: 2, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Polinomlar / 2. Der. Denk.", y2018: 1, y2019: 0, y2020: 0, y2021: 1, y2022: 0, y2023: 0, y2024: 0 },
      { name: "Sayma ve Olasılık", y2018: 2, y2019: 2, y2020: 2, y2021: 2, y2022: 2, y2023: 2, y2024: 2 },
      { name: "Veri (İstatistik)", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "— GEOMETRİ (10) —", y2018: 0, y2019: 0, y2020: 0, y2021: 0, y2022: 0, y2023: 0, y2024: 0, isSeparator: true },
      { name: "Üçgenler", y2018: 3, y2019: 3, y2020: 4, y2021: 3, y2022: 3, y2023: 3, y2024: 3 },
      { name: "Çokgenler ve Dörtgenler", y2018: 4, y2019: 5, y2020: 5, y2021: 5, y2022: 5, y2023: 5, y2024: 5 },
      { name: "Katı Cisimler", y2018: 2, y2019: 2, y2020: 2, y2021: 2, y2022: 2, y2023: 2, y2024: 2 },
      { name: "Çember ve Daire", y2018: 4, y2019: 3, y2020: 0, y2021: 0, y2022: 0, y2023: 0, y2024: 0 },
    ]},
    Fizik: { title: 'Fizik', icon: <Zap className="w-5 h-5" />, headerColor: 'bg-yellow-600', topics: [
      { name: "Fizik Bilimine Giriş", y2018: 1, y2019: 0, y2020: 1, y2021: 0, y2022: 0, y2023: 0, y2024: 0 },
      { name: "Madde ve Özellikleri", y2018: 0, y2019: 1, y2020: 0, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Hareket ve Kuvvet", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "İş, Güç ve Enerji", y2018: 0, y2019: 1, y2020: 0, y2021: 0, y2022: 0, y2023: 0, y2024: 0 },
      { name: "Isı, Sıcaklık ve Genleşme", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Elektrik ve Manyetizma", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Basınç ve Kaldırma K.", y2018: 1, y2019: 0, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Dalgalar", y2018: 0, y2019: 0, y2020: 1, y2021: 1, y2022: 1, y2023: 0, y2024: 1 },
      { name: "Optik", y2018: 2, y2019: 2, y2020: 1, y2021: 1, y2022: 1, y2023: 2, y2024: 1 },
    ]},
    Kimya: { title: 'Kimya', icon: <Beaker className="w-5 h-5" />, headerColor: 'bg-pink-600', topics: [
      { name: "Kimya Bilimi", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 0, y2023: 1, y2024: 1 },
      { name: "Atom ve Periyodik Sistem", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Kimyasal Türler Arası Etk.", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Maddenin Halleri", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Kimyasal Hesaplamalar", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Karışımlar", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Asitler, Bazlar ve Tuzlar", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Kimya Her Yerde", y2018: 0, y2019: 0, y2020: 0, y2021: 0, y2022: 1, y2023: 0, y2024: 0 },
    ]},
    Biyoloji: { title: 'Biyoloji', icon: <Dna className="w-5 h-5" />, headerColor: 'bg-green-600', topics: [
      { name: "Canlıların Ortak Özellikleri", y2018: 1, y2019: 1, y2020: 1, y2021: 0, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Hücre ve Organeller", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Canlıların Sınıflandırılması", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Hücre Bölünmeleri / Üreme", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Kalıtım", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Ekosistem Ekolojisi", y2018: 1, y2019: 1, y2020: 1, y2021: 2, y2022: 1, y2023: 1, y2024: 1 },
    ]},
    Tarih: { title: 'Tarih', icon: <ScrollText className="w-5 h-5" />, headerColor: 'bg-orange-600', topics: [
      { name: "Tarih ve Zaman / İlk Çağ", y2018: 1, y2019: 1, y2020: 1, y2021: 0, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Türk İslam Devletleri", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Osmanlı Devleti", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Milli Mücadele", y2018: 1, y2019: 1, y2020: 1, y2021: 2, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Atatürk İlkeleri ve İnkılapları", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
    ]},
    Cografya: { title: 'Coğrafya', icon: <Globe className="w-5 h-5" />, headerColor: 'bg-cyan-600', topics: [
      { name: "Doğa ve İnsan", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 0, y2023: 1, y2024: 0 },
      { name: "Dünyanın Şekli ve Hareketleri", y2018: 0, y2019: 0, y2020: 0, y2021: 1, y2022: 0, y2023: 0, y2024: 0 },
      { name: "Harita Bilgisi", y2018: 1, y2019: 1, y2020: 1, y2021: 0, y2022: 1, y2023: 1, y2024: 0 },
      { name: "Atmosfer ve İklim", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Nüfus ve Yerleşme", y2018: 1, y2019: 2, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Bölgeler ve Ülkeler", y2018: 0, y2019: 0, y2020: 1, y2021: 0, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Afetler / Çevre ve Toplum", y2018: 1, y2019: 0, y2020: 0, y2021: 1, y2022: 1, y2023: 0, y2024: 1 },
      { name: "Bitki Örtüsü", y2018: 0, y2019: 0, y2020: 0, y2021: 0, y2022: 0, y2023: 0, y2024: 1 },
    ]},
    Felsefe: { title: 'Felsefe', icon: <Landmark className="w-5 h-5" />, headerColor: 'bg-indigo-600', topics: [
      { name: "Felsefeyi Tanıma", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 0, y2024: 1 },
      { name: "Bilgi Felsefesi", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Varlık Felsefesi", y2018: 1, y2019: 1, y2020: 1, y2021: 0, y2022: 0, y2023: 1, y2024: 1 },
      { name: "Ahlak Felsefesi", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Din Felsefesi", y2018: 1, y2019: 1, y2020: 0, y2021: 0, y2022: 1, y2023: 1, y2024: 0 },
      { name: "Siyaset Felsefesi", y2018: 0, y2019: 0, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Sanat Felsefesi", y2018: 0, y2019: 0, y2020: 0, y2021: 1, y2022: 0, y2023: 0, y2024: 0 },
    ]},
    DinKulturu: { title: 'Din K.', icon: <Moon className="w-5 h-5" />, headerColor: 'bg-teal-600', topics: [
      { name: "Bilgi ve İnanç", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Din ve İslam", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "İslam ve İbadet", y2018: 1, y2019: 1, y2020: 0, y2021: 1, y2022: 0, y2023: 1, y2024: 0 },
      { name: "Gençlik ve Değerler", y2018: 0, y2019: 0, y2020: 1, y2021: 0, y2022: 1, y2023: 0, y2024: 1 },
      { name: "Allah İnsan İlişkisi", y2018: 1, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 1, y2024: 1 },
      { name: "Hz. Muhammed ve Gençlik", y2018: 0, y2019: 1, y2020: 1, y2021: 1, y2022: 1, y2023: 0, y2024: 1 },
      { name: "Din ve Hayat / Sosyal", y2018: 1, y2019: 0, y2020: 0, y2021: 0, y2022: 0, y2023: 1, y2024: 0 },
    ]}
  };

  const calculateTotal = (topics, yearKey) => topics.reduce((acc, curr) => acc + (curr[yearKey] || 0), 0);

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans text-sm md:text-base">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-indigo-500">
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-8 h-8 text-indigo-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">TYT Soru Dağılım Analizi (2018-2024)</h1>
              <p className="text-gray-500">Derslere ve yıllara göre çıkmış soru dağılımları</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-2 overflow-x-auto">
          <div className="flex space-x-2 min-w-max">
            {Object.keys(data).map((key) => (
              <button key={key} onClick={() => setActiveTab(key)} className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all duration-200 ${activeTab === key ? `${data[key].headerColor} text-white shadow-md` : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
                {data[key].icon}
                <span className="font-semibold">{data[key].title}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className={`${data[activeTab].headerColor} p-4 flex justify-between items-center`}>
            <h2 className="text-xl font-bold text-white flex items-center">
              {data[activeTab].icon}
              <span className="ml-2">{data[activeTab].title} Konu Dağılımı</span>
            </h2>
            <span className="text-white/80 text-sm bg-white/10 px-3 py-1 rounded-full">
              {data[activeTab].topics.length} Konu Başlığı
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase text-xs tracking-wider">
                  <th className="p-4 font-bold w-1/3 sticky left-0 bg-gray-50 z-10 shadow-sm">Konu Adı</th>
                  <th className="p-3 text-center">2018</th>
                  <th className="p-3 text-center">2019</th>
                  <th className="p-3 text-center">2020</th>
                  <th className="p-3 text-center">2021</th>
                  <th className="p-3 text-center">2022</th>
                  <th className="p-3 text-center">2023</th>
                  <th className="p-3 text-center border-l border-gray-200 bg-indigo-50 text-indigo-700">2024</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data[activeTab].topics.map((topic, index) => (
                  <tr key={index} className={topic.isSeparator ? 'bg-gray-100' : 'hover:bg-gray-50 transition-colors'}>
                    <td className={`p-4 font-medium sticky left-0 z-10 border-r border-gray-100 ${topic.isSeparator ? 'bg-gray-100 text-center text-gray-500' : 'bg-white text-gray-800'}`} colSpan={topic.isSeparator ? 8 : 1}>
                      {topic.name}
                    </td>
                    {!topic.isSeparator && (
                      <>
                        {['y2018','y2019','y2020','y2021','y2022','y2023','y2024'].map(k => (
                          <td key={k} className={`p-3 text-center border-r border-gray-50`}>{topic[k] === 0 ? '-' : topic[k]}</td>
                        ))}
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-100 font-bold text-gray-700">
                  <td className="p-4 sticky left-0 bg-gray-100 z-10">TOPLAM SORU</td>
                  {['y2018','y2019','y2020','y2021','y2022','y2023','y2024'].map(k => (
                    <td key={k} className="p-3 text-center">{calculateTotal(data[activeTab].topics, k)}</td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionAnalysis;