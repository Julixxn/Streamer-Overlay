'use client';

import { useState, useEffect } from 'react';
import tmi from 'tmi.js';
import {
  fontStyles,
  shapeStylesSocial,
  getSocialAnimationClasses
} from './lib/overlayConfig';

const Icons = {
  twitch: (
    <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
      <path d="M11.571 4.714h1.715v5.143H11.571zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
    </svg>
  ),
  tiktok: (
    <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.56-1.28 1.56-1.2 2.54.05.97.64 1.84 1.52 2.25.92.44 2.05.35 2.87-.23.75-.52 1.19-1.39 1.22-2.31.02-4.99.01-9.97.01-14.96z" />
    </svg>
  ),
  youtube: (
    <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  insta: (
    <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
};

const PREVIEW_CHAT = [
  { id: 'c1', user: 'PixelMod', color: '#a855f7', text: 'Willkommen im Stream! Wie läuft die Runde?' },
  { id: 'c2', user: 'Lukas_AT', color: '#38bdf8', text: 'Das Overlay sieht richtig clean aus.' },
  { id: 'c3', user: 'Mira', color: '#34d399', text: 'Gleich Viewer-Runde?' }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('queue');

  // Viewer Queue States
  const [queueTitle, setQueueTitle] = useState('Viewer Queue');
  const [queueInput, setQueueInput] = useState('');
  const [queueList, setQueueList] = useState(['Alex#EUW', 'Mira', 'Leon99']);
  const [queueAccent, setQueueAccent] = useState('#a855f7');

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

  // Chatbox States
  const [chatChannel, setChatChannel] = useState('');
  const [chatBg, setChatBg] = useState('#0f172a');
  const [chatText, setChatText] = useState('#ffffff');
  const [chatAccent, setChatAccent] = useState('#a855f7');
  const [chatFont, setChatFont] = useState('rajdhani');
  const [chatLimit, setChatLimit] = useState(5);
  const [liveChatMessages, setLiveChatMessages] = useState([]);

  const [copied, setCopied] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [previewActive, setPreviewActive] = useState(true);

  const activeChannels = [];
  if (twitch) activeChannels.push({ key: 'twitch', handle: twitch });
  if (tiktok) activeChannels.push({ key: 'tiktok', handle: tiktok });
  if (youtube) activeChannels.push({ key: 'youtube', handle: youtube });
  if (insta) activeChannels.push({ key: 'insta', handle: insta });
  if (activeChannels.length === 0) {
    activeChannels.push({ key: 'twitch', handle: 'DeinName' });
  }

  useEffect(() => {
    if (activeTab !== 'social' || activeChannels.length <= 1) return;
    const interval = setInterval(() => {
      setPreviewActive(false);
      setTimeout(() => {
        setPreviewIndex((prev) => (prev + 1) % activeChannels.length);
        setPreviewActive(true);
      }, 500);
    }, Math.max(1, speed) * 1000);
    return () => clearInterval(interval);
  }, [activeChannels.length, speed, activeTab]);

  useEffect(() => {
    const cleanChannel = chatChannel.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    if (activeTab !== 'chat' || !cleanChannel) {
      setLiveChatMessages([]);
      return;
    }

    let isCancelled = false;
    let client = null;

    const timer = setTimeout(() => {
      if (isCancelled) return;
      setLiveChatMessages([]);

      client = new tmi.Client({
        channels: [cleanChannel],
        connection: { secure: true, reconnect: true }
      });

      client.on('message', (_ch, tags, message, self) => {
        if (self || isCancelled) return;
        const entry = {
          id: tags.id || `${Date.now()}-${Math.random()}`,
          user: tags['display-name'] || tags.username || 'Viewer',
          color: tags.color || '#a855f7',
          text: message
        };
        setLiveChatMessages((prev) => [
          ...prev.slice(-(Math.max(1, chatLimit) - 1)),
          entry
        ]);
      });

      client.connect().catch(() => {
        if (!isCancelled) {
          console.warn('Twitch-Chat-Vorschau aktuell nicht verbunden.');
        }
      });
    }, 600);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
      if (client) {
        client.disconnect().catch(() => {});
      }
    };
  }, [activeTab, chatChannel, chatLimit]);

  const currentPreviewChannel = activeChannels[previewIndex] || activeChannels[0];

  const getBaseUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.origin;
    }
    return '';
  };

  const generateQueueUrl = () => {
    const params = new URLSearchParams();
    if (queueTitle) params.append('title', queueTitle);
    if (queueAccent !== '#a855f7') params.append('accent', queueAccent);
    if (queueList.length > 0) params.append('list', queueList.join(','));
    return `${getBaseUrl()}/queue?${params.toString()}`;
  };

  const generateSocialUrl = () => {
    const params = new URLSearchParams();
    if (twitch) params.append('twitch', twitch);
    if (tiktok) params.append('tiktok', tiktok);
    if (youtube) params.append('youtube', youtube);
    if (insta) params.append('insta', insta);
    if (bgColor !== '#9146ff') params.append('bg', bgColor);
    if (textColor !== '#ffffff') params.append('color', textColor);
    if (speed !== 5) params.append('speed', String(speed));
    if (font !== 'rajdhani') params.append('font', font);
    if (style !== 'pill') params.append('style', style);
    if (animation !== 'fade') params.append('animation', animation);
    return `${getBaseUrl()}/overlay?${params.toString()}`;
  };

  const generateGoalUrl = () => {
    const params = new URLSearchParams();
    if (goalTitle) params.append('title', goalTitle);
    params.append('current', String(goalCurrent));
    params.append('target', String(goalTarget));
    if (goalBarColor !== '#9146ff') params.append('barColor', goalBarColor);
    if (goalBgColor !== '#1f1f23') params.append('bg', goalBgColor);
    if (goalTextColor !== '#ffffff') params.append('color', goalTextColor);
    if (goalFont !== 'rajdhani') params.append('font', goalFont);
    if (goalStyle !== 'pill') params.append('style', goalStyle);
    return `${getBaseUrl()}/goal?${params.toString()}`;
  };

  const generateChatUrl = () => {
    const params = new URLSearchParams();
    if (chatChannel.trim()) params.append('channel', chatChannel.trim().toLowerCase());
    if (chatBg !== '#0f172a') params.append('bg', chatBg);
    if (chatText !== '#ffffff') params.append('color', chatText);
    if (chatAccent !== '#a855f7') params.append('accent', chatAccent);
    if (chatFont !== 'rajdhani') params.append('font', chatFont);
    if (chatLimit !== 5) params.append('limit', String(chatLimit));
    return `${getBaseUrl()}/chat?${params.toString()}`;
  };

  const currentGeneratedUrl =
    activeTab === 'queue'
      ? generateQueueUrl()
      : activeTab === 'social'
      ? generateSocialUrl()
      : activeTab === 'goal'
      ? generateGoalUrl()
      : generateChatUrl();

  const tabLabel =
    activeTab === 'queue'
      ? 'Viewer Queue'
      : activeTab === 'social'
      ? 'Social Multi-Overlay'
      : activeTab === 'goal'
      ? 'Goal Bar'
      : 'Chatbox';

  const handleCopy = () => {
    navigator.clipboard.writeText(currentGeneratedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const addPlayer = (e) => {
    e?.preventDefault();
    const clean = queueInput.trim();
    if (!clean) return;
    setQueueList((prev) => [...prev, clean]);
    setQueueInput('');
  };

  const nextPlayer = () => {
    setQueueList((prev) => prev.slice(1));
  };

  const goalPercentage = Math.min(
    Math.max(Math.round((goalCurrent / (goalTarget || 1)) * 100), 0),
    100
  );

  const currentQueuePlayer = queueList[0] || 'Wartet auf Spieler...';
  const upcomingQueuePlayers = queueList.slice(1, 4);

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

        {/* Tab-Steuerung */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-slate-950 p-1.5 rounded-2xl mb-6 border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('queue')}
            className={`py-2.5 px-2 rounded-xl font-bold text-xs transition-all ${
              activeTab === 'queue'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🎮 Queue
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('social')}
            className={`py-2.5 px-2 rounded-xl font-bold text-xs transition-all ${
              activeTab === 'social'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📱 Social
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('goal')}
            className={`py-2.5 px-2 rounded-xl font-bold text-xs transition-all ${
              activeTab === 'goal'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🎯 Goal Bar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`py-2.5 px-2 rounded-xl font-bold text-xs transition-all ${
              activeTab === 'chat'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            💬 Chat
          </button>
        </div>

        {/* PREVIEW BOX */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Live Vorschau
          </label>
          <div className="w-full min-h-40 rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden relative bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] bg-slate-950/80 p-4">
            {activeTab === 'queue' && (
              <div
                className="w-72 rounded-2xl bg-slate-900/95 text-white border border-white/10 p-3.5 shadow-2xl"
                style={{ borderLeft: `4px solid ${queueAccent}` }}
              >
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-2">
                  <span>{queueTitle}</span>
                  <span>{queueList.length} in Line</span>
                </div>
                <div className="bg-slate-950/90 border border-white/10 rounded-xl px-3 py-2 mb-2">
                  <div
                    className="text-[10px] uppercase tracking-wider font-semibold"
                    style={{ color: queueAccent }}
                  >
                    Aktuell dran
                  </div>
                  <div className="text-sm font-extrabold text-white truncate">
                    {currentQueuePlayer}
                  </div>
                </div>
                {upcomingQueuePlayers.length > 0 && (
                  <div className="space-y-1 text-xs text-slate-300">
                    {upcomingQueuePlayers.map((player, idx) => (
                      <div key={`${player}-${idx}`} className="truncate px-1">
                        #{idx + 2} {player}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'social' && (
              <div
                className={`font-bold flex items-center gap-3 transition-all duration-500 transform ${
                  fontStyles[font] || fontStyles.rajdhani
                } ${shapeStylesSocial[style] || shapeStylesSocial.pill} ${getSocialAnimationClasses(
                  animation,
                  previewActive
                )}`}
                style={{
                  color: textColor,
                  backgroundColor: style === 'minimal' ? 'transparent' : bgColor,
                  boxShadow:
                    style === 'neon'
                      ? `0 0 20px ${bgColor}, 0 0 40px ${bgColor}`
                      : undefined
                }}
              >
                <span className="flex items-center justify-center">
                  {Icons[currentPreviewChannel.key]}
                </span>
                <span className="text-base uppercase tracking-wider">
                  {currentPreviewChannel.handle}
                </span>
              </div>
            )}

            {activeTab === 'goal' && (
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
                  boxShadow:
                    goalStyle === 'neon' ? `0 0 25px ${goalBarColor}` : undefined
                }}
              >
                <div className="flex justify-between items-center mb-1.5 font-bold tracking-wider text-sm uppercase">
                  <span>{goalTitle}</span>
                  <span>
                    {goalCurrent} / {goalTarget}
                  </span>
                </div>

                <div
                  className={`w-full bg-black/40 h-4 p-0.5 relative overflow-hidden ${
                    goalStyle === 'square' ? 'rounded-none' : 'rounded-full'
                  }`}
                >
                  <div
                    className={`h-full transition-all duration-500 ease-out ${
                      goalStyle === 'square' ? 'rounded-none' : 'rounded-full'
                    }`}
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
            )}

            {activeTab === 'chat' && (
              <div className="w-full max-w-sm space-y-1.5">
                {(chatChannel.trim()
                  ? liveChatMessages
                  : PREVIEW_CHAT.slice(-Math.min(Math.max(1, chatLimit), 3))
                ).map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-xl px-3 py-1.5 border border-white/10 shadow-md ${
                      fontStyles[chatFont] || fontStyles.rajdhani
                    }`}
                    style={{
                      backgroundColor: `${chatBg}e6`,
                      color: chatText,
                      borderLeft: `3px solid ${msg.color || chatAccent}`
                    }}
                  >
                    <span className="font-bold mr-1.5 text-xs" style={{ color: msg.color || chatAccent }}>
                      {msg.user}:
                    </span>
                    <span className="text-xs break-words">{msg.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Formular Viewer Queue */}
        {activeTab === 'queue' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Titel
                </label>
                <input
                  type="text"
                  value={queueTitle}
                  onChange={(e) => setQueueTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Akzentfarbe
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-1.5">
                  <input
                    type="color"
                    value={queueAccent}
                    onChange={(e) => setQueueAccent(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-xs font-mono text-slate-300">{queueAccent}</span>
                </div>
              </div>
            </div>

            <form onSubmit={addPlayer} className="flex gap-2">
              <input
                type="text"
                placeholder="Spielername hinzufügen..."
                value={queueInput}
                onChange={(e) => setQueueInput(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-sm transition-all"
              >
                + Hinzufügen
              </button>
            </form>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={nextPlayer}
                disabled={queueList.length === 0}
                className="bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all"
              >
                Nächster Spieler
              </button>
              <button
                type="button"
                onClick={() => setQueueList([])}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-4 py-2 rounded-xl text-xs transition-all"
              >
                Leeren
              </button>
            </div>
          </div>
        )}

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

        {/* Formular Chatbox */}
        {activeTab === 'chat' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Twitch-Kanalname (leer = Demo-Vorschau)
                </label>
                <input
                  type="text"
                  placeholder="z.B. jovo_95"
                  value={chatChannel}
                  onChange={(e) => setChatChannel(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Max. Zeilen
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={chatLimit}
                  onChange={(e) => setChatLimit(Number(e.target.value) || 5)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Akzent
                </label>
                <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <input
                    type="color"
                    value={chatAccent}
                    onChange={(e) => setChatAccent(e.target.value)}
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
                    value={chatBg}
                    onChange={(e) => setChatBg(e.target.value)}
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
                    value={chatText}
                    onChange={(e) => setChatText(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                  />
                </div>
              </div>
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
        )}

        {/* Output Link */}
        <div className="mt-8 pt-6 border-t border-slate-800">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Generierter OBS Link ({tabLabel})
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={currentGeneratedUrl}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs font-mono text-purple-400 focus:outline-none select-all"
            />
            <button
              type="button"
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