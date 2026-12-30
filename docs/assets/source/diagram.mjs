// Shared palette, logo artwork and arrows for the current and historical diagrams.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const grokPaths = readFileSync(here('logos/grok-paths.txt'), 'utf8').trim().split(/\r?\n/);
const blossom = readFileSync(here('logos/openai-blossom-path.txt'), 'utf8').trim();
const geminiPng = readFileSync(here('logos/gemini-sparkle.png')).toString('base64');

const C = {
  ink: '#16203A', sub: '#3F4B63', subStrong: '#2C3850', line: '#2E3A55', caption: '#33405A', tier: '#4C5873',
  card: '#FFFFFF', cardStroke: '#C3CDDD', opt: '#5F6C86',
  sol: '#C2760A', solTint: '#FCEDD0', luna: '#36579A', lunaTint: '#E1E9F6', astra: '#5A3CC2', astraTint: '#E9E2FB',
  lead0: '#22386A', lead1: '#3866A6',
  bandTop: '#EFEAFB', bandMid: '#E9F0F9', bandBot: '#E7F3EF', frame: '#DCE6F4', frameStroke: '#8FA4C6', amber: '#F5A623',
};

// ---------- icons ----------
const f1 = (n) => n.toFixed(1);
const xmlText = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function glyph(kind, cx, cy, set, color, tint) {
  if (kind === 'gemini') {
    const s = 58;
    return `<image href="data:image/png;base64,${geminiPng}" x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}"/>`;
  }
  if (kind === 'grok') {
    const s = 54, k = s / 512;
    return `<rect x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}" rx="12" fill="#000"/>
      <g transform="translate(${cx - s / 2} ${cy - s / 2}) scale(${k.toFixed(4)})" fill="#fff">${grokPaths.map((d) => `<path d="${d}"/>`).join('')}</g>`;
  }
  if (set === 'badge') {
    // astronomical-style line glyphs on a tinted disc
    let g = `<circle cx="${cx}" cy="${cy}" r="29" fill="${tint}"/>`;
    const st = `fill="none" stroke="${color}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"`;
    if (kind === 'sun') g += `<circle cx="${cx}" cy="${cy}" r="13" ${st}/><circle cx="${cx}" cy="${cy}" r="4.2" fill="${color}"/>`;
    if (kind === 'moon') {
      const R = 14, a = R * 0.5, b = R * 0.866;
      g += `<path d="M${f1(cx + a)} ${f1(cy - b)} A${R} ${R} 0 1 0 ${f1(cx + a)} ${f1(cy + b)} A${R * 0.9} ${R * 0.9} 0 0 1 ${f1(cx + a)} ${f1(cy - b)} Z" ${st} transform="rotate(-20 ${cx} ${cy})"/>`;
    }
    if (kind === 'star') {
      let rays = '';
      for (let i = 0; i < 3; i++) {
        const a = Math.PI / 2 + (Math.PI / 3) * i, r = 15;
        rays += `<line x1="${f1(cx + Math.cos(a) * r)}" y1="${f1(cy + Math.sin(a) * r)}" x2="${f1(cx - Math.cos(a) * r)}" y2="${f1(cy - Math.sin(a) * r)}"/>`;
      }
      g += `<g ${st}>${rays}</g>`;
    }
    return g;
  }
  // 'solid': geometric marks, no badge
  if (kind === 'sun') return `<circle cx="${cx}" cy="${cy}" r="13" fill="${color}"/><circle cx="${cx}" cy="${cy}" r="22" fill="none" stroke="${color}" stroke-width="2.6"/>`;
  if (kind === 'moon') return `<circle cx="${cx}" cy="${cy}" r="20" fill="none" stroke="${color}" stroke-width="2.6"/>
      <path d="M${cx} ${cy - 20} A20 20 0 0 0 ${cx} ${cy + 20} Z" fill="${color}"/>`;
  if (kind === 'star') {
    let rays = '';
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI / 4) * i, r = i % 2 ? 15 : 22;
      rays += `<line x1="${f1(cx + Math.cos(a) * r)}" y1="${f1(cy + Math.sin(a) * r)}" x2="${f1(cx - Math.cos(a) * r)}" y2="${f1(cy - Math.sin(a) * r)}"/>`;
    }
    return `<g stroke="${color}" stroke-width="3.2" stroke-linecap="round">${rays}</g><circle cx="${cx}" cy="${cy}" r="5" fill="${color}"/>`;
  }
  return '';
}
// Polyline with triangular heads. The shaft stops inside each head, so the tips stay sharp.
// `size` matches the former marker size: head length 13/16 of it, half-width 6.5/16,
// tip 1.5/16 beyond the given end point.
function arrowLine(pts, { color, width, size, start = false, end = true, extra = '' }) {
  const len = size * 13 / 16, half = size * 6.5 / 16, over = size * 1.5 / 16;
  const p = pts.map(([x, y]) => [x, y]);
  let heads = '';
  const cap = (i, j) => {
    const [x, y] = p[i], [px, py] = p[j];
    const n = Math.hypot(x - px, y - py), ux = (x - px) / n, uy = (y - py) / n;
    const tx = x + over * ux, ty = y + over * uy, bx = tx - len * ux, by = ty - len * uy;
    heads += `<path d="M${f1(tx)} ${f1(ty)} L${f1(bx - half * uy)} ${f1(by + half * ux)} L${f1(bx + half * uy)} ${f1(by - half * ux)}Z" fill="${color}"/>`;
    p[i] = [tx - 0.6 * len * ux, ty - 0.6 * len * uy];
  };
  if (end) cap(p.length - 1, p.length - 2);
  if (start) cap(0, 1);
  const d = 'M' + p.map(([x, y]) => `${f1(x)} ${f1(y)}`).join(' L');
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" ${extra}/>${heads}`;
}

export { C, arrowLine, blossom, glyph, xmlText };
