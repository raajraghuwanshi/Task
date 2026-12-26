const INK = '#161616'

// 30 chunky flat neo-brutalist illustrations (zero gradients, 400x300 canvas).
// Every symbol matches an item in server/products.js.
const ILLUSTRATIONS = {
  headphones: () => `
    <g transform="translate(200 148)">
      <path d="M-74 12 V-18 A74 74 0 0 1 74 -18 V12" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/>
      <path d="M-74 12 V-18 A74 74 0 0 1 74 -18 V12" fill="none" stroke="#ff6238" stroke-width="10" stroke-linecap="round"/>
      <rect x="-92" y="-4" width="38" height="72" rx="16" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <rect x="-80" y="10" width="14" height="44" rx="7" fill="#ffe156" stroke="${INK}" stroke-width="4"/>
      <rect x="54" y="-4" width="38" height="72" rx="16" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <rect x="66" y="10" width="14" height="44" rx="7" fill="#ffe156" stroke="${INK}" stroke-width="4"/>
      <path d="M-128 -26 l14 14 m0 -14 l-14 14" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <path d="M114 -26 l14 14 m0 -14 l-14 14" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="-116" cy="36" r="7" fill="#7bf1a8" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="118" cy="36" r="7" fill="#7bf1a8" stroke="${INK}" stroke-width="3.5"/>
    </g>`,

  toast: () => `
    <g transform="translate(200 156)">
      <rect x="-46" y="-82" width="92" height="58" rx="16" fill="#f5c27b" stroke="${INK}" stroke-width="6"/>
      <path d="M-46 -64 A18 18 0 0 1 -28 -82 H28 A18 18 0 0 1 46 -64" fill="#e6a655"/>
      <rect x="-82" y="-26" width="164" height="92" rx="18" fill="#161616" transform="translate(6 6)"/>
      <rect x="-82" y="-26" width="164" height="92" rx="18" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <rect x="-56" y="-4" width="76" height="48" rx="8" fill="#161616"/>
      <rect x="-50" y="2" width="64" height="36" rx="5" fill="#ffe156"/>
      <circle cx="48" cy="20" r="16" fill="#ff6238" stroke="${INK}" stroke-width="5"/>
      <rect x="86" y="4" width="16" height="30" rx="5" fill="#161616"/>
      <path d="M-16 -96 q-6 -14 0 -24 M8 -98 q6 -14 0 -24" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M72 -76 a22 22 0 0 1 20 18 M80 -88 a34 34 0 0 1 30 28" fill="none" stroke="#ff6238" stroke-width="5" stroke-linecap="round"/>
    </g>`,

  lock: () => `
    <g transform="translate(200 152)">
      <path d="M-42 -18 V-52 A42 42 0 0 1 42 -52 V-18" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>
      <path d="M-42 -18 V-52 A42 42 0 0 1 42 -52 V-18" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
      <rect x="-74" y="-22" width="148" height="106" rx="18" fill="${INK}" transform="translate(6 6)"/>
      <rect x="-74" y="-22" width="148" height="106" rx="18" fill="#ffe156" stroke="${INK}" stroke-width="6"/>
      <circle cx="0" cy="20" r="16" fill="${INK}"/>
      <rect x="-7" y="28" width="14" height="28" rx="6" fill="${INK}"/>
      <circle cx="-46" cy="10" r="5" fill="#ff6238"/>
      <circle cx="-26" cy="10" r="5" fill="#ff6238"/>
      <circle cx="26" cy="10" r="5" fill="#7bf1a8" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="46" cy="10" r="5" fill="#ff6238"/>
    </g>`,

  zzz: () => `
    <g transform="translate(200 150)">
      <rect x="-92" y="-12" width="184" height="90" rx="16" fill="${INK}" transform="translate(6 6)"/>
      <rect x="-92" y="-12" width="184" height="90" rx="16" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <line x1="-92" y1="18" x2="92" y2="18" stroke="${INK}" stroke-width="4"/>
      <line x1="-92" y1="48" x2="92" y2="48" stroke="${INK}" stroke-width="4"/>
      <line x1="-30" y1="-12" x2="-30" y2="78" stroke="${INK}" stroke-width="4"/>
      <line x1="30" y1="-12" x2="30" y2="78" stroke="${INK}" stroke-width="4"/>
      <rect x="-24" y="24" width="48" height="18" rx="4" fill="#ffe156"/>
      <rect x="36" y="-6" width="48" height="18" rx="4" fill="#7bf1a8"/>
      <path d="M-64 -32 h28 l-28 28 h28" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-12 -58 h36 l-36 36 h36" fill="none" stroke="#ff6238" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M46 -84 h40 l-40 40 h40" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`,

  sock: () => `
    <g transform="translate(200 150)">
      <g transform="rotate(-12)">
        <path d="M-42 -84 H22 V8 C22 36 8 62 -22 72 L-56 80 C-78 86 -94 70 -86 50 C-80 34 -62 28 -42 22 Z" fill="${INK}" transform="translate(6 6)"/>
        <path d="M-42 -84 H22 V8 C22 36 8 62 -22 72 L-56 80 C-78 86 -94 70 -86 50 C-80 34 -62 28 -42 22 Z" fill="#ffffff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <rect x="-42" y="-84" width="64" height="24" fill="#ff6238" stroke="${INK}" stroke-width="5"/>
        <rect x="-42" y="-44" width="64" height="14" fill="#ffe156" stroke="${INK}" stroke-width="4"/>
      </g>
      <circle cx="82" cy="-22" r="34" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="10 7"/>
      <text x="82" y="-10" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="38" fill="${INK}">?</text>
      <circle cx="82" cy="54" r="10" fill="#7bf1a8" stroke="${INK}" stroke-width="4"/>
    </g>`,

  mug: () => `
    <g transform="translate(196 156)">
      <path d="M56 -22 H86 A26 26 0 0 1 86 30 H56" fill="none" stroke="${INK}" stroke-width="18"/>
      <path d="M56 -22 H86 A26 26 0 0 1 86 30 H56" fill="none" stroke="#ff6238" stroke-width="8"/>
      <rect x="-66" y="-42" width="128" height="114" rx="18" fill="${INK}" transform="translate(6 6)"/>
      <rect x="-66" y="-42" width="128" height="114" rx="18" fill="#161616" stroke="${INK}" stroke-width="6"/>
      <rect x="-50" y="-10" width="96" height="48" rx="8" fill="#ffe156" stroke="${INK}" stroke-width="4"/>
      <circle cx="-22" cy="10" r="6" fill="${INK}"/>
      <circle cx="18" cy="10" r="6" fill="${INK}"/>
      <path d="M-20 26 H16" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M-28 -58 q-10 -16 0 -30 M0 -62 q-10 -16 0 -30 M28 -58 q-10 -16 0 -30" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    </g>`,

  rock: () => `
    <g transform="translate(200 156)">
      <path d="M0 78 C0 96 42 100 58 88" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <rect x="52" y="76" width="32" height="22" rx="4" fill="#ffffff" stroke="${INK}" stroke-width="5"/>
      <path d="M-74 54 L-86 -10 L-44 -58 L30 -64 L82 -20 L74 52 L24 72 L-46 70 Z" fill="${INK}" transform="translate(6 6)"/>
      <path d="M-74 54 L-86 -10 L-44 -58 L30 -64 L82 -20 L74 52 L24 72 L-46 70 Z" fill="#a8a29e" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="-26" cy="-6" r="16" fill="#ffffff" stroke="${INK}" stroke-width="5"/>
      <circle cx="-20" cy="-6" r="7" fill="${INK}"/>
      <circle cx="24" cy="-6" r="16" fill="#ffffff" stroke="${INK}" stroke-width="5"/>
      <circle cx="30" cy="-6" r="7" fill="${INK}"/>
      <path d="M-36 -28 L-10 -20 M12 -20 L38 -28" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M-18 30 H22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    </g>`,

  key: () => `
    <g transform="translate(200 152)">
      <rect x="-86" y="-42" width="172" height="104" rx="18" fill="${INK}" transform="translate(6 6)"/>
      <rect x="-86" y="-42" width="172" height="104" rx="18" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <text x="0" y="20" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="32" fill="${INK}">ENTER</text>
      <g stroke="#ff6238" stroke-width="8" stroke-linecap="round">
        <line x1="-58" y1="-58" x2="-58" y2="74"/>
        <line x1="-20" y1="-58" x2="-20" y2="74"/>
        <line x1="20" y1="-58" x2="20" y2="74"/>
        <line x1="58" y1="-58" x2="58" y2="74"/>
      </g>
      <rect x="-92" y="-58" width="184" height="16" rx="8" fill="#161616"/>
      <rect x="-92" y="64" width="184" height="16" rx="8" fill="#161616"/>
    </g>`,

  cape: () => `
    <g transform="translate(200 150)">
      <path d="M-28 -78 Q0 -62 28 -78 L98 76 Q32 54 0 80 Q-38 56 -96 74 Z" fill="${INK}" transform="translate(6 6)"/>
      <path d="M-28 -78 Q0 -62 28 -78 L98 76 Q32 54 0 80 Q-38 56 -96 74 Z" fill="#ff6238" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-28 -78 Q0 -62 28 -78 L18 -50 Q0 -42 -18 -50 Z" fill="#ffe156" stroke="${INK}" stroke-width="5"/>
      <circle cx="0" cy="-64" r="10" fill="#ffffff" stroke="${INK}" stroke-width="4"/>
      <path d="M-116 0 h26 M-126 26 h32 M90 -10 h28" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    </g>`,

  bag: () => `
    <g transform="translate(200 150)">
      <path d="M-64 -76 L64 -76 L54 -48 L70 76 L-70 76 L-54 -48 Z" fill="${INK}" transform="translate(6 6)"/>
      <path d="M-64 -76 L64 -76 L54 -48 L70 76 L-70 76 L-54 -48 Z" fill="#ffe156" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="-54" y="-50" width="108" height="18" fill="#ff6238" stroke="${INK}" stroke-width="4"/>
      <circle cx="0" cy="18" r="34" fill="#ffffff" stroke="${INK}" stroke-width="5"/>
      <path d="M-16 8 H-4 V-2 L14 18 L-4 38 V28 H-16 Z" fill="${INK}" opacity="0.16"/>
      <path d="M-14 4 L14 32 M14 4 L-14 32" stroke="#ff6238" stroke-width="6" stroke-linecap="round"/>
    </g>`,

  wifi: () => `
    <g transform="translate(200 162)">
      <rect x="-86" y="18" width="172" height="54" rx="14" fill="${INK}" transform="translate(6 6)"/>
      <rect x="-86" y="18" width="172" height="54" rx="14" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <circle cx="-46" cy="45" r="10" fill="#7bf1a8" stroke="${INK}" stroke-width="4"/>
      <circle cx="-12" cy="45" r="10" fill="#7bf1a8" stroke="${INK}" stroke-width="4"/>
      <circle cx="22" cy="45" r="10" fill="#7bf1a8" stroke="${INK}" stroke-width="4"/>
      <rect x="46" y="38" width="24" height="14" rx="5" fill="#161616"/>
      <path d="M-54 -20 A76 76 0 0 1 54 -20" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
      <path d="M-34 0 A48 48 0 0 1 34 0" fill="none" stroke="#ff6238" stroke-width="11" stroke-linecap="round"/>
      <path d="M-76 -42 A106 106 0 0 1 76 -42" fill="none" stroke="#ffe156" stroke-width="11" stroke-linecap="round"/>
      <path d="M-76 -42 A106 106 0 0 1 76 -42" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    </g>`,

  duck: () => `
    <g transform="translate(200 156)">
      <path d="M-74 22 C-82 -4 -48 -14 -24 -10 C-22 -48 6 -74 38 -68 C68 -62 78 -34 68 -10 C82 -8 92 0 92 8 C92 18 76 22 64 20 C68 58 34 78 -18 78 C-62 78 -86 52 -74 22 Z" fill="${INK}" transform="translate(6 6)"/>
      <path d="M-74 22 C-82 -4 -48 -14 -24 -10 C-22 -48 6 -74 38 -68 C68 -62 78 -34 68 -10 C82 -8 92 0 92 8 C92 18 76 22 64 20 C68 58 34 78 -18 78 C-62 78 -86 52 -74 22 Z" fill="#ffe156" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M62 -16 L96 -4 L94 12 L62 12 Z" fill="#ff6238" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="38" cy="-34" r="8" fill="${INK}"/>
      <circle cx="41" cy="-37" r="2.5" fill="#ffffff"/>
      <path d="M-24 22 C-4 14 22 18 28 38 C10 56 -22 50 -24 22 Z" fill="#ffde3b" stroke="${INK}" stroke-width="5"/>
      <polygon points="48,14 60,14 64,46 54,58 44,46" fill="#ff6238" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="44" y="8" width="20" height="10" rx="3" fill="${INK}"/>
    </g>`,

  slipper: () => `
    <g transform="translate(200 156)">
      <ellipse cx="0" cy="40" rx="108" ry="38" fill="${INK}" transform="translate(6 6)"/>
      <ellipse cx="0" cy="40" rx="108" ry="38" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <path d="M-104 34 C-102 -36 -28 -58 24 -36 C56 -22 72 6 70 36 Z" fill="#ff6238" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="-26" cy="-4" r="14" fill="#ffe156" stroke="${INK}" stroke-width="4"/>
      <circle cx="20" cy="8" r="10" fill="#7bf1a8" stroke="${INK}" stroke-width="4"/>
      <path d="M-70 -18 C-40 -34 2 -32 28 -14" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
    </g>`,

  box: () => `
    <g transform="translate(200 158)">
      <rect x="-82" y="-34" width="164" height="106" rx="8" fill="${INK}" transform="translate(6 6)"/>
      <rect x="-82" y="-34" width="164" height="106" rx="8" fill="#e6b17a" stroke="${INK}" stroke-width="6"/>
      <polygon points="-82,-34 -110,-62 -10,-62 0,-34" fill="#f3cfa4" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="82,-34 110,-62 10,-62 0,-34" fill="#f3cfa4" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-28 -34 C-28 -78 28 -78 28 -34" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <polygon points="-24,-62 -36,-92 -8,-74" fill="#ffb3d9" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="24,-62 36,-92 8,-74" fill="#ffb3d9" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="-10" cy="-48" r="4.5" fill="${INK}"/>
      <circle cx="10" cy="-48" r="4.5" fill="${INK}"/>
      <text x="0" y="28" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="22" fill="${INK}">VIP CAT</text>
    </g>`,

  bulb: () => `
    <g transform="translate(200 148)">
      <g stroke="#ff6238" stroke-width="7" stroke-linecap="round">
        <line x1="0" y1="-102" x2="0" y2="-82"/>
        <line x1="-74" y1="-70" x2="-58" y2="-56"/>
        <line x1="74" y1="-70" x2="58" y2="-56"/>
        <line x1="-98" y1="-8" x2="-76" y2="-8"/>
        <line x1="98" y1="-8" x2="76" y2="-8"/>
      </g>
      <circle cx="0" cy="-8" r="56" fill="${INK}" transform="translate(6 6)"/>
      <path d="M-32 40 C-38 22 -56 12 -56 -10 A56 56 0 1 1 56 -10 C56 12 38 22 32 40 Z" fill="#ffe156" stroke="${INK}" stroke-width="6"/>
      <rect x="-28" y="42" width="56" height="32" rx="8" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <line x1="-26" y1="58" x2="26" y2="58" stroke="${INK}" stroke-width="5"/>
      <path d="M-14 40 V4 L0 -12 L14 4 V40" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`,

  clock: () => `
    <g transform="translate(200 152)">
      <circle cx="-54" cy="-58" r="24" fill="#ff6238" stroke="${INK}" stroke-width="6"/>
      <circle cx="54" cy="-58" r="24" fill="#ff6238" stroke="${INK}" stroke-width="6"/>
      <circle cx="-54" cy="68" r="18" fill="${INK}"/>
      <circle cx="54" cy="68" r="18" fill="${INK}"/>
      <circle cx="0" cy="4" r="70" fill="${INK}" transform="translate(6 6)"/>
      <circle cx="0" cy="4" r="70" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <line x1="0" y1="4" x2="0" y2="-36" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <line x1="0" y1="4" x2="32" y2="20" stroke="#ff6238" stroke-width="8" stroke-linecap="round"/>
      <circle cx="0" cy="4" r="8" fill="${INK}"/>
      <path d="M-108 0 h-22 M-102 22 h-18 M-102 -22 h-18" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    </g>`,

  umbrella: () => `
    <g transform="translate(200 148)">
      <path d="M-86 12 A86 82 0 0 1 86 12 Q57 -8 28 12 Q0 -8 -28 12 Q-57 -8 -86 12 Z" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="12 8" stroke-linejoin="round"/>
      <line x1="0" y1="-70" x2="0" y2="66" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <path d="M0 66 A18 18 0 0 1 -36 66" fill="none" stroke="#ff6238" stroke-width="8" stroke-linecap="round"/>
      <g fill="#a5d8ff" stroke="${INK}" stroke-width="3.5">
        <path d="M-46 28 c0 10 -12 18 -12 24 a12 12 0 0 0 24 0 c0 -6 -12 -14 -12 -24z"/>
        <path d="M44 20 c0 10 -12 18 -12 24 a12 12 0 0 0 24 0 c0 -6 -12 -14 -12 -24z"/>
      </g>
    </g>`,

  cube: () => `
    <g transform="translate(200 156)">
      <g transform="rotate(-8)">
        <rect x="-58" y="-58" width="116" height="116" rx="22" fill="${INK}" transform="translate(6 6)"/>
        <rect x="-58" y="-58" width="116" height="116" rx="22" fill="#a5d8ff" stroke="${INK}" stroke-width="6"/>
        <path d="M-38 -20 C-38 -36 -20 -42 -4 -42" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>
        <path d="M0 -30 C16 -8 28 6 28 24 A28 28 0 0 1 -28 24 C-28 10 -16 2 -10 -12 C-2 0 2 -18 0 -30 Z" fill="#ff6238" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M0 4 C10 14 14 22 14 30 A14 14 0 0 1 -14 30 C-14 22 -8 14 0 4 Z" fill="#ffe156"/>
      </g>
    </g>`,

  chair: () => `
    <g transform="translate(200 156)">
      <path d="M-66 -58 L-40 76 M58 -58 L32 76" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
      <path d="M-40 76 L58 8 M32 76 L-66 8" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <rect x="-74" y="-68" width="144" height="44" rx="10" fill="#ff6238" stroke="${INK}" stroke-width="6"/>
      <rect x="-80" y="0" width="156" height="22" rx="10" fill="#ffe156" stroke="${INK}" stroke-width="6"/>
      <circle cx="88" cy="-76" r="16" fill="#ffffff" stroke="${INK}" stroke-width="4.5"/>
      <text x="88" y="-69" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="22" fill="${INK}">?</text>
      <circle cx="58" cy="-54" r="6" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
    </g>`,

  spark: () => `
    <g transform="translate(200 154)">
      <rect x="-86" y="16" width="172" height="58" rx="14" fill="${INK}" transform="translate(6 6)"/>
      <rect x="-86" y="16" width="172" height="58" rx="14" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <ellipse cx="0" cy="14" rx="64" ry="20" fill="#ff6238" stroke="${INK}" stroke-width="6"/>
      <ellipse cx="0" cy="0" rx="54" ry="22" fill="#ff6238" stroke="${INK}" stroke-width="6"/>
      <path d="M-24 -76 L24 -76 L24 -28 L0 -38 L-24 -28 Z" fill="#ffe156" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="0,-64 4,-54 14,-54 6,-47 9,-38 0,-43 -9,-38 -6,-47 -14,-54 -4,-54" fill="${INK}"/>
    </g>`,

  paw: () => `
    <g transform="translate(200 156)">
      <ellipse cx="0" cy="24" rx="46" ry="38" fill="${INK}" transform="translate(6 6)"/>
      <ellipse cx="0" cy="24" rx="46" ry="38" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <circle cx="-54" cy="-22" r="20" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <circle cx="-20" cy="-48" r="20" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <circle cx="22" cy="-48" r="20" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <circle cx="56" cy="-22" r="20" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <rect x="34" y="-86" width="76" height="36" rx="12" fill="#ffe156" stroke="${INK}" stroke-width="5"/>
      <text x="72" y="-62" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="16" fill="${INK}">WOOF!</text>
    </g>`,

  moon: () => `
    <g transform="translate(200 152)">
      <path d="M26 -72 A74 74 0 1 0 74 44 A58 58 0 1 1 26 -72 Z" fill="${INK}" transform="translate(6 6)"/>
      <path d="M26 -72 A74 74 0 1 0 74 44 A58 58 0 1 1 26 -72 Z" fill="#ffe156" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="54,-56 60,-38 78,-38 64,-26 70,-8 54,-18 38,-8 44,-26 30,-38 48,-38" fill="#ffffff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="88" cy="10" r="8" fill="#ff6238" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="-86" cy="-48" r="9" fill="#ffffff" stroke="${INK}" stroke-width="3.5"/>
    </g>`,

  stamp: () => `
    <g transform="translate(200 154)">
      <circle cx="0" cy="-64" r="24" fill="#ff6238" stroke="${INK}" stroke-width="6"/>
      <rect x="-18" y="-44" width="36" height="54" rx="8" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <rect x="-78" y="8" width="156" height="36" rx="10" fill="${INK}" transform="translate(6 6)"/>
      <rect x="-78" y="8" width="156" height="36" rx="10" fill="#ffe156" stroke="${INK}" stroke-width="6"/>
      <rect x="-66" y="44" width="132" height="18" rx="6" fill="#161616"/>
      <rect x="-54" y="68" width="108" height="12" rx="4" fill="#ff6238" stroke="${INK}" stroke-width="3.5"/>
    </g>`,

  star: () => `
    <g transform="translate(200 152)">
      <polygon points="0,-86 24,-28 86,-22 38,18 54,80 0,46 -54,80 -38,18 -86,-22 -24,-28" fill="${INK}" transform="translate(6 6)"/>
      <polygon points="0,-86 24,-28 86,-22 38,18 54,80 0,46 -54,80 -38,18 -86,-22 -24,-28" fill="#ff6238" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="-18" cy="-4" r="8" fill="#ffffff" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="18" cy="-4" r="8" fill="#ffffff" stroke="${INK}" stroke-width="3.5"/>
      <path d="M-16 18 Q0 34 16 18" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    </g>`,

  wave: () => `
    <g transform="translate(200 152)">
      <path d="M-84 -42 C-18 -96 42 18 82 -34 C118 -80 62 76 -8 24 C-68 -20 -98 80 -12 72 C48 66 94 26 42 -4" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>
      <path d="M-84 -42 C-18 -96 42 18 82 -34 C118 -80 62 76 -8 24 C-68 -20 -98 80 -12 72 C48 66 94 26 42 -4" fill="none" stroke="#ff6238" stroke-width="8" stroke-linecap="round"/>
      <circle cx="-84" cy="-42" r="14" fill="#ffffff" stroke="${INK}" stroke-width="5"/>
      <circle cx="42" cy="-4" r="14" fill="#ffffff" stroke="${INK}" stroke-width="5"/>
    </g>`,

  leaf: () => `
    <g transform="translate(200 156)">
      <path d="M0 -84 C44 -84 72 -18 72 20 C72 64 40 84 0 84 C-40 84 -72 64 -72 20 C-72 -18 -44 -84 0 -84 Z" fill="${INK}" transform="translate(6 6)"/>
      <path d="M0 -84 C44 -84 72 -18 72 20 C72 64 40 84 0 84 C-40 84 -72 64 -72 20 C-72 -18 -44 -84 0 -84 Z" fill="#7bf1a8" stroke="${INK}" stroke-width="6"/>
      <circle cx="0" cy="24" r="32" fill="#8b5a2b" stroke="${INK}" stroke-width="6"/>
      <circle cx="-10" cy="14" r="9" fill="#b07a45"/>
      <circle cx="52" cy="-54" r="20" fill="#ffe156" stroke="${INK}" stroke-width="5"/>
      <text x="52" y="-48" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="16" fill="${INK}">!</text>
    </g>`,

  cone: () => `
    <g transform="translate(200 154)">
      <rect x="-88" y="48" width="176" height="24" rx="8" fill="#ff6238" stroke="${INK}" stroke-width="6"/>
      <polygon points="0,-82 62,50 -62,50" fill="${INK}" transform="translate(6 4)"/>
      <polygon points="0,-82 62,50 -62,50" fill="#ff6238" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="-24,-30 24,-30 36,-4 -36,-4" fill="#ffffff" stroke="${INK}" stroke-width="5"/>
      <polygon points="-44,14 44,14 54,36 -54,36" fill="#ffffff" stroke="${INK}" stroke-width="5"/>
    </g>`,

  slice: () => `
    <g transform="translate(200 156)">
      <g transform="rotate(-10)">
        <path d="M-86 -42 Q0 -88 86 -42 L0 86 Z" fill="${INK}" transform="translate(6 6)"/>
        <path d="M-86 -42 Q0 -88 86 -42 L0 86 Z" fill="#ffe156" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M-86 -42 Q0 -88 86 -42 L70 -20 Q0 -56 -70 -20 Z" fill="#e6a655" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="-22" cy="-2" r="14" fill="#ff6238" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="24" cy="-6" r="14" fill="#ff6238" stroke="${INK}" stroke-width="4.5"/>
        <circle cx="0" cy="36" r="12" fill="#ff6238" stroke="${INK}" stroke-width="4.5"/>
      </g>
    </g>`,

  plug: () => `
    <g transform="translate(200 152)">
      <rect x="-54" y="-76" width="108" height="44" rx="8" fill="#ffe156" stroke="${INK}" stroke-width="6"/>
      <rect x="-32" y="-62" width="14" height="16" rx="2" fill="${INK}"/>
      <rect x="18" y="-62" width="14" height="16" rx="2" fill="${INK}"/>
      <rect x="-74" y="-32" width="148" height="72" rx="14" fill="${INK}" transform="translate(6 6)"/>
      <rect x="-74" y="-32" width="148" height="72" rx="14" fill="#ffffff" stroke="${INK}" stroke-width="6"/>
      <rect x="-18" y="40" width="36" height="42" rx="8" fill="#161616"/>
      <path d="M-38 4 H38 M22 -12 L38 4 L22 20" fill="none" stroke="#ff6238" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`,

  tent: () => `
    <g transform="translate(200 156)">
      <polygon points="0,-78 96,64 -96,64" fill="${INK}" transform="translate(6 6)"/>
      <polygon points="0,-78 96,64 -96,64" fill="#ff6238" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="0,-78 36,64 -36,64" fill="#ffffff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="0,-16 24,64 -24,64" fill="#161616"/>
      <rect x="-14" y="16" width="28" height="48" rx="4" fill="#a5d8ff" stroke="${INK}" stroke-width="3.5"/>
      <circle cx="0" cy="54" r="3" fill="${INK}"/>
      <circle cx="-64" cy="-52" r="14" fill="#ffe156" stroke="${INK}" stroke-width="4.5"/>
    </g>`,
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function renderProductIllustrationSvg({ id, title, color, symbol }) {
  const bg = escapeXml(color || '#ffe156')
  const numberText = escapeXml(`#${String(id).padStart(2, '0')}`)
  const draw = ILLUSTRATIONS[symbol] || ILLUSTRATIONS.star

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300" role="img" aria-label="${escapeXml(title || 'Demo product')}">
  <rect width="400" height="300" fill="${bg}"/>
  <circle cx="48" cy="252" r="10" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
  <circle cx="356" cy="48" r="14" fill="#ffffff" stroke="${INK}" stroke-width="3.5"/>
  <rect x="330" y="242" width="22" height="22" rx="4" fill="${INK}" transform="rotate(14 341 253)"/>
  <ellipse cx="200" cy="256" rx="112" ry="14" fill="${INK}" opacity="0.14"/>
  ${draw()}
  <rect x="18" y="18" width="58" height="28" rx="14" fill="#ffffff" stroke="${INK}" stroke-width="3"/>
  <text x="47" y="37" text-anchor="middle" font-family="Consolas, monospace" font-size="14" font-weight="700" fill="${INK}">${numberText}</text>
</svg>`
}
