'use client';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';

function OverlayContent() {
  const searchParams = useSearchParams();
  
  const textColor = searchParams.get('color') || '#ffffff';
  const bgColor = searchParams.get('bg') || '#9146ff';
  const speed = (parseInt(searchParams.get('speed')) || 5) * 1000; // in Millisekunden

  // Sammle alle angegebenen Kanäle
  const channels = [];
  if (searchParams.get('twitch')) channels.push({ platform: 'Twitch', handle: searchParams.get('twitch') });
  if (searchParams.get('tiktok')) channels.push({ platform: 'TikTok', handle: searchParams.get('tiktok') });
  if (searchParams.get('youtube')) channels.push({ platform: 'YouTube', handle: searchParams.get('youtube') });
  if (searchParams.get('insta')) channels.push({ platform: 'Instagram', handle: searchParams.get('insta') });

  // Falls gar nichts angegeben wurde, Fallback anzeigen
  if (channels.length === 0) {
    channels.push({ platform: 'Twitch', handle: 'DeinName' });
  }

  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    if (channels.length <= 1) return;

    const interval = setInterval(() => {
      // Animation ausblenden
      setFade(false);

      setTimeout(() => {
        // Nächstes Netzwerk auswählen
        setCurrentIndex((prevIndex) => (prevIndex + 1) % channels.length);
        // Animation wieder einblenden
        setFade(true);
      }, 500); // 500ms Ausblendzeit

    }, speed);

    return () => clearInterval(interval);
  }, [channels.length, speed]);

  const current = channels[currentIndex];

  return (
    <div className="w-screen h-screen bg-transparent flex items-start justify-start p-6 font-sans">
      <div 
        className={`px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2 transition-all duration-500 transform ${
          fade ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2'
        }`}
        style={{ backgroundColor: bgColor, color: textColor }}
      >
        <span className="text-xs opacity-75 uppercase tracking-wider">{current.platform}:</span>
        <span>{current.handle}</span>
      </div>
    </div>
  );
}

export default function OverlayPage() {
  return (
    <Suspense fallback={<div className="bg-transparent"></div>}>
      <OverlayContent />
    </Suspense>
  );
}