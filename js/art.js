// Custom glossy vector artwork for Lighters, Sight Gags, Props & 6 Block 420 Crew Room Backdrops

const LIGHTER_PALETTES = [
  { body: "#ffbe3b", bodyDark: "#d97b16", sheen: "#fff4c2" },
  { body: "#4af5b8", bodyDark: "#149c73", sheen: "#d6fff0" },
  { body: "#ff6bd6", bodyDark: "#b8248e", sheen: "#ffd9f4" },
  { body: "#4cd7ff", bodyDark: "#1a7cb8", sheen: "#d9f6ff" },
];

export function renderLighterSVG(variant = 0, mini = false) {
  const p = LIGHTER_PALETTES[variant % LIGHTER_PALETTES.length];
  const uid = "l" + variant + (mini ? "m" : "f") + Math.floor(Math.random() * 99999);
  return [
    '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '  <defs>',
    '    <linearGradient id="' + uid + 'b" x1="0" y1="0" x2="1" y2="1">',
    '      <stop offset="0%" stop-color="' + p.sheen + '"/>',
    '      <stop offset="32%" stop-color="' + p.body + '"/>',
    '      <stop offset="100%" stop-color="' + p.bodyDark + '"/>',
    '    </linearGradient>',
    '    <linearGradient id="' + uid + 'm" x1="0" y1="0" x2="1" y2="0">',
    '      <stop offset="0%" stop-color="#f5f8ff"/>',
    '      <stop offset="45%" stop-color="#b8c4d9"/>',
    '      <stop offset="100%" stop-color="#69748a"/>',
    '    </linearGradient>',
    '    <radialGradient id="' + uid + 'f" cx="50%" cy="65%" r="55%">',
    '      <stop offset="0%" stop-color="#ffffff"/>',
    '      <stop offset="45%" stop-color="#ffe066"/>',
    '      <stop offset="100%" stop-color="#ff6b2b"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <path d="M31 4 C35 9, 36 14, 31 17 C26 14, 27 9, 31 4 Z" fill="url(#' + uid + 'f)"/>',
    '  <circle cx="31" cy="13" r="2.2" fill="#fff"/>',
    '  <rect x="21" y="17" width="16" height="11" rx="3" fill="url(#' + uid + 'm)" stroke="#2c3142" stroke-width="1.4"/>',
    '  <rect x="24" y="19" width="3" height="7" rx="1" fill="#465066" opacity="0.65"/>',
    '  <circle cx="39" cy="21" r="4" fill="#d9e2f2" stroke="#2c3142" stroke-width="1.3"/>',
    '  <rect x="36" y="24" width="8" height="5" rx="2" fill="#ff4757" stroke="#2c3142" stroke-width="1.2"/>',
    '  <rect x="19" y="27" width="26" height="32" rx="8" fill="url(#' + uid + 'b)" stroke="#1d1430" stroke-width="1.8"/>',
    '  <rect x="23" y="31" width="5" height="23" rx="2.5" fill="#ffffff" opacity="0.52"/>',
    '  <circle cx="38" cy="34" r="2.2" fill="#ffffff" opacity="0.45"/>',
    '  <rect x="26" y="45" width="14" height="7" rx="3.5" fill="#18122e" opacity="0.55"/>',
    '  <circle cx="33" cy="48.5" r="1.8" fill="' + p.sheen + '"/>',
    '</svg>',
  ].join("\n");
}

export function renderGagSVG(gagId, mini = false) {
  const uid = "g" + gagId.replace(/[^a-z0-9]/gi, "") + (mini ? "m" : "f") + Math.floor(Math.random() * 99999);
  const inner = getGagInnerArt(gagId);
  return [
    '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '  <defs>',
    '    <radialGradient id="' + uid + 'gum" cx="35%" cy="30%" r="70%">',
    '      <stop offset="0%" stop-color="#ffd1f2"/>',
    '      <stop offset="55%" stop-color="#ff6bd6"/>',
    '      <stop offset="100%" stop-color="#b4248b"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <path d="M12 34 C9 20, 21 10, 34 12 C48 10, 57 22, 54 36 C56 49, 44 57, 31 55 C17 57, 8 46, 12 34 Z" fill="url(#' + uid + 'gum)" stroke="#241136" stroke-width="2" opacity="0.95"/>',
    '  <ellipse cx="23" cy="21" rx="7" ry="4" transform="rotate(-24 23 21)" fill="#ffffff" opacity="0.45"/>',
    '  <g transform="translate(0,1)">' + inner + '</g>',
    '</svg>',
  ].join("\n");
}

function getGagInnerArt(gagId) {
  switch (gagId) {
    case "wax-seal":
      return '<circle cx="33" cy="33" r="13" fill="#e63946" stroke="#5c1018" stroke-width="2"/><circle cx="33" cy="33" r="8.5" fill="none" stroke="#ffb4a2" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M29 33 l3 3 l5 -6" fill="none" stroke="#fff3d6" stroke-width="2.4" stroke-linecap="round"/>';
    case "star-magnet":
      return '<polygon points="32,18 36,27 46,28 38,34 40,44 32,39 24,44 26,34 18,28 28,27" fill="#ffdf4d" stroke="#5a3c00" stroke-width="1.8"/><circle cx="32" cy="32" r="3" fill="#fff"/>';
    case "sculpt-spatula":
      return '<rect x="29" y="16" width="6" height="22" rx="3" fill="#d9e2f2" stroke="#2c3142" stroke-width="1.6"/><path d="M24 36 L40 36 L37 49 L27 49 Z" fill="#ffb84d" stroke="#4a2c00" stroke-width="1.6"/>';
    case "corndog-mic":
      return '<rect x="30" y="38" width="4" height="12" rx="2" fill="#e8c39e" stroke="#4d3219" stroke-width="1.4"/><rect x="24" y="17" width="16" height="23" rx="8" fill="#d97b29" stroke="#4d2608" stroke-width="1.8"/><path d="M26 24 Q32 28 38 24 Q32 31 26 32" fill="none" stroke="#ffe14d" stroke-width="2.2" stroke-linecap="round"/>';
    case "padlock":
      return '<path d="M25 29 V23 C25 18, 39 18, 39 23 V29" fill="none" stroke="#dfe6f5" stroke-width="3.6" stroke-linecap="round"/><rect x="21" y="28" width="22" height="18" rx="4" fill="#ffbe3b" stroke="#4d2f00" stroke-width="1.8"/><circle cx="32" cy="36" r="2.6" fill="#2c1a00"/>';
    case "mini-cone":
      return '<polygon points="32,17 44,44 20,44" fill="#ff6b2b" stroke="#4d1c00" stroke-width="1.8"/><polygon points="27,29 37,29 39,34 25,34" fill="#ffffff"/><rect x="17" y="43" width="30" height="5" rx="2.5" fill="#e04f16" stroke="#4d1c00" stroke-width="1.5"/>';
    case "walkman":
      return '<rect x="20" y="20" width="24" height="26" rx="4" fill="#3a86ff" stroke="#14213d" stroke-width="1.8"/><rect x="24" y="24" width="16" height="10" rx="2" fill="#1b263b"/><circle cx="28" cy="29" r="2.3" fill="#ffbe3b"/><circle cx="36" cy="29" r="2.3" fill="#ffbe3b"/><rect x="24" y="38" width="16" height="4" rx="2" fill="#90e0ef"/>';
    case "golf-ball":
      return '<circle cx="32" cy="33" r="13" fill="#f7f9fc" stroke="#4a5568" stroke-width="1.8"/><circle cx="27" cy="28" r="1.5" fill="#cbd5e1"/><circle cx="34" cy="27" r="1.5" fill="#cbd5e1"/><circle cx="30" cy="34" r="1.5" fill="#cbd5e1"/><circle cx="37" cy="35" r="1.5" fill="#cbd5e1"/><circle cx="26" cy="37" r="1.5" fill="#cbd5e1"/>';
    case "golden-key":
      return '<circle cx="25" cy="32" r="7" fill="none" stroke="#ffd166" stroke-width="4"/><line x1="31" y1="32" x2="47" y2="32" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/><line x1="41" y1="32" x2="41" y2="39" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round"/><line x1="46" y1="32" x2="46" y2="37" stroke="#ffd166" stroke-width="3.2" stroke-linecap="round"/>';
    case "tiny-pencil":
      return '<g transform="rotate(-32 32 32)"><rect x="20" y="27" width="22" height="9" rx="1.5" fill="#ffd166" stroke="#4d3200" stroke-width="1.6"/><polygon points="42,27 50,31.5 42,36" fill="#f4d0a4" stroke="#4d3200" stroke-width="1.4"/><polygon points="47,30 50,31.5 47,33" fill="#222"/><rect x="16" y="27" width="5" height="9" rx="1.5" fill="#ff758f" stroke="#4d1424" stroke-width="1.4"/></g>';
    case "marshmallow":
      return '<rect x="21" y="21" width="22" height="24" rx="8" fill="#fff8eb" stroke="#6c4d32" stroke-width="1.8"/><ellipse cx="32" cy="24" rx="9" ry="3.5" fill="#e6b073" opacity="0.7"/><circle cx="28" cy="33" r="1.7" fill="#3a2618"/><circle cx="36" cy="33" r="1.7" fill="#3a2618"/><path d="M29 38 Q32 41 35 38" fill="none" stroke="#3a2618" stroke-width="1.6" stroke-linecap="round"/>';
    case "record-45":
      return '<circle cx="32" cy="33" r="14" fill="#181826" stroke="#4c4c6d" stroke-width="1.8"/><circle cx="32" cy="33" r="9" fill="none" stroke="#343452" stroke-width="1.2"/><circle cx="32" cy="33" r="5.5" fill="#4af5b8"/><circle cx="32" cy="33" r="2" fill="#181826"/>';
    case "larry-lighter":
      return '<rect x="25" y="24" width="14" height="22" rx="4" fill="#4af5b8" stroke="#103b2c" stroke-width="1.7"/><rect x="26" y="18" width="9" height="7" rx="2" fill="#d9e2f2" stroke="#2c3142" stroke-width="1.3"/><path d="M31 11 C34 14, 34 17, 31 19 C28 17, 28 14, 31 11 Z" fill="#ffbe3b"/>';
    case "umbrella-pick":
      return '<path d="M18 32 C22 18, 42 18, 46 32 Z" fill="#4cd7ff" stroke="#123a54" stroke-width="1.7"/><path d="M25 32 C27 20, 37 20, 39 32 Z" fill="#ffe066"/><line x1="32" y1="32" x2="32" y2="48" stroke="#f4d0a4" stroke-width="2.6" stroke-linecap="round"/>';
    case "bowling-pin":
    default:
      return '<path d="M32 16 C36 16, 36 22, 34 25 C38 30, 39 42, 36 47 L28 47 C25 42, 26 30, 30 25 C28 22, 28 16, 32 16 Z" fill="#ffffff" stroke="#30384f" stroke-width="1.8"/><rect x="29" y="25" width="6" height="2.4" fill="#e63946"/><rect x="28.5" y="29" width="7" height="2.2" fill="#e63946"/>';
  }
}

export function renderPropSVG(type, accent = "#ffbe3b") {
  switch (type) {
    case "mustard-cushion":
      return '<svg viewBox="0 0 120 84" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="10" width="108" height="66" rx="22" fill="#e3a72f" stroke="#4d3105" stroke-width="3.5"/><rect x="12" y="15" width="96" height="52" rx="17" fill="#f3be48"/><path d="M22 23 Q60 15 98 23" fill="none" stroke="#fff2b8" stroke-width="4" stroke-linecap="round" opacity="0.6"/><circle cx="40" cy="44" r="4" fill="#9c6811" opacity="0.65"/><circle cx="80" cy="44" r="4" fill="#9c6811" opacity="0.65"/><path d="M40 44 Q60 49 80 44" fill="none" stroke="#b57a16" stroke-width="2" opacity="0.5"/></svg>';
    case "pizza-stack":
      return '<svg viewBox="0 0 116 82" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="42" width="96" height="28" rx="6" fill="#d9a566" stroke="#4a2e10" stroke-width="3"/><rect x="6" y="22" width="104" height="26" rx="6" fill="#f0c386" stroke="#4a2e10" stroke-width="3"/><rect x="12" y="27" width="92" height="10" rx="3" fill="#ffe1b5" opacity="0.65"/><circle cx="58" cy="34" r="9" fill="#e63946"/><polygon points="58,28 63,37 53,37" fill="#ffd166"/><path d="M22 54 H94" stroke="#b57f42" stroke-width="2.5" stroke-dasharray="6 4"/></svg>';
    case "coffee-drawer":
      return '<svg viewBox="0 0 124 72" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="108" height="52" rx="10" fill="#6f472e" stroke="#29160a" stroke-width="3.2"/><rect x="16" y="18" width="92" height="36" rx="6" fill="#8f5d3c" stroke="#3d2312" stroke-width="2.2"/><rect x="48" y="31" width="28" height="9" rx="4.5" fill="#ffbe3b" stroke="#4d3000" stroke-width="2"/><rect x="20" y="21" width="84" height="5" rx="2.5" fill="#c7956d" opacity="0.4"/></svg>';
    case "tv-stand":
      return '<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="100" height="64" rx="14" fill="#232946" stroke="#0d1021" stroke-width="3.5"/><rect x="18" y="18" width="84" height="44" rx="8" fill="#2dd4bf" opacity="0.88"/><path d="M24 26 L56 26 L36 56 L22 56 Z" fill="#ffffff" opacity="0.28"/><circle cx="94" cy="67" r="3" fill="#ff6bd6"/><rect x="44" y="74" width="32" height="9" rx="4" fill="#3a4266"/></svg>';
    case "chip-bowl":
      return '<svg viewBox="0 0 96 76" xmlns="http://www.w3.org/2000/svg"><polygon points="24,28 36,12 48,28" fill="#ffd166" stroke="#7d4f00" stroke-width="2"/><polygon points="44,27 58,10 68,28" fill="#ffbe3b" stroke="#7d4f00" stroke-width="2"/><polygon points="56,30 72,16 78,32" fill="#ffe18c" stroke="#7d4f00" stroke-width="2"/><path d="M12 28 H84 C82 56, 68 68, 48 68 C28 68, 14 56, 12 28 Z" fill="#ff6bd6" stroke="#3d1136" stroke-width="3.2"/><path d="M20 35 H76" stroke="#ffd4f3" stroke-width="4" stroke-linecap="round" opacity="0.6"/></svg>';
    case "lava-lamp":
      return '<svg viewBox="0 0 74 110" xmlns="http://www.w3.org/2000/svg"><polygon points="24,18 50,18 44,6 30,6" fill="#9ea8c4" stroke="#23283d" stroke-width="2.5"/><polygon points="22,18 52,18 58,74 16,74" fill="#5e2bff" stroke="#1e104d" stroke-width="3" opacity="0.92"/><circle cx="34" cy="40" r="10" fill="#ff6bd6" opacity="0.88"/><circle cx="43" cy="58" r="8" fill="#ffbe3b" opacity="0.9"/><path d="M26 24 L22 66" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.4"/><polygon points="16,74 58,74 52,102 22,102" fill="#7c87a6" stroke="#23283d" stroke-width="2.8"/></svg>';
    case "recliner-side":
      return '<svg viewBox="0 0 112 96" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="14" width="84" height="72" rx="20" fill="#9d4edd" stroke="#2b1047" stroke-width="3.5"/><rect x="22" y="22" width="68" height="36" rx="14" fill="#b86bff"/><rect x="10" y="44" width="22" height="38" rx="10" fill="#7b2cbf" stroke="#2b1047" stroke-width="2.8"/><rect x="80" y="44" width="22" height="38" rx="10" fill="#7b2cbf" stroke="#2b1047" stroke-width="2.8"/><path d="M30 30 Q56 24 82 30" stroke="#f0d9ff" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/></svg>';
    case "larry-pockets":
      return '<svg viewBox="0 0 104 82" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="12" width="84" height="58" rx="14" fill="#2d4c7c" stroke="#101d33" stroke-width="3.2"/><path d="M20 26 H84 V48 C84 58, 72 64, 52 64 C32 64, 20 58, 20 48 Z" fill="#f7f2e7" stroke="#5c5346" stroke-width="2.5"/><path d="M26 20 H78" stroke="#ffbe3b" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="52" cy="45" r="5" fill="#d9cbb8"/></svg>';
    case "podium-cloth":
      return '<svg viewBox="0 0 110 106" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="12" width="86" height="18" rx="6" fill="#7c4a2d" stroke="#2e180c" stroke-width="3"/><path d="M20 30 H90 L84 96 H26 Z" fill="#1d3557" stroke="#0c1829" stroke-width="3.2"/><circle cx="55" cy="58" r="14" fill="#e63946" stroke="#ffbe3b" stroke-width="2.6"/><path d="M49 58 H61 M55 52 V64" stroke="#fff2c2" stroke-width="2.6" stroke-linecap="round"/></svg>';
    case "stamp-carousel":
      return '<svg viewBox="0 0 104 86" xmlns="http://www.w3.org/2000/svg"><ellipse cx="52" cy="68" rx="40" ry="11" fill="#3a405a" stroke="#141724" stroke-width="3"/><rect x="46" y="16" width="12" height="52" rx="4" fill="#9ea8c4" stroke="#1e2233" stroke-width="2.5"/><rect x="18" y="34" width="22" height="26" rx="5" fill="#e63946" stroke="#470f15" stroke-width="2.5"/><rect x="64" y="34" width="22" height="26" rx="5" fill="#4cc9f0" stroke="#123847" stroke-width="2.5"/><circle cx="52" cy="14" r="7" fill="#ffbe3b" stroke="#4a3000" stroke-width="2.2"/></svg>';
    case "confetti-pile":
      return '<svg viewBox="0 0 112 72" xmlns="http://www.w3.org/2000/svg"><path d="M10 58 Q30 16 56 24 Q84 14 102 58 Z" fill="#ffd166" stroke="#4d3200" stroke-width="3"/><rect x="26" y="34" width="12" height="7" rx="2" transform="rotate(-18 26 34)" fill="#ff6bd6"/><rect x="52" y="28" width="13" height="7" rx="2" transform="rotate(22 52 28)" fill="#4af5b8"/><rect x="70" y="40" width="12" height="7" rx="2" transform="rotate(-12 70 40)" fill="#4cd7ff"/><circle cx="44" cy="46" r="4.5" fill="#e63946"/></svg>';
    case "filing-drawer":
      return '<svg viewBox="0 0 100 108" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="8" width="76" height="92" rx="10" fill="#5c677d" stroke="#1d222e" stroke-width="3.2"/><rect x="20" y="16" width="60" height="34" rx="5" fill="#7d89a3" stroke="#2c3345" stroke-width="2.2"/><rect x="20" y="56" width="60" height="34" rx="5" fill="#7d89a3" stroke="#2c3345" stroke-width="2.2"/><rect x="38" y="28" width="24" height="8" rx="3" fill="#ffbe3b"/><rect x="38" y="68" width="24" height="8" rx="3" fill="#ffbe3b"/></svg>';
    case "golden-scissors":
      return '<svg viewBox="0 0 116 74" xmlns="http://www.w3.org/2000/svg"><path d="M40 36 L106 16 L102 28 L46 44 Z" fill="#ffe066" stroke="#5c3e00" stroke-width="2.6"/><path d="M40 38 L106 58 L102 46 L46 30 Z" fill="#ffbe3b" stroke="#5c3e00" stroke-width="2.6"/><circle cx="24" cy="24" r="12" fill="none" stroke="#ffbe3b" stroke-width="6"/><circle cx="24" cy="50" r="12" fill="none" stroke="#ffbe3b" stroke-width="6"/><circle cx="52" cy="37" r="4" fill="#fff"/></svg>';
    case "coin-sack":
      return '<svg viewBox="0 0 92 94" xmlns="http://www.w3.org/2000/svg"><path d="M32 24 C20 34, 14 54, 18 74 C22 86, 70 86, 74 74 C78 54, 72 34, 60 24 Z" fill="#d9b37c" stroke="#473318" stroke-width="3.2"/><path d="M32 24 L24 10 L46 16 L68 10 L60 24 Z" fill="#e8c896" stroke="#473318" stroke-width="2.8"/><rect x="30" y="21" width="32" height="7" rx="3.5" fill="#e63946"/><circle cx="46" cy="56" r="13" fill="#ffbe3b" stroke="#6b4400" stroke-width="2.2"/></svg>';
    case "nacho-tray":
      return '<svg viewBox="0 0 116 74" xmlns="http://www.w3.org/2000/svg"><polygon points="14,42 102,42 92,66 24,66" fill="#e63946" stroke="#4a0f15" stroke-width="3"/><polygon points="24,42 38,16 54,42" fill="#ffd166" stroke="#7d4f00" stroke-width="2.2"/><polygon points="46,42 62,14 78,42" fill="#ffbe3b" stroke="#7d4f00" stroke-width="2.2"/><polygon points="68,42 82,20 94,42" fill="#ffe066" stroke="#7d4f00" stroke-width="2.2"/><circle cx="58" cy="34" r="7" fill="#ff7b00" opacity="0.9"/></svg>';
    case "popcorn-machine":
      return '<svg viewBox="0 0 96 112" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="10" width="68" height="16" rx="6" fill="#e63946" stroke="#470f15" stroke-width="3"/><rect x="18" y="26" width="60" height="54" rx="4" fill="#d9f6ff" stroke="#23304d" stroke-width="3" opacity="0.92"/><circle cx="34" cy="64" r="8" fill="#fff3b0"/><circle cx="48" cy="60" r="9" fill="#ffe066"/><circle cx="62" cy="65" r="8" fill="#fff3b0"/><circle cx="42" cy="71" r="7" fill="#ffd166"/><rect x="14" y="80" width="68" height="24" rx="6" fill="#e63946" stroke="#470f15" stroke-width="3"/></svg>';
    case "car-speaker":
      return '<svg viewBox="0 0 92 92" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="12" width="56" height="68" rx="16" fill="#8d99ae" stroke="#1d2330" stroke-width="3.2"/><circle cx="46" cy="46" r="19" fill="#2b2d42"/><path d="M33 38 H59 M31 46 H61 M33 54 H59" stroke="#8d99ae" stroke-width="2.6" stroke-linecap="round"/><circle cx="46" cy="20" r="3" fill="#4af5b8"/></svg>';
    case "cup-stack":
      return '<svg viewBox="0 0 92 98" xmlns="http://www.w3.org/2000/svg"><polygon points="22,44 70,44 62,90 30,90" fill="#4cd7ff" stroke="#123a54" stroke-width="3"/><polygon points="26,24 66,24 60,52 32,52" fill="#ff6bd6" stroke="#471038" stroke-width="3"/><rect x="20" y="18" width="52" height="8" rx="4" fill="#ffffff" stroke="#2c3142" stroke-width="2.2"/><line x1="48" y1="6" x2="54" y2="20" stroke="#ffe066" stroke-width="4" stroke-linecap="round"/></svg>';
    case "tailgate-quilt":
      return '<svg viewBox="0 0 120 82" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="12" width="104" height="58" rx="14" fill="#7209b7" stroke="#240046" stroke-width="3.2"/><rect x="18" y="20" width="26" height="20" rx="4" fill="#ffbe3b"/><rect x="48" y="20" width="26" height="20" rx="4" fill="#4af5b8"/><rect x="78" y="20" width="24" height="20" rx="4" fill="#ff6bd6"/><rect x="18" y="44" width="40" height="18" rx="4" fill="#4cd7ff"/><rect x="62" y="44" width="40" height="18" rx="4" fill="#ff9f1c"/></svg>';
    case "ufo-cooler":
      return '<svg viewBox="0 0 112 86" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="26" width="88" height="50" rx="12" fill="#4af5b8" stroke="#0f4735" stroke-width="3.2"/><rect x="8" y="14" width="96" height="18" rx="8" fill="#ffffff" stroke="#1e2d3d" stroke-width="3"/><ellipse cx="56" cy="52" rx="22" ry="9" fill="#2b2d42"/><circle cx="46" cy="52" r="3" fill="#ffe066"/><circle cx="56" cy="52" r="3" fill="#ff6bd6"/><circle cx="66" cy="52" r="3" fill="#4cd7ff"/></svg>';
    case "velvet-rope":
      return '<svg viewBox="0 0 124 80" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="14" width="12" height="56" rx="5" fill="#ffbe3b" stroke="#4a3000" stroke-width="2.6"/><rect x="102" y="14" width="12" height="56" rx="5" fill="#ffbe3b" stroke="#4a3000" stroke-width="2.6"/><path d="M20 26 Q62 66 104 26" fill="none" stroke="#d90429" stroke-width="11" stroke-linecap="round"/><path d="M24 26 Q62 60 100 26" fill="none" stroke="#ff758f" stroke-width="3" stroke-linecap="round" opacity="0.6"/></svg>';
    case "candle-box":
      return '<svg viewBox="0 0 104 88" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="14" width="14" height="32" rx="4" fill="#fff3d6" stroke="#594324" stroke-width="2.4"/><rect x="46" y="8" width="14" height="38" rx="4" fill="#ffe0a3" stroke="#594324" stroke-width="2.4"/><rect x="66" y="18" width="14" height="28" rx="4" fill="#fff3d6" stroke="#594324" stroke-width="2.4"/><circle cx="53" cy="5" r="4" fill="#ffbe3b"/><rect x="12" y="38" width="80" height="40" rx="8" fill="#7f4f24" stroke="#2e1a09" stroke-width="3"/></svg>';
    case "display-case":
      return '<svg viewBox="0 0 108 100" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="10" width="80" height="58" rx="10" fill="#a8e6ff" stroke="#1d3557" stroke-width="3" opacity="0.72"/><path d="M22 18 L48 18 L32 60 L18 60 Z" fill="#ffffff" opacity="0.35"/><rect x="10" y="68" width="88" height="24" rx="6" fill="#5e172a" stroke="#24070f" stroke-width="3"/><rect x="36" y="76" width="36" height="8" rx="3" fill="#ffbe3b"/></svg>';
    case "padlocked-crate":
      return '<svg viewBox="0 0 112 92" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="12" width="92" height="70" rx="10" fill="#b07d4f" stroke="#3b2511" stroke-width="3.2"/><line x1="12" y1="34" x2="100" y2="34" stroke="#5c3a1b" stroke-width="3"/><line x1="12" y1="58" x2="100" y2="58" stroke="#5c3a1b" stroke-width="3"/><rect x="46" y="36" width="20" height="18" rx="4" fill="#ffbe3b" stroke="#472d00" stroke-width="2.4"/></svg>';
    case "retro-arcade":
      return '<svg viewBox="0 0 98 112" xmlns="http://www.w3.org/2000/svg"><path d="M18 10 H80 L84 62 L90 76 V104 H8 V76 L14 62 Z" fill="#3a0ca3" stroke="#14043b" stroke-width="3.2"/><rect x="24" y="16" width="50" height="12" rx="4" fill="#ff6bd6"/><rect x="22" y="32" width="54" height="32" rx="6" fill="#10182b" stroke="#4cd7ff" stroke-width="2.5"/><circle cx="34" cy="74" r="5" fill="#ffbe3b"/><circle cx="58" cy="74" r="4" fill="#4af5b8"/><circle cx="70" cy="74" r="4" fill="#ff6bd6"/></svg>';
    case "bowling-bag":
      return '<svg viewBox="0 0 110 88" xmlns="http://www.w3.org/2000/svg"><path d="M32 24 C32 8, 78 8, 78 24" fill="none" stroke="#ffbe3b" stroke-width="5.5" stroke-linecap="round"/><rect x="12" y="24" width="86" height="54" rx="18" fill="#4361ee" stroke="#141e54" stroke-width="3.2"/><rect x="16" y="42" width="78" height="14" fill="#ff6bd6"/><circle cx="55" cy="49" r="9" fill="#1a1a2e"/><circle cx="52" cy="46" r="1.8" fill="#fff"/><circle cx="58" cy="46" r="1.8" fill="#fff"/><circle cx="55" cy="51" r="1.8" fill="#fff"/></svg>';
    case "vending-machine":
      return '<svg viewBox="0 0 98 114" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="8" width="78" height="98" rx="10" fill="#e63946" stroke="#470f15" stroke-width="3.2"/><rect x="18" y="16" width="46" height="56" rx="5" fill="#1d2d44" stroke="#8ecae6" stroke-width="2.2"/><rect x="24" y="24" width="12" height="14" rx="3" fill="#4af5b8"/><rect x="42" y="24" width="12" height="14" rx="3" fill="#ffbe3b"/><rect x="24" y="46" width="12" height="14" rx="3" fill="#ff6bd6"/><rect x="42" y="46" width="12" height="14" rx="3" fill="#4cd7ff"/><rect x="20" y="80" width="58" height="16" rx="5" fill="#10182b"/></svg>';
    case "mystery-tote":
    default:
      return '<svg viewBox="0 0 108 82" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="14" width="92" height="16" rx="6" fill="' + accent + '" stroke="#231638" stroke-width="3"/><polygon points="14,30 94,30 88,72 20,72" fill="#2e2652" stroke="#120d26" stroke-width="3"/><rect x="38" y="42" width="32" height="16" rx="4" fill="#ffffff" opacity="0.22"/></svg>';
  }
}

export function renderRoomBackdropSVG(roomId) {
  const configs = {
    "living-room": {
      wallTop: "#1f163b", wallBot: "#2c1e4a", floor: "#221833", accent: "#ffbe3b", glow: "#2dd4bf",
      extra: '<rect x="48" y="34" width="150" height="118" rx="14" fill="#0d1330" stroke="#4c3978" stroke-width="5"/><circle cx="88" cy="68" r="16" fill="#ffe69e" opacity="0.9"/><circle cx="156" cy="62" r="2.5" fill="#fff"/><circle cx="172" cy="94" r="2" fill="#4af5b8"/><line x1="123" y1="34" x2="123" y2="152" stroke="#4c3978" stroke-width="4"/><line x1="48" y1="94" x2="198" y2="94" stroke="#4c3978" stroke-width="4"/><rect x="150" y="176" width="420" height="145" rx="34" fill="#c98d1d" stroke="#4d3105" stroke-width="5"/><rect x="132" y="232" width="38" height="112" rx="18" fill="#b37a14" stroke="#4d3105" stroke-width="4"/><rect x="550" y="232" width="38" height="112" rx="18" fill="#b37a14" stroke="#4d3105" stroke-width="4"/><ellipse cx="380" cy="435" rx="285" ry="72" fill="#4a2b78" opacity="0.65" stroke="#ff6bd6" stroke-width="3" stroke-dasharray="10 8"/><circle cx="660" cy="110" r="110" fill="url(#lampGlow)"/>'
    },
    "town-hall": {
      wallTop: "#1a2238", wallBot: "#2b3554", floor: "#202438", accent: "#e63946", glow: "#ffbe3b",
      extra: '<rect x="34" y="20" width="46" height="290" rx="8" fill="#3b476b" stroke="#181f33" stroke-width="4"/><rect x="680" y="20" width="46" height="290" rx="8" fill="#3b476b" stroke="#181f33" stroke-width="4"/><rect x="210" y="34" width="340" height="82" rx="14" fill="#141c30" stroke="#ffbe3b" stroke-width="4"/><text x="380" y="84" text-anchor="middle" fill="#ffe69e" font-family="Fredoka, sans-serif" font-size="26" font-weight="700">BLOCK 420 TOWN HALL</text><polygon points="220,320 540,320 620,540 140,540" fill="#8f1d2c" opacity="0.72"/>'
    },
    "drive-in": {
      wallTop: "#090f26", wallBot: "#142247", floor: "#151a2e", accent: "#4cd7ff", glow: "#ff6bd6",
      extra: '<rect x="130" y="24" width="500" height="175" rx="14" fill="#1b2a52" stroke="#4cd7ff" stroke-width="4"/><rect x="148" y="38" width="464" height="145" rx="8" fill="#0d1730"/><polygon points="620,360 150,40 150,180" fill="#4cd7ff" opacity="0.09"/><circle cx="62" cy="54" r="2.5" fill="#fff"/><circle cx="96" cy="96" r="2" fill="#ffe066"/><circle cx="688" cy="64" r="3" fill="#fff"/><circle cx="714" cy="112" r="2.5" fill="#ff6bd6"/><rect x="60" y="260" width="640" height="44" rx="12" fill="#2c3e6b" stroke="#10182b" stroke-width="4"/>'
    },
    "wax-museum": {
      wallTop: "#2b0d1b", wallBot: "#421428", floor: "#210c16", accent: "#ffbe3b", glow: "#ff6bd6",
      extra: '<path d="M90 310 V95 C90 45, 250 45, 250 95 V310 Z" fill="#1d0912" stroke="#ffbe3b" stroke-width="3.5" opacity="0.8"/><path d="M300 310 V80 C300 30, 460 30, 460 80 V310 Z" fill="#1d0912" stroke="#ffbe3b" stroke-width="3.5" opacity="0.8"/><path d="M510 310 V95 C510 45, 670 45, 670 95 V310 Z" fill="#1d0912" stroke="#ffbe3b" stroke-width="3.5" opacity="0.8"/><rect x="40" y="340" width="680" height="165" rx="20" fill="#591229" opacity="0.55" stroke="#ffbe3b" stroke-width="2" stroke-dasharray="8 8"/>'
    },
    "storage-auction": {
      wallTop: "#1a1829", wallBot: "#2a2740", floor: "#1c1b26", accent: "#4af5b8", glow: "#ffbe3b",
      extra: '<rect x="70" y="20" width="620" height="185" rx="10" fill="#32354a" stroke="#161824" stroke-width="5"/><line x1="74" y1="54" x2="686" y2="54" stroke="#222536" stroke-width="4"/><line x1="74" y1="88" x2="686" y2="88" stroke="#222536" stroke-width="4"/><line x1="74" y1="122" x2="686" y2="122" stroke="#222536" stroke-width="4"/><line x1="74" y1="156" x2="686" y2="156" stroke="#222536" stroke-width="4"/><polygon points="350,20 410,20 530,360 230,360" fill="#ffbe3b" opacity="0.08"/>'
    },
    "bowling-alley": {
      wallTop: "#131036", wallBot: "#241957", floor: "#2c1f40", accent: "#ff6bd6", glow: "#4af5b8",
      extra: '<polygon points="150,200 610,200 720,540 40,540" fill="#3b2654"/><line x1="265" y1="200" x2="210" y2="540" stroke="#ff6bd6" stroke-width="3" opacity="0.55"/><line x1="380" y1="200" x2="380" y2="540" stroke="#4cd7ff" stroke-width="3" opacity="0.55"/><line x1="495" y1="200" x2="550" y2="540" stroke="#4af5b8" stroke-width="3" opacity="0.55"/><rect x="200" y="34" width="360" height="72" rx="16" fill="#120b2e" stroke="#ff6bd6" stroke-width="4"/><text x="380" y="79" text-anchor="middle" fill="#4af5b8" font-family="Fredoka, sans-serif" font-size="25" font-weight="700">CH.11 ALL-NIGHT LANES</text>'
    }
  };

  const c = configs[roomId] || configs["living-room"];
  return [
    '<svg viewBox="0 0 760 540" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">',
    '  <defs>',
    '    <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1">',
    '      <stop offset="0%" stop-color="' + c.wallTop + '"/>',
    '      <stop offset="100%" stop-color="' + c.wallBot + '"/>',
    '    </linearGradient>',
    '    <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">',
    '      <stop offset="0%" stop-color="' + c.accent + '" stop-opacity="0.32"/>',
    '      <stop offset="100%" stop-color="' + c.accent + '" stop-opacity="0"/>',
    '    </radialGradient>',
    '    <radialGradient id="floorGlow" cx="50%" cy="40%" r="60%">',
    '      <stop offset="0%" stop-color="' + c.glow + '" stop-opacity="0.16"/>',
    '      <stop offset="100%" stop-color="' + c.glow + '" stop-opacity="0"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <rect x="0" y="0" width="760" height="315" fill="url(#wallG)"/>',
    '  <rect x="0" y="315" width="760" height="225" fill="' + c.floor + '"/>',
    '  <line x1="0" y1="315" x2="760" y2="315" stroke="' + c.accent + '" stroke-width="3" opacity="0.4"/>',
    '  <ellipse cx="380" cy="390" rx="340" ry="130" fill="url(#floorGlow)"/>',
    '  ' + c.extra,
    '  <circle cx="110" cy="140" r="2.2" fill="#fff" opacity="0.45"/>',
    '  <circle cx="290" cy="90" r="1.8" fill="#ffe69e" opacity="0.5"/>',
    '  <circle cx="480" cy="128" r="2.4" fill="#4af5b8" opacity="0.45"/>',
    '  <circle cx="630" cy="170" r="2" fill="#ff6bd6" opacity="0.45"/>',
    '  <circle cx="220" cy="240" r="1.6" fill="#fff" opacity="0.35"/>',
    '  <circle cx="560" cy="260" r="2" fill="#4cd7ff" opacity="0.4"/>',
    '</svg>',
  ].join("\n");
}
