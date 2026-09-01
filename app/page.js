'use client';
import { useState } from 'react';

export default function Home() {
  const [twitch, setTwitch] = useState('Julixn');
  const [tiktok, setTiktok] = useState('@julixn_tv');
  const [youtube, setYoutube] = useState('JulixnGaming');
  const [instagram, setInstagram] = useState('');
  const [textColor, setTextColor] = useState('#ffffff');
  const [bgColor, setBgColor] = useState('#9146ff');
  const [speed, setSpeed] = useState('5'); // Sekunden

  // Generiert den OBS-Link mit allen Parametern
  const generatedLink = typeof window !== 'undefined' 
    ? `${window.location.origin}/overlay?twitch=${encodeURIComponent(twitch)}&tiktok=${encodeURIComponent(tiktok)}&youtube=${encodeURIComponent(youtube)}&insta=${encodeURIComponent(instagram)}&color=${encodeURIComponent(textColor)}&bg=${encodeURIComponent(bgColor)}&speed=${speed}`
    : '';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    alert('OBS-Rotator-Link in die Zwischenablage kopiert!');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-b border-slate-800 pb-4">
          <h1 className="text-3xl font-bold text-purple-400">Social Media Rotator Generator</h1>
          <p className="text-slate-400 text-sm">Wechselt automatisch zwischen deinen Social-Media-Accounts im Stream.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Formular */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 space-y-4">
            <h2 className="text-xl font-semibold mb-2">Social Media Handles</h2>
            
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Twitch</label>
              <input 
                type="text" 
                value={twitch} 
                onChange={(e) => setTwitch(e.target.value)}
                placeholder="Nutzername (leer lassen zum Deaktivieren)"
                className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">TikTok</label>
              <input 
                type="text" 
                value={tiktok} 
                onChange={(e) => setTiktok(e.target.value)}
                placeholder="@Nutzername"
                className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">YouTube</label>
              <input 
                type="text" 
                value={youtube} 
                onChange={(e) => setYoutube(e.target.value)}
                placeholder="Kanalname"
                className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Instagram</label>
              <input 
                type="text" 
                value={instagram} 
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="@Nutzername"
                className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <hr className="border-slate-700 my-4" />

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Textfarbe</label>
                <input 
                  type="color" 
                  value={textColor} 
                  onChange={(e) => setTextColor(e.target.value)}
                  className="w-full h-9 bg-slate-900 border border-slate-700 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Akzentfarbe</label>
                <input 
                  type="color" 
                  value={bgColor} 
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-full h-9 bg-slate-900 border border-slate-700 rounded cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Intervall (Sek)</label>
                <input 
                  type="number" 
                  value={speed} 
                  onChange={(e) => setSpeed(e.target.value)}
                  min="2"
                  max="30"
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Vorschau & Link */}
          <div className="flex flex-col justify-between bg-slate-800 p-6 rounded-xl border border-slate-700">
            <div>
              <h2 className="text-xl font-semibold mb-4">Vorschau</h2>
              <div className="bg-slate-950 p-8 rounded-lg border border-dashed border-slate-700 flex justify-center items-center min-h-[160px]">
                <div 
                  className="px-6 py-3 rounded-full font-bold shadow-lg flex items-center gap-2 transition-all duration-300"
                  style={{ backgroundColor: bgColor, color: textColor }}
                >
                  <span className="text-xs opacity-75 uppercase tracking-wider">Rotator Active</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 text-center mt-3">
                Im echten OBS-Overlay wechseln die eingegebenen Netzwerke automatisch durch.
              </p>
            </div>

            <div className="mt-6">
              <button 
                onClick={copyToClipboard}
                className="w-full bg-purple-600 hover:bg-purple-500 font-bold py-3 px-4 rounded-lg transition duration-200 shadow-md"
              >
                Rotator-Link kopieren
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}