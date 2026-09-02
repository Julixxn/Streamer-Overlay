'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { useTwitchAlerts, buildTestAlert } from '@/lib/useTwitchAlerts';

const fontStyles = {
  rajdhani: 'font-["Rajdhani",sans-serif]',
  orbitron: 'font-["Orbitron",sans-serif]',
  montserrat: 'font-["Montserrat",sans-serif]',
  sans: 'font-sans',
};

const boxStyles = {
  pill: 'rounded-3xl px-8 py-5',
  square: 'rounded-lg border border-white/10 px-8 py-5',
  minimal: 'bg-transparent px-2 py-2',
};

const ICONS = {
  sub: '🎉',
  resub: '🎉',
  subgift: '🎁',
  submysterygift: '🎁',
  raid: '🚀',
};

function alertHeadline(alert) {
  switch (alert.type) {
    case 'sub':
      return `${alert.username} ist jetzt Sub!`;
    case 'resub':
      return `${alert.username} ist seit ${alert.months} Monaten dabei!`;
    case 'subgift':
      return `${alert.username} hat ${alert.recipient} einen Sub geschenkt!`;
    case 'submysterygift':
      return `${alert.username} hat ${alert.count} Subs verschenkt!`;
    case 'raid':
      return `${alert.username} raidet mit ${alert.viewers} Zuschauern!`;
    default:
      return '';
  }
}

function alertSubline(alert) {
  if (alert.type === 'sub' || alert.type === 'resub') return alert.tier;
  if (alert.type === 'subgift' || alert.type === 'submysterygift') return alert.tier;
  return '';
}

function AlertsContent() {
  const searchParams = useSearchParams();

  const channel = searchParams.get('channel') || '';
  const bgColor = searchParams.get('bg') || '#4c1d95cc';
  const textColor = searchParams.get('color') || '#ffffff';
  const accentColor = searchParams.get('accent') || '#fbbf24';
  const font = searchParams.get('font') || 'rajdhani';
  const style = searchParams.get('style') || 'pill';
  const duration = (parseInt(searchParams.get('duration'), 10) || 6) * 1000;
  const showSubs = searchParams.get('subs') !== 'false';
  const showGifts = searchParams.get('gifts') !== 'false';
  const showRaids = searchParams.get('raids') !== 'false';
  const minRaidViewers = parseInt(searchParams.get('minRaid'), 10) || 0;
  const testMode = searchParams.get('test') === 'true';

  const { alert: liveAlert } = useTwitchAlerts(channel, {
    displayMs: duration,
    showSubs,
    showGifts,
    showRaids,
    minRaidViewers,
  });

  const [testAlert, setTestAlert] = useState(null);

  useEffect(() => {
    if (!testMode) return;
    setTestAlert({ ...buildTestAlert('sub'), id: 'test' });
    const timer = setTimeout(() => setTestAlert(null), duration);
    return () => clearTimeout(timer);
  }, [testMode, duration]);

  const alert = testAlert || liveAlert;

  return (
    <div className="w-screen h-screen bg-transparent flex items-center justify-center">
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Orbitron:wght@700&family=Rajdhani:wght@700&display=swap"
        rel="stylesheet"
      />

      {alert && (
        <div
          key={alert.id}
          className={`animate-[chatFadeIn_0.4s_ease-out] flex items-center gap-4 shadow-2xl text-center ${
            fontStyles[font] || fontStyles.rajdhani
          } ${boxStyles[style] || boxStyles.pill}`}
          style={{
            backgroundColor: style === 'minimal' ? 'transparent' : bgColor,
            color: textColor,
          }}
        >
          <span className="text-4xl shrink-0">{ICONS[alert.type]}</span>
          <div className="flex flex-col items-start">
            <span className="text-lg font-extrabold uppercase tracking-wide">{alertHeadline(alert)}</span>
            {alertSubline(alert) && (
              <span className="text-sm font-bold" style={{ color: accentColor }}>
                {alertSubline(alert)}
              </span>
            )}
            {alert.message && <span className="text-xs opacity-80 mt-0.5">{alert.message}</span>}
          </div>
        </div>
      )}
    </div>
  );
}

export default function AlertsPage() {
  return (
    <Suspense fallback={<div className="bg-transparent"></div>}>
      <AlertsContent />
    </Suspense>
  );
}
