'use client';

import { useState, useEffect } from 'react';
import { useTwitchChat } from '@/lib/useTwitchChat';
import { useTwitchAlerts, buildTestAlert } from '@/lib/useTwitchAlerts';

// SVG Icons für die Preview
const Icons = {
  twitch: (
    <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
      <path d="M11.571 4.714h1.715v5.143H11.571zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/>
    </svg>
  ),
  tiktok: (
    <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.56-1.28 1.56-1.2 2.54.05.97.64 1.84 1.52 2.25.92.44 2.05.35 2.87-.23.75-.52 1.19-1.39 1.22-2.31.02-4.99.01-9.97.01-14.96z"/>
    </svg>
  ),
  youtube: (
    <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  insta: (
    <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
};

export default function Home() {
  const [activeTab, setActiveTab] = useState('social');

  // Social Overlay States
  const [twitch, setTwitch] = useState('');
  const [tiktok, setTiktok] = useState('');
  const [youtube, setYoutube] = useState('');
  const [insta, setInsta] = useState('');
  const [bgColor, setBgColor] = useState('#9146ff');
  const [textColor, setTextColor] = useState('#ffffff');
  const [speed, setSpeed] = useState(5);
  const [font, setFont] = useState('rajdhani');
  const [style, setStyle] = useState('pill');
  const [animation, setAnimation] = useState('fade');

  // Goal Bar States
  const [goalTitle, setGoalTitle] = useState('Follower Goal');
  const [goalCurrent, setGoalCurrent] = useState(250);
  const [goalTarget, setGoalTarget] = useState(500);
  const [goalBarColor, setGoalBarColor] = useState('#9146ff');
  const [goalBgColor, setGoalBgColor] = useState('#1f1f23');
  const [goalTextColor, setGoalTextColor] = useState('#ffffff');
  const [goalFont, setGoalFont] = useState('rajdhani');
  const [goalStyle, setGoalStyle] = useState('pill');

  // Donation Goal States (Steuerung & Overlay Sync)
  const [donationCurrent, setDonationCurrent] = useState(0);
  const [donationTarget, setDonationTarget] = useState(100);
  const [donationDonor, setDonationDonor] = useState('Keine Spenden bisher');
  const [donationCurrency, setDonationCurrency] = useState('€');

  // Chat Box States
  const [chatChannel, setChatChannel] = useState('');
  const [chatBg, setChatBg] = useState('#0f172a');
  const [chatTextColor, setChatTextColor] = useState('#ffffff');
  const [chatFont, setChatFont] = useState('rajdhani');
  const [chatStyle, setChatStyle] = useState('pill');
  const [chatMax, setChatMax] = useState(8);
  const [chatUserColors, setChatUserColors] = useState(true);
  const [chatHideCommands, setChatHideCommands] = useState(true);

  // Alert Box States
  const [alertsChannel, setAlertsChannel] = useState('');
  const [alertsBg, setAlertsBg] = useState('#4c1d95');
  const [alertsTextColor, setAlertsTextColor] = useState('#ffffff');
  const [alertsAccentColor, setAlertsAccentColor] = useState('#fbbf24');
  const [alertsFont, setAlertsFont] = useState('rajdhani');
  const [alertsStyle, setAlertsStyle] = useState('pill');
  const [alertsDuration, setAlertsDuration] = useState(6);
  const [alertsShowSubs, setAlertsShowSubs] = useState(true);
  const [alertsShowGifts, setAlertsShowGifts] = useState(true);
  const [alertsShowRaids, setAlertsShowRaids] = useState(true);
  const [alertsMinRaid, setAlertsMinRaid] = useState(0);
  const [testAlert, setTestAlert] = useState(null);

  const [copied, setCopied] = useState(false);
  const [panelLinkCopied, setPanelLinkCopied] = useState(false);

  // Preview State für Social Rotation
  const [previewIndex, setPreviewIndex] = useState(0);
  const [previewActive, setPreviewActive] = useState(true);

  // Jeder Streamer bekommt eine eigene ID + geheimen Schlüssel — kein Login,
  // stattdessen ein privater Link (wie bei Notion/Google Docs Freigabe-Links),
  // damit mehrere Streamer sich nicht gegenseitig die Donation-Daten überschreiben.
  const [streamerAuth, setStreamerAuth] = useState(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    const keyParam = url.searchParams.get('key');

    if (keyParam && keyParam.includes('.')) {
      const [id, secret] = keyParam.split('.');
      const auth = { id, secret };
      localStorage.setItem('streamerAuth', JSON.stringify(auth));
      setStreamerAuth(auth);
      window.history.replaceState({}, '', window.location.pathname);
      return;
    }

    const saved = localStorage.getItem('streamerAuth');
    if (saved) {
      try {
        setStreamerAuth(JSON.parse(saved));
        return;
      } catch {
        // ungültige Daten, neu erzeugen
      }
    }

    const auth = { id: crypto.randomUUID(), secret: crypto.randomUUID() };
    localStorage.setItem('streamerAuth', JSON.stringify(auth));
    setStreamerAuth(auth);
  }, []);

  const panelLink = streamerAuth
    ? `${typeof window !== 'undefined' ? window.location.origin : ''}/?key=${streamerAuth.id}.${streamerAuth.secret}`
    : '';

  const handleCopyPanelLink = () => {
    navigator.clipboard.writeText(panelLink);
    setPanelLinkCopied(true);
    setTimeout(() => setPanelLinkCopied(false), 2000);
  };

  // Lädt den echten Serverstand, sobald die Identität feststeht — sonst würde das
  // Panel beim ersten Öffnen (z.B. auf einem anderen Gerät) seine lokalen
  // Default-Werte über den bereits vorhandenen Spendenstand schreiben.
  const [donationLoaded, setDonationLoaded] = useState(false);

  useEffect(() => {
    if (!streamerAuth) return;

    fetch(`/api/donation?id=${encodeURIComponent(streamerAuth.id)}&once=true`)
      .then((res) => res.json())
      .then((data) => {
        if (typeof data.current === 'number') setDonationCurrent(data.current);
        if (typeof data.target === 'number') setDonationTarget(data.target);
        if (typeof data.donor === 'string') setDonationDonor(data.donor);
        if (typeof data.currency === 'string') setDonationCurrency(data.currency);
      })
      .catch(() => {})
      .finally(() => setDonationLoaded(true));
  }, [streamerAuth]);

  // Synchronisiere Donation-Daten live über Server-Sent Events mit dem OBS-Overlay
  useEffect(() => {
    if (activeTab !== 'donation' || !streamerAuth || !donationLoaded) return;

    fetch('/api/donation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: streamerAuth.id,
        secret: streamerAuth.secret,
        current: donationCurrent,
        target: donationTarget,
        donor: donationDonor,
        currency: donationCurrency,
      }),
    }).catch(() => {});
  }, [donationCurrent, donationTarget, donationDonor, donationCurrency, activeTab, streamerAuth]);

  // Live-Vorschau des Twitch-Chats (echte Verbindung, nur wenn ein Kanal eingetragen ist)
  const { messages: chatPreviewMessages } = useTwitchChat(
    activeTab === 'chat' ? chatChannel : '',
    { maxMessages: chatMax, hideCommands: chatHideCommands }
  );

  // Live-Vorschau der Sub/Raid-Alerts (echte Verbindung, nur wenn ein Kanal eingetragen ist)
  const { alert: liveAlertPreview } = useTwitchAlerts(
    activeTab === 'alerts' ? alertsChannel : '',
    {
      displayMs: alertsDuration * 1000,
      showSubs: alertsShowSubs,
      showGifts: alertsShowGifts,
      showRaids: alertsShowRaids,
      minRaidViewers: alertsMinRaid,
    }
  );

  const alertPreview = testAlert || liveAlertPreview;

  const showTestAlert = (type) => {
    setTestAlert({ ...buildTestAlert(type), id: `test-${Date.now()}` });
    setTimeout(() => setTestAlert(null), alertsDuration * 1000);
  };

  // Aktive Channels für Preview ermitteln
  const activeChannels = [];
  if (twitch) activeChannels.push({ key: 'twitch', handle: twitch });
  if (tiktok) activeChannels.push({ key: 'tiktok', handle: tiktok });
  if (youtube) activeChannels.push({ key: 'youtube', handle: youtube });
  if (insta) activeChannels.push({ key: 'insta', handle: insta });
  if (activeChannels.length === 0) {
    activeChannels.push({ key: 'twitch', handle: 'DeinName' });
  }

  // Animation Loop für Preview
  useEffect(() => {
    if (activeTab !== 'social' || activeChannels.length <= 1) return;

    const interval = setInterval(() => {
      setPreviewActive(false);
      setTimeout(() => {
        setPreviewIndex((prev) => (prev + 1) % activeChannels.length);
        setPreviewActive(true);
      }, 500);
    }, speed * 1000);

    return () => clearInterval(interval);
  }, [activeChannels.length, speed, activeTab]);

  const currentPreviewChannel = activeChannels[previewIndex] || activeChannels[0];

  const getBaseUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.origin;
    }
    return '';
  };

  const generateSocialUrl = () => {
    const params = new URLSearchParams();
    if (twitch) params.append('twitch', twitch);
    if (tiktok) params.append('tiktok', tiktok);
    if (youtube) params.append('youtube', youtube);
    if (insta) params.append('insta', insta);

    if (bgColor !== '#9146ff') params.append('bg', bgColor);
    if (textColor !== '#ffffff') params.append('color', textColor);
    if (speed !== 5) params.append('speed', speed.toString());
    if (font !== 'rajdhani') params.append('font', font);
    if (style !== 'pill') params.append('style', style);
    if (animation !== 'fade') params.append('animation', animation);

    return `${getBaseUrl()}/overlay?${params.toString()}`;
  };

  const generateGoalUrl = () => {
    const params = new URLSearchParams();
    if (goalTitle) params.append('title', goalTitle);
    params.append('current', goalCurrent.toString());
    params.append('target', goalTarget.toString());

    if (goalBarColor !== '#9146ff') params.append('barColor', goalBarColor);
    if (goalBgColor !== '#1f1f23') params.append('bg', goalBgColor);
    if (goalTextColor !== '#ffffff') params.append('color', goalTextColor);
    if (goalFont !== 'rajdhani') params.append('font', goalFont);
    if (goalStyle !== 'pill') params.append('style', goalStyle);

    return `${getBaseUrl()}/goal?${params.toString()}`;
  };

  const generateDonationUrl = () => {
    const params = new URLSearchParams();
    if (streamerAuth) params.append('id', streamerAuth.id);
    params.append('current', donationCurrent.toString());
    params.append('target', donationTarget.toString());
    params.append('donor', donationDonor);
    params.append('currency', donationCurrency);

    return `${getBaseUrl()}/donation-goal?${params.toString()}`;
  };

  const generateChatUrl = () => {
    const params = new URLSearchParams();
    params.append('channel', chatChannel);

    if (chatBg !== '#0f172a') params.append('bg', chatBg);
    if (chatTextColor !== '#ffffff') params.append('color', chatTextColor);
    if (chatFont !== 'rajdhani') params.append('font', chatFont);
    if (chatStyle !== 'pill') params.append('style', chatStyle);
    if (chatMax !== 8) params.append('max', chatMax.toString());
    if (!chatUserColors) params.append('userColors', 'false');
    if (!chatHideCommands) params.append('hideCommands', 'false');

    return `${getBaseUrl()}/chat?${params.toString()}`;
  };

  const generateAlertsUrl = () => {
    const params = new URLSearchParams();
    params.append('channel', alertsChannel);

    if (alertsBg !== '#4c1d95') params.append('bg', alertsBg);
    if (alertsTextColor !== '#ffffff') params.append('color', alertsTextColor);
    if (alertsAccentColor !== '#fbbf24') params.append('accent', alertsAccentColor);
    if (alertsFont !== 'rajdhani') params.append('font', alertsFont);
    if (alertsStyle !== 'pill') params.append('style', alertsStyle);
    if (alertsDuration !== 6) params.append('duration', alertsDuration.toString());
    if (!alertsShowSubs) params.append('subs', 'false');
    if (!alertsShowGifts) params.append('gifts', 'false');
    if (!alertsShowRaids) params.append('raids', 'false');
    if (alertsMinRaid > 0) params.append('minRaid', alertsMinRaid.toString());

    return `${getBaseUrl()}/alerts?${params.toString()}`;
  };

  const currentGeneratedUrl =
    activeTab === 'social' ? generateSocialUrl() :
    activeTab === 'goal' ? generateGoalUrl() :
    activeTab === 'donation' ? generateDonationUrl() :
    activeTab === 'chat' ? generateChatUrl() :
    generateAlertsUrl();

  const handleCopy = () => {
    navigator.clipboard.writeText(currentGeneratedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addDonation = (amount, name) => {
    setDonationCurrent(prev => prev + amount);
    setDonationDonor(name);
  };

  const fontStyles = {
    rajdhani: 'font-["Rajdhani",sans-serif]',
    orbitron: 'font-["Orbitron",sans-serif]',
    montserrat: 'font-["Montserrat",sans-serif]',
    sans: 'font-sans'
  };

  const shapeStylesSocial = {
    pill: 'rounded-full shadow-2xl px-5 py-2.5',
    square: 'rounded-lg border border-white/10 shadow-xl px-5 py-2.5',
    minimal: 'bg-transparent shadow-none px-2 py-1',
    neon: 'rounded-full px-5 py-2.5'
  };

  const chatBubbleStyles = {
    pill: 'rounded-2xl px-4 py-2',
    square: 'rounded-md border border-white/10 px-4 py-2',
    minimal: 'bg-transparent px-1 py-0.5'
  };

  const alertIcons = {
    sub: '🎉',
    resub: '🎉',
    subgift: '🎁',
    submysterygift: '🎁',
    raid: '🚀'
  };

  const alertHeadlineText = (a) => {
    switch (a.type) {
      case 'sub': return `${a.username} ist jetzt Sub!`;
      case 'resub': return `${a.username} ist seit ${a.months} Monaten dabei!`;
      case 'subgift': return `${a.username} hat ${a.recipient} einen Sub geschenkt!`;
      case 'submysterygift': return `${a.username} hat ${a.count} Subs verschenkt!`;
      case 'raid': return `${a.username} raidet mit ${a.viewers} Zuschauern!`;
      default: return '';
    }
  };

  const alertSublineText = (a) => (a.type === 'raid' ? '' : a.tier);

  const getAnimationClasses = () => {
    if (animation === 'slide') {
      return previewActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8';
    }
    if (animation === 'bounce') {
      return previewActive ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-4';
    }
    return previewActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95';
  };

  const goalPercentage = Math.min(Math.max(Math.round((goalCurrent / (goalTarget || 1)) * 100), 0), 100);
  const donationPercentage = donationTarget > 0 ? Math.min(Math.round((donationCurrent / donationTarget) * 100), 100) : 0;

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 font-sans">
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Orbitron:wght@700&family=Rajdhani:wght@700&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-3xl font-extrabold text-center mb-2 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Stream Overlay Generator
        </h1>
        <p className="text-slate-400 text-center mb-6 text-sm">
          Erstelle deine individuellen Overlays für OBS Studio.
        </p>

        {/* Privater Panel-Link */}
        {streamerAuth && (
          <div className="mb-6 bg-amber-950/40 border border-amber-800/60 rounded-2xl p-4">
            <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              🔑 Dein privater Panel-Link
            </p>
            <p className="text-[11px] text-amber-200/80 mb-2">
              Speichere diesen Link — er ist dein einziger Zugang zu deinem Setup (z.B. für die Donation-Bar auf
              einem anderen Gerät). Nicht öffentlich teilen!
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={panelLink}
                className="w-full bg-slate-950 border border-amber-900/60 rounded-xl px-4 py-2.5 text-xs font-mono text-amber-300 focus:outline-none select-all"
              />
              <button
                onClick={handleCopyPanelLink}
                className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all shrink-0"
              >
                {panelLinkCopied ? 'Kopiert! ✓' : 'Kopieren'}
              </button>
            </div>
          </div>
        )}

        {/* Tab-Steuerung */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 bg-slate-950 p-1.5 rounded-2xl mb-6 border border-slate-800">
          <button
            onClick={() => setActiveTab('social')}
            className={`py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'social'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📱 Social
          </button>
          <button
            onClick={() => setActiveTab('goal')}
            className={`py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'goal'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🎯 Goal Bar
          </button>
          <button
            onClick={() => setActiveTab('donation')}
            className={`py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'donation'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🎁 Donations
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'chat'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            💬 Chat
          </button>
          <button
            onClick={() => setActiveTab('alerts')}
            className={`py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'alerts'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🎉 Alerts
          </button>
        </div>

        {/* PREVIEW BOX */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Live Vorschau
          </label>
          <div className={`w-full ${activeTab === 'chat' ? 'h-64' : activeTab === 'alerts' ? 'h-48' : 'h-36'} rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden relative bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] bg-slate-950/80 p-4`}>
            {activeTab === 'social' ? (
              <div
                className={`font-bold flex items-center gap-3 transition-all duration-500 transform ${
                  fontStyles[font] || fontStyles.rajdhani
                } ${shapeStylesSocial[style] || shapeStylesSocial.pill} ${getAnimationClasses()}`}
                style={{
                  color: textColor,
                  backgroundColor: style === 'minimal' ? 'transparent' : bgColor,
                  boxShadow: style === 'neon' ? `0 0 20px ${bgColor}, 0 0 40px ${bgColor}` : undefined
                }}
              >
                <span className="flex items-center justify-center">
                  {Icons[currentPreviewChannel.key]}
                </span>
                <span className="text-base uppercase tracking-wider">{currentPreviewChannel.handle}</span>
              </div>
            ) : activeTab === 'goal' ? (
              <div
                className={`w-80 relative overflow-hidden transition-all duration-300 ${
                  fontStyles[goalFont] || fontStyles.rajdhani
                } ${
                  goalStyle === 'square'
                    ? 'rounded-none p-3 border border-white/10 shadow-xl'
                    : goalStyle === 'minimal'
                    ? 'bg-transparent shadow-none p-2'
                    : 'rounded-2xl p-3 shadow-2xl'
                }`}
                style={{
                  backgroundColor: goalStyle === 'minimal' ? 'transparent' : goalBgColor,
                  color: goalTextColor,
                  boxShadow: goalStyle === 'neon' ? `0 0 25px ${goalBarColor}` : undefined
                }}
              >
                <div className="flex justify-between items-center mb-1.5 font-bold tracking-wider text-sm uppercase">
                  <span>{goalTitle}</span>
                  <span>
                    {goalCurrent} / {goalTarget}
                  </span>
                </div>

                <div className={`w-full bg-black/40 h-4 p-0.5 relative overflow-hidden ${goalStyle === 'square' ? 'rounded-none' : 'rounded-full'}`}>
                  <div
                    className={`h-full transition-all duration-500 ease-out ${goalStyle === 'square' ? 'rounded-none' : 'rounded-full'}`}
                    style={{
                      width: `${goalPercentage}%`,
                      backgroundColor: goalBarColor
                    }}
                  />
                </div>

                <div className="text-right text-[10px] mt-1 font-semibold opacity-80">
                  {goalPercentage}%
                </div>
              </div>
            ) : activeTab === 'donation' ? (
              <div className="bg-slate-900/90 backdrop-blur-md text-white p-4 rounded-2xl shadow-2xl w-72 border border-white/10 font-sans">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-400">Spendenziel</span>
                  <span className="text-[10px] font-semibold text-slate-300">{donationPercentage}%</span>
                </div>

                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-xl font-black text-white">{donationCurrent}{donationCurrency}</span>
                  <span className="text-xs text-slate-400">von {donationTarget}{donationCurrency}</span>
                </div>

                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden mb-2 p-0.5">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${donationPercentage}%` }}
                  ></div>
                </div>

                {donationDonor && (
                  <div className="text-[10px] text-slate-400 truncate bg-slate-950/50 px-2.5 py-1 rounded-lg border border-white/5">
                    🎁 <span className="text-white font-medium">{donationDonor}</span>
                  </div>
                )}
              </div>
            ) : activeTab === 'chat' ? (
              <div className="w-full h-full flex flex-col justify-end gap-2 overflow-hidden">
                {!chatChannel ? (
                  <p className="text-slate-500 text-xs text-center">Twitch-Kanal eingeben, um den Live-Chat zu sehen.</p>
                ) : chatPreviewMessages.length === 0 ? (
                  <p className="text-slate-500 text-xs text-center">Verbinde mit #{chatChannel} … warte auf Nachrichten.</p>
                ) : (
                  chatPreviewMessages.slice(-4).map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex items-baseline gap-2 text-sm shadow-xl ${
                        fontStyles[chatFont] || fontStyles.rajdhani
                      } ${chatBubbleStyles[chatStyle] || chatBubbleStyles.pill}`}
                      style={{
                        backgroundColor: chatStyle === 'minimal' ? 'transparent' : chatBg,
                        color: chatTextColor,
                      }}
                    >
                      <span
                        className="font-bold shrink-0"
                        style={{ color: chatUserColors && msg.color ? msg.color : chatTextColor }}
                      >
                        {msg.username}:
                      </span>
                      <span className="break-words">{msg.text}</span>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                {!alertPreview ? (
                  <p className="text-slate-500 text-xs text-center">
                    Twitch-Kanal eingeben oder Test-Alert auslösen, um die Optik zu sehen.
                  </p>
                ) : (
                  <div
                    key={alertPreview.id}
                    className={`flex items-center gap-3 shadow-xl text-center ${
                      fontStyles[alertsFont] || fontStyles.rajdhani
                    } ${chatBubbleStyles[alertsStyle] || chatBubbleStyles.pill}`}
                    style={{
                      backgroundColor: alertsStyle === 'minimal' ? 'transparent' : alertsBg,
                      color: alertsTextColor,
                    }}
                  >
                    <span className="text-2xl shrink-0">{alertIcons[alertPreview.type]}</span>
                    <div className="flex flex-col items-start">
                      <span className="text-xs font-extrabold uppercase tracking-wide">
                        {alertHeadlineText(alertPreview)}
                      </span>
                      {alertSublineText(alertPreview) && (
                        <span className="text-[11px] font-bold" style={{ color: alertsAccentColor }}>
                          {alertSublineText(alertPreview)}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Formular Social */}
        {activeTab === 'social' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Social Media Handles
              </label>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Twitch Name"
                  value={twitch}
                  onChange={(e) => setTwitch(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
                <input
                  type="text"
                  placeholder="TikTok Name"
                  value={tiktok}
                  onChange={(e) => setTiktok(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
                <input
                  type="text"
                  placeholder="YouTube Name"
                  value={youtube}
                  onChange={(e) => setYoutube(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
                <input
                  type="text"
                  placeholder="Instagram Name"
                  value={insta}
                  onChange={(e) => setInsta(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Hintergrundfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-xs uppercase font-mono text-slate-300">{bgColor}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Textfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-xs uppercase font-mono text-slate-300">{textColor}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Design-Stil
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="pill">Pill (Abgerundet)</option>
                  <option value="neon">Neon Glow (Leuchtend)</option>
                  <option value="square">Square (Modern / Eckig)</option>
                  <option value="minimal">Minimal (Transparent)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Animation
                </label>
                <select
                  value={animation}
                  onChange={(e) => setAnimation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="fade">Fade (Ausblenden)</option>
                  <option value="slide">Slide (Einschieben)</option>
                  <option value="bounce">Bounce (Hüpfen)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Wechselzeit (Sek.)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Schriftart
                </label>
                <select
                  value={font}
                  onChange={(e) => setFont(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="rajdhani">Rajdhani (Gaming)</option>
                  <option value="orbitron">Orbitron (Futuristic)</option>
                  <option value="montserrat">Montserrat (Clean)</option>
                  <option value="sans">Sans-Serif (Standard)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Formular Goal */}
        {activeTab === 'goal' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Titel des Ziels
              </label>
              <input
                type="text"
                placeholder="z.B. Follower Goal"
                value={goalTitle}
                onChange={(e) => setGoalTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Aktueller Stand
                </label>
                <input
                  type="number"
                  value={goalCurrent}
                  onChange={(e) => setGoalCurrent(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Ziel-Wert
                </label>
                <input
                  type="number"
                  value={goalTarget}
                  onChange={(e) => setGoalTarget(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Balkenfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={goalBarColor}
                    onChange={(e) => setGoalBarColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Box-Farbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={goalBgColor}
                    onChange={(e) => setGoalBgColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Textfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={goalTextColor}
                    onChange={(e) => setGoalTextColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Design-Stil
                </label>
                <select
                  value={goalStyle}
                  onChange={(e) => setGoalStyle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="pill">Pill (Abgerundet)</option>
                  <option value="neon">Neon Glow (Leuchtend)</option>
                  <option value="square">Square (Modern / Eckig)</option>
                  <option value="minimal">Minimal (Transparent)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Schriftart
                </label>
                <select
                  value={goalFont}
                  onChange={(e) => setGoalFont(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="rajdhani">Rajdhani (Gaming)</option>
                  <option value="orbitron">Orbitron (Futuristic)</option>
                  <option value="montserrat">Montserrat (Clean)</option>
                  <option value="sans">Sans-Serif (Standard)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Formular Donation Control */}
        {activeTab === 'donation' && (
          <div className="space-y-4">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-3 font-semibold">Schnell-Spende hinzufügen</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button 
                  onClick={() => addDonation(5, `Supporter (+5${donationCurrency})`)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-2 rounded-xl text-xs transition-all shadow-lg shadow-emerald-600/20"
                >
                  +5 {donationCurrency}
                </button>
                <button 
                  onClick={() => addDonation(10, `Supporter (+10${donationCurrency})`)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-2 rounded-xl text-xs transition-all shadow-lg shadow-emerald-600/20"
                >
                  +10 {donationCurrency}
                </button>
                <button 
                  onClick={() => addDonation(20, `Supporter (+20${donationCurrency})`)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-2 rounded-xl text-xs transition-all shadow-lg shadow-emerald-600/20"
                >
                  +20 {donationCurrency}
                </button>
                <button 
                  onClick={() => addDonation(50, `Epic Supporter (+50${donationCurrency})`)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-2 rounded-xl text-xs transition-all shadow-lg shadow-indigo-600/20"
                >
                  +50 {donationCurrency}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Aktueller Betrag</label>
                <div className="flex gap-2">
                  <input 
                    type="number" 
                    value={donationCurrent} 
                    onChange={(e) => setDonationCurrent(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                  />
                  <button onClick={() => setDonationCurrent(0)} className="bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-300 px-3 rounded-xl text-xs font-semibold">0</button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Ziel-Betrag</label>
                <input 
                  type="number" 
                  value={donationTarget} 
                  onChange={(e) => setDonationTarget(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Währung</label>
                <select 
                  value={donationCurrency} 
                  onChange={(e) => setDonationCurrency(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="€">Euro (€)</option>
                  <option value="$">US Dollar ($)</option>
                  <option value="CHF">Franken (CHF)</option>
                  <option value="Bits">Bits</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Letzter Spender</label>
                <input 
                  type="text" 
                  value={donationDonor} 
                  onChange={(e) => setDonationDonor(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Formular Chat Box */}
        {activeTab === 'chat' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Twitch-Kanalname
              </label>
              <input
                type="text"
                placeholder="z.B. deinkanal"
                value={chatChannel}
                onChange={(e) => setChatChannel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
              />
              <p className="text-[11px] text-slate-500 mt-1.5">
                Liest den öffentlichen Chat anonym per Twitch-IRC — kein Login nötig, funktioniert nur mit Twitch.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Hintergrundfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={chatBg}
                    onChange={(e) => setChatBg(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-xs uppercase font-mono text-slate-300">{chatBg}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Textfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={chatTextColor}
                    onChange={(e) => setChatTextColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-xs uppercase font-mono text-slate-300">{chatTextColor}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Design-Stil
                </label>
                <select
                  value={chatStyle}
                  onChange={(e) => setChatStyle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="pill">Pill (Abgerundet)</option>
                  <option value="square">Square (Modern / Eckig)</option>
                  <option value="minimal">Minimal (Transparent)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Schriftart
                </label>
                <select
                  value={chatFont}
                  onChange={(e) => setChatFont(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="rajdhani">Rajdhani (Gaming)</option>
                  <option value="orbitron">Orbitron (Futuristic)</option>
                  <option value="montserrat">Montserrat (Clean)</option>
                  <option value="sans">Sans-Serif (Standard)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Max. Nachrichten
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={chatMax}
                  onChange={(e) => setChatMax(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex flex-col gap-2 justify-end pb-1">
                <label className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
                  <input
                    type="checkbox"
                    checked={chatUserColors}
                    onChange={(e) => setChatUserColors(e.target.checked)}
                    className="accent-purple-500 w-4 h-4"
                  />
                  Twitch-Nutzerfarben verwenden
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
                  <input
                    type="checkbox"
                    checked={chatHideCommands}
                    onChange={(e) => setChatHideCommands(e.target.checked)}
                    className="accent-purple-500 w-4 h-4"
                  />
                  Befehle (!command) ausblenden
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Formular Alert Box */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Twitch-Kanalname
              </label>
              <input
                type="text"
                placeholder="z.B. deinkanal"
                value={alertsChannel}
                onChange={(e) => setAlertsChannel(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
              />
              <p className="text-[11px] text-slate-500 mt-1.5">
                Sub/Resub/Gift-Sub/Raid-Events laufen über denselben anonymen Twitch-Chat-Zugang wie die Chat-Box.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-3 font-semibold">
                Test-Alert auslösen
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <button onClick={() => showTestAlert('sub')} className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-2 rounded-xl text-xs transition-all">Sub</button>
                <button onClick={() => showTestAlert('resub')} className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-2 rounded-xl text-xs transition-all">Resub</button>
                <button onClick={() => showTestAlert('subgift')} className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-2 rounded-xl text-xs transition-all">Gift Sub</button>
                <button onClick={() => showTestAlert('submysterygift')} className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-2 rounded-xl text-xs transition-all">Gift Bomb</button>
                <button onClick={() => showTestAlert('raid')} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-2 rounded-xl text-xs transition-all">Raid</button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Hintergrundfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={alertsBg}
                    onChange={(e) => setAlertsBg(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Textfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={alertsTextColor}
                    onChange={(e) => setAlertsTextColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Akzentfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={alertsAccentColor}
                    onChange={(e) => setAlertsAccentColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Design-Stil
                </label>
                <select
                  value={alertsStyle}
                  onChange={(e) => setAlertsStyle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="pill">Pill (Abgerundet)</option>
                  <option value="square">Square (Modern / Eckig)</option>
                  <option value="minimal">Minimal (Transparent)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Schriftart
                </label>
                <select
                  value={alertsFont}
                  onChange={(e) => setAlertsFont(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500 text-white"
                >
                  <option value="rajdhani">Rajdhani (Gaming)</option>
                  <option value="orbitron">Orbitron (Futuristic)</option>
                  <option value="montserrat">Montserrat (Clean)</option>
                  <option value="sans">Sans-Serif (Standard)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Anzeigedauer (Sek.)
                </label>
                <input
                  type="number"
                  min="2"
                  max="30"
                  value={alertsDuration}
                  onChange={(e) => setAlertsDuration(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Min. Raid-Zuschauer
                </label>
                <input
                  type="number"
                  min="0"
                  value={alertsMinRaid}
                  onChange={(e) => setAlertsMinRaid(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <label className="block text-xs uppercase tracking-wider text-slate-400 mb-3 font-semibold">
                Event-Typen anzeigen
              </label>
              <div className="grid grid-cols-3 gap-2">
                <label className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
                  <input
                    type="checkbox"
                    checked={alertsShowSubs}
                    onChange={(e) => setAlertsShowSubs(e.target.checked)}
                    className="accent-purple-500 w-4 h-4"
                  />
                  Subs
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
                  <input
                    type="checkbox"
                    checked={alertsShowGifts}
                    onChange={(e) => setAlertsShowGifts(e.target.checked)}
                    className="accent-purple-500 w-4 h-4"
                  />
                  Gift Subs
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
                  <input
                    type="checkbox"
                    checked={alertsShowRaids}
                    onChange={(e) => setAlertsShowRaids(e.target.checked)}
                    className="accent-purple-500 w-4 h-4"
                  />
                  Raids
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Output Link */}
        <div className="mt-8 pt-6 border-t border-slate-800">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Generierter OBS Link ({
              activeTab === 'social' ? 'Social Multi-Overlay' :
              activeTab === 'goal' ? 'Goal Bar' :
              activeTab === 'donation' ? 'Donation Goal Overlay' :
              activeTab === 'chat' ? 'Chat Box' :
              'Alert Box'
            })
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={currentGeneratedUrl}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-mono text-purple-400 focus:outline-none select-all"
            />
            <button
              onClick={handleCopy}
              className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all flex items-center shrink-0"
            >
              {copied ? 'Kopiert! ✓' : 'Kopieren'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}