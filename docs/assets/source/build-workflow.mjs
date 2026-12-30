// Run from a build directory. See README.md for PNG rendering instructions.
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { C, arrowLine, blossom, glyph, xmlText } from './diagram.mjs';

const en = {
  advice: ['Expert input', 'Compare approaches'],
  review: ['Independent review', 'Test assumptions'],
  lead: ['Lead Agent', 'Assign work and verify results'],
  worker: ['Subagent', 'Execute the task', 'Report findings'],
  tools: 'ONLY ON REQUEST',
  gemini: ['Video analysis', 'Gemini via AGY'],
  grok: ['Web research', 'Grok CLI'],
  brief: 'Task brief', result: 'Evidence',
  extract: ['Extract & cite', 'Trace claims to sources', 'Cite sources'],
  edit: ['Locate & edit', 'Make targeted changes', 'Edit files'],
  check: ['Organize & check', 'Flag gaps and errors', 'Run checks'],
  parallel: 'Independent tasks can run in parallel',
  resume: 'After a pause, resume only unfinished work',
};

const zh = {
  advice: ['专家咨询', '比较不同方案'],
  review: ['独立复核', '检验关键假设'],
  lead: ['主代理', '分配任务，核验结果'],
  worker: ['子代理', '执行具体任务', '报告发现与问题'],
  tools: '仅按用户要求调用',
  gemini: ['视频分析', 'Gemini via AGY'],
  grok: ['网络检索', 'Grok CLI'],
  brief: '任务说明', result: '结果与证据',
  extract: ['提取与引用', '追溯原始出处'],
  edit: ['定位与修改', '只改指定内容'],
  check: ['整理与核查', '找出遗漏和错误'],
  parallel: '相互独立的任务可以并行',
  resume: '中断后，只继续未完成的工作',
};

const icons = {
  advice: '<circle r="21"/><path d="M10 -10 4 4 -10 10 -4 -4Z"/>',
  review: '<circle cx="-4" cy="-4" r="16"/><path d="M8 8 21 21M-12 -4l5 5 10-10"/>',
  worker: '<path d="M-8-17h-5q-5 0-5 5v29q0 5 5 5h26q5 0 5-5v-29q0-5-5-5h-5M-8 4l6 6L9-2"/><rect x="-8" y="-22" width="16" height="10" rx="4"/>',
  extract: '<path d="M-16-17q0-4 4-4H5l11 11v27q0 4-4 4h-24q-4 0-4-4ZM4-21v12h12M-8-1H8M-8 8H3"/>',
  edit: '<path d="M7-17l10 10M-19 19l4-14 23-23q3-3 6 0l4 4q3 3 0 6L-5 15ZM-15 5l10 10M4 19h16"/>',
  check: '<path d="M-20-13l4 4 7-8M-20 1l4 4 7-8M-20 15l4 4 7-8M0-13h20M0 1h20M0 15h20"/>',
};

function icon(key, x, y, scale, color) {
  const art = icons[key]
    ? `<g fill="none" stroke="${color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</g>`
    : glyph(key, 0, 0);
  return `<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;
}

const defs = `<defs>
  <linearGradient id="lead" x2="1" y2="1"><stop stop-color="${C.lead0}"/><stop offset="1" stop-color="${C.lead1}"/></linearGradient>
  <linearGradient id="worker" x2="1" y2="1"><stop stop-color="#305590"/><stop offset="1" stop-color="#4273af"/></linearGradient>
  <filter id="shadow" x="-20%" y="-30%" width="140%" height="170%">
    <feDropShadow dx="0" dy="5" stdDeviation="7" flood-color="#16203A" flood-opacity=".12"/>
  </filter>
</defs>`;

function box(x, y, w, h, fill, radius = 22, style = '') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" ${style}/>`;
}

function text(x, y, value, size, weight = 400, color = C.ink, align = 'middle') {
  return `<text x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" font-weight="${weight}" fill="${color}">${xmlText(value)}</text>`;
}

const shadow = 'filter="url(#shadow)"';
const solid = { color: C.line, width: 5, size: 21, start: true };
const dashed = { ...solid, width: 4, size: 18, color: C.opt, extra: 'stroke-dasharray="14 10"' };
const gold = { width: 7, size: 25, color: C.amber };

function diagram(copy, compact) {
  const w = compact ? 700 : 1440;
  const h = compact ? 938 : 834;
  const mid = w / 2;
  const family = copy === zh ? 'Microsoft YaHei, Noto Sans CJK SC, sans-serif' : 'Segoe UI, sans-serif';
  const layers = [defs, box(0, 0, w, h, '#fff', 0)];
  const add = (...elements) => layers.push(...elements);
  const band = (y, height, fill) => add(box(10, y, w - 20, height, fill, 28));

  function card(key, x, y, width, height, color, optional = false) {
    const [title, sub, shortTitle] = copy[key];
    const style = optional ? `stroke="${C.opt}" stroke-width="2.5" stroke-dasharray="14 9"`
      : `stroke="${C.cardStroke}" stroke-width="2" ${shadow}`;
    const cy = y + height / 2;
    add(box(x, y, width, height, '#fff', 20, style));
    if (compact && !optional) {
      const cx = x + width / 2;
      add(icon(key, cx, y + 35, 0.92, color), text(cx, y + 91, shortTitle ?? title, 27, 700));
      if (height > 120) add(text(cx, y + 129, sub, 24, 400, C.subStrong));
    } else {
      const tx = x + (optional ? 88 : 96);
      add(icon(key, x + (optional ? 45 : 49), cy, optional ? 0.89 : 1, color),
        text(tx, cy - 6, title, 29, 700, C.ink, 'start'),
        text(tx, cy + 30, sub, 25, 400, C.subStrong, 'start'));
    }
  }

  function pair(x, y, seam, end) {
    const cx = (x + seam) / 2 - (compact ? 4 : 0);
    const sx = (seam + end) / 2 + 12;
    const k = 60 / 350;
    const mark = `<path d="${blossom}" fill="#fff" transform="translate(${cx - 358 * k} ${y + 55 - 358 * k}) scale(${k})"/>`;
    add(box(x, y, seam - x - 3, 220, 'url(#lead)', 28, shadow),
      box(seam + 3, y, end - seam - 3, 220, 'url(#worker)', 28, shadow),
      mark, text(cx, y + 139, copy.lead[0], compact ? 40 : 45, 700, '#fff'),
      text(cx, y + 184, copy.lead[1], compact ? 22 : 26, 600, '#fff'),
      icon('worker', sx, y + 47, 1.04, '#ffca5e'),
      text(sx, y + 113, copy.worker[0], 34, 700, '#fff'),
      text(sx, y + 153, copy.worker[1], 25, 400, '#fff'),
      text(sx, y + 187, copy.worker[2], 25, 400, '#fff'),
      arrowLine([[seam - 38, y + 89], [seam + 38, y + 89]], gold),
      arrowLine([[seam + 38, y + 131], [seam - 38, y + 131]], gold));
  }

  // Branches share a single stem so their arrowheads never overlap.
  const axis = compact ? 202 : mid;
  function branches(ends, y, junction, stem) {
    add(`<path d="M${ends[0]} ${junction}H${ends.at(-1)}" stroke="${C.line}" stroke-width="${solid.width}" stroke-linecap="square"/>`);
    for (const x of ends) {
      add(arrowLine([[x, junction], [x, y]], { ...solid, start: false }));
    }
    add(arrowLine([[axis, junction], [axis, stem]], { ...solid, start: false }));
  }

  const middle = compact ? 232 : 278;
  const bottom = compact ? 544 : 632;
  band(10, compact ? 182 : 164, C.bandTop);
  band(compact ? 220 : 230, compact ? 244 : 303, C.bandMid);
  band(bottom - 22, compact ? 224 : 214, C.bandBot);
  const topWidth = compact ? 312 : 420;
  const topGap = compact ? 10 : 16;
  const offset = topWidth / 2 + topGap;
  card('advice', mid - topGap - topWidth, compact ? 26 : 36, topWidth, compact ? 150 : 112, C.astra);
  card('review', mid + topGap, compact ? 26 : 36, topWidth, compact ? 150 : 112, C.astra);
  branches([compact ? axis : mid - offset, mid + offset], compact ? 180 : 154, compact ? 205 : 202, middle - 5);
  if (compact) {
    pair(28, middle, 384, 672);
    band(758, 170, C.bandMid);
    add(text(mid, 797, copy.tools, 24, 700, C.subStrong));
    card('gemini', 30, 816, 310, 92, null, true);
    card('grok', 360, 816, 310, 92, null, true);
  } else {
    pair(494, middle, 946, 1312);
    add(text(245, 268, copy.tools, 23, 700, C.subStrong));
    card('gemini', 90, 285, 310, 104, null, true);
    card('grok', 90, 410, 310, 104, null, true);
    for (const cy of [337, 462]) {
      add(arrowLine([[444, 399], [444, cy], [406, cy]], { ...dashed, start: false }));
    }
    add(arrowLine([[444, 399], [488, 399]], { ...dashed, start: false }));
  }

  const step = compact ? 216 : 432;
  const width = compact ? 204 : 406;
  for (const [i, key] of ['extract', 'edit', 'check'].entries()) {
    card(key, mid + (i - 1) * step - width / 2, bottom, width, 112, C.luna);
  }
  branches([mid - step, mid, mid + step], bottom - 5, bottom - 50, middle + 225);
  if (compact) {
    add(text(mid, 695, copy.parallel, 24, 600), text(mid, 729, copy.resume, 24, 400, C.subStrong));
  } else {
    add(text(mid - 24, 566, copy.brief, 24, 600, C.caption, 'end'),
      text(mid + 24, 566, copy.result, 24, 600, C.caption, 'start'),
      text(mid, 796, copy.parallel + '　·　' + copy.resume, 25, 600, C.subStrong));
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="${family}">
${layers.join('\n')}
</svg>`;
}

const render = process.argv.includes('--png');
const Resvg = render && createRequire(resolve('package.json'))('@resvg/resvg-js').Resvg;
for (const copy of [en, zh]) {
  for (const compact of [false, true]) {
    const name = 'workflow' + (copy === zh ? '.zh-CN' : '') + (compact ? '-compact' : '');
    const svg = diagram(copy, compact);
    writeFileSync(name + '.svg', svg);
    if (render) {
      const raster = new Resvg(svg, { fitTo: { mode: 'zoom', value: 2 } });
      writeFileSync(name + '.png', raster.render().asPng());
    }
  }
}
