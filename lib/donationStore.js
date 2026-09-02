import { EventEmitter } from 'events';

const DEFAULT_DONATION = { current: 0, target: 100, donor: 'Keine Spenden bisher', currency: '€' };

function getRegistry() {
  if (!globalThis.__streamerRegistry) {
    const emitter = new EventEmitter();
    emitter.setMaxListeners(200);
    globalThis.__streamerRegistry = { streamers: new Map(), emitter };
  }
  return globalThis.__streamerRegistry;
}

export function getDonationState(id) {
  const streamer = getRegistry().streamers.get(id);
  return streamer ? streamer.donation : { ...DEFAULT_DONATION };
}

// Das erste Schreiben registriert die Streamer-ID zusammen mit ihrem Secret
// (Capability-Link statt Login). Danach muss jedes weitere Schreiben mit
// demselben Secret kommen, sonst kann nicht garantiert werden, dass es
// wirklich derselbe Streamer ist, der seine eigenen Daten ändert.
export function updateDonationState(id, secret, partial) {
  const registry = getRegistry();
  let streamer = registry.streamers.get(id);

  if (!streamer) {
    streamer = { secret, donation: { ...DEFAULT_DONATION } };
    registry.streamers.set(id, streamer);
  } else if (streamer.secret !== secret) {
    return { error: 'invalid_secret' };
  }

  streamer.donation = { ...streamer.donation, ...partial };
  registry.emitter.emit(`update:${id}`, streamer.donation);
  return { state: streamer.donation };
}

export function subscribeDonation(id, listener) {
  const registry = getRegistry();
  const eventName = `update:${id}`;
  registry.emitter.on(eventName, listener);
  return () => registry.emitter.off(eventName, listener);
}
