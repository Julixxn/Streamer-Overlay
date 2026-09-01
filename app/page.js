'use client';

import { useState } from 'react';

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

  const [copied, setCopied] = useState(false);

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

  const currentGeneratedUrl = activeTab === 'social' ? generateSocialUrl() : generateGoalUrl();

  const handleCopy = () => {
    navigator.clipboard.writeText(currentGeneratedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-3xl font-extrabold text-center mb-2 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Stream Overlay Generator
        </h1>
        <p className="text-slate-400 text-center mb-8 text-sm">
          Erstelle deine individuellen Overlays für OBS Studio.
        </p>

        <div className="flex bg-slate-950 p-1.5 rounded-2xl mb-8 border border-slate-800">
          <button
            onClick={() => setActiveTab('social')}
            className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'social'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            📱 Social Rotation
          </button>
          <button
            onClick={() => setActiveTab('goal')}
            className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === 'goal'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🎯 Goal Bar
          </button>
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

        {/* Output */}
        <div className="mt-8 pt-6 border-t border-slate-800">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Generierter OBS Link ({activeTab === 'social' ? 'Social Multi-Overlay' : 'Goal Bar'})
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