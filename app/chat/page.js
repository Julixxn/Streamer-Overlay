'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useTwitchChat } from '@/lib/useTwitchChat';

const fontStyles = {
  rajdhani: 'font-["Rajdhani",sans-serif]',
  orbitron: 'font-["Orbitron",sans-serif]',
  montserrat: 'font-["Montserrat",sans-serif]',
  sans: 'font-sans',
};

const bubbleStyles = {
  pill: 'rounded-2xl px-4 py-2',
  square: 'rounded-md border border-white/10 px-4 py-2',
  minimal: 'bg-transparent px-1 py-0.5',
};

function ChatContent() {
  const searchParams = useSearchParams();

  const channel = searchParams.get('channel') || '';
  const bgColor = searchParams.get('bg') || '#0f172acc';
  const textColor = searchParams.get('color') || '#ffffff';
  const font = searchParams.get('font') || 'rajdhani';
  const style = searchParams.get('style') || 'pill';
  const max = Math.min(Math.max(parseInt(searchParams.get('max'), 10) || 8, 1), 30);
  const useUserColors = searchParams.get('userColors') !== 'false';
  const hideCommands = searchParams.get('hideCommands') !== 'false';

  const { messages } = useTwitchChat(channel, { maxMessages: max, hideCommands });

  return (
    <div className="w-screen h-screen bg-transparent flex flex-col justify-end p-6 gap-2">
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Orbitron:wght@700&family=Rajdhani:wght@700&display=swap"
        rel="stylesheet"
      />

      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`animate-[chatFadeIn_0.3s_ease-out] flex items-baseline gap-2 shadow-xl ${
            fontStyles[font] || fontStyles.rajdhani
          } ${bubbleStyles[style] || bubbleStyles.pill}`}
          style={{
            backgroundColor: style === 'minimal' ? 'transparent' : bgColor,
            color: textColor,
          }}
        >
          <span
            className="font-bold shrink-0"
            style={{ color: useUserColors && msg.color ? msg.color : textColor }}
          >
            {msg.username}:
          </span>
          <span className="break-words">{msg.text}</span>
        </div>
      ))}
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="bg-transparent"></div>}>
      <ChatContent />
    </Suspense>
  );
}
