'use client';

import { useEffect, useRef, useState } from 'react';
import { connectTwitchIrc } from './twitchIrc';

function formatTier(plan) {
  if (plan === '2000') return 'Tier 2';
  if (plan === '3000') return 'Tier 3';
  if (plan === 'Prime') return 'Prime';
  return 'Tier 1';
}

// USERNOTICE-Events (Subs, Gifts, Raids) laufen über dieselbe anonyme Twitch-IRC-Verbindung
// wie der Chat, weil sie als Systemnachrichten im Chat erscheinen — kein OAuth nötig.
function buildAlert(tags, trailing) {
  const msgId = tags['msg-id'];
  const displayName = tags['display-name'] || tags['login'] || 'Jemand';

  switch (msgId) {
    case 'sub':
    case 'resub': {
      const months = parseInt(tags['msg-param-cumulative-months'], 10) || 1;
      return {
        type: msgId,
        username: displayName,
        months,
        tier: formatTier(tags['msg-param-sub-plan']),
        message: trailing || '',
      };
    }
    case 'subgift': {
      const recipient =
        tags['msg-param-recipient-display-name'] || tags['msg-param-recipient-user-name'] || '???';
      return {
        type: 'subgift',
        username: displayName,
        recipient,
        tier: formatTier(tags['msg-param-sub-plan']),
      };
    }
    case 'submysterygift': {
      const count = parseInt(tags['msg-param-mass-gift-count'], 10) || 1;
      return {
        type: 'submysterygift',
        username: displayName,
        count,
        tier: formatTier(tags['msg-param-sub-plan']),
      };
    }
    case 'raid': {
      const viewers = parseInt(tags['msg-param-viewerCount'] || tags['msg-param-viewercount'], 10) || 0;
      const raider = tags['msg-param-displayName'] || tags['msg-param-login'] || displayName;
      return { type: 'raid', username: raider, viewers };
    }
    default:
      return null;
  }
}

export function useTwitchAlerts(
  channel,
  { displayMs = 6000, showSubs = true, showGifts = true, showRaids = true, minRaidViewers = 0 } = {}
) {
  const [alert, setAlert] = useState(null);
  const queueRef = useRef([]);
  const playingRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    queueRef.current = [];
    playingRef.current = false;
    clearTimeout(timerRef.current);
    setAlert(null);

    if (!channel) return undefined;

    const advance = () => {
      const next = queueRef.current.shift();
      if (!next) {
        playingRef.current = false;
        setAlert(null);
        return;
      }
      playingRef.current = true;
      setAlert(next);
      timerRef.current = setTimeout(advance, displayMs);
    };

    const disconnect = connectTwitchIrc(channel, {
      onLine: (msg) => {
        if (msg.command !== 'USERNOTICE') return;

        const parsed = buildAlert(msg.tags, msg.trailing);
        if (!parsed) return;

        const isSub = parsed.type === 'sub' || parsed.type === 'resub';
        const isGift = parsed.type === 'subgift' || parsed.type === 'submysterygift';
        const isRaid = parsed.type === 'raid';

        if (isSub && !showSubs) return;
        if (isGift && !showGifts) return;
        if (isRaid && (!showRaids || parsed.viewers < minRaidViewers)) return;

        queueRef.current.push({ ...parsed, id: `${Date.now()}-${Math.random()}` });
        if (!playingRef.current) advance();
      },
    });

    return () => {
      disconnect();
      clearTimeout(timerRef.current);
      playingRef.current = false;
    };
  }, [channel, displayMs, showSubs, showGifts, showRaids, minRaidViewers]);

  return { alert };
}

export function buildTestAlert(type) {
  switch (type) {
    case 'resub':
      return { type: 'resub', username: 'TestUser', months: 6, tier: 'Tier 1', message: 'Hype!' };
    case 'subgift':
      return { type: 'subgift', username: 'TestUser', recipient: 'GlücklicherViewer', tier: 'Tier 1' };
    case 'submysterygift':
      return { type: 'submysterygift', username: 'TestUser', count: 5, tier: 'Tier 1' };
    case 'raid':
      return { type: 'raid', username: 'TestRaider', viewers: 42 };
    case 'sub':
    default:
      return { type: 'sub', username: 'TestUser', months: 1, tier: 'Tier 1', message: '' };
  }
}
