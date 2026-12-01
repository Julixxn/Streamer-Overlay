export const fontStyles = {
  rajdhani: 'font-["Rajdhani",sans-serif]',
  orbitron: 'font-["Orbitron",sans-serif]',
  montserrat: 'font-["Montserrat",sans-serif]',
  sans: 'font-sans'
};

export const shapeStylesSocial = {
  pill: 'rounded-full shadow-2xl px-5 py-2.5',
  square: 'rounded-lg border border-white/10 shadow-xl px-5 py-2.5',
  minimal: 'bg-transparent shadow-none px-2 py-1',
  neon: 'rounded-full px-5 py-2.5'
};

export function getSocialAnimationClasses(animation, isActive) {
  if (animation === 'slide') {
    return isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8';
  }
  if (animation === 'bounce') {
    return isActive ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-4';
  }
  return isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95';
}