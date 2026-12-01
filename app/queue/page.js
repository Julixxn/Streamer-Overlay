'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function QueueOverlayContent() {
  const searchParams = useSearchParams();

  const title = searchParams.get('title') || 'Viewer Queue';
  const accent = searchParams.get('accent') || '#a855f7';
  const rawList = searchParams.get('list') || 'Alex#EUW,Mira,Leon99';

  const players = rawList
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  const currentPlayer = players[0] || 'Wartet auf Spieler...';
  const upcoming = players.slice(1, 4);

  return (
    <div className="min-h-screen w-screen bg-transparent p-3 flex items-start justify-start overflow-hidden font-sans">
      <div
        className="w-72 rounded-2xl bg-slate-900/95 text-white border border-white/10 p-3.5 shadow-2xl"
        style={{ borderLeft: `4px solid ${accent}` }}
      >
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-2">
          <span>{title}</span>
          <span>{players.length} in Line</span>
        </div>

        <div className="bg-slate-950/90 border border-white/10 rounded-xl px-3 py-2 mb-2">
          <div
            className="text-[10px] uppercase tracking-wider font-semibold"
            style={{ color: accent }}
          >
            Aktuell dran
          </div>
          <div className="text-sm font-extrabold text-white truncate">
            {currentPlayer}
          </div>
        </div>

        {upcoming.length > 0 && (
          <div className="space-y-1 text-xs text-slate-300">
            {upcoming.map((player, idx) => (
              <div
                key={`${player}-${idx}`}
                className="flex items-center justify-between px-1"
              >
                <span className="truncate">
                  #{idx + 2} {player}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function QueuePage() {
  return (
    <Suspense fallback={null}>
      <QueueOverlayContent />
    </Suspense>
  );
}