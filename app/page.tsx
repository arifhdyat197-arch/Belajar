'use client';

import { useState } from 'react';

export default function Home() {
  const [isPinging, setIsPinging] = useState(false);
  const [pingStatus, setPingStatus] = useState<'idle' | 'success' | 'pinging'>('idle');
  const [pingCount, setPingCount] = useState(0);
  const [lastPingTime, setLastPingTime] = useState<string>('');

  const handlePing = async () => {
    setIsPinging(true);
    setPingStatus('pinging');

    // Simulate ping delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    setPingStatus('success');
    setPingCount(prev => prev + 1);
    setLastPingTime(new Date().toLocaleTimeString('id-ID'));
    setIsPinging(false);

    // Reset to idle after 3 seconds
    setTimeout(() => {
      setPingStatus('idle');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <main className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
            Pingin Sukses
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Monitor status koneksi dengan indikator visual yang indah
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 backdrop-blur-sm bg-opacity-90">
          {/* Status Indicator */}
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="relative">
              {/* Pulse Animation Rings */}
              {pingStatus === 'success' && (
                <>
                  <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75"></div>
                  <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-50" style={{ animationDelay: '0.3s' }}></div>
                </>
              )}
              
              {/* Main Circle */}
              <div className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
                pingStatus === 'success' ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 scale-110' :
                pingStatus === 'pinging' ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 animate-pulse' :
                'bg-gradient-to-br from-gray-300 to-gray-400'
              }`}>
                <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center">
                  <div className={`w-16 h-16 rounded-full transition-all duration-500 ${
                    pingStatus === 'success' ? 'bg-emerald-500' :
                    pingStatus === 'pinging' ? 'bg-yellow-500' :
                    'bg-gray-400'
                  }`}></div>
                </div>
              </div>
            </div>

            {/* Status Text */}
            <div className="mt-6 text-center">
              <p className={`text-2xl font-semibold transition-colors duration-300 ${
                pingStatus === 'success' ? 'text-emerald-600' :
                pingStatus === 'pinging' ? 'text-yellow-600' :
                'text-gray-500'
              }`}>
                {pingStatus === 'success' ? '✓ Sukses!' :
                 pingStatus === 'pinging' ? 'Mengirim ping...' :
                 'Siap untuk ping'}
              </p>
            </div>
          </div>

          {/* Ping Button */}
          <div className="flex justify-center mb-8">
            <button
              onClick={handlePing}
              disabled={isPinging}
              className={`px-8 py-4 rounded-full text-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
                isPinging 
                  ? 'bg-gray-400' 
                  : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {isPinging ? 'Mengirim...' : 'Kirim Ping'}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-200">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">{pingCount}</p>
              <p className="text-sm text-gray-600 mt-1">Total Ping</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900">
                {lastPingTime || '--:--:--'}
              </p>
              <p className="text-sm text-gray-600 mt-1">Ping Terakhir</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-600">
            Dibuat dengan Next.js, React, dan Tailwind CSS
          </p>
        </div>
      </main>
    </div>
  );
}
