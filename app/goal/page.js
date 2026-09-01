'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function GoalContent() {
  const searchParams = useSearchParams();

  const title = searchParams.get('title') || 'Follower Goal';
  const current = parseInt(searchParams.get('current')) || 0;
  const target = parseInt(searchParams.get('target')) || 100;
  const barColor = searchParams.get('barColor') || '#9146ff';
  const bgColor = searchParams.get('bg') || '#1f1f23';
  const textColor = searchParams.get('color') || '#ffffff';
  const font = searchParams.get('font') || 'rajdhani';

  // Berechnung des Fortschritts in Prozent (maximal 100%)
  const percentage = Math.min(Math.max(Math.round((current / target) * 100), 0), 100);

  const fontStyles = {
    rajdhani: 'font-["Rajdhani",sans-serif]',
    orbitron: 'font-["Orbitron",sans-serif]',
    montserrat: 'font-["Montserrat",sans-serif]',
    sans: 'font-sans'
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Orbitron:wght@700&family=Rajdhani:wght@700&display=swap"
        rel="stylesheet"
      />

      <div className="w-screen h-screen bg-transparent flex items-start justify-start p-6">
        <div
          className={`w-96 rounded-2xl p-4 shadow-2xl relative overflow-hidden ${
            fontStyles[font] || fontStyles.rajdhani
          }`}
          style={{ backgroundColor: bgColor, color: textColor }}
        >
          {/* Titel & Zahlenwert */}
          <div className="flex justify-between items-center mb-2 font-bold tracking-wider text-base uppercase">
            <span>{title}</span>
            <span>
              {current} / {target}
            </span>
          </div>

          {/* Balken Hintergrund */}
          <div className="w-full bg-black/40 rounded-full h-5 p-1 relative overflow-hidden">
            {/* Ladebalken Animation */}
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out shadow-lg"
              style={{
                width: `${percentage}%`,
                backgroundColor: barColor
              }}
            />
          </div>

          {/* Prozentanzeige */}
          <div className="text-right text-xs mt-1 font-semibold opacity-80">
            {percentage}%
          </div>
        </div>
      </div>
    </>
  );
}

export default function GoalPage() {
  return (
    <Suspense fallback={<div className="bg-transparent"></div>}>
      <GoalContent />
    </Suspense>
  );
}