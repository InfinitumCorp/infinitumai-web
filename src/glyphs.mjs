// Original geometric marks for the three models. Black line work, one red node.
const wrap = (label, inner) =>
  `<svg class="glyph" viewBox="0 0 120 120" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${inner}</svg>`;

export const glyphs = {
  // Keter, the crown: three rising points over a closed circle.
  keter: wrap('Keter mark', `
    <circle cx="60" cy="74" r="30"/>
    <path d="M30 74 L38 30 L52 52 L60 18 L68 52 L82 30 L90 74"/>
    <circle cx="60" cy="18" r="6" fill="#c8102e" stroke="#c8102e"/>`),
  // Tiferet, balance: two interlocked triangles around a centre.
  tiferet: wrap('Tiferet mark', `
    <path d="M60 14 L100 84 L20 84 Z"/>
    <path d="M60 106 L20 36 L100 36 Z"/>
    <circle cx="60" cy="60" r="7" fill="#c8102e" stroke="#c8102e"/>`),
  // Yesod, the foundation: stacked courses on a single footing.
  yesod: wrap('Yesod mark', `
    <path d="M18 96 H102"/>
    <path d="M30 80 H90"/>
    <path d="M42 64 H78"/>
    <path d="M60 22 L102 96 M60 22 L18 96"/>
    <circle cx="60" cy="48" r="7" fill="#c8102e" stroke="#c8102e"/>`)
};
