'use client';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';

function DonationGoalOverlayContent() {
  const searchParams = useSearchParams();
  
  const [current, setCurrent] = useState(Number(searchParams.get('current')) || 0);
  const [target, setTarget] = useState(Number(searchParams.get('target')) || 100);
  const [donor, setDonor] = useState(searchParams.get('donor') || 'Keine Spenden bisher');
  const [currency] = useState(searchParams.get('currency') || '€');

  useEffect(() => {
    const interval = setInterval(() => {
      const saved = localStorage.getItem('donationGoalData');
      if (saved) {
        try {
          const data = JSON.parse(saved);
          setCurrent(data.current);
          setTarget(data.target);
          setDonor(data.donor);
        } catch (e) {}
      }
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const percentage = target > 0 ? Math.min(Math.round((current / target) * 100), 100) : 0;

  return (
    <div className="w-screen h-screen bg-transparent flex items-start justify-start p-8">
      <div className="bg-slate-900/90 backdrop-blur-md text-white p-5 rounded-2xl shadow-2xl w-80 border border-white/10">
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs uppercase tracking-wider font-bold text-indigo-400">Spendenziel</span>
          <span className="text-xs font-semibold text-slate-300">{percentage}%</span>
        </div>

        <div className="flex justify-between items-baseline mb-2">
          <span className="text-2xl font-black text-white">{current}{currency}</span>
          <span className="text-sm text-slate-400">von {target}{currency}</span>
        </div>

        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden mb-3 p-0.5">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_12px_rgba(16,185,129,0.5)]"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        {donor && (
          <div className="text-[11px] text-slate-400 truncate bg-slate-950/50 px-3 py-1.5 rounded-lg border border-white/5">
            🎁 <span className="text-white font-medium">{donor}</span>
          </div>
        )}

      </div>
    </div>
  );
}

export default function DonationGoalOverlay() {
  return (
    <Suspense fallback={<div className="bg-transparent"></div>}>
      <DonationGoalOverlayContent />
    </Suspense>
  );
}