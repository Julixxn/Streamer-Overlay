'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import tmi from 'tmi.js';
import { fontStyles } from '../lib/overlayConfig';

function ChatOverlayContent() {
  const searchParams = useSearchParams();

  const rawChannel = searchParams.get('channel') || '';
  const channel = rawChannel.trim().toLowerCase().replace(/^#/, '');
  const accentColor = searchParams.get('accent') || '#22c55e';
  const bgColor = searchParams.get('bg') || '#0f172a';
  const textColor = searchParams.get('color') || '#ffffff';
  const font = searchParams.get('font') || 'rajdhani';

  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!channel) {
      setMessages([]);
      return;
    }

    let isCancelled = false;
    setMessages([]);

    const client = new tmi.Client({
      connection: { secure: true, reconnect: true },
      channels: [channel]
    });

    client.on('message', (_chan, tags, message, self) => {
      if (self || isCancelled) return;

      const entry = {
        id: tags.id || `${Date.now()}-${Math.random()}`,
        user: tags['display-name'] || tags.username || 'Viewer',
        color: tags.color || accentColor,
        text: message
      };

      setMessages((prev) => [...prev.slice(-9), entry]);
    });

    client.connect().catch(() => {});

    return () => {
      isCancelled = true;
      client.disconnect().catch(() => {});
    };
  }, [channel, accentColor]);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Orbitron:wght@700&family=Rajdhani:wght@700&display=swap"
        rel="stylesheet"
      />

      <div className="w-screen h-screen bg-transparent p-5 overflow-hidden flex flex-col justify-end">
        <div className={`space-y-2.5 max-w-xl ${fontStyles[font] || fontStyles.rajdhani}`}>
          {!channel ? (
            <div
              className="rounded-xl px-4 py-2.5 text-sm border border-white/10"
              style={{
                backgroundColor: `${bgColor}e6`,
                color: textColor,
                borderLeft: `4px solid ${accentColor}`
              }}
            >
              Kein Kanal in der URL angegeben (`?channel=deinkanal`).
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-xl px-4 py-2.5 text-sm border border-white/10 shadow-lg"
                style={{
                  backgroundColor: `${bgColor}e6`,
                  color: textColor,
                  borderLeft: `4px solid ${msg.color || accentColor}`
                }}
              >
                <span
                  className="font-bold mr-2"
                  style={{ color: msg.color || accentColor }}
                >
                  {msg.user}:
                </span>
                <span className="break-words">{msg.text}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="w-screen h-screen bg-transparent" />}>
      <ChatOverlayContent />
    </Suspense>
  );
}