'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';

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

function OverlayContent() {
  const searchParams = useSearchParams();

  const textColor = searchParams.get('color') || '#ffffff';
  const bgColor = searchParams.get('bg') || '#9146ff';
  const speed = (parseInt(searchParams.get('speed')) || 5) * 1000;
  const font = searchParams.get('font') || 'rajdhani';
  const style = searchParams.get('style') || 'pill';
  const animation = searchParams.get('animation') || 'fade';

  const cleanHandle = (val) => {
    if (!val) return '';
    return val.replace(/^(tiktok|twitch|youtube|instagram|insta):\s*/i, '');
  };

  const channels = [];
  if (searchParams.get('twitch')) channels.push({ key: 'twitch', handle: cleanHandle(searchParams.get('twitch')) });
  if (searchParams.get('tiktok')) channels.push({ key: 'tiktok', handle: cleanHandle(searchParams.get('tiktok')) });
  if (searchParams.get('youtube')) channels.push({ key: 'youtube', handle: cleanHandle(searchParams.get('youtube')) });
  if (searchParams.get('insta')) channels.push({ key: 'insta', handle: cleanHandle(searchParams.get('insta')) });

  if (channels.length === 0) {
    channels.push({ key: 'twitch', handle: 'DeinName' });
  }

  const [currentIndex, setCurrentIndex] = useState(0);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (channels.length <= 1) return;

    const interval = setInterval(() => {
      setActive(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % channels.length);
        setActive(true);
      }, 500);
    }, speed);

    return () => clearInterval(interval);
  }, [channels.length, speed]);

  const current = channels[currentIndex];

  const fontStyles = {
    rajdhani: 'font-["Rajdhani",sans-serif]',
    orbitron: 'font-["Orbitron",sans-serif]',
    montserrat: 'font-["Montserrat",sans-serif]',
    sans: 'font-sans'
  };

  const shapeStyles = {
    pill: 'rounded-full shadow-2xl px-5 py-2.5',
    square: 'rounded-lg border border-white/10 shadow-xl px-5 py-2.5',
    minimal: 'bg-transparent shadow-none px-2 py-1',
    neon: 'rounded-full px-5 py-2.5'
  };

  const getAnimationClasses = () => {
    if (animation === 'slide') {
      return active ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8';
    }
    if (animation === 'bounce') {
      return active ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-4';
    }
    return active ? 'opacity-100 scale-100' : 'opacity-0 scale-95';
  };

  const customStyle = {
    color: textColor,
    backgroundColor: style === 'minimal' ? 'transparent' : bgColor,
    boxShadow: style === 'neon' ? `0 0 20px ${bgColor}, 0 0 40px ${bgColor}` : undefined
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Orbitron:wght@700&family=Rajdhani:wght@700&display=swap"
        rel="stylesheet"
      />

      <div className="w-screen h-screen bg-transparent flex items-start justify-start p-6">
        <div
          className={`font-bold flex items-center gap-3 transition-all duration-500 transform ${
            fontStyles[font] || fontStyles.rajdhani
          } ${shapeStyles[style] || shapeStyles.pill} ${getAnimationClasses()}`}
          style={customStyle}
        >
          <span className="flex items-center justify-center">
            {Icons[current.key]}
          </span>
          <span className="text-base uppercase tracking-wider">{current.handle}</span>
        </div>
      </div>
    </>
  );
}

export default function OverlayPage() {
  return (
    <Suspense fallback={<div className="bg-transparent"></div>}>
      <OverlayContent />
    </Suspense>
  );
}