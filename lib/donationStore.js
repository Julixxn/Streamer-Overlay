import { EventEmitter } from 'events';

const DEFAULT_STATE = { current: 0, target: 100, donor: '', currency: '€' };

function getStore() {
  if (!globalThis.__donationStore) {
    const emitter = new EventEmitter();
    emitter.setMaxListeners(100);
    globalThis.__donationStore = { state: { ...DEFAULT_STATE }, emitter };
  }
  return globalThis.__donationStore;
}

export function getDonationState() {
  return getStore().state;
}

export function updateDonationState(partial) {
  const store = getStore();
  store.state = { ...store.state, ...partial };
  store.emitter.emit('update', store.state);
  return store.state;
}

export function subscribeDonation(listener) {
  const store = getStore();
  store.emitter.on('update', listener);
  return () => store.emitter.off('update', listener);
}
