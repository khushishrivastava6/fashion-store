// Crisp SVG fashion illustrations recolored dynamically from active product swatch.
export function renderGarmentSvg(silhouette = "tshirt", color = "#5f7a8a", className = "") {
  const safeColor = /^#[0-9a-fA-F]{3,8}$/.test(color) ? color : "#5f7a8a";
  const stroke = "rgba(20, 18, 16, 0.22)";

  const shapes = {
    tshirt: `
      <path d="M56 32 L80 24 Q100 38 120 24 L144 32 L170 64 L148 84 L134 68 L134 166 L66 166 L66 68 L52 84 L30 64 Z" fill="${safeColor}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M80 24 Q100 44 120 24" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="3"/>
      <line x1="66" y1="154" x2="134" y2="154" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>`,
    shirt: `
      <path d="M62 28 L86 22 L100 36 L114 22 L138 28 L172 60 L156 154 L134 148 L138 76 L132 168 L68 168 L62 76 L66 148 L44 154 L28 60 Z" fill="${safeColor}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M86 22 L100 42 L114 22" fill="rgba(255,255,255,0.2)" stroke="${stroke}" stroke-width="2"/>
      <line x1="100" y1="42" x2="100" y2="168" stroke="rgba(255,255,255,0.32)" stroke-width="2"/>
      <circle cx="100" cy="68" r="2.2" fill="#fff" opacity="0.75"/>
      <circle cx="100" cy="94" r="2.2" fill="#fff" opacity="0.75"/>
      <circle cx="100" cy="120" r="2.2" fill="#fff" opacity="0.75"/>`,
    pants: `
      <path d="M64 26 L136 26 L146 168 L112 168 L100 84 L88 168 L54 168 Z" fill="${safeColor}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="62" y1="40" x2="138" y2="40" stroke="rgba(255,255,255,0.28)" stroke-width="3"/>
      <line x1="100" y1="40" x2="100" y2="74" stroke="rgba(0,0,0,0.22)" stroke-width="2"/>
      <path d="M62 46 Q74 62 66 76" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
      <path d="M138 46 Q126 62 134 76" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>`,
    coat: `
      <path d="M64 24 L86 20 L100 38 L114 20 L136 24 L166 56 L154 164 L132 162 L134 74 L140 172 L60 172 L66 74 L68 162 L46 164 L34 56 Z" fill="${safeColor}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="64" y="96" width="72" height="10" rx="4" fill="rgba(0,0,0,0.18)"/>
      <line x1="100" y1="38" x2="100" y2="172" stroke="rgba(255,255,255,0.24)" stroke-width="2"/>
      <path d="M84 20 L92 66 L100 38 L108 66 L116 20" fill="rgba(255,255,255,0.12)" stroke="${stroke}" stroke-width="1.8"/>`,
    dress: `
      <path d="M78 24 L84 56 L76 80 L50 168 L150 168 L124 80 L116 56 L122 24 L112 24 Q100 44 88 24 Z" fill="${safeColor}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M76 80 Q100 88 124 80" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="2.5"/>
      <path d="M90 84 L82 166 M110 84 L118 166" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>`,
    shoe: `
      <path d="M32 126 Q38 82 66 78 L90 100 Q116 106 154 114 Q170 118 170 134 L168 144 L34 144 Z" fill="${safeColor}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M32 134 L169 134 L168 146 L34 146 Z" fill="#f3efe9" stroke="${stroke}" stroke-width="2"/>
      <line x1="78" y1="88" x2="90" y2="82" stroke="rgba(255,255,255,0.7)" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="88" y1="96" x2="100" y2="90" stroke="rgba(255,255,255,0.7)" stroke-width="2.5" stroke-linecap="round"/>`,
    sunglasses: `
      <rect x="26" y="72" width="62" height="44" rx="18" fill="${safeColor}" stroke="${stroke}" stroke-width="3"/>
      <rect x="112" y="72" width="62" height="44" rx="18" fill="${safeColor}" stroke="${stroke}" stroke-width="3"/>
      <path d="M88 86 Q100 76 112 86" fill="none" stroke="${safeColor}" stroke-width="6" stroke-linecap="round"/>
      <path d="M36 82 L60 108" stroke="rgba(255,255,255,0.3)" stroke-width="4" stroke-linecap="round"/>
      <path d="M122 82 L146 108" stroke="rgba(255,255,255,0.3)" stroke-width="4" stroke-linecap="round"/>`,
    bag: `
      <path d="M74 72 C74 36, 126 36, 126 72" fill="none" stroke="${safeColor}" stroke-width="8" stroke-linecap="round"/>
      <path d="M44 72 L156 72 L166 164 L34 164 Z" fill="${safeColor}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="100" cy="96" r="5" fill="rgba(255,255,255,0.65)"/>
      <line x1="48" y1="84" x2="152" y2="84" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>`,
    perfume: `
      <rect x="82" y="34" width="36" height="22" rx="4" fill="#2c2824"/>
      <rect x="90" y="56" width="20" height="14" rx="2" fill="#d4b072"/>
      <rect x="58" y="70" width="84" height="96" rx="14" fill="${safeColor}" opacity="0.88" stroke="${stroke}" stroke-width="2.5"/>
      <rect x="74" y="96" width="52" height="44" rx="4" fill="#faf8f5" opacity="0.92"/>
      <line x1="82" y1="112" x2="118" y2="112" stroke="#1a1816" stroke-width="2"/>
      <line x1="88" y1="124" x2="112" y2="124" stroke="#8f4f3c" stroke-width="1.8"/>`
  };

  const inner = shapes[silhouette] || shapes.tshirt;
  return `<svg class="garment-svg ${className}" viewBox="0 0 200 190" role="img" aria-hidden="true">${inner}</svg>`;
}
