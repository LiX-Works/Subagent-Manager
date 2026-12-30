// Source for docs/assets/subagent-manager-overview.png.
// Writes subagent-manager-overview.svg next to this file; render it to PNG at 2x
// (3200 x 2000), e.g. with headless Chrome or Edge. See README.md in this folder.
// joinB (historical overview): lead and Sol cards share one dark palette, amber fork/result arrows.
// joinA: alternative with a white Sol card and two-tone arrows across the seam.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { C, arrowLine, blossom, glyph, xmlText } from './diagram.mjs';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const W = 1600, H = 1000;
const FONT = `'Segoe UI Variable Display','Segoe UI',system-ui,sans-serif`;

const tone = { sun: [C.sol, C.solTint], moon: [C.luna, C.lunaTint], star: [C.astra, C.astraTint] };

// ---------- pieces ----------
function card(c, set, optional = false) {
  const cy = c.y + c.h / 2;
  const [col, tint] = tone[c.icon] || [];
  const frame = optional
    ? `<rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="22" fill="${C.card}" stroke="${C.opt}" stroke-width="2.4" stroke-dasharray="18 12"/>`
    : `<rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="22" fill="${C.card}" stroke="${C.cardStroke}" stroke-width="1.8" filter="url(#shadow)"/>`;
  // optional cards use tighter padding so the column stays compact
  const ix = optional ? 44 : 58, tx = optional ? 84 : 104;
  return `<g>${frame}${glyph(c.icon, c.x + ix, cy, set, col, tint)}
    <text x="${c.x + tx}" y="${cy - 6}" font-size="27" font-weight="650" fill="${C.ink}">${xmlText(c.title)}</text>
    <text x="${c.x + tx}" y="${cy + 29}" font-size="23" font-weight="500" fill="${C.subStrong}">${xmlText(c.sub)}</text></g>`;
}

function lead(L, set) {
  const c = L.lead, cx = c.x + c.w / 2;
  // Official OpenAI Blossom, white, unmodified (brand terms: monochrome, no effects)
  const k = 62 / 350;
  const mark = `<path d="${blossom}" fill="#FFFFFF" transform="translate(${(cx - 358 * k).toFixed(2)} ${(c.y + 66 - 358 * k).toFixed(2)}) scale(${k.toFixed(4)})"/>`;
  return `<g><rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="30" fill="url(#leadGrad)" filter="url(#leadShadow)"/>
    <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="30" fill="url(#sheen)"/>
    ${mark}
    <text x="${cx}" y="${c.y + 146}" text-anchor="middle" font-size="46" font-weight="700" fill="#FFFFFF">Lead Agent</text>
    <text x="${cx}" y="${c.y + 186}" text-anchor="middle" font-size="25" font-weight="600" fill="#F2F6FD">GPT-6.1 Sol Ultra</text></g>`;
}

function links(L, pair) {
  const solid = { color: C.line, width: 5.5, size: 21, start: true };
  const dashed = { color: C.opt, width: 4.2, size: 19, start: true, extra: 'stroke-dasharray="18 12"' };
  const { lead: ld, right } = L, mid = ld.x + ld.w / 2, cy = ld.y + ld.h / 2, gap = 6;
  const leadTop = ld.y, leadBot = ld.y + ld.h, leadR = ld.x + ld.w;
  let s = '';
  for (const c of L.top) s += arrowLine([[c.x + c.w / 2, c.y + c.h + gap], [c.x + c.w / 2, 272], [mid, 272], [mid, leadTop - gap]], solid);
  for (const c of L.bottom) s += arrowLine([[c.x + c.w / 2, c.y - gap], [c.x + c.w / 2, 700], [mid, 700], [mid, leadBot + gap]], solid);
  for (const c of L.left) s += arrowLine([[c.x + c.w + gap, c.y + c.h / 2], [L.busX, c.y + c.h / 2], [L.busX, cy], [ld.x - gap, cy]], dashed);
  s += `<g font-size="24" font-weight="600" fill="${C.ink}">
    <text x="${mid + 16}" y="${leadBot + 62}">focused brief</text></g>`;
  return s;
}

// Sol card joined to the lead; content shifted right to leave room for the seam arrows
function solCard(r, mode) {
  const dark = mode === 'joinB';
  const cx = r.x + r.w / 2 + 8;
  const box = dark
    ? `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="30" fill="url(#solGrad)" filter="url(#leadShadow)"/>
       <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="30" fill="url(#sheen)"/>`
    : `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="30" fill="${C.card}" stroke="${C.cardStroke}" stroke-width="1.8" filter="url(#shadow)"/>`;
  const ink = dark ? '#FFFFFF' : C.ink, sub = dark ? '#F2F6FD' : C.sub, note = dark ? '#FFE3A6' : C.caption;
  return `<g>${box}${glyph('sun', cx, r.y + 62, 'solid', dark ? '#FFC757' : C.sol)}
    <text x="${cx}" y="${r.y + 132}" text-anchor="middle" font-size="27" font-weight="700" fill="${ink}">Task execution</text>
    <text x="${cx}" y="${r.y + 168}" text-anchor="middle" font-size="24" font-weight="600" fill="${sub}">GPT-6.1 Sol</text>
    <text x="${cx}" y="${r.y + 202}" text-anchor="middle" font-size="22" font-weight="500" fill="${note}">full-history fork</text></g>`;
}

// fork (right) and result (left) arrows drawn across the seam, on top of both cards
function seamArrows(L, mode) {
  const ld = L.lead, r = L.right, cy = ld.y + ld.h / 2;
  const seam = (ld.x + ld.w + r.x) / 2, reach = 38, x1 = seam - reach, x2 = seam + reach;
  const draw = (color, size, w = 6) =>
    arrowLine([[x1, cy - 22], [x2, cy - 22]], { color, width: w, size }) +
    arrowLine([[x2, cy + 22], [x1, cy + 22]], { color, width: w, size });
  if (mode === 'joinB') return draw(C.amber, 26, 8);
  return `<defs><clipPath id="seamL"><rect x="0" y="0" width="${seam}" height="${H}"/></clipPath>
      <clipPath id="seamR"><rect x="${seam}" y="0" width="${W - seam}" height="${H}"/></clipPath></defs>
    <g clip-path="url(#seamL)">${draw('#FFFFFF', 22)}</g>
    <g clip-path="url(#seamR)">${draw(C.ink, 22)}</g>`;
}

function svg(L, set, pair) {
  const ld = L.lead, r = L.right;
  const pairFrame = '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${FONT}">
  <defs>
    <linearGradient id="leadGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.lead0}"/><stop offset="1" stop-color="${C.lead1}"/></linearGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <filter id="shadow" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="5" stdDeviation="8" flood-color="#16203A" flood-opacity=".10"/></filter>
    <filter id="leadShadow" x="-25%" y="-30%" width="150%" height="170%"><feDropShadow dx="0" dy="10" stdDeviation="16" flood-color="#22386A" flood-opacity=".32"/></filter>
    <linearGradient id="solGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2E5290"/><stop offset="1" stop-color="#4C7EBF"/></linearGradient>
  </defs>
  <rect x="20" y="16" width="${W - 40}" height="206" rx="28" fill="${C.bandTop}"/>
  <rect x="20" y="300" width="${W - 40}" height="370" rx="28" fill="${C.bandMid}"/>
  <rect x="20" y="740" width="${W - 40}" height="234" rx="28" fill="${C.bandBot}"/>
  ${pairFrame}
  ${links(L, pair)}
  <g font-size="22" font-weight="700" letter-spacing="1.6" fill="${C.ink}">
    <text x="${L.left[0].x + L.left[0].w / 2}" y="340" text-anchor="middle">OPTIONAL</text>
    <text x="${L.cx}" y="950" text-anchor="middle">IN PARALLEL</text></g>
  ${L.top.map((c) => card(c, set)).join('')}
  ${L.left.map((c) => card(c, set, true)).join('')}
  ${L.bottom.map((c) => card(c, set)).join('')}
  ${solCard(L.right, pair)}
  ${lead(L, set)}
  ${seamArrows(L, pair)}
</svg>`;
}

// Middle-row placement (the top and bottom rows are always centred on cx = 800):
//   centered: the Lead card itself is centred on the canvas
//   balanced: the whole middle row (optional cards + Lead + Sol) is centred, equal side margins
const MIDDLE = {
  centered: { lead: 570, opt: 130, bus: 515 },
  balanced: { lead: 625, opt: 210, bus: 582 },
};

function layout(variant) {
  const m = MIDDLE[variant];
  const cx = 800, gap = 6;
  const lead = { x: m.lead, y: 370, w: 460, h: 220 };
  return {
    cx, lead,
    right: { x: lead.x + lead.w + gap, y: 370, w: 300, h: 220 },
    top: [
      { x: cx - 390, y: 59, w: 375, h: 120, icon: 'star', title: 'Expert consultation', sub: 'GPT-6 Astra · Max' },
      { x: cx + 15, y: 59, w: 375, h: 120, icon: 'star', title: 'Independent review', sub: 'Astra or Sol' },
    ],
    left: [
      { x: m.opt, y: 360, w: 330, h: 120, icon: 'gemini', title: 'Video & frames', sub: 'Gemini via AGY' },
      { x: m.opt, y: 500, w: 330, h: 120, icon: 'grok', title: 'X & web research', sub: 'Grok CLI' },
    ],
    busX: m.bus,
    bottom: [
      { x: cx - 555, y: 780, w: 350, h: 120, icon: 'moon', title: 'Extract & cite', sub: 'GPT-6 Luna Max' },
      { x: cx - 175, y: 780, w: 350, h: 120, icon: 'moon', title: 'Locate & edit', sub: 'GPT-6 Luna Max' },
      { x: cx + 205, y: 780, w: 350, h: 120, icon: 'moon', title: 'Organize & check', sub: 'GPT-6 Luna Max' },
    ],
  };
}

const mode = process.argv[2] || 'joinB';
const variant = process.argv[3] || 'centered';
const out = svg(layout(variant), 'solid', mode);
writeFileSync(here('subagent-manager-overview.svg'), out);
writeFileSync(here('subagent-manager-overview.html'),
  `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:#fff}svg{display:block}</style>${out}`);
console.log('wrote subagent-manager-overview.svg and .html (' + mode + ')');
