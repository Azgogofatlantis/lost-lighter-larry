// Studio-grade glossy vector artwork for Heroic Lighters, Sight Gags, Shaded Props & 6 Illustrated Block 420 Crew Rooms

let _uidSeq = 0;
function uid(prefix) {
  _uidSeq += 1;
  return prefix + _uidSeq;
}

const LIGHTER_PALETTES = [
  { body: "#ffbe3b", bodyMid: "#ff9524", bodyDark: "#b84f08", sheen: "#fff6cc", glow: "#ffcf54" },
  { body: "#4af5b8", bodyMid: "#1fd49a", bodyDark: "#0b7556", sheen: "#dbfff2", glow: "#52ffc1" },
  { body: "#ff6bd6", bodyMid: "#e33bb5", bodyDark: "#8f1570", sheen: "#ffddf6", glow: "#ff7be0" },
  { body: "#4cd7ff", bodyMid: "#22a8e8", bodyDark: "#10598a", sheen: "#ddf7ff", glow: "#5ee0ff" },
];

export function renderLighterSVG(variant = 0, mini = false) {
  const p = LIGHTER_PALETTES[variant % LIGHTER_PALETTES.length];
  const id = uid("lt");
  const flameCls = mini ? "" : ' class="lighter-flame"';
  return [
    '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '  <defs>',
    '    <linearGradient id="' + id + 'b" x1="0.1" y1="0" x2="0.95" y2="1">',
    '      <stop offset="0%" stop-color="' + p.sheen + '"/>',
    '      <stop offset="28%" stop-color="' + p.body + '"/>',
    '      <stop offset="72%" stop-color="' + p.bodyMid + '"/>',
    '      <stop offset="100%" stop-color="' + p.bodyDark + '"/>',
    '    </linearGradient>',
    '    <linearGradient id="' + id + 'm" x1="0" y1="0" x2="1" y2="0">',
    '      <stop offset="0%" stop-color="#ffffff"/>',
    '      <stop offset="30%" stop-color="#d2dceb"/>',
    '      <stop offset="68%" stop-color="#8b98b2"/>',
    '      <stop offset="100%" stop-color="#4e586e"/>',
    '    </linearGradient>',
    '    <radialGradient id="' + id + 'f" cx="50%" cy="68%" r="55%">',
    '      <stop offset="0%" stop-color="#ffffff"/>',
    '      <stop offset="40%" stop-color="#ffe873"/>',
    '      <stop offset="80%" stop-color="#ff7a29"/>',
    '      <stop offset="100%" stop-color="#ff3d2e" stop-opacity="0.9"/>',
    '    </radialGradient>',
    '    <radialGradient id="' + id + 'h" cx="50%" cy="50%" r="50%">',
    '      <stop offset="0%" stop-color="#ffe680" stop-opacity="0.7"/>',
    '      <stop offset="100%" stop-color="#ff8c2b" stop-opacity="0"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <circle cx="31" cy="12" r="11" fill="url(#' + id + 'h)"/>',
    '  <g' + flameCls + '>',
    '    <path d="M31 2 C36 8, 37 14, 31 18 C25 14, 26 8, 31 2 Z" fill="url(#' + id + 'f)"/>',
    '    <path d="M31 8 C33.4 11, 33.4 14.5, 31 16.2 C28.6 14.5, 28.6 11, 31 8 Z" fill="#ffffff"/>',
    '  </g>',
    '  <rect x="20" y="17" width="17" height="11" rx="3.2" fill="url(#' + id + 'm)" stroke="#1f2433" stroke-width="1.4"/>',
    '  <rect x="23" y="19" width="2.8" height="7" rx="1" fill="#3a4359" opacity="0.7"/>',
    '  <rect x="28" y="19" width="2.8" height="7" rx="1" fill="#3a4359" opacity="0.55"/>',
    '  <circle cx="39.5" cy="21" r="4.2" fill="#e6eefc" stroke="#1f2433" stroke-width="1.3"/>',
    '  <circle cx="39.5" cy="21" r="1.6" fill="#707d96"/>',
    '  <rect x="36" y="24" width="9" height="5.2" rx="2.2" fill="#ff3b52" stroke="#2c0b14" stroke-width="1.2"/>',
    '  <rect x="18" y="27" width="28" height="33" rx="8.5" fill="url(#' + id + 'b)" stroke="#19112b" stroke-width="1.9"/>',
    '  <path d="M20 42 Q32 45 44 42 L44 52 C44 56 41 58 37 58 L27 58 C23 58 20 56 20 52 Z" fill="#ffffff" opacity="0.14"/>',
    '  <rect x="22" y="30" width="5.2" height="25" rx="2.6" fill="#ffffff" opacity="0.58"/>',
    '  <circle cx="40" cy="33" r="2.2" fill="#ffffff" opacity="0.5"/>',
    '  <rect x="25" y="45" width="14" height="7.5" rx="3.7" fill="#161029" opacity="0.62"/>',
    '  <circle cx="32" cy="48.8" r="2" fill="' + p.sheen + '"/>',
    '</svg>',
  ].join("\n");
}

export function renderGagSVG(gagId, mini = false) {
  const id = uid("gg");
  const inner = getGagInnerArt(gagId);
  return [
    '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
    '  <defs>',
    '    <radialGradient id="' + id + 'gum" cx="32%" cy="28%" r="72%">',
    '      <stop offset="0%" stop-color="#ffe0f7"/>',
    '      <stop offset="48%" stop-color="#ff6bd6"/>',
    '      <stop offset="100%" stop-color="#9e1b78"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <path d="M12 34 C9 20, 21 10, 34 12 C48 10, 57 22, 54 36 C56 49, 44 57, 31 55 C17 57, 8 46, 12 34 Z" fill="url(#' + id + 'gum)" stroke="#241136" stroke-width="2" opacity="0.96"/>',
    '  <ellipse cx="23" cy="20" rx="7.5" ry="4" transform="rotate(-24 23 20)" fill="#ffffff" opacity="0.52"/>',
    '  <circle cx="44" cy="46" r="2.5" fill="#ffffff" opacity="0.32"/>',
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
  const id = uid("pr");
  switch (type) {
    case "mustard-cushion":
      return [
        '<svg viewBox="0 0 120 88" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffdc73"/><stop offset="45%" stop-color="#ebb034"/><stop offset="100%" stop-color="#b57410"/></linearGradient></defs>',
        '  <ellipse cx="60" cy="78" rx="50" ry="7" fill="#000" opacity="0.38"/>',
        '  <rect x="6" y="8" width="108" height="68" rx="24" fill="url(#' + id + ')" stroke="#472b04" stroke-width="3.2"/>',
        '  <rect x="12" y="13" width="96" height="54" rx="19" fill="none" stroke="#fff3c4" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.55"/>',
        '  <path d="M22 20 Q60 11 98 20" fill="none" stroke="#fff8d6" stroke-width="4.5" stroke-linecap="round" opacity="0.65"/>',
        '  <circle cx="40" cy="43" r="5" fill="#7d4c08" opacity="0.72"/><circle cx="39" cy="41.8" r="1.8" fill="#ffe28a"/>',
        '  <circle cx="80" cy="43" r="5" fill="#7d4c08" opacity="0.72"/><circle cx="79" cy="41.8" r="1.8" fill="#ffe28a"/>',
        '  <path d="M40 43 Q60 51 80 43" fill="none" stroke="#8a5409" stroke-width="2.2" opacity="0.55"/>',
        '</svg>'
      ].join("");

    case "pizza-stack":
      return [
        '<svg viewBox="0 0 116 88" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f7d099"/><stop offset="100%" stop-color="#c98e4b"/></linearGradient></defs>',
        '  <ellipse cx="58" cy="78" rx="48" ry="7" fill="#000" opacity="0.4"/>',
        '  <rect x="10" y="44" width="96" height="30" rx="6" fill="#c98e4b" stroke="#47290b" stroke-width="3"/>',
        '  <path d="M16 56 H100" stroke="#8f5b24" stroke-width="2.2" stroke-dasharray="6 4"/>',
        '  <rect x="6" y="20" width="104" height="28" rx="6" fill="url(#' + id + ')" stroke="#47290b" stroke-width="3"/>',
        '  <path d="M12 25 H104" stroke="#fff0d4" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>',
        '  <circle cx="58" cy="34" r="10.5" fill="#e63946" stroke="#590d14" stroke-width="1.6"/>',
        '  <polygon points="58,27 64,38 52,38" fill="#ffd166"/>',
        '  <circle cx="56" cy="34" r="1.7" fill="#c1121f"/><circle cx="60" cy="35" r="1.5" fill="#c1121f"/>',
        '  <circle cx="24" cy="34" r="3" fill="#b87c35" opacity="0.45"/><circle cx="92" cy="31" r="2.5" fill="#b87c35" opacity="0.4"/>',
        '</svg>'
      ].join("");

    case "coffee-drawer":
      return [
        '<svg viewBox="0 0 124 78" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a86d47"/><stop offset="100%" stop-color="#5c361e"/></linearGradient></defs>',
        '  <ellipse cx="62" cy="70" rx="52" ry="6.5" fill="#000" opacity="0.42"/>',
        '  <rect x="8" y="8" width="108" height="56" rx="10" fill="url(#' + id + ')" stroke="#261307" stroke-width="3.2"/>',
        '  <rect x="16" y="16" width="92" height="40" rx="6" fill="#7d4d2f" stroke="#361c0c" stroke-width="2.2"/>',
        '  <path d="M20 22 H104" stroke="#d9a57e" stroke-width="3" stroke-linecap="round" opacity="0.42"/>',
        '  <path d="M22 46 Q62 42 102 48" stroke="#472713" stroke-width="1.6" fill="none" opacity="0.5"/>',
        '  <rect x="46" y="31" width="32" height="10" rx="5" fill="#ffd166" stroke="#4d2e00" stroke-width="2"/>',
        '  <line x1="51" y1="34" x2="73" y2="34" stroke="#fff7d6" stroke-width="2" stroke-linecap="round"/>',
        '</svg>'
      ].join("");

    case "tv-stand":
      return [
        '<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6fffe9"/><stop offset="55%" stop-color="#2dd4bf"/><stop offset="100%" stop-color="#0f766e"/></linearGradient></defs>',
        '  <ellipse cx="60" cy="88" rx="46" ry="6.5" fill="#000" opacity="0.45"/>',
        '  <rect x="10" y="10" width="100" height="66" rx="14" fill="#232946" stroke="#0b0e1c" stroke-width="3.4"/>',
        '  <rect x="18" y="18" width="84" height="46" rx="8" fill="url(#' + id + ')" stroke="#0f2f38" stroke-width="2"/>',
        '  <path d="M20 28 H100 M20 38 H100 M20 48 H100 M20 58 H100" stroke="#ffffff" stroke-width="1" opacity="0.16"/>',
        '  <path d="M24 22 L58 22 L38 60 L22 60 Z" fill="#ffffff" opacity="0.32"/>',
        '  <circle cx="94" cy="70" r="3.2" fill="#ff6bd6"/><circle cx="83" cy="70" r="2.6" fill="#4af5b8"/>',
        '  <rect x="40" y="76" width="40" height="10" rx="4" fill="#3a4266" stroke="#0b0e1c" stroke-width="2.4"/>',
        '</svg>'
      ].join("");

    case "chip-bowl":
      return [
        '<svg viewBox="0 0 96 82" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff9be6"/><stop offset="50%" stop-color="#ff5cc8"/><stop offset="100%" stop-color="#9e1c78"/></linearGradient></defs>',
        '  <ellipse cx="48" cy="74" rx="34" ry="6" fill="#000" opacity="0.4"/>',
        '  <polygon points="22,30 36,10 48,30" fill="#ffe066" stroke="#7a4c00" stroke-width="2"/>',
        '  <polygon points="42,29 58,8 69,30" fill="#ffbe3b" stroke="#7a4c00" stroke-width="2"/>',
        '  <polygon points="55,31 73,15 80,33" fill="#fff0a6" stroke="#7a4c00" stroke-width="2"/>',
        '  <path d="M10 30 H86 C84 58, 69 72, 48 72 C27 72, 12 58, 10 30 Z" fill="url(#' + id + ')" stroke="#380b2f" stroke-width="3.2"/>',
        '  <path d="M18 37 H78" stroke="#ffe0f7" stroke-width="4.5" stroke-linecap="round" opacity="0.68"/>',
        '</svg>'
      ].join("");

    case "lava-lamp":
      return [
        '<svg viewBox="0 0 74 114" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#31107a"/></linearGradient></defs>',
        '  <ellipse cx="37" cy="106" rx="22" ry="5.5" fill="#000" opacity="0.42"/>',
        '  <polygon points="24,18 50,18 44,6 30,6" fill="#b8c4de" stroke="#23283d" stroke-width="2.5"/>',
        '  <polygon points="22,18 52,18 58,76 16,76" fill="url(#' + id + ')" stroke="#1e104d" stroke-width="3"/>',
        '  <circle cx="34" cy="39" r="10.5" fill="#ff6bd6" opacity="0.92"/>',
        '  <circle cx="44" cy="59" r="8.5" fill="#ffbe3b" opacity="0.95"/>',
        '  <circle cx="29" cy="64" r="4.5" fill="#4af5b8" opacity="0.88"/>',
        '  <path d="M26 24 L21 68" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round" opacity="0.48"/>',
        '  <polygon points="16,76 58,76 52,104 22,104" fill="#8d99b8" stroke="#23283d" stroke-width="2.8"/>',
        '</svg>'
      ].join("");

    case "recliner-side":
      return [
        '<svg viewBox="0 0 112 100" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c77dff"/><stop offset="100%" stop-color="#5a189a"/></linearGradient></defs>',
        '  <ellipse cx="56" cy="92" rx="46" ry="6.5" fill="#000" opacity="0.45"/>',
        '  <rect x="14" y="12" width="84" height="74" rx="20" fill="url(#' + id + ')" stroke="#240046" stroke-width="3.4"/>',
        '  <rect x="22" y="20" width="68" height="36" rx="14" fill="#d094ff" opacity="0.55"/>',
        '  <rect x="8" y="44" width="24" height="40" rx="11" fill="#7b2cbf" stroke="#240046" stroke-width="2.8"/>',
        '  <rect x="80" y="44" width="24" height="40" rx="11" fill="#7b2cbf" stroke="#240046" stroke-width="2.8"/>',
        '  <path d="M30 28 Q56 21 82 28" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>',
        '</svg>'
      ].join("");

    case "larry-pockets":
      return [
        '<svg viewBox="0 0 104 86" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="52" cy="78" rx="40" ry="6" fill="#000" opacity="0.4"/>',
        '  <rect x="10" y="10" width="84" height="60" rx="14" fill="#2d4c7c" stroke="#101d33" stroke-width="3.2"/>',
        '  <path d="M20 24 H84 V48 C84 60, 72 66, 52 66 C32 66, 20 60, 20 48 Z" fill="#faf5eb" stroke="#5c5346" stroke-width="2.5"/>',
        '  <path d="M26 18 H78" stroke="#ffbe3b" stroke-width="2.8" stroke-dasharray="5 4"/>',
        '  <path d="M36 42 Q52 50 68 42" fill="none" stroke="#d9cbb8" stroke-width="2.4" stroke-linecap="round"/>',
        '</svg>'
      ].join("");

    case "podium-cloth":
      return [
        '<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2a4d80"/><stop offset="100%" stop-color="#11223d"/></linearGradient></defs>',
        '  <ellipse cx="55" cy="102" rx="40" ry="6.5" fill="#000" opacity="0.45"/>',
        '  <rect x="10" y="10" width="90" height="20" rx="6" fill="#8f5433" stroke="#2e180c" stroke-width="3"/>',
        '  <line x1="16" y1="15" x2="94" y2="15" stroke="#d9a077" stroke-width="2.5" opacity="0.5"/>',
        '  <path d="M20 30 H90 L84 98 H26 Z" fill="url(#' + id + ')" stroke="#091221" stroke-width="3.2"/>',
        '  <path d="M34 32 L32 95 M76 32 L78 95" stroke="#3b68a8" stroke-width="2" opacity="0.45"/>',
        '  <circle cx="55" cy="58" r="15" fill="#e63946" stroke="#ffbe3b" stroke-width="2.8"/>',
        '  <polygon points="55,48 58,55 65,55 59,60 61,67 55,63 49,67 51,60 45,55 52,55" fill="#fff2c2"/>',
        '</svg>'
      ].join("");

    case "stamp-carousel":
      return [
        '<svg viewBox="0 0 104 90" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="52" cy="80" rx="40" ry="7" fill="#000" opacity="0.4"/>',
        '  <ellipse cx="52" cy="70" rx="40" ry="11" fill="#3a405a" stroke="#141724" stroke-width="3"/>',
        '  <rect x="46" y="16" width="12" height="54" rx="4" fill="#b4bfd9" stroke="#1e2233" stroke-width="2.5"/>',
        '  <rect x="16" y="34" width="24" height="28" rx="6" fill="#e63946" stroke="#470f15" stroke-width="2.5"/>',
        '  <rect x="64" y="34" width="24" height="28" rx="6" fill="#4cc9f0" stroke="#123847" stroke-width="2.5"/>',
        '  <circle cx="52" cy="14" r="7.5" fill="#ffd166" stroke="#4a3000" stroke-width="2.2"/>',
        '</svg>'
      ].join("");

    case "confetti-pile":
      return [
        '<svg viewBox="0 0 112 76" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="56" cy="66" rx="46" ry="7" fill="#000" opacity="0.35"/>',
        '  <path d="M10 60 Q30 14 56 24 Q84 12 102 60 Z" fill="#ffd166" stroke="#4d3200" stroke-width="3"/>',
        '  <rect x="26" y="34" width="13" height="7" rx="2" transform="rotate(-18 26 34)" fill="#ff6bd6"/>',
        '  <rect x="52" y="28" width="14" height="7" rx="2" transform="rotate(22 52 28)" fill="#4af5b8"/>',
        '  <rect x="70" y="40" width="13" height="7" rx="2" transform="rotate(-12 70 40)" fill="#4cd7ff"/>',
        '  <circle cx="44" cy="48" r="5" fill="#e63946"/>',
        '</svg>'
      ].join("");

    case "filing-drawer":
      return [
        '<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8d99b5"/><stop offset="100%" stop-color="#485166"/></linearGradient></defs>',
        '  <ellipse cx="50" cy="104" rx="40" ry="6.5" fill="#000" opacity="0.45"/>',
        '  <rect x="12" y="8" width="76" height="94" rx="10" fill="url(#' + id + ')" stroke="#1d222e" stroke-width="3.2"/>',
        '  <rect x="20" y="16" width="60" height="35" rx="5" fill="#7d89a3" stroke="#2c3345" stroke-width="2.2"/>',
        '  <rect x="20" y="57" width="60" height="35" rx="5" fill="#7d89a3" stroke="#2c3345" stroke-width="2.2"/>',
        '  <rect x="36" y="29" width="28" height="8.5" rx="3.5" fill="#ffd166" stroke="#4d3000" stroke-width="1.6"/>',
        '  <rect x="36" y="70" width="28" height="8.5" rx="3.5" fill="#ffd166" stroke="#4d3000" stroke-width="1.6"/>',
        '</svg>'
      ].join("");

    case "golden-scissors":
      return [
        '<svg viewBox="0 0 116 78" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="58" cy="68" rx="44" ry="6" fill="#000" opacity="0.35"/>',
        '  <path d="M40 36 L108 14 L104 28 L46 44 Z" fill="#fff099" stroke="#5c3e00" stroke-width="2.6"/>',
        '  <path d="M40 38 L108 60 L104 46 L46 30 Z" fill="#ffbe3b" stroke="#5c3e00" stroke-width="2.6"/>',
        '  <circle cx="24" cy="24" r="12" fill="none" stroke="#ffbe3b" stroke-width="6"/>',
        '  <circle cx="24" cy="50" r="12" fill="none" stroke="#ffbe3b" stroke-width="6"/>',
        '  <circle cx="52" cy="37" r="4.5" fill="#fff"/>',
        '</svg>'
      ].join("");

    case "coin-sack":
      return [
        '<svg viewBox="0 0 92 98" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="46" cy="89" rx="32" ry="6" fill="#000" opacity="0.4"/>',
        '  <path d="M32 24 C20 34, 14 56, 18 76 C22 88, 70 88, 74 76 C78 56, 72 34, 60 24 Z" fill="#d9b37c" stroke="#473318" stroke-width="3.2"/>',
        '  <path d="M32 24 L24 10 L46 16 L68 10 L60 24 Z" fill="#ebd0a4" stroke="#473318" stroke-width="2.8"/>',
        '  <rect x="30" y="21" width="32" height="7" rx="3.5" fill="#e63946"/>',
        '  <circle cx="46" cy="58" r="13.5" fill="#ffd166" stroke="#6b4400" stroke-width="2.2"/>',
        '</svg>'
      ].join("");

    case "nacho-tray":
      return [
        '<svg viewBox="0 0 116 78" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="58" cy="70" rx="42" ry="6" fill="#000" opacity="0.4"/>',
        '  <polygon points="14,42 102,42 92,68 24,68" fill="#e63946" stroke="#4a0f15" stroke-width="3"/>',
        '  <polygon points="24,42 38,14 54,42" fill="#ffd166" stroke="#7d4f00" stroke-width="2.2"/>',
        '  <polygon points="46,42 62,12 78,42" fill="#ffbe3b" stroke="#7d4f00" stroke-width="2.2"/>',
        '  <polygon points="68,42 82,18 94,42" fill="#ffe066" stroke="#7d4f00" stroke-width="2.2"/>',
        '  <circle cx="58" cy="34" r="7.5" fill="#ff7b00" opacity="0.92"/>',
        '</svg>'
      ].join("");

    case "popcorn-machine":
      return [
        '<svg viewBox="0 0 96 116" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="48" cy="108" rx="36" ry="6" fill="#000" opacity="0.45"/>',
        '  <rect x="14" y="10" width="68" height="16" rx="6" fill="#e63946" stroke="#470f15" stroke-width="3"/>',
        '  <rect x="18" y="26" width="60" height="54" rx="4" fill="#d9f6ff" stroke="#23304d" stroke-width="3" opacity="0.92"/>',
        '  <path d="M22 30 L38 30 L28 74 L22 74 Z" fill="#ffffff" opacity="0.45"/>',
        '  <circle cx="34" cy="64" r="8" fill="#fff3b0"/><circle cx="48" cy="60" r="9" fill="#ffe066"/>',
        '  <circle cx="62" cy="65" r="8" fill="#fff3b0"/><circle cx="42" cy="71" r="7" fill="#ffd166"/>',
        '  <rect x="14" y="80" width="68" height="26" rx="6" fill="#e63946" stroke="#470f15" stroke-width="3"/>',
        '  <rect x="24" y="84" width="10" height="18" fill="#fff" opacity="0.85"/><rect x="44" y="84" width="10" height="18" fill="#fff" opacity="0.85"/><rect x="64" y="84" width="10" height="18" fill="#fff" opacity="0.85"/>',
        '</svg>'
      ].join("");

    case "car-speaker":
      return [
        '<svg viewBox="0 0 92 96" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="46" cy="87" rx="30" ry="6" fill="#000" opacity="0.42"/>',
        '  <rect x="18" y="10" width="56" height="72" rx="16" fill="#9eaac2" stroke="#1d2330" stroke-width="3.2"/>',
        '  <circle cx="46" cy="46" r="20" fill="#2b2d42"/>',
        '  <path d="M33 38 H59 M31 46 H61 M33 54 H59" stroke="#8d99ae" stroke-width="2.6" stroke-linecap="round"/>',
        '  <circle cx="46" cy="20" r="3.5" fill="#4af5b8"/>',
        '</svg>'
      ].join("");

    case "cup-stack":
      return [
        '<svg viewBox="0 0 92 102" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="46" cy="94" rx="28" ry="6" fill="#000" opacity="0.4"/>',
        '  <polygon points="22,44 70,44 62,92 30,92" fill="#4cd7ff" stroke="#123a54" stroke-width="3"/>',
        '  <polygon points="26,24 66,24 60,52 32,52" fill="#ff6bd6" stroke="#471038" stroke-width="3"/>',
        '  <rect x="20" y="18" width="52" height="8" rx="4" fill="#ffffff" stroke="#2c3142" stroke-width="2.2"/>',
        '  <line x1="48" y1="6" x2="54" y2="20" stroke="#ffe066" stroke-width="4.2" stroke-linecap="round"/>',
        '</svg>'
      ].join("");

    case "tailgate-quilt":
      return [
        '<svg viewBox="0 0 120 86" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="60" cy="77" rx="50" ry="6.5" fill="#000" opacity="0.4"/>',
        '  <rect x="8" y="10" width="104" height="62" rx="14" fill="#7209b7" stroke="#240046" stroke-width="3.2"/>',
        '  <rect x="18" y="18" width="26" height="21" rx="4" fill="#ffbe3b"/>',
        '  <rect x="48" y="18" width="26" height="21" rx="4" fill="#4af5b8"/>',
        '  <rect x="78" y="18" width="24" height="21" rx="4" fill="#ff6bd6"/>',
        '  <rect x="18" y="43" width="40" height="20" rx="4" fill="#4cd7ff"/>',
        '  <rect x="62" y="43" width="40" height="20" rx="4" fill="#ff9f1c"/>',
        '</svg>'
      ].join("");

    case "ufo-cooler":
      return [
        '<svg viewBox="0 0 112 90" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#69ffcb"/><stop offset="100%" stop-color="#149c73"/></linearGradient></defs>',
        '  <ellipse cx="56" cy="82" rx="44" ry="6.5" fill="#000" opacity="0.42"/>',
        '  <rect x="12" y="26" width="88" height="52" rx="12" fill="url(#' + id + ')" stroke="#0f4735" stroke-width="3.2"/>',
        '  <rect x="8" y="12" width="96" height="19" rx="8" fill="#ffffff" stroke="#1e2d3d" stroke-width="3"/>',
        '  <ellipse cx="56" cy="53" rx="23" ry="9.5" fill="#2b2d42"/>',
        '  <circle cx="45" cy="53" r="3.2" fill="#ffe066"/><circle cx="56" cy="53" r="3.2" fill="#ff6bd6"/><circle cx="67" cy="53" r="3.2" fill="#4cd7ff"/>',
        '</svg>'
      ].join("");

    case "velvet-rope":
      return [
        '<svg viewBox="0 0 124 84" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="62" cy="76" rx="52" ry="6" fill="#000" opacity="0.38"/>',
        '  <rect x="10" y="14" width="12" height="58" rx="5" fill="#ffd166" stroke="#4a3000" stroke-width="2.6"/>',
        '  <rect x="102" y="14" width="12" height="58" rx="5" fill="#ffd166" stroke="#4a3000" stroke-width="2.6"/>',
        '  <path d="M20 26 Q62 68 104 26" fill="none" stroke="#d90429" stroke-width="11.5" stroke-linecap="round"/>',
        '  <path d="M24 26 Q62 62 100 26" fill="none" stroke="#ff8fa3" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>',
        '</svg>'
      ].join("");

    case "candle-box":
      return [
        '<svg viewBox="0 0 104 92" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="52" cy="84" rx="40" ry="6" fill="#000" opacity="0.42"/>',
        '  <rect x="26" y="14" width="14" height="32" rx="4" fill="#fff3d6" stroke="#594324" stroke-width="2.4"/>',
        '  <rect x="46" y="8" width="14" height="38" rx="4" fill="#ffe0a3" stroke="#594324" stroke-width="2.4"/>',
        '  <rect x="66" y="18" width="14" height="28" rx="4" fill="#fff3d6" stroke="#594324" stroke-width="2.4"/>',
        '  <circle cx="53" cy="5" r="4.5" fill="#ffbe3b"/>',
        '  <rect x="12" y="38" width="80" height="42" rx="8" fill="#7f4f24" stroke="#2e1a09" stroke-width="3"/>',
        '</svg>'
      ].join("");

    case "display-case":
      return [
        '<svg viewBox="0 0 108 104" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="54" cy="96" rx="44" ry="6.5" fill="#000" opacity="0.45"/>',
        '  <rect x="14" y="10" width="80" height="58" rx="10" fill="#a8e6ff" stroke="#1d3557" stroke-width="3" opacity="0.74"/>',
        '  <path d="M22 18 L50 18 L32 60 L18 60 Z" fill="#ffffff" opacity="0.42"/>',
        '  <rect x="10" y="68" width="88" height="26" rx="6" fill="#5e172a" stroke="#24070f" stroke-width="3"/>',
        '  <rect x="36" y="77" width="36" height="8" rx="3" fill="#ffd166"/>',
        '</svg>'
      ].join("");

    case "padlocked-crate":
      return [
        '<svg viewBox="0 0 112 96" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="56" cy="88" rx="46" ry="6.5" fill="#000" opacity="0.45"/>',
        '  <rect x="10" y="12" width="92" height="72" rx="10" fill="#b88454" stroke="#3b2511" stroke-width="3.2"/>',
        '  <line x1="12" y1="34" x2="100" y2="34" stroke="#5c3a1b" stroke-width="3"/>',
        '  <line x1="12" y1="58" x2="100" y2="58" stroke="#5c3a1b" stroke-width="3"/>',
        '  <path d="M18 18 L94 78" stroke="#8c5a2b" stroke-width="4" opacity="0.35"/>',
        '  <rect x="46" y="36" width="20" height="19" rx="4" fill="#ffd166" stroke="#472d00" stroke-width="2.4"/>',
        '</svg>'
      ].join("");

    case "retro-arcade":
      return [
        '<svg viewBox="0 0 98 116" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5a189a"/><stop offset="100%" stop-color="#240046"/></linearGradient></defs>',
        '  <ellipse cx="49" cy="108" rx="42" ry="6.5" fill="#000" opacity="0.48"/>',
        '  <path d="M18 10 H80 L84 62 L90 76 V106 H8 V76 L14 62 Z" fill="url(#' + id + ')" stroke="#12042e" stroke-width="3.2"/>',
        '  <rect x="24" y="16" width="50" height="12" rx="4" fill="#ff6bd6"/>',
        '  <rect x="22" y="32" width="54" height="32" rx="6" fill="#0c1428" stroke="#4cd7ff" stroke-width="2.5"/>',
        '  <rect x="30" y="40" width="8" height="6" fill="#4af5b8"/><rect x="46" y="44" width="8" height="6" fill="#ffbe3b"/><rect x="60" y="38" width="8" height="6" fill="#ff6bd6"/>',
        '  <circle cx="34" cy="75" r="5" fill="#ffbe3b"/>',
        '  <circle cx="58" cy="75" r="4" fill="#4af5b8"/><circle cx="70" cy="75" r="4" fill="#ff6bd6"/>',
        '</svg>'
      ].join("");

    case "bowling-bag":
      return [
        '<svg viewBox="0 0 110 92" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5c7cfa"/><stop offset="100%" stop-color="#2b3ea8"/></linearGradient></defs>',
        '  <ellipse cx="55" cy="84" rx="44" ry="6.5" fill="#000" opacity="0.44"/>',
        '  <path d="M32 24 C32 8, 78 8, 78 24" fill="none" stroke="#ffd166" stroke-width="5.5" stroke-linecap="round"/>',
        '  <rect x="12" y="24" width="86" height="56" rx="18" fill="url(#' + id + ')" stroke="#141e54" stroke-width="3.2"/>',
        '  <rect x="16" y="43" width="78" height="15" fill="#ff6bd6"/>',
        '  <circle cx="55" cy="50" r="10" fill="#1a1a2e" stroke="#fff" stroke-width="1.4"/>',
        '  <circle cx="52" cy="47" r="1.8" fill="#fff"/><circle cx="58" cy="47" r="1.8" fill="#fff"/><circle cx="55" cy="52" r="1.8" fill="#fff"/>',
        '</svg>'
      ].join("");

    case "vending-machine":
      return [
        '<svg viewBox="0 0 98 118" xmlns="http://www.w3.org/2000/svg">',
        '  <defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff5468"/><stop offset="100%" stop-color="#a81929"/></linearGradient></defs>',
        '  <ellipse cx="49" cy="110" rx="40" ry="6.5" fill="#000" opacity="0.48"/>',
        '  <rect x="10" y="8" width="78" height="100" rx="10" fill="url(#' + id + ')" stroke="#470f15" stroke-width="3.2"/>',
        '  <rect x="18" y="16" width="46" height="58" rx="5" fill="#142238" stroke="#8ecae6" stroke-width="2.2"/>',
        '  <rect x="24" y="24" width="12" height="14" rx="3" fill="#4af5b8"/>',
        '  <rect x="42" y="24" width="12" height="14" rx="3" fill="#ffbe3b"/>',
        '  <rect x="24" y="46" width="12" height="14" rx="3" fill="#ff6bd6"/>',
        '  <rect x="42" y="46" width="12" height="14" rx="3" fill="#4cd7ff"/>',
        '  <rect x="20" y="82" width="58" height="16" rx="5" fill="#0c1324"/>',
        '</svg>'
      ].join("");

    case "mystery-tote":
    default:
      return [
        '<svg viewBox="0 0 108 86" xmlns="http://www.w3.org/2000/svg">',
        '  <ellipse cx="54" cy="78" rx="42" ry="6" fill="#000" opacity="0.42"/>',
        '  <rect x="8" y="12" width="92" height="17" rx="6" fill="' + accent + '" stroke="#231638" stroke-width="3"/>',
        '  <polygon points="14,29 94,29 88,74 20,74" fill="#2e2652" stroke="#120d26" stroke-width="3"/>',
        '  <rect x="38" y="42" width="32" height="16" rx="4" fill="#ffffff" opacity="0.22"/>',
        '</svg>'
      ].join("");
  }
}

export function renderRoomBackdropSVG(roomId) {
  const configs = {
    "living-room": {
      wallTop: "#1a1136", wallBot: "#2c1d52", floorTop: "#2b1d3d", floorBot: "#181026", accent: "#ffbe3b", glow: "#2dd4bf",
      extra: [
        '<!-- Perspective wood floorboards -->',
        '<g stroke="#3d2957" stroke-width="1.6" opacity="0.55">',
        '  <line x1="0" y1="355" x2="760" y2="355"/><line x1="0" y1="402" x2="760" y2="402"/><line x1="0" y1="458" x2="760" y2="458"/>',
        '  <line x1="160" y1="315" x2="40" y2="540"/><line x1="300" y1="315" x2="230" y2="540"/><line x1="460" y1="315" x2="530" y2="540"/><line x1="600" y1="315" x2="720" y2="540"/>',
        '</g>',
        '<!-- Baseboard -->',
        '<rect x="0" y="304" width="760" height="14" fill="#473069" stroke="#1c1130" stroke-width="2"/>',
        '<!-- Starry Night Window -->',
        '<rect x="44" y="30" width="156" height="126" rx="14" fill="#0b112c" stroke="#5b438c" stroke-width="5"/>',
        '<circle cx="88" cy="68" r="18" fill="#ffe69e"/><circle cx="96" cy="63" r="15" fill="#0b112c"/>',
        '<circle cx="156" cy="58" r="2.5" fill="#fff"/><circle cx="174" cy="90" r="2" fill="#4af5b8"/><circle cx="136" cy="118" r="2" fill="#ffbe3b"/>',
        '<rect x="52" y="114" width="24" height="36" fill="#171f47"/><rect x="82" y="100" width="28" height="50" fill="#1e2759"/><rect x="148" y="108" width="38" height="42" fill="#171f47"/>',
        '<line x1="122" y1="30" x2="122" y2="156" stroke="#5b438c" stroke-width="4"/><line x1="44" y1="92" x2="200" y2="92" stroke="#5b438c" stroke-width="4"/>',
        '<!-- Glowing BLOCK 420 Neon Sign -->',
        '<rect x="278" y="38" width="204" height="62" rx="16" fill="#140d2b" stroke="#ff6bd6" stroke-width="3.5"/>',
        '<rect x="284" y="44" width="192" height="50" rx="12" fill="none" stroke="#4af5b8" stroke-width="1.5" opacity="0.6"/>',
        '<text x="380" y="78" text-anchor="middle" fill="#ffe69e" font-family="Fredoka, sans-serif" font-size="27" font-weight="700">BLOCK 420</text>',
        '<!-- Warm floor lamp volumetric light cone -->',
        '<polygon points="626,88 710,88 760,340 520,340" fill="url(#lampGlow)" opacity="0.75"/>',
        '<!-- Giant Tufted Mustard Couch Frame -->',
        '<rect x="146" y="172" width="430" height="150" rx="34" fill="#c98d1d" stroke="#472b04" stroke-width="5"/>',
        '<path d="M168 190 Q360 176 554 190" fill="none" stroke="#ffe49e" stroke-width="4" stroke-linecap="round" opacity="0.45"/>',
        '<rect x="128" y="230" width="40" height="114" rx="18" fill="#b37a14" stroke="#472b04" stroke-width="4"/>',
        '<rect x="554" y="230" width="40" height="114" rx="18" fill="#b37a14" stroke="#472b04" stroke-width="4"/>',
        '<!-- Plush Neon Rug -->',
        '<ellipse cx="380" cy="436" rx="292" ry="76" fill="#462578" opacity="0.75" stroke="#ff6bd6" stroke-width="3.5" stroke-dasharray="12 8"/>',
        '<ellipse cx="380" cy="436" rx="250" ry="56" fill="none" stroke="#4af5b8" stroke-width="2" opacity="0.45"/>'
      ].join("")
    },
    "town-hall": {
      wallTop: "#141d36", wallBot: "#243154", floorTop: "#242942", floorBot: "#151829", accent: "#e63946", glow: "#ffbe3b",
      extra: [
        '<!-- Marble perspective tile grid -->',
        '<g stroke="#3c466e" stroke-width="1.5" opacity="0.5">',
        '  <line x1="0" y1="360" x2="760" y2="360"/><line x1="0" y1="420" x2="760" y2="420"/><line x1="0" y1="490" x2="760" y2="490"/>',
        '  <line x1="190" y1="315" x2="60" y2="540"/><line x1="570" y1="315" x2="700" y2="540"/>',
        '</g>',
        '<!-- Fluted Civic Pillars -->',
        '<rect x="30" y="18" width="52" height="298" rx="8" fill="#46547d" stroke="#181f33" stroke-width="4"/>',
        '<line x1="46" y1="24" x2="46" y2="310" stroke="#6879ab" stroke-width="3" opacity="0.5"/><line x1="64" y1="24" x2="64" y2="310" stroke="#6879ab" stroke-width="3" opacity="0.5"/>',
        '<rect x="22" y="14" width="68" height="16" rx="5" fill="#ffbe3b" stroke="#4d3000" stroke-width="2.5"/>',
        '<rect x="678" y="18" width="52" height="298" rx="8" fill="#46547d" stroke="#181f33" stroke-width="4"/>',
        '<line x1="694" y1="24" x2="694" y2="310" stroke="#6879ab" stroke-width="3" opacity="0.5"/><line x1="712" y1="24" x2="712" y2="310" stroke="#6879ab" stroke-width="3" opacity="0.5"/>',
        '<rect x="670" y="14" width="68" height="16" rx="5" fill="#ffbe3b" stroke="#4d3000" stroke-width="2.5"/>',
        '<!-- Illuminated Civic Crest Banner -->',
        '<rect x="190" y="32" width="380" height="84" rx="16" fill="#11192e" stroke="#ffbe3b" stroke-width="4"/>',
        '<text x="380" y="83" text-anchor="middle" fill="#ffe69e" font-family="Fredoka, sans-serif" font-size="27" font-weight="700">BLOCK 420 TOWN HALL</text>',
        '<!-- Spotlight cone & Gold-Trimmed Red Carpet -->',
        '<polygon points="320,116 440,116 560,440 200,440" fill="url(#lampGlow)" opacity="0.55"/>',
        '<polygon points="225,315 535,315 628,540 132,540" fill="#991b2b" stroke="#ffbe3b" stroke-width="3.5" opacity="0.82"/>'
      ].join("")
    },
    "drive-in": {
      wallTop: "#070c21", wallBot: "#13214a", floorTop: "#1a2038", floorBot: "#0e1224", accent: "#4cd7ff", glow: "#ff6bd6",
      extra: [
        '<!-- Giant Movie Screen & Sweeping Projector Beam -->',
        '<rect x="122" y="22" width="516" height="178" rx="14" fill="#1c2c57" stroke="#4cd7ff" stroke-width="4"/>',
        '<rect x="140" y="36" width="480" height="148" rx="8" fill="#0b1530"/>',
        '<text x="380" y="120" text-anchor="middle" fill="#4cd7ff" opacity="0.22" font-family="Fredoka, sans-serif" font-size="38" font-weight="700">MIDNIGHT FEATURE</text>',
        '<polygon points="650,360 140,36 140,184" fill="#4cd7ff" opacity="0.11"/>',
        '<!-- OPEN 24/7 Neon Sign -->',
        '<rect x="18" y="32" width="88" height="42" rx="10" fill="#160c29" stroke="#ff6bd6" stroke-width="3"/>',
        '<text x="62" y="59" text-anchor="middle" fill="#ff9be6" font-family="Fredoka, sans-serif" font-size="14" font-weight="700">OPEN 24/7</text>',
        '<!-- Checkered Diner Concession Counter -->',
        '<rect x="52" y="256" width="656" height="58" rx="12" fill="#2c3e6b" stroke="#0d1426" stroke-width="4"/>',
        '<g fill="#ffffff" opacity="0.18"><rect x="68" y="286" width="28" height="20"/><rect x="124" y="286" width="28" height="20"/><rect x="180" y="286" width="28" height="20"/><rect x="236" y="286" width="28" height="20"/><rect x="292" y="286" width="28" height="20"/><rect x="348" y="286" width="28" height="20"/><rect x="404" y="286" width="28" height="20"/><rect x="460" y="286" width="28" height="20"/><rect x="516" y="286" width="28" height="20"/><rect x="572" y="286" width="28" height="20"/><rect x="628" y="286" width="28" height="20"/></g>'
      ].join("")
    },
    "wax-museum": {
      wallTop: "#260918", wallBot: "#421128", floorTop: "#290d1b", floorBot: "#14060d", accent: "#ffbe3b", glow: "#ff6bd6",
      extra: [
        '<!-- Ornate Gold Gallery Arches & Museum Spotlights -->',
        '<path d="M84 314 V94 C84 40, 254 40, 254 94 V314 Z" fill="#180610" stroke="#ffbe3b" stroke-width="4"/>',
        '<path d="M294 314 V76 C294 24, 466 24, 466 76 V314 Z" fill="#180610" stroke="#ffbe3b" stroke-width="4"/>',
        '<path d="M506 314 V94 C506 40, 676 40, 676 94 V314 Z" fill="#180610" stroke="#ffbe3b" stroke-width="4"/>',
        '<polygon points="150,48 190,48 250,330 90,330" fill="url(#lampGlow)" opacity="0.45"/>',
        '<polygon points="360,34 400,34 470,330 290,330" fill="url(#lampGlow)" opacity="0.55"/>',
        '<polygon points="570,48 610,48 670,330 510,330" fill="url(#lampGlow)" opacity="0.45"/>',
        '<!-- Plush Gallery Carpet -->',
        '<rect x="36" y="340" width="688" height="168" rx="22" fill="#63122d" opacity="0.72" stroke="#ffbe3b" stroke-width="3" stroke-dasharray="10 8"/>'
      ].join("")
    },
    "storage-auction": {
      wallTop: "#171526", wallBot: "#282540", floorTop: "#242333", floorBot: "#14131d", accent: "#4af5b8", glow: "#ffbe3b",
      extra: [
        '<!-- Corrugated Metal Roll-Up Shutter -->',
        '<rect x="64" y="18" width="632" height="190" rx="10" fill="#32364d" stroke="#141624" stroke-width="5"/>',
        '<g stroke="#212436" stroke-width="4"><line x1="68" y1="50" x2="692" y2="50"/><line x1="68" y1="82" x2="692" y2="82"/><line x1="68" y1="114" x2="692" y2="114"/><line x1="68" y1="146" x2="692" y2="146"/><line x1="68" y1="178" x2="692" y2="178"/></g>',
        '<!-- Neon LOT #420 · AISLE 4 Sign -->',
        '<rect x="242" y="34" width="276" height="54" rx="12" fill="#121424" stroke="#4af5b8" stroke-width="3.5"/>',
        '<text x="380" y="69" text-anchor="middle" fill="#4af5b8" font-family="Fredoka, sans-serif" font-size="24" font-weight="700">LOT #420 · AISLE 4</text>',
        '<!-- Hanging 2 AM Worklight Cone & Safety Hazard Floor Stripe -->',
        '<polygon points="346,18 414,18 550,380 210,380" fill="url(#lampGlow)" opacity="0.65"/>',
        '<rect x="0" y="314" width="760" height="12" fill="#ffbe3b" opacity="0.55"/>',
        '<g fill="#14131d" opacity="0.7"><polygon points="20,314 48,314 36,326 8,326"/><polygon points="84,314 112,314 100,326 72,326"/><polygon points="148,314 176,314 164,326 136,326"/><polygon points="584,314 612,314 600,326 572,326"/><polygon points="648,314 676,314 664,326 636,326"/><polygon points="712,314 740,314 728,326 700,326"/></g>'
      ].join("")
    },
    "bowling-alley": {
      wallTop: "#110d33", wallBot: "#241859", floorTop: "#33204d", floorBot: "#1b102e", accent: "#ff6bd6", glow: "#4af5b8",
      extra: [
        '<!-- Glossy Perspective Bowling Lanes & Neon Gutters -->',
        '<polygon points="140,200 620,200 735,540 25,540" fill="#462b63" stroke="#ff6bd6" stroke-width="3"/>',
        '<line x1="260" y1="200" x2="195" y2="540" stroke="#ff6bd6" stroke-width="3.5" opacity="0.75"/>',
        '<line x1="380" y1="200" x2="380" y2="540" stroke="#4cd7ff" stroke-width="3.5" opacity="0.75"/>',
        '<line x1="500" y1="200" x2="565" y2="540" stroke="#4af5b8" stroke-width="3.5" opacity="0.75"/>',
        '<!-- Lane Arrows -->',
        '<polygon points="315,350 322,334 329,350" fill="#ffe066" opacity="0.55"/>',
        '<polygon points="435,350 442,334 449,350" fill="#ffe066" opacity="0.55"/>',
        '<!-- Neon CH.11 STRIKE Marquee -->',
        '<rect x="182" y="28" width="396" height="74" rx="18" fill="#10092b" stroke="#ff6bd6" stroke-width="4"/>',
        '<rect x="190" y="36" width="380" height="58" rx="13" fill="none" stroke="#4cd7ff" stroke-width="1.6" opacity="0.65"/>',
        '<text x="380" y="75" text-anchor="middle" fill="#4af5b8" font-family="Fredoka, sans-serif" font-size="27" font-weight="700">CH.11 STRIKE · 24/7</text>'
      ].join("")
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
    '    <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1">',
    '      <stop offset="0%" stop-color="' + c.floorTop + '"/>',
    '      <stop offset="100%" stop-color="' + c.floorBot + '"/>',
    '    </linearGradient>',
    '    <radialGradient id="lampGlow" cx="50%" cy="20%" r="70%">',
    '      <stop offset="0%" stop-color="' + c.accent + '" stop-opacity="0.38"/>',
    '      <stop offset="100%" stop-color="' + c.accent + '" stop-opacity="0"/>',
    '    </radialGradient>',
    '    <radialGradient id="floorGlow" cx="50%" cy="40%" r="60%">',
    '      <stop offset="0%" stop-color="' + c.glow + '" stop-opacity="0.22"/>',
    '      <stop offset="100%" stop-color="' + c.glow + '" stop-opacity="0"/>',
    '    </radialGradient>',
    '  </defs>',
    '  <rect x="0" y="0" width="760" height="315" fill="url(#wallG)"/>',
    '  <rect x="0" y="315" width="760" height="225" fill="url(#floorG)"/>',
    '  <line x1="0" y1="315" x2="760" y2="315" stroke="' + c.accent + '" stroke-width="3" opacity="0.45"/>',
    '  <ellipse cx="380" cy="395" rx="345" ry="132" fill="url(#floorGlow)"/>',
    '  ' + c.extra,
    '  <circle cx="110" cy="140" r="2.4" fill="#fff" opacity="0.5"/>',
    '  <circle cx="290" cy="90" r="2" fill="#ffe69e" opacity="0.55"/>',
    '  <circle cx="480" cy="128" r="2.5" fill="#4af5b8" opacity="0.5"/>',
    '  <circle cx="630" cy="170" r="2.2" fill="#ff6bd6" opacity="0.5"/>',
    '  <circle cx="220" cy="240" r="1.8" fill="#fff" opacity="0.4"/>',
    '  <circle cx="560" cy="260" r="2.2" fill="#4cd7ff" opacity="0.45"/>',
    '</svg>',
  ].join("\n");
}
