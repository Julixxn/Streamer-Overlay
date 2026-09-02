'use client';

import { useEffect, useRef, useState } from 'react';

function parseTags(tagStr) {
  const tags = {};
  tagStr
    .slice(1)
    .split(';')
    .forEach((pair) => {
      const idx = pair.indexOf('=');
      if (idx === -1) return;
      tags[pair.slice(0, idx)] = pair.slice(idx + 1);
    });
  return tags;
}

// Liest öffentlichen Twitch-Chat anonym per IRC-over-WebSocket (kein Login/API-Key nötig).
export function useTwitchChat(channel, { maxMessages = 8, hideCommands = true } = {}) {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('idle');
  const idRef = useRef(0);

  useEffect(() => {
    setMessages([]);

    if (!channel) {
      setStatus('idle');
      return;
    }

    let stopped = false;
    let ws = null;
    let reconnectTimer = null;

    const connect = () => {
      setStatus('connecting');
      ws = new WebSocket('wss://irc-ws.chat.twitch.tv:443');

      ws.onopen = () => {
        const nick = `justinfan${Math.floor(10000 + Math.random() * 90000)}`;
        ws.send('CAP REQ :twitch.tv/tags twitch.tv/commands');
        ws.send('PASS SCHMOOPIIE');
        ws.send(`NICK ${nick}`);
        ws.send(`JOIN #${channel.toLowerCase().trim()}`);
        setStatus('connected');
      };

      ws.onmessage = (event) => {
        const lines = event.data.split('\r\n').filter(Boolean);

        for (const line of lines) {
          if (line.startsWith('PING')) {
            ws.send('PONG :tmi.twitch.tv');
            continue;
          }

          let rest = line;
          let tags = {};
          if (rest.startsWith('@')) {
            const spaceIdx = rest.indexOf(' ');
            tags = parseTags(rest.slice(0, spaceIdx));
            rest = rest.slice(spaceIdx + 1);
          }

          if (!rest.includes('PRIVMSG')) continue;

          const privmsgIdx = rest.indexOf('PRIVMSG');
          const prefix = rest.slice(0, privmsgIdx).trim();
          const afterCmd = rest.slice(privmsgIdx + 'PRIVMSG'.length);
          const textIdx = afterCmd.indexOf(':');
          if (textIdx === -1) continue;

          const text = afterCmd.slice(textIdx + 1);
          if (hideCommands && text.startsWith('!')) continue;

          const username = tags['display-name'] || prefix.split('!')[0].replace(/^:/, '');
          const color = tags['color'] || null;

          idRef.current += 1;
          const newMsg = { id: idRef.current, username, color, text };

          setMessages((prev) => [...prev, newMsg].slice(-maxMessages));
        }
      };

      ws.onclose = () => {
        if (stopped) return;
        setStatus('reconnecting');
        reconnectTimer = setTimeout(connect, 3000);
      };

      ws.onerror = () => {
        ws?.close();
      };
    };

    connect();

    return () => {
      stopped = true;
      clearTimeout(reconnectTimer);
      ws?.close();
    };
  }, [channel, maxMessages, hideCommands]);

  return { messages, status };
}
