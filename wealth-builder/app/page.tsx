"use client"

import { useState } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('strategi')

  const strategies = [
    {
      title: "Investasi Saham & Crypto",
      description: "Pelajari pasar modal dan cryptocurrency. Mulai dengan investasi kecil dan konsisten.",
      tips: ["Diversifikasi portofolio", "Investasi jangka panjang", "Pelajari analisis fundamental"]
    },
    {
      title: "Bangun Bisnis Online",
      description: "E-commerce, dropshipping, atau jasa digital memiliki modal awal yang rendah.",
      tips: ["Identifikasi niche market", "Gunakan social media marketing", "Fokus pada customer service"]
    },
    {
      title: "Freelancing & Skill Monetization",
      description: "Jual keahlian Anda di platform freelance atau langsung ke klien.",
      tips: ["Kuasai skill yang high-demand", "Bangun portfolio kuat", "Network dengan profesional"]
    },
    {
      title: "Passive Income Streams",
      description: "Buat sumber pendapatan pasif melalui konten, affiliate, atau properti.",
      tips: ["YouTube atau blog monetization", "Affiliate marketing", "Sewa properti atau kos-kosan"]
    }
  ]

  const mindsetTips = [
    {
      icon: "💡",
      title: "Mindset Pembelajar",
      description: "Investasi terbesar adalah pada diri sendiri. Terus belajar dan upgrade skill."
    },
    {
      icon: "⏰",
      title: "Manajemen Waktu",
      description: "Waktu adalah aset paling berharga. Gunakan dengan produktif dan efisien."
    },
    {
      icon: "💰",
      title: "Financial Literacy",
      description: "Pahami cara mengelola uang: budgeting, saving, investing, dan compound interest."
    },
    {
      icon: "🎯",
      title: "Goal Setting",
      description: "Tetapkan target finansial yang jelas dan buat rencana konkret untuk mencapainya."
    },
    {
      icon: "🚀",
      title: "Take Calculated Risks",
      description: "Jangan takut mengambil risiko, tapi pastikan sudah diperhitungkan dengan matang."
    },
    {
      icon: "🤝",
      title: "Network & Mentorship",
      description: "Bergaul dengan orang-orang sukses dan cari mentor yang bisa membimbing Anda."
    }
  ]

  const actionSteps = [
    "Mulai dengan emergency fund 3-6 bulan pengeluaran",
    "Alokasikan minimal 20% income untuk investasi",
    "Tingkatkan income dengan side hustle atau skill baru",
    "Kurangi lifestyle inflation - hidup di bawah kemampuan",
    "Belajar tentang investasi dan financial planning",
    "Set target finansial jangka pendek, menengah, dan panjang",
    "Track pengeluaran dan buat budget bulanan",
    "Hindari hutang konsumtif, fokus pada aset produktif"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
              💎 Jalan Menuju Kaya di Usia Muda
            </h1>
            <p className="text-xl md:text-2xl text-blue-200 mb-8 max-w-3xl mx-auto">
              Panduan lengkap strategi, mindset, dan action plan untuk mencapai kebebasan finansial
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-lg px-6 py-3 text-white">
                <div className="text-3xl font-bold">7+</div>
                <div className="text-sm">Strategi Terbukti</div>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-lg px-6 py-3 text-white">
                <div className="text-3xl font-bold">6</div>
                <div className="text-sm">Mindset Kunci</div>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-lg px-6 py-3 text-white">
                <div className="text-3xl font-bold">8</div>
                <div className="text-sm">Action Steps</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('strategi')}
            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'strategi'
                ? 'bg-white text-purple-900 shadow-lg scale-105'
                : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
            }`}
          >
            📈 Strategi Keuangan
          </button>
          <button
            onClick={() => setActiveTab('mindset')}
            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'mindset'
                ? 'bg-white text-purple-900 shadow-lg scale-105'
                : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
            }`}
          >
            🧠 Mindset & Skill
          </button>
          <button
            onClick={() => setActiveTab('action')}
            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === 'action'
                ? 'bg-white text-purple-900 shadow-lg scale-105'
                : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
            }`}
          >
            ✅ Action Plan
          </button>
        </div>

        {/* Strategi Keuangan Tab */}
        {activeTab === 'strategi' && (
          <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
            {strategies.map((strategy, index) => (
              <div
                key={index}
                className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-300 hover:scale-105 border border-white border-opacity-20"
              >
                <h3 className="text-2xl font-bold text-white mb-4">{strategy.title}</h3>
                <p className="text-blue-100 mb-6">{strategy.description}</p>
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-yellow-300 mb-2">Tips Praktis:</div>
                  {strategy.tips.map((tip, tipIndex) => (
                    <div key={tipIndex} className="flex items-start gap-2">
                      <span className="text-green-400 mt-1">✓</span>
                      <span className="text-blue-100 text-sm">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mindset & Skill Tab */}
        {activeTab === 'mindset' && (
          <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
            {mindsetTips.map((tip, index) => (
              <div
                key={index}
                className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 hover:bg-opacity-20 transition-all duration-300 hover:scale-105 border border-white border-opacity-20 text-center"
              >
                <div className="text-5xl mb-4">{tip.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{tip.title}</h3>
                <p className="text-blue-100 text-sm">{tip.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Action Plan Tab */}
        {activeTab === 'action' && (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 border border-white border-opacity-20">
              <h2 className="text-3xl font-bold text-white mb-8 text-center">
                🎯 Langkah-Langkah Konkret
              </h2>
              <div className="space-y-4">
                {actionSteps.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 bg-white bg-opacity-10 rounded-xl p-4 hover:bg-opacity-20 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center font-bold text-white">
                      {index + 1}
                    </div>
                    <p className="text-white text-lg flex-1 pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Motivational Quote */}
            <div className="mt-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 text-center">
              <p className="text-2xl font-bold text-gray-900 mb-2">
                "Kekayaan bukan tentang berapa banyak yang Anda hasilkan,
              </p>
              <p className="text-2xl font-bold text-gray-900">
                tapi berapa banyak yang Anda simpan dan investasikan."
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mt-12">
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white border-opacity-20">
          <h3 className="text-2xl font-bold text-white mb-4">🚀 Mulai Perjalanan Anda Hari Ini!</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Ingat: Tidak ada jalan pintas menuju kekayaan yang berkelanjutan. 
            Konsistensi, disiplin, dan pembelajaran terus-menerus adalah kunci sukses.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-200">
            <span>💪 Kerja Keras</span>
            <span>•</span>
            <span>🧠 Kerja Cerdas</span>
            <span>•</span>
            <span>📚 Terus Belajar</span>
            <span>•</span>
            <span>💰 Investasi Bijak</span>
          </div>
        </div>
      </div>
    </div>
  )
}
