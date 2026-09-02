// Gemeinsame Low-Level-Verbindung zum anonymen Twitch-IRC (Chat lesen, keine Anmeldung nötig).
// Wird sowohl vom Chat-Overlay als auch von den Sub/Raid-Alerts genutzt.

export function parseTags(tagStr) {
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

export function parseIrcLine(line) {
  let rest = line;
  let tags = {};

  if (rest.startsWith('@')) {
    const spaceIdx = rest.indexOf(' ');
    tags = parseTags(rest.slice(0, spaceIdx));
    rest = rest.slice(spaceIdx + 1);
  }

  let prefix = '';
  if (rest.startsWith(':')) {
    const spaceIdx = rest.indexOf(' ');
    prefix = rest.slice(1, spaceIdx);
    rest = rest.slice(spaceIdx + 1);
  }

  const trailingIdx = rest.indexOf(' :');
  let command;
  let channel;
  let trailing;

  if (trailingIdx === -1) {
    const parts = rest.trim().split(' ');
    command = parts[0];
    channel = parts[1] || '';
    trailing = '';
  } else {
    const head = rest.slice(0, trailingIdx).trim().split(' ');
    command = head[0];
    channel = head[1] || '';
    trailing = rest.slice(trailingIdx + 2);
  }

  return { tags, prefix, command, channel, trailing };
}

// Verbindet sich mit Twitch-IRC über WebSocket und ruft onLine(parsedLine) für jede
// eingehende Nachricht auf. Reconnected automatisch bei Verbindungsabbruch.
export function connectTwitchIrc(channel, { onLine, onOpen, onClose } = {}) {
  let stopped = false;
  let ws = null;
  let reconnectTimer = null;

  const connect = () => {
    ws = new WebSocket('wss://irc-ws.chat.twitch.tv:443');

    ws.onopen = () => {
      const nick = `justinfan${Math.floor(10000 + Math.random() * 90000)}`;
      ws.send('CAP REQ :twitch.tv/tags twitch.tv/commands');
      ws.send('PASS SCHMOOPIIE');
      ws.send(`NICK ${nick}`);
      ws.send(`JOIN #${channel.toLowerCase().trim()}`);
      onOpen?.();
    };

    ws.onmessage = (event) => {
      const lines = event.data.split('\r\n').filter(Boolean);
      for (const line of lines) {
        if (line.startsWith('PING')) {
          ws.send('PONG :tmi.twitch.tv');
          continue;
        }
        onLine?.(parseIrcLine(line));
      }
    };

    ws.onclose = () => {
      onClose?.();
      if (stopped) return;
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
}
