'use client';

import { useEffect, useRef, useState } from 'react';
import { connectTwitchIrc } from './twitchIrc';

// Liest öffentlichen Twitch-Chat anonym per IRC-over-WebSocket (kein Login/API-Key nötig).
export function useTwitchChat(channel, { maxMessages = 8, hideCommands = true } = {}) {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('idle');
  const idRef = useRef(0);

  useEffect(() => {
    setMessages([]);

    if (!channel) {
      setStatus('idle');
      return undefined;
    }

    setStatus('connecting');

    const disconnect = connectTwitchIrc(channel, {
      onOpen: () => setStatus('connected'),
      onClose: () => setStatus('reconnecting'),
      onLine: (msg) => {
        if (msg.command !== 'PRIVMSG') return;

        const text = msg.trailing;
        if (hideCommands && text.startsWith('!')) return;

        const username = msg.tags['display-name'] || msg.prefix.split('!')[0];
        const color = msg.tags['color'] || null;

        idRef.current += 1;
        const newMsg = { id: idRef.current, username, color, text };

        setMessages((prev) => [...prev, newMsg].slice(-maxMessages));
      },
    });

    return disconnect;
  }, [channel, maxMessages, hideCommands]);

  return { messages, status };
}
