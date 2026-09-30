/* ==========================================================
   Crumble Pakistan illustration kit: flat, brand-true (navy / cream),
   soft shading, no cartoon outlines. Every cookie that appears inside
   a drawing is a real photo cut-out, so the food always looks real.
   Moving parts carry classes for GSAP.
   ========================================================== */
export const K = {
  navy: '#010197', navyD: '#00005a', navyL: '#2d2dc4', navyP: '#c9ccf2',
  cream: '#f7eedf', cream2: '#efe2ca', cream3: '#e2d0ae', white: '#ffffff',
  skin: '#c68b62', skin2: '#a8704a', hair: '#1c130e',
  metal: '#dde1ea', metal2: '#b5bccb', metal3: '#8d95a8', glass: '#cfdcff',
  wood: '#c99463', wood2: '#a8764a', dough: '#e9c996', choc: '#3b2314', choc2: '#5a3620',
};
const CUT = (h) => `/img/cut/${h}.webp`;
const LOGO_W = '/img/logo-white.svg', LOGO = '/img/logo.svg';

/* ---------------- the Crumble delivery car (a Mehran-style hatch, very Pakistani) ---------------- */
export function car() {
  const wheel = (cx, cls) => `
    <g class="car-wheel ${cls}">
      <circle cx="${cx}" cy="206" r="33" fill="#15151f"/>
      <circle cx="${cx}" cy="206" r="21" fill="${K.metal}"/>
      <circle cx="${cx}" cy="206" r="21" fill="none" stroke="${K.metal2}" stroke-width="3"/>
      ${Array.from({ length: 5 }, (_, i) => { const a = (i / 5) * Math.PI * 2; return `<line x1="${cx}" y1="206" x2="${(cx + Math.cos(a) * 18).toFixed(1)}" y2="${(206 + Math.sin(a) * 18).toFixed(1)}" stroke="${K.metal3}" stroke-width="4" stroke-linecap="round"/>`; }).join('')}
      <circle cx="${cx}" cy="206" r="6" fill="${K.navy}"/>
    </g>`;
  return `<svg class="ill-car" viewBox="0 0 540 260" overflow="visible" aria-hidden="true">
    <defs>
      <linearGradient id="beam" x1="0" x2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".75"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>
      <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.navyL}"/><stop offset=".55" stop-color="${K.navy}"/><stop offset="1" stop-color="${K.navyD}"/></linearGradient>
    </defs>
    <path class="car-beam" d="M500 164L820 110V236z" fill="url(#beam)" opacity="0"/>
    <ellipse cx="270" cy="240" rx="232" ry="10" fill="rgba(0,0,40,.28)"/>
    <!-- roof rack + a real cookie riding on top -->
    <rect x="178" y="64" width="176" height="9" rx="4" fill="${K.cream3}"/>
    <path d="M196 64v-8M336 64v-8" stroke="${K.cream3}" stroke-width="6" stroke-linecap="round"/>
    <g class="car-cookie"><image href="${CUT('classic-chocolate-chip')}" x="212" y="-38" width="108" height="100"/></g>
    <!-- body -->
    <path d="M44 204c-12 0-16-6-16-16v-26c0-14 8-20 22-22l80-6 38-52c6-8 12-10 22-10h150c10 0 16 2 22 10l44 52 66 8c20 3 26 12 26 28v24c0 8-6 12-14 12z" fill="url(#carBody)"/>
    <!-- windows -->
    <path d="M178 90h78v46H146z" fill="${K.glass}" opacity=".85"/>
    <path d="M268 90h76c6 0 8 2 12 6l36 40H268z" fill="${K.glass}" opacity=".85"/>
    <path d="M186 96l-22 30M284 96l-14 20" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>
    <g class="car-driver"><circle cx="318" cy="112" r="14" fill="${K.hair}" opacity=".78"/><path d="M296 136c2-12 10-16 22-16s20 4 22 16z" fill="${K.hair}" opacity=".7"/></g>
    <!-- door, stripe, logo -->
    <path d="M262 140v58M150 146v52" stroke="${K.navyD}" stroke-width="3" opacity=".6"/>
    <rect x="232" y="158" width="18" height="5" rx="2.5" fill="${K.navyP}"/>
    <image href="${LOGO_W}" x="286" y="150" width="130" height="28"/>
    <path d="M36 190h468" stroke="${K.cream}" stroke-width="5" opacity=".9"/>
    <!-- lights + bumpers -->
    <rect class="car-light" x="490" y="154" width="16" height="13" rx="5" fill="#fff4c2"/>
    <rect class="car-tail" x="28" y="154" width="9" height="16" rx="3" fill="#ff5b5b"/>
    <rect x="22" y="196" width="490" height="11" rx="5.5" fill="${K.metal2}"/>
    <!-- wheel arches -->
    <circle cx="136" cy="206" r="41" fill="${K.navyD}"/><circle cx="410" cy="206" r="41" fill="${K.navyD}"/>
    <rect x="80" y="206" width="400" height="30" fill="transparent"/>
    ${wheel(136, 'w-back')}${wheel(410, 'w-front')}
  </svg>`;
}

/* ---------------- Crumble storefront ---------------- */
export function store(cookies = ['classic-chocolate-chip-stack', 'lotus-lava-stack', 'double-chocolate-stack']) {
  const scallops = Array.from({ length: 9 }, (_, i) => `<path d="M${30 + i * 40} 152q20 24 40 0z" fill="${i % 2 ? K.cream : K.navy}"/>`).join('');
  const stripes = Array.from({ length: 9 }, (_, i) => (i % 2 ? '' : `<rect x="${30 + i * 40}" y="124" width="40" height="28" fill="${K.white}" opacity=".95"/>`)).join('');
  return `<svg class="ill-store" viewBox="0 0 420 360" aria-hidden="true">
    <rect x="20" y="44" width="380" height="316" fill="${K.cream2}"/>
    <rect x="20" y="44" width="380" height="316" fill="url(#brick)" opacity=".5"/>
    <defs><pattern id="brick" width="40" height="20" patternUnits="userSpaceOnUse"><path d="M0 20h40M20 0v10M0 10h40M40 10v10" stroke="${K.cream3}" stroke-width="1.5" fill="none"/></pattern>
      <radialGradient id="shopLight" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#fff1c9"/><stop offset="1" stop-color="#f3d9a0"/></radialGradient></defs>
    <rect x="10" y="30" width="400" height="22" rx="4" fill="${K.navyD}"/>
    <rect x="60" y="62" width="300" height="54" rx="10" fill="${K.navy}"/>
    <image href="${LOGO_W}" x="112" y="72" width="196" height="43"/>
    <rect x="30" y="124" width="360" height="28" fill="${K.navy}"/>${stripes}${scallops}
    <!-- window -->
    <rect x="44" y="188" width="212" height="136" rx="6" fill="url(#shopLight)"/>
    <rect class="store-glow" x="44" y="188" width="212" height="136" rx="6" fill="#ffcf73" opacity="0"/>
    <rect x="52" y="286" width="196" height="30" rx="3" fill="${K.navy}"/>
    ${cookies.map((c, i) => `<image href="${CUT(c)}" x="${62 + i * 62}" y="228" width="54" height="60"/>`).join('')}
    <rect x="44" y="188" width="212" height="136" rx="6" fill="none" stroke="${K.navy}" stroke-width="7"/>
    <path d="M60 200l40 40M70 200l24 24" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>
    <!-- door -->
    <rect x="278" y="188" width="96" height="172" rx="4" fill="${K.navy}"/>
    <rect x="290" y="202" width="72" height="92" rx="3" fill="${K.glass}" opacity=".6"/>
    <rect x="300" y="218" width="52" height="18" rx="3" fill="#fff"/><text x="326" y="231" font-family="Poppins, Arial" font-weight="700" font-size="10" text-anchor="middle" fill="${K.navy}">OPEN</text>
    <circle cx="362" cy="300" r="5" fill="${K.cream}"/>
    <!-- planters -->
    <rect x="26" y="332" width="28" height="28" rx="4" fill="${K.navyD}"/><circle cx="40" cy="322" r="18" fill="#3f7a4b"/><circle cx="32" cy="312" r="10" fill="#4d9259"/>
    <rect x="384" y="332" width="28" height="28" rx="4" fill="${K.navyD}"/><circle cx="398" cy="322" r="18" fill="#3f7a4b"/><circle cx="406" cy="312" r="10" fill="#4d9259"/>
  </svg>`;
}

/* ---------------- GIKI: the dorm block and the very first countertop ---------------- */
export function giki() {
  const win = (x, y, lit) => `<rect x="${x}" y="${y}" width="26" height="30" rx="2" fill="${lit ? '#ffd98a' : '#9fb3e8'}" ${lit ? 'class="dorm-lit"' : ''}/>`;
  let w = '';
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) w += win(62 + c * 46, 90 + r * 44, r === 3 && c === 4);
  return `<svg class="ill-giki" viewBox="0 0 560 380" aria-hidden="true">
    <rect x="40" y="56" width="300" height="324" fill="#ddd3c1"/>
    <rect x="30" y="44" width="320" height="18" fill="#c7bba4"/>
    <rect x="40" y="56" width="300" height="324" fill="none" stroke="#c7bba4" stroke-width="4"/>
    ${w}
    <rect x="160" y="336" width="60" height="44" fill="#8b7d66"/>
    <!-- countertop display -->
    <rect x="364" y="298" width="176" height="14" rx="3" fill="${K.wood}"/>
    <rect x="374" y="312" width="10" height="68" fill="${K.wood2}"/><rect x="520" y="312" width="10" height="68" fill="${K.wood2}"/>
    <rect x="364" y="312" width="176" height="44" fill="${K.navy}"/>
    <image href="${LOGO_W}" x="400" y="324" width="104" height="23"/>
    <path d="M384 298v-66c0-10 8-16 18-16h36c10 0 18 6 18 16v66z" fill="${K.glass}" opacity=".55"/>
    <rect x="386" y="206" width="68" height="14" rx="4" fill="${K.navy}"/>
    <image href="${CUT('classic-chocolate-chip')}" x="392" y="238" width="54" height="50"/>
    <image href="${CUT('double-chocolate')}" x="398" y="258" width="42" height="40"/>
    <image href="${CUT('chocolate-chip-walnut-stack')}" x="468" y="228" width="60" height="70"/>
    <path d="M500 224l14-30h20l-4 30z" fill="${K.cream}"/><text x="516" y="215" font-family="Poppins" font-weight="700" font-size="9" text-anchor="middle" fill="${K.navy}">FRESH</text>
  </svg>`;
}

/* ---------------- landmarks (atmospheric silhouettes) ---------------- */
export function landmark(kind, fill = K.navy) {
  const L = {
    faisal: `<svg viewBox="0 0 600 320" aria-hidden="true"><g fill="${fill}">
      ${[46, 150, 440, 544].map((x) => `<rect x="${x}" y="70" width="10" height="250"/><path d="M${x - 2} 72l7-50 7 50z"/><rect x="${x - 3}" y="140" width="16" height="6"/>`).join('')}
      <path d="M170 320L300 104l130 216z"/><path d="M140 320h320v-26H140z"/></g>
      <path d="M232 320L300 176l68 144z" fill="#fff" opacity=".13"/></svg>`,
    minar: `<svg viewBox="0 0 320 440" aria-hidden="true"><g fill="${fill}">
      <path d="M140 330L152 70l6-40 4-30 4 30 6 40 12 260z"/>
      <rect x="136" y="160" width="52" height="8" rx="3"/><rect x="140" y="232" width="44" height="8" rx="3"/><rect x="146" y="96" width="32" height="7" rx="3"/>
      <path d="M40 440c20-70 60-104 100-110h44c40 6 80 40 100 110z"/>
      <path d="M78 440c10-36 34-58 62-62h44c28 4 52 26 62 62z" fill="#fff" opacity=".12"/></g></svg>`,
    ghanta: `<svg viewBox="0 0 240 440" aria-hidden="true"><g fill="${fill}">
      <rect x="80" y="130" width="80" height="270"/><rect x="68" y="112" width="104" height="22"/><path d="M84 112q36-90 72 0z"/><rect x="118" y="10" width="4" height="30"/>
      <rect x="48" y="392" width="144" height="48"/><rect x="60" y="380" width="120" height="16"/></g>
      <circle cx="120" cy="182" r="24" fill="#fff" opacity=".85"/><path d="M120 182v-15M120 182l10 6" stroke="${fill}" stroke-width="3" stroke-linecap="round"/>
      <path d="M104 440v-26q16-18 32 0v26z" fill="#fff" opacity=".18"/></svg>`,
    khyber: `<svg viewBox="0 0 460 340" aria-hidden="true"><g fill="${fill}">
      <rect x="30" y="70" width="100" height="270"/><rect x="330" y="70" width="100" height="270"/>
      ${[30, 55, 80, 105, 330, 355, 380, 405].map((x) => `<rect x="${x}" y="50" width="18" height="24"/>`).join('')}
      <rect x="130" y="120" width="200" height="220"/>${[130, 160, 190, 220, 250, 280, 310].map((x) => `<rect x="${x}" y="102" width="18" height="22"/>`).join('')}</g>
      <path d="M186 340V240q44-60 88 0v100z" fill="#fff" opacity=".2"/>
      <rect x="62" y="130" width="14" height="34" rx="7" fill="#fff" opacity=".2"/><rect x="384" y="130" width="14" height="34" rx="7" fill="#fff" opacity=".2"/></svg>`,
    multan: `<svg viewBox="0 0 400 380" aria-hidden="true"><g fill="${fill}">
      <path d="M50 380V226l44-44h212l44 44v154z"/><rect x="104" y="128" width="192" height="58"/>
      <path d="M110 130q90-150 180 0z"/><rect x="198" y="0" width="5" height="26"/>
      <path d="M40 232q10-30 22 0zM338 232q10-30 22 0z"/><rect x="40" y="230" width="22" height="150"/><rect x="338" y="230" width="22" height="150"/></g>
      <path d="M176 380v-70q24-34 48 0v70z" fill="#fff" opacity=".18"/>
      ${[92, 290].map((x) => `<path d="M${x} 300v-34q10-14 20 0v34z" fill="#fff" opacity=".14"/>`).join('')}</svg>`,
    skyline: `<svg viewBox="0 0 600 300" aria-hidden="true"><g fill="${fill}">
      <rect x="0" y="170" width="70" height="130"/><rect x="76" y="120" width="54" height="180"/><rect x="136" y="190" width="80" height="110"/>
      <rect x="222" y="90" width="46" height="210"/><rect x="274" y="150" width="90" height="150"/><rect x="370" y="110" width="60" height="190"/>
      <rect x="436" y="180" width="80" height="120"/><rect x="522" y="140" width="78" height="160"/></g>
      ${Array.from({ length: 26 }, (_, i) => `<rect class="city-win" x="${10 + ((i * 47) % 580)}" y="${150 + ((i * 31) % 120)}" width="8" height="10" fill="#ffd98a" opacity="0"/>`).join('')}</svg>`,
    plane: `<svg viewBox="0 0 200 70" aria-hidden="true"><path d="M8 40c30-4 80-8 150-8 20 0 34 4 38 8-4 4-18 8-38 8-70 0-120-4-150-8zM80 34l30-30h14l-18 30zM86 46l26 22h12l-14-22zM12 38l6-16h10l6 16z" fill="${fill}"/></svg>`,
    hills: `<svg viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200V120l80-50 90 40 110-80 100 70 90-40 120 80 110-60 100 60v60z" fill="${fill}"/></svg>`,
  };
  return L[kind] || '';
}

/* ---------------- green Pakistani motorway sign ---------------- */
export function roadSign(route, lines) {
  return `<svg class="ill-sign" viewBox="0 0 260 250" aria-hidden="true">
    <rect x="40" y="110" width="8" height="140" fill="${K.metal3}"/><rect x="212" y="110" width="8" height="140" fill="${K.metal3}"/>
    <rect x="6" y="10" width="248" height="120" rx="10" fill="#0a6a3a"/>
    <rect x="14" y="18" width="232" height="104" rx="6" fill="none" stroke="#fff" stroke-width="3"/>
    <rect x="24" y="28" width="46" height="28" rx="5" fill="#1d4fb8" stroke="#fff" stroke-width="2"/>
    <text x="47" y="48" font-family="Poppins, Arial" font-weight="700" font-size="15" text-anchor="middle" fill="#fff">${route}</text>
    ${lines.map((l, i) => `<text x="${i ? 30 : 82}" y="${50 + i * 30}" font-family="Poppins, Arial" font-weight="600" font-size="${i ? 20 : 18}" fill="#fff">${l}</text>`).join('')}
  </svg>`;
}

/* ---------------- a Pakistani jingle truck, coming the other way ---------------- */
export function truck() {
  const band = (y, cols) => cols.map((c, i) => `<rect x="${60 + i * 42}" y="${y}" width="42" height="18" fill="${c}"/>`).join('');
  return `<svg class="ill-truck" viewBox="0 0 560 300" aria-hidden="true">
    <ellipse cx="280" cy="286" rx="250" ry="8" fill="rgba(0,0,40,.25)"/>
    <!-- cargo body -->
    <rect x="56" y="70" width="340" height="170" rx="6" fill="#f2b632"/>
    ${band(70, ['#d6283b', '#1f7a4c', '#1d4fb8', '#d6283b', '#1f7a4c', '#1d4fb8', '#d6283b', '#1f7a4c'])}
    ${band(222, ['#1d4fb8', '#d6283b', '#1f7a4c', '#1d4fb8', '#d6283b', '#1f7a4c', '#1d4fb8', '#d6283b'])}
    ${[110, 200, 290].map((x, i) => `<circle cx="${x + 26}" cy="150" r="36" fill="${['#d6283b', '#1f7a4c', '#1d4fb8'][i]}"/><circle cx="${x + 26}" cy="150" r="22" fill="#fff5d6"/><path d="M${x + 26} 132l6 12 13 2-10 9 3 13-12-7-12 7 3-13-10-9 13-2z" fill="${['#1d4fb8', '#d6283b', '#1f7a4c'][i]}"/>`).join('')}
    <!-- cab facing left -->
    <path d="M396 240V110c0-10 6-16 16-16h60c30 0 48 20 58 44l14 30v72z" fill="#1d4fb8"/>
    <path d="M412 104h56c18 0 32 12 40 30l6 16h-102z" fill="${K.glass}" opacity=".8"/>
    <!-- the crown -->
    <path d="M396 94q-6-50 40-62h40q46 12 40 62z" fill="#d6283b"/>
    <path d="M410 90q0-34 34-44h24q34 10 34 44z" fill="#f2b632"/>
    <circle cx="456" cy="70" r="10" fill="#1f7a4c"/>
    <rect x="44" y="238" width="510" height="12" rx="5" fill="${K.metal2}"/>
    ${[410, 440, 470, 500, 530].map((x) => `<circle cx="${x}" cy="258" r="4" fill="${K.metal3}"/>`).join('')}
    ${[130, 330, 470].map((cx) => `<g class="truck-wheel"><circle cx="${cx}" cy="256" r="28" fill="#15151f"/><circle cx="${cx}" cy="256" r="14" fill="${K.metal}"/><rect x="${cx - 2}" y="${256 - 13}" width="4" height="26" fill="${K.metal3}"/></g>`).join('')}
  </svg>`;
}

/* ============================ KITCHEN ============================ */
export function chef() {
  return `<svg class="ill-chef" viewBox="0 0 320 420" overflow="visible" aria-hidden="true">
    <g class="chef-body">
      <path d="M70 420V318c0-48 40-80 90-80s90 32 90 80v102z" fill="#fff"/>
      <path d="M204 246c30 14 46 40 46 72v102h-34z" fill="#e8eaf3"/>
      <path d="M104 420V302c0-8 6-14 14-14h84c8 0 14 6 14 14v118z" fill="${K.navy}"/>
      <path d="M124 262h72v36h-72z" fill="${K.navy}"/><path d="M124 262l10-24M196 262l-10-24" stroke="${K.navy}" stroke-width="6"/>
      <image href="${LOGO_W}" x="122" y="322" width="76" height="17"/>
      <path d="M118 380h84" stroke="#fff" stroke-width="2" opacity=".25"/>
      <rect x="146" y="206" width="28" height="36" rx="10" fill="${K.skin2}"/>
      <path d="M128 240l32 22 32-22-8-8-24 16-24-16z" fill="#fff"/>
      <g class="chef-head">
        <circle cx="113" cy="184" r="9" fill="${K.skin2}"/><circle cx="207" cy="184" r="9" fill="${K.skin2}"/>
        <ellipse cx="160" cy="180" rx="46" ry="50" fill="${K.skin}"/>
        <path d="M160 132c30 0 44 16 46 42-4-12-12-20-22-22h-48c-10 2-18 10-22 22 2-26 16-42 46-42z" fill="${K.hair}"/>
        <path d="M115 186c0 32 18 54 45 54s45-22 45-54c-5 16-12 26-22 28-8-8-15-10-23-10s-15 2-23 10c-10-2-17-12-22-28z" fill="${K.hair}"/>
        <path d="M140 206c8-6 14-6 20-3 6-3 12-3 20 3-8 5-32 5-40 0z" fill="${K.hair}"/>
        <path class="chef-mouth" d="M150 216q10 8 20 0" stroke="#f1d3c2" stroke-width="3" fill="none" stroke-linecap="round"/>
        <g class="chef-eyes"><ellipse cx="144" cy="180" rx="4" ry="5" fill="#140c08"/><ellipse cx="176" cy="180" rx="4" ry="5" fill="#140c08"/></g>
        <path d="M134 167q10-6 20-1M166 166q10-5 20 1" stroke="${K.hair}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M160 184q-5 12 2 14" stroke="${K.skin2}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M112 146c-20-6-22-40 4-44-2-28 32-40 46-24 14-18 48-8 44 20 26 4 26 42 2 48z" fill="#fff"/>
        <path d="M150 90c8 18 8 36 2 54M180 96c6 16 4 32-2 48" stroke="#e8eaf3" stroke-width="5" fill="none" stroke-linecap="round"/>
        <rect x="112" y="130" width="96" height="22" rx="4" fill="#fff"/><rect x="112" y="146" width="96" height="6" fill="#e8eaf3"/>
      </g>
    </g>
    <g class="chef-arm arm-l">
      <path d="M92 262c-26 14-40 42-36 72l6 16c8 6 22 4 28-4v-16c0-18 8-34 22-44z" fill="#fff"/>
      <circle class="chef-hand" cx="72" cy="350" r="15" fill="${K.skin}"/>
    </g>
    <g class="chef-arm arm-r">
      <path d="M228 262c26 14 40 42 36 72l-6 16c-8 6-22 4-28-4v-16c0-18-8-34-22-44z" fill="#e8eaf3"/>
      <circle class="chef-hand" cx="248" cy="350" r="15" fill="${K.skin}"/>
    </g>
  </svg>`;
}

export const bowl = () => `<svg class="ill-bowl" viewBox="0 0 260 150" aria-hidden="true">
  <ellipse cx="130" cy="142" rx="96" ry="7" fill="rgba(0,0,40,.18)"/>
  <path d="M20 40h220c0 56-46 96-110 96S20 96 20 40z" fill="${K.navy}"/>
  <path d="M170 60c-6 34-26 58-56 66 50-2 90-36 96-66z" fill="${K.navyD}" opacity=".5"/>
  <ellipse cx="130" cy="40" rx="110" ry="18" fill="#e9ecf8"/>
  <ellipse cx="130" cy="43" rx="98" ry="12" fill="#c9cfea"/>
  <ellipse class="bowl-fill" cx="130" cy="44" rx="90" ry="11" fill="${K.dough}" opacity="0"/>
  <image href="${LOGO_W}" x="92" y="78" width="76" height="17"/>
  <path d="M46 66c8 26 24 42 46 50" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".2" fill="none"/>
</svg>`;

export const flourBag = () => `<svg class="ill-flour" viewBox="0 0 150 190" aria-hidden="true">
  <path d="M28 40l10-28h74l10 28v132c0 8-6 12-12 12H40c-6 0-12-4-12-12z" fill="#dcc195"/>
  <path d="M100 12l12 28v132c0 8-6 12-12 12z" fill="#c9ab7b"/>
  <path d="M38 12l12 16 12-16 12 16 12-16 12 16 12-16" fill="none" stroke="#c9ab7b" stroke-width="4"/>
  <rect x="42" y="78" width="66" height="54" rx="6" fill="${K.cream}"/>
  <text x="75" y="102" font-family="Poppins, Arial" font-weight="700" font-size="16" text-anchor="middle" fill="${K.navy}">FLOUR</text>
  <text x="75" y="120" font-family="Poppins, Arial" font-weight="500" font-size="10" text-anchor="middle" fill="${K.navy}" opacity=".6">maida · 5 kg</text>
</svg>`;

export const sugarJar = () => `<svg class="ill-sugar" viewBox="0 0 130 170" aria-hidden="true">
  <rect x="22" y="12" width="86" height="22" rx="7" fill="${K.navy}"/>
  <path d="M18 38h94v110c0 10-8 16-16 16H34c-8 0-16-6-16-16z" fill="${K.glass}" opacity=".55"/>
  <path d="M22 84h86v62c0 8-6 13-13 13H35c-7 0-13-5-13-13z" fill="#b37a45"/>
  <path d="M22 84c20 6 66 6 86 0" stroke="#c98c52" stroke-width="4" fill="none"/>
  <rect x="34" y="50" width="62" height="22" rx="4" fill="#fff"/><text x="65" y="66" font-family="Poppins, Arial" font-weight="700" font-size="11" text-anchor="middle" fill="${K.navy}">BROWN SUGAR</text>
  <path d="M28 46v90" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>
</svg>`;

export const butter = () => `<svg class="ill-butter" viewBox="0 0 170 90" aria-hidden="true">
  <path d="M14 40l30-24h112l-30 24z" fill="#fbe7a1"/>
  <path d="M14 40h112v38H14z" fill="#f4d56d"/>
  <path d="M126 40l30-24v38l-30 24z" fill="#e3bf4f"/>
  <path d="M60 40h66v38H60z" fill="#f6efe0"/><path d="M126 40l30-24v38l-30 24z" fill="#e8dfcc" opacity=".6"/>
  <text x="93" y="64" font-family="Poppins, Arial" font-weight="700" font-size="11" text-anchor="middle" fill="${K.navy}">BUTTER</text>
</svg>`;

export const egg = () => `<svg class="ill-egg" viewBox="0 0 70 90" aria-hidden="true">
  <path d="M35 6c16 0 30 28 30 50 0 18-13 28-30 28S5 74 5 56C5 34 19 6 35 6z" fill="#d9a678"/>
  <path d="M50 30c8 12 10 28 4 40-6 8-16 12-26 12 22-8 28-30 22-52z" fill="#c38e62" opacity=".6"/>
  <path d="M20 30c4-8 8-12 12-14" fill="none" stroke="#f3d4b6" stroke-width="5" stroke-linecap="round"/>
</svg>`;

export const chocBar = () => `<svg class="ill-choc" viewBox="0 0 160 110" aria-hidden="true">
  <path d="M10 30h108l30 20v50H10z" fill="#3b2314"/>
  ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect x="${18 + c * 32}" y="${38 + r * 20}" width="26" height="15" rx="2" fill="#4d2e1a"/>`).join('')).join('')}
  <path d="M118 30l30 20h-30z" fill="#2a180d"/>
  <path d="M10 30h108v-10H26c-8 0-16 4-16 10z" fill="#c9a24f"/><text x="64" y="28" font-family="Poppins, Arial" font-weight="700" font-size="9" text-anchor="middle" fill="${K.navyD}">DARK 70%</text>
</svg>`;

export const chunk = () => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5l9-3 6 6-3 9-9 1-4-7z" fill="#3b2314"/><path d="M3 5l9-3 2 5-8 2z" fill="#5a3620"/></svg>`;

export function mixer() {
  return `<svg class="ill-mixer" viewBox="0 0 300 330" aria-hidden="true">
    <ellipse cx="150" cy="322" rx="120" ry="7" fill="rgba(0,0,40,.18)"/>
    <path d="M60 298h190c8 0 12 6 12 12v8H48v-8c0-6 4-12 12-12z" fill="${K.navy}"/>
    <path d="M200 300V130c0-30 20-44 40-44s26 20 22 40l-18 174z" fill="${K.cream}"/>
    <path d="M244 90c16 6 20 22 18 36l-18 174h-14l16-176c2-14-2-26-12-32z" fill="${K.cream3}"/>
    <path d="M70 196h130c0 48-28 84-65 84s-65-36-65-84z" fill="${K.metal}"/>
    <path d="M160 204c-4 40-20 64-44 72 40 2 70-30 76-72z" fill="${K.metal2}" opacity=".7"/>
    <ellipse cx="135" cy="196" rx="66" ry="12" fill="#f4f6fb"/>
    <ellipse class="mixer-dough" cx="135" cy="200" rx="54" ry="9" fill="#f3e3c3"/>
    <g class="mixer-head">
      <path d="M44 82c0-30 40-44 110-44h86c26 0 38 18 38 40s-12 40-38 40H110c-40 0-66-10-66-36z" fill="${K.cream}"/>
      <path d="M60 104c20 10 50 14 90 14h90c16 0 28-8 34-20-6 20-18 30-38 30H110c-34 0-56-8-62-24z" fill="${K.cream3}"/>
      <rect x="60" y="62" width="150" height="10" rx="5" fill="${K.navy}"/>
      <circle cx="256" cy="78" r="9" fill="${K.navy}"/>
      <g class="mixer-beater">
        <path d="M120 116v22" stroke="${K.metal3}" stroke-width="6"/>
        <path d="M120 138c-22 0-26 26-14 46 6 10 22 10 28 0 12-20 8-46-14-46z" fill="none" stroke="${K.metal3}" stroke-width="5"/>
        <path d="M120 140v54" stroke="${K.metal3}" stroke-width="4"/>
      </g>
    </g>
  </svg>`;
}

export const tray = () => `<svg class="ill-tray" viewBox="0 0 420 70" aria-hidden="true">
  <path d="M10 20h400l-14 36H24z" fill="${K.metal2}"/>
  <path d="M18 20h384l-4 10H22z" fill="#f4efe4"/>
  <path d="M10 20h400" stroke="${K.metal3}" stroke-width="5"/>
</svg>`;

export function oven() {
  return `<svg class="ill-oven" viewBox="0 0 420 420" aria-hidden="true">
    <defs>
      <radialGradient id="ovenGlowG" cx=".5" cy=".7" r=".75"><stop offset="0" stop-color="#ffb347"/><stop offset=".6" stop-color="#ff6a2b" stop-opacity=".75"/><stop offset="1" stop-color="#7a1d0a" stop-opacity=".25"/></radialGradient>
      <linearGradient id="steel" x1="0" x2="1"><stop offset="0" stop-color="#e7eaf1"/><stop offset=".5" stop-color="#cdd3df"/><stop offset="1" stop-color="#b5bccb"/></linearGradient>
    </defs>
    <rect x="16" y="16" width="388" height="390" rx="20" fill="url(#steel)"/>
    <rect x="16" y="16" width="388" height="70" rx="20" fill="${K.navy}"/><rect x="16" y="60" width="388" height="26" fill="${K.navy}"/>
    <image href="${LOGO_W}" x="36" y="36" width="120" height="26"/>
    <g class="oven-dial"><circle cx="300" cy="50" r="17" fill="#fff"/><path d="M300 50V38" stroke="${K.navy}" stroke-width="5" stroke-linecap="round"/></g>
    <rect x="200" y="36" width="72" height="28" rx="6" fill="#0c0c20"/>
    <text class="oven-temp" x="236" y="56" font-family="Poppins, Arial" font-weight="600" font-size="15" text-anchor="middle" fill="#ffb45c">180°C</text>
    <circle cx="352" cy="50" r="17" fill="#fff"/>
    <rect x="40" y="110" width="340" height="270" rx="14" fill="${K.metal2}"/>
    <rect x="70" y="100" width="280" height="14" rx="7" fill="${K.metal3}"/>
    <rect class="oven-window" x="70" y="146" width="280" height="204" rx="12" fill="#1c100b"/>
    <rect class="oven-glow" x="72" y="148" width="276" height="200" rx="11" fill="url(#ovenGlowG)" opacity="0"/>
    <path d="M90 166c20-8 40-10 60-8" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".25" fill="none"/>
  </svg>`;
}

export function box() {
  return `<svg class="ill-box" viewBox="0 0 560 220" aria-hidden="true">
    <ellipse cx="280" cy="208" rx="250" ry="9" fill="rgba(0,0,40,.2)"/>
    <rect x="20" y="40" width="520" height="150" rx="14" fill="${K.navy}"/>
    <rect x="36" y="56" width="488" height="118" rx="10" fill="#fff"/>
    ${[0, 1, 2, 3].map((i) => `<circle cx="${100 + i * 120}" cy="115" r="48" fill="${K.cream2}"/>`).join('')}
  </svg>`;
}

export function steam() {
  return `<svg class="ill-steam" viewBox="0 0 120 120" aria-hidden="true">${[20, 60, 100].map((x, i) => `<path class="steam-${i}" d="M${x} 110c-14-16 14-26 0-44s14-28 0-44" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`).join('')}</svg>`;
}
