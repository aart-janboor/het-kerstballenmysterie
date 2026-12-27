// Tekenonderdelen voor "Doris de sneeuwpop" (waterverfstijl)
const INK = '#4A5270', LINE = '#6A7190', WOOD = '#B79A86';
const ST = `stroke="${LINE}" stroke-width="2" stroke-linejoin="round"`;
const fx = c => `<g filter="url(#fx)">${c}</g>`;
const at = (x, y, s, c, ox = 0, oy = 0, flip = false) =>
  `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(${-ox} ${-oy})">${c}</g>`;
function rng(seed) { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const cres = (cx, cy, r, op = .3) => `<path d="M${cx + r * .25} ${cy - r * .97} A${r} ${r} 0 0 1 ${cx + r * .25} ${cy + r * .97} A${r * 1.35} ${r * 1.35} 0 0 0 ${cx + r * .25} ${cy - r * .97}Z" fill="#8FA0C8" opacity="${op}"/>`;
let _uid = 0;
// kerstbal met dopje, patroon en glans
function bauble(x, y, r, col, pat = 'band', dull = false) {
  const id = 'bc' + (_uid++), h = dull ? ' hid' : '';
  let p = '';
  if (pat === 'band') p = `<path d="M${x - r} ${y - r * .28}H${x + r}M${x - r} ${y + r * .28}H${x + r}"/>` + [-0.7, -0.35, 0, 0.35, 0.7].map(t => `<circle cx="${x + t * r}" cy="${y}" r="${r * .07}" fill="#fff" stroke="none"/>`).join('');
  else if (pat === 'zig') { p = `<path d="M${x - r} ${y + r * .15}`; for (let j = 0; j < 8; j++) p += `l${r * .25} ${(j % 2 ? 1 : -1) * r * .4}`; p += `"/><path d="M${x - r} ${y + r * .55}H${x + r}M${x - r} ${y - r * .55}H${x + r}" stroke-width="${r * .05}"/>`; }
  else if (pat === 'dots') p = [[-.45, -.4], [.3, -.45], [-.1, .1], [.5, .2], [-.5, .5], [.15, .62], [0, -.72]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .1}" fill="#fff" stroke="none"/>`).join('');
  else for (let j = 0; j < 6; j++) p += `<path d="M${x - r * 1.6 + j * r * .55} ${y + r}l${r} ${-2 * r}"/>`;
  return `<path d="M${x} ${y - r - 12}v-34" stroke="${LINE}" stroke-width="2"/>` + fx(`<path d="M${x - 5} ${y - r - 10}a5 5 0 1 1 10 0" fill="none" stroke="#D9A93F" stroke-width="2.5"/><rect x="${x - 8}" y="${y - r - 10}" width="16" height="12" rx="3" fill="#F2CE6B" ${ST}/><circle class="bf fade" cx="${x}" cy="${y}" r="${r}" fill="${dull ? '#C9CCD6' : col}" ${ST}/>`) +
    `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r - 1.5}"/></clipPath><g class="bp fade${h}" clip-path="url(#${id})" fill="none" stroke="#fff" stroke-width="${r * .09}" stroke-linecap="round" opacity=".9">${p}</g>` +
    `<g clip-path="url(#${id})">${cres(x, y, r, .28)}</g><path class="sh fade${h}" d="M${x - r * .62} ${y - r * .1}a${r * .62} ${r * .62} 0 0 1 ${r * .5} ${-r * .55}a${r * .8} ${r * .8} 0 0 0 ${-r * .5} ${r * .55}Z" fill="#fff" opacity=".85"/>`;
}
function star5(x, y, r) {
  const pts = (rr, k) => Array.from({ length: 10 }, (_, i) => `${(x + Math.sin(i * Math.PI / 5) * (i % 2 ? rr * k : rr)).toFixed(1)},${(y - Math.cos(i * Math.PI / 5) * (i % 2 ? rr * k : rr)).toFixed(1)}`).join(' ');
  return `<circle class="tw" cx="${x}" cy="${y}" r="${r * 2.4}" fill="url(#gl)"/><path d="M${x} ${y - r * 1.9}v${-r * .5}M${x - r * 1.7} ${y - r * .9}l${-r * .45} ${-r * .3}M${x + r * 1.7} ${y - r * .9}l${r * .45} ${-r * .3}M${x - r * 1.5} ${y + r * 1.2}l${-r * .4} ${r * .35}M${x + r * 1.5} ${y + r * 1.2}l${r * .4} ${r * .35}" stroke="#F2CE6B" stroke-width="3" stroke-linecap="round"/>` +
    fx(`<polygon points="${pts(r, .48)}" fill="#F2CE6B" stroke="#C9973A" stroke-width="2" stroke-linejoin="round"/>`) + `<polygon points="${pts(r * .5, .5)}" fill="#FFF3C4"/>`;
}
const lamp = (x, y, col, i) => `<g class="bulb" style="animation-delay:-${(i * .17).toFixed(2)}s"><circle class="gl" cx="${x}" cy="${y + 3}" r="17" fill="url(#gl)"/><rect x="${x - 2.5}" y="${y - 7}" width="5" height="5" rx="1" fill="${LINE}"/><path d="M${x - 5.5} ${y + 2}a5.5 5.5 0 0 1 11 0q0 6 -5.5 9q-5.5 -3 -5.5 -9Z" fill="${col}" stroke="${LINE}" stroke-width="1.2"/><circle cx="${x - 2}" cy="${y + 1}" r="1.5" fill="#fff" opacity=".9"/></g>`;
function flakes(n, seed, col = '#fff') {
  const r = rng(seed); let o = '';
  for (let i = 0; i < n; i++) {
    const d = 10 + r() * 12;
    o += `<circle class="fl" cx="${Math.round(r() * 1700 - 320)}" cy="-220" r="${(3 + r() * 3.5).toFixed(1)}" fill="${col}" style="animation-duration:${d.toFixed(1)}s;animation-delay:-${(r() * d).toFixed(1)}s"/>`;
  }
  return `<g pointer-events="none">${o}</g>`;
}
function stars(n, seed, tap = false) {
  const r = rng(seed); let o = '';
  for (let i = 0; i < n; i++) {
    const x = Math.round(30 + r() * 1040), y = Math.round(20 + r() * 300), s = (0.7 + r() * 0.9).toFixed(2);
    o += `<g transform="translate(${x} ${y}) scale(${s})"><path class="tw${tap ? ' tap star' : ''}" style="animation-delay:-${(r() * 2.4).toFixed(1)}s" d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3Z" fill="#FFF3C4"/>${tap ? '<circle r="26" fill="transparent" class="tap star"/>' : ''}</g>`;
  }
  return o;
}
const SKY = { day: 'url(#sk)', eve: 'url(#ske)', night: 'url(#skn)' };
const LAND = { day: ['#C9DDEA', '#F1F5F9', '#C9D6E6'], eve: ['#B4C0DC', '#E6EBF5', '#BFC9DF'], night: ['#9AA6CC', '#DEE4F1', '#B4BEDA'] };
function outdoor(kind, mid = '', o = {}) {
  const c = LAND[kind];
  return `<rect x="-600" y="-500" width="2300" height="1300" fill="${kind === 'day' ? '#BFD9EE' : kind === 'eve' ? '#8C9AC8' : '#55628F'}"/><rect x="-600" width="2300" height="720" fill="${SKY[kind]}"/>` + (o.stars ? stars(o.stars, 11, o.tapStars) : '') + (o.moon ? `<circle cx="960" cy="100" r="90" fill="url(#gl)" opacity=".6"/>` + fx(`<circle cx="960" cy="100" r="42" fill="#FFF3C4"/>`) : '') +
    fx(`<path d="M-600 440 L0 430 Q200 330 430 395 T820 375 T1100 395 L1700 395 V1300 H-600Z" fill="${c[0]}" ${ST}/>`) + mid +
    fx(`<path d="M-600 475 L0 470 Q280 420 560 455 T1100 440 L1700 438 V1300 H-600Z" fill="${c[1]}" ${ST}/>`);
}
function house(dx = 0, o = {}) {
  const { body = '#E9A6A0', roof = '#B77B86', door = '#A9C7B7', lit = true, glow = false, wreath = true, id = '' } = o;
  return `<g transform="translate(${dx} 0)">` + (glow ? `<circle cx="247" cy="363" r="120" fill="url(#gl)"/>` : '') + fx(
    `<rect x="268" y="212" width="26" height="60" fill="${roof}"/><rect x="110" y="290" width="200" height="175" fill="${body}" ${ST}/>` +
    `<polygon points="86,298 210,196 334,298" fill="${roof}" ${ST}/><path d="M86 298 L210 196 L334 298 L318 300 L210 214 L102 300Z" fill="#fff"/>` +
    `<rect x="262" y="204" width="38" height="12" rx="6" fill="#fff"/><clipPath id="rf${_uid}"><polygon points="98,297 210,205 322,297"/></clipPath><path clip-path="url(#rf${_uid++})" d="M86 238q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0M95 256q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0M86 274q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0M95 292q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0q9 8 18 0" fill="none" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/>` +
    `<path d="M120 318h14M126 326h14M286 420h14M280 428h14M120 440h14M290 312h12M196 440h14M204 448h14" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/>` +
    `<path d="M135 465V385a26 26 0 0 1 52 0V465Z" fill="${door}" ${ST}/><path d="M143 458V388a18 18 0 0 1 36 0V458Z" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/><circle cx="177" cy="420" r="4" fill="#FBE3A4" ${ST}/>` +
    `<rect class="win fade" x="212" y="332" width="70" height="62" rx="4" fill="${lit ? '#FBE3A4' : '#AEBBD6'}"/><path d="M214 334h30q-2 26 -30 34ZM280 334h-30q2 26 30 34Z" fill="#fff" opacity=".6"/><path d="M247 332V394M212 363H282" stroke="${body}" stroke-width="5"/><rect x="212" y="332" width="70" height="62" rx="4" fill="none" ${ST}/><rect x="206" y="394" width="82" height="8" rx="3" fill="#fff" ${ST}/>` +
    (wreath ? `<circle cx="161" cy="328" r="15" fill="none" stroke="#9CC3AE" stroke-width="8"/><path d="M146 322l4 3M172 318l-3 4M150 340l3 -3M175 336l-4 -1" stroke="#7FAF98" stroke-width="2.5" stroke-linecap="round"/><circle cx="153" cy="344" r="3.5" fill="#E0736F"/><circle cx="161" cy="347" r="4" fill="#E0736F"/><circle cx="169" cy="344" r="3.5" fill="#E0736F"/>` : '')) +
    [[282, 190, 9, 0], [296, 164, 13, 1.2], [322, 130, 18, 2.4], [356, 92, 23, 3.6]].map(([x, y, r, dl], i) => { const cs = [[0, 0, r], [-r * .75, r * .25, r * .62], [r * .8, r * .2, r * .66], [r * .15, -r * .55, r * .6]]; return `<g class="smoke" style="animation-delay:-${dl}s" opacity="${(.95 - i * .13).toFixed(2)}">${cs.map(([a, b2, c]) => `<circle cx="${x + a}" cy="${y + b2}" r="${c}" fill="#fff" stroke="${LINE}" stroke-width="3" stroke-opacity=".45"/>`).join('')}${cs.map(([a, b2, c]) => `<circle cx="${x + a}" cy="${y + b2}" r="${c}" fill="#fff"/>`).join('')}<path d="M${x - r * .5} ${y + r * .2}q${r * .4} ${r * .35} ${r * .9} 0" fill="none" stroke="#C9D6E6" stroke-width="2" stroke-linecap="round"/></g>`; }).join('') + `</g>`;
}
function tree(x, y, s, o = {}) {
  const t = (a, b) => `${Math.round(x + a * s)},${Math.round(y + b * s)}`;
  let c = `<rect x="${x - 7 * s}" y="${y - 4}" width="${14 * s}" height="${22 * s}" fill="${WOOD}"/>`;
  for (const [w, b, top] of [[52, 0, -72], [41, -46, -112], [29, -90, -148]]) {
    c += `<path d="M${t(-w, b)} Q${t(-w * .3, b - 10)} ${t(0, top)} Q${t(w * .3, b - 10)} ${t(w, b)} Q${t(w * .66, b + 9)} ${t(w * .34, b)} Q${t(0, b + 9)} ${t(-w * .34, b)} Q${t(-w * .66, b + 9)} ${t(-w, b)}Z" fill="${o.col || '#9CC3AE'}" ${ST}/>`;
    c += `<path d="M${t(-w * .5, b - 12)} Q${t(-w * .12, b - 14)} ${t(0, top + 10)} Q${t(w * .04, b - 26)} ${t(w * .1, b - 12)} Q${t(-w * .2, b - 4)} ${t(-w * .5, b - 12)}Z" fill="#fff" opacity=".22"/>`;
    if (o.snow !== false) c += `<path d="M${t(-w, b)} q${6 * s} ${-9 * s} ${15 * s} ${-5 * s} q${-5 * s} ${7 * s} ${-15 * s} ${5 * s}Z M${t(w, b)} q${-6 * s} ${-9 * s} ${-15 * s} ${-5 * s} q${5 * s} ${7 * s} ${15 * s} ${5 * s}Z" fill="#fff"/>`;
  }
  if (o.snow !== false) c += `<polygon points="${t(-13, -124)} ${t(0, -148)} ${t(13, -124)} ${t(5, -128)} ${t(0, -122)} ${t(-6, -128)}" fill="#fff"/>`;
  return fx(c);
}
function robin(x, y, s = 1, flip = false) {
  return at(x, y, s, `<g class="tap robin"><circle cx="0" cy="-4" r="30" fill="transparent"/><path d="M14 -4l14 -7l-4 11Z" fill="#8F735E"/><ellipse cx="2" cy="0" rx="15" ry="12" fill="#A98A72"/><ellipse cx="-2" cy="6" rx="9" ry="6" fill="#F3E3CF"/><circle cx="-5" cy="3" r="8" fill="#E57C86"/><circle cx="-8" cy="-7" r="9" fill="#A98A72"/><path d="M0 -3q10 -2 13 6q-9 3 -13 -6Z" fill="#8F735E"/><polygon points="-16,-8 -26,-5 -16,-2" fill="#F0A765"/><circle cx="-11" cy="-9" r="2.2" fill="${INK}"/><circle cx="-11.6" cy="-9.6" r=".8" fill="#fff"/><path d="M-2 12 v7 M5 12 v7" stroke="${INK}" stroke-width="2"/></g>`, 0, 0, flip);
}
function snowballs(list, kind = 'day') {
  const sh = LAND[kind][2];
  return fx(list.map(([x, y, r]) => `<ellipse cx="${x}" cy="${y + r - 2}" rx="${r + 6}" ry="5" fill="${sh}"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${ST}/>`).join(''));
}
function bumps(d, kind = 'day') { return `<path d="${d}" stroke="${LAND[kind][2]}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
function coin(x, y, r = 22, cls = '') {
  return `<g class="${cls}"><circle cx="${x}" cy="${y}" r="${r}" fill="#F2CE6B" ${ST}/><circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="none" stroke="#D9A93F" stroke-width="2"/><path transform="translate(${x} ${y}) scale(${r / 26})" d="M0 -11L3 -4L10.5 -3.4L4.8 1.5L6.5 9L0 5L-6.5 9L-4.8 1.5L-10.5 -3.4L-3 -4Z" fill="#D9A93F" opacity=".8"/><path d="M${x - r * .8} ${y - r * .1}a${r * .8} ${r * .8} 0 0 1 ${r * .55} ${-r * .68}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/></g>`;
}
function ring(x, y, r = 46) { return `<circle class="ring" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#E57C86" stroke-width="5"/>`; }
function reward(x, y, n) {
  let c = ''; for (let i = 0; i < n; i++) c += coin(x + i * 40, y, 24);
  return `<g class="reward hid"><g>${fx(c)}<text x="${x - 38}" y="${y + 14}" font-family="Itim" font-size="44" fill="#B5566A" text-anchor="end">+${n}</text></g></g>`;
}

// ---- Lily ---- (oorsprong: voeten midden)
function lily(x, y, s, o = {}) {
  const { flip = false, indoor = false, eyes = 'happy', mouth = 'smile', aR = [652, 494], aL = [548, 494], hold = '' } = o;
  const hat = o.hat ?? !indoor, scarf = o.scarf ?? !indoor;
  const C = { coat: '#F3C987', hat: '#E0736F', scarf: '#8FC2A0', hair: '#9A6A4A', hair2: '#7E533A', skin: '#FAD9C0', legs: '#7C88A8', shoe: '#F2A7C0', sweater: '#8FC2A0' };
  const top = indoor ? C.sweater : C.coat, hand = indoor ? C.skin : C.hat, hr = indoor ? 11 : 14, aw = indoor ? 21 : 24;
  const soft = `stroke="${LINE}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".55"`;
  let d = `<ellipse cx="600" cy="592" rx="56" ry="7" fill="#56608A" opacity=".13"/>`;
  if (indoor) {
    d += `<clipPath id="lg${_uid}"><rect x="576" y="540" width="18" height="40"/><rect x="607" y="540" width="18" height="40"/></clipPath><rect x="576" y="540" width="18" height="40" fill="#F6E4E0" ${ST}/><rect x="607" y="540" width="18" height="40" fill="#F6E4E0" ${ST}/>` +
      `<g clip-path="url(#lg${_uid++})" fill="#D98484">${[544, 554, 564, 574].map(v => `<rect x="570" y="${v}" width="60" height="5"/>`).join('')}</g>`;
  } else d += `<rect x="576" y="540" width="18" height="40" fill="${C.legs}"/><rect x="607" y="540" width="18" height="40" fill="${C.legs}"/>`;
  d += `<rect x="566" y="574" width="32" height="18" rx="8" fill="${C.shoe}" ${ST}/><rect x="603" y="574" width="32" height="18" rx="8" fill="${C.shoe}" ${ST}/><path d="M571 580h10M608 580h10" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>`;
  d += `<path d="M566 442 L${aL[0]} ${aL[1]}" stroke="${top}" stroke-width="${aw}" stroke-linecap="round"/><circle cx="${aL[0]}" cy="${aL[1]}" r="${hr}" fill="${hand}" ${ST}/>`;
  if (indoor) {
    d += `<path d="M556 496 Q600 506 644 496 L660 548 Q600 562 540 548Z" fill="${C.coat}" ${ST}/><path d="M578 504l-8 46M600 506v50M622 504l8 46" ${soft}/>` +
      `<clipPath id="sw${_uid}"><path d="M562 422 Q600 400 638 422 L647 500 Q600 510 553 500Z"/></clipPath><path d="M562 422 Q600 400 638 422 L647 500 Q600 510 553 500Z" fill="${C.sweater}" ${ST}/>` +
      `<g clip-path="url(#sw${_uid++})" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M550 452H650M550 480H650" stroke-width="1.5"/><path d="M552 472${Array.from({ length: 14 }, (_, j) => `l7 ${j % 2 ? 11 : -11}`).join('')}"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(j => `<circle cx="${560 + j * 10}" cy="445" r="1.5" fill="#fff"/><circle cx="${560 + j * 10}" cy="488" r="1.5" fill="#fff"/>`).join('')}</g>`;
  } else {
    d += `<path d="M560 422 Q600 396 640 422 L657 546 Q600 562 543 546Z" fill="${C.coat}" ${ST}/><path d="M600 420V552" ${soft}/><circle cx="609" cy="462" r="5" fill="#fff" ${ST}/><circle cx="609" cy="494" r="5" fill="#fff" ${ST}/><circle cx="609" cy="526" r="5" fill="#fff" ${ST}/>` +
      `<path d="M562 506q10 8 20 0M620 506q10 8 20 0M548 536q52 14 104 0" ${soft}/>`;
  }
  d += `<path d="M562 348 Q544 392 550 432 Q562 444 576 432 Q570 396 580 360Z" fill="${C.hair}"/><path d="M638 348 Q656 392 650 432 Q638 444 624 432 Q630 396 620 360Z" fill="${C.hair}"/><path d="M558 380q-4 26 2 46M566 386q-3 22 2 42M642 380q4 26 -2 46M634 386q3 22 -2 42" stroke="${C.hair2}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".7"/>`;
  d += `<circle cx="600" cy="372" r="41" fill="${C.skin}" ${ST}/>`;
  d += hat ? `<path d="M562 372 Q580 382 600 372 Q620 382 638 372 L640 356 L560 356Z" fill="${C.hair}"/><path d="M558 366 Q600 292 642 366Z" fill="${C.hat}" ${ST}/><path d="M582 330q18 -8 36 0M574 344q26 -10 52 0" stroke="#fff" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"/><rect x="554" y="356" width="92" height="18" rx="9" fill="#fff" ${ST}/><path d="${[566, 578, 590, 602, 614, 626, 636].map(v => `M${v} 360v10`).join('')}" ${soft}/><circle cx="600" cy="318" r="14" fill="#fff" ${ST}/>`
    : `<path d="M557 378 Q548 322 600 322 Q652 322 643 378 Q634 350 610 346 Q596 362 566 358 Q560 366 557 378Z" fill="${C.hair}"/><path d="M584 330q14 -5 30 0M574 340q8 -6 16 -6" stroke="${C.hair2}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M626 334q-12 -12 -17 -1q4 9 17 1q10 -11 17 -3q-3 10 -17 3Z" fill="#E0736F" ${ST}/>`;
  d += eyes === 'happy' ? `<path d="M581 380 q7 7 14 0 M606 380 q7 7 14 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    : `<circle cx="588" cy="381" r="4.6" fill="${INK}"/><circle cx="613" cy="381" r="4.6" fill="${INK}"/><circle cx="586.6" cy="379.4" r="1.5" fill="#fff"/><circle cx="611.6" cy="379.4" r="1.5" fill="#fff"/>`;
  d += `<path d="M598 388q3 2.5 6 0" stroke="#D9A58A" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  d += `<path d="${mouth === 'sad' ? 'M591 402 q9 -7 18 0' : mouth === 'o' ? 'M596 399 a5 6 0 1 0 10 0 a5 6 0 1 0 -10 0' : 'M591 396 q9 8 18 0'}" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  d += `<circle cx="576" cy="393" r="7.5" fill="#F0A0A0" opacity=".6"/><circle cx="625" cy="393" r="7.5" fill="#F0A0A0" opacity=".6"/>`;
  if (scarf) d += `<rect x="572" y="418" width="18" height="48" rx="6" fill="${C.scarf}" ${ST}/><path d="M576 452h10M576 444h10" stroke="#fff" stroke-width="2.5" opacity=".8"/><path d="M576 466v6M581 466v6M586 466v6" stroke="${C.scarf}" stroke-width="2.5" stroke-linecap="round"/><rect x="564" y="406" width="72" height="20" rx="10" fill="${C.scarf}" ${ST}/><path d="M580 410l-3 12M598 409v13M616 410l3 12" ${soft}/>`;
  else if (indoor) d += `<path d="M580 414q20 12 40 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`;
  d += `<path d="M634 444 L${aR[0]} ${aR[1]}" stroke="${top}" stroke-width="${aw}" stroke-linecap="round"/><circle cx="${aR[0]}" cy="${aR[1]}" r="${hr}" fill="${hand}" ${ST}/>${hold}`;
  return at(x, y, s, fx(d), 600, 592, flip);
}

const mitt = (x, y, rot, flip) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -1.35 : 1.35} 1.35)"><ellipse cx="-17" cy="3" rx="7" ry="11" transform="rotate(-25 -17 3)" fill="var(--mit)" ${ST}/><path d="M-15 16V-8a15 15 0 0 1 30 0V16Z" fill="var(--mit)" ${ST}/><path d="M-12.9 -1l4.3 -6l4.3 6l4.3 -6l4.3 6l4.3 -6l4.3 6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><path d="M-9 6h.1M-3 6h.1M3 6h.1M9 6h.1M-6 -15h.1M0 -17h.1M6 -15h.1" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".85"/><rect x="-17" y="13" width="34" height="12" rx="5" fill="#fff" ${ST}/><path d="M-10 16v6M-3.5 16v6M3.5 16v6M10 16v6" stroke="${LINE}" stroke-width="1.2" opacity=".5" stroke-linecap="round"/></g>`;
// ---- Doris ---- (oorsprong: onderkant midden)
function doris(x, y, s, o = {}) {
  const { eyes = 'open', mouth = 'smile', cold = false, wear = 'none', tiny = false, cheeks = false, parts = false } = o;
  const body = cold ? '#EAF1FB' : '#FFFFFF';
  const pc = (i, extra = '') => ` class="${extra}${parts ? ' part hid' : ''}" data-p="${i}"`;
  const hidc = wear === 'dress' ? ' hid' : '';
  const stick = `stroke="${WOOD}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  let d = `<g${pc(4)}><path d="M690 366 Q660 354 636 330 M656 348 l-18 3 M648 340 l-3 -17 M672 358 l-2 -12" ${stick}/>` +
    `<g class="armR" style="transform-origin:832px 356px"><path d="M832 356 Q880 332 914 300 M894 318 l23 3 M900 312 l1 -23 M866 340 l12 5" ${stick}/>` +
    (wear !== 'none' ? `<g class="cl cl-mit${hidc}">${mitt(921, 295, 56, false)}</g>` : '') + `</g>` +
    (wear !== 'none' ? `<g class="cl cl-mit${hidc}">${mitt(629, 326, -56, true)}</g>` : '') + `</g>`;
  for (const [cx, cy, r] of [[760, 522, 116], [760, 372, 84], [760, 254, 60]]) d += fx(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${body}" ${ST}/>${cres(cx, cy, r - 1, cold ? .34 : .22)}`);
  d += `<g${pc(3)}>${[335, 372, 409].map(v => `<circle cx="748" cy="${v}" r="6.5" fill="${INK}"/><circle cx="746" cy="${v - 2}" r="1.8" fill="#fff" opacity=".8"/>`).join('')}</g>`;
  d += `<g${pc(0, eyes === 'blink' ? 'blink' : '')}><circle cx="738" cy="242" r="7" fill="${INK}"/><circle cx="780" cy="242" r="7" fill="${INK}"/><circle cx="735.8" cy="239.6" r="2.2" fill="#fff"/><circle cx="777.8" cy="239.6" r="2.2" fill="#fff"/></g>`;
  d += `<g${pc(2)}>` + (mouth === 'wavy' ? `<path d="M731 284 q7 -8 14 0 t14 0 t14 0 t14 0" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
    : `<g fill="${INK}"><circle cx="732" cy="277" r="3.4"/><circle cx="744" cy="286" r="3.9"/><circle cx="758" cy="290" r="3.5"/><circle cx="772" cy="288" r="4"/><circle cx="785" cy="280" r="3.4"/></g>`) + `</g>`;
  d += `<g${pc(1)}><path d="M757 254 Q751 264 757 275 Q792 275 822 267 Q824 265 821 263 Q790 256 757 254Z" fill="#F0A765" stroke="#C4804A" stroke-width="1.8" stroke-linejoin="round"/><path d="M768 257q-3 8 0 16M781 259q-2 6 0 13M794 261q-2 4 0 9" stroke="#C4804A" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M760 259q12 -1 26 2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/></g>`;
  d += `<g class="cheeks${cheeks ? '' : ' hid'} fade"><circle cx="722" cy="268" r="10" fill="#F0A0A0" opacity=".65"/><circle cx="797" cy="272" r="10" fill="#F0A0A0" opacity=".65"/></g>`;
  if (wear !== 'none') {
    d += `<g class="cl cl-coat${hidc}">` + fx(`<path d="M688 316 Q760 284 832 316 L858 448 Q760 478 662 448Z" fill="var(--coat)" ${ST}/><path d="M760 300 V464" stroke="${LINE}" stroke-width="2"/><circle cx="774" cy="340" r="6" fill="#fff" ${ST}/><circle cx="774" cy="380" r="6" fill="#fff" ${ST}/><circle cx="774" cy="420" r="6" fill="#fff" ${ST}/><path d="M724 300 L760 330 L796 300" fill="none" stroke="${LINE}" stroke-width="2"/><path d="M690 400q16 12 34 2M800 404q18 10 36 -2M668 440q92 26 184 0" fill="none" stroke="${LINE}" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>`) + `</g>`;
    d += `<g class="cl cl-scarf${hidc}">` + fx(`<rect x="798" y="304" width="24" height="70" rx="8" fill="var(--scarf)" ${ST}/><path d="M803 374v8M810 374v8M817 374v8" stroke="var(--scarf)" stroke-width="3" stroke-linecap="round" style="stroke:var(--scarf)"/><rect x="698" y="292" width="124" height="26" rx="13" fill="var(--scarf)" ${ST}/><path d="M803 350 h14 M803 360 h14" stroke="#fff" stroke-width="3"/><path d="M724 296l-4 18M750 294v22M776 296l4 18" stroke="${LINE}" stroke-width="1.5" opacity=".5"/>`) + `</g>`;
    d += `<g class="cl cl-hat${hidc}">` + fx(`<path d="M708 224 Q760 128 812 224Z" fill="var(--hat)" ${ST}/><path d="M734 186q26 -12 52 0M724 204q36 -14 72 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".5" stroke-linecap="round"/><rect x="698" y="208" width="124" height="24" rx="12" fill="#fff" ${ST}/><path d="${[714, 730, 746, 762, 778, 794, 808].map(v => `M${v} 213v14`).join('')}" stroke="${LINE}" stroke-width="1.5" opacity=".5" stroke-linecap="round"/><circle cx="760" cy="166" r="17" fill="#fff" ${ST}/>`) + `</g>`;
  }
  if (tiny) {
    d += fx(`<rect x="734" y="302" width="52" height="13" rx="6" fill="#8FC2A0" ${ST}/><rect x="772" y="308" width="12" height="30" rx="5" fill="#8FC2A0" ${ST}/>`);
    d += `<g class="tinyhat tap">` + fx(`<path d="M737 206 Q760 158 783 206Z" fill="#E0736F" ${ST}/><rect x="733" y="198" width="54" height="12" rx="6" fill="#fff" ${ST}/><circle cx="760" cy="174" r="8" fill="#fff" ${ST}/>`) + `</g>`;
  }
  return at(x, y, s, d, 760, 638);
}

// ---- Kleren als losse plaatjes (midden op 0,0) ----
const ITEM = {
  coat: c => `<path d="M-6 -66 q6 -12 12 0" fill="none" stroke="${LINE}" stroke-width="3"/><path d="M-30 -52 L-62 14 L-44 24 L-30 -6Z M30 -52 L62 14 L44 24 L30 -6Z" fill="${c}" ${ST}/><path d="M-32 -54 Q0 -44 32 -54 L44 58 Q0 66 -44 58Z" fill="${c}" ${ST}/><path d="M0 -48 V62" stroke="${LINE}" stroke-width="2"/><circle cx="9" cy="-22" r="4" fill="#fff"/><circle cx="9" cy="4" r="4" fill="#fff"/><circle cx="9" cy="30" r="4" fill="#fff"/><path d="M-22 -50L0 -34L22 -50M-36 22q10 7 22 1M14 23q12 6 22 -1" fill="none" stroke="${LINE}" stroke-width="1.5" opacity=".6" stroke-linecap="round"/>`,
  hat: c => `<path d="M-38 26 Q0 -66 38 26Z" fill="${c}" ${ST}/><path d="M-18 -8q18 -9 36 0M-26 6q26 -11 52 0" stroke="#fff" stroke-width="2.2" fill="none" opacity=".5" stroke-linecap="round"/><rect x="-46" y="16" width="92" height="20" rx="10" fill="#fff" ${ST}/><path d="M-32 20v12M-16 20v12M0 20v12M16 20v12M32 20v12" stroke="${LINE}" stroke-width="1.4" opacity=".5" stroke-linecap="round"/><circle cx="0" cy="-32" r="13" fill="#fff" ${ST}/>`,
  scarf: c => `<rect x="16" y="-4" width="22" height="56" rx="8" fill="${c}" ${ST}/><rect x="-48" y="-22" width="96" height="26" rx="13" fill="${c}" ${ST}/><path d="M21 34 h12 M21 43 h12" stroke="#fff" stroke-width="3"/><path d="M-28 -18l-3 18M-6 -20v22M16 -18l3 18" stroke="${LINE}" stroke-width="1.4" opacity=".5"/>`,
  mit: c => `<circle cx="-40" cy="2" r="9" fill="${c}" ${ST}/><rect x="-36" y="-30" width="32" height="54" rx="15" fill="${c}" ${ST}/><rect x="-36" y="14" width="32" height="12" rx="5" fill="#fff" ${ST}/><circle cx="40" cy="2" r="9" fill="${c}" ${ST}/><rect x="4" y="-30" width="32" height="54" rx="15" fill="${c}" ${ST}/><rect x="4" y="14" width="32" height="12" rx="5" fill="#fff" ${ST}/>`,
  teddy: () => `<circle cx="-24" cy="-40" r="12" fill="#C9A27E" ${ST}/><circle cx="24" cy="-40" r="12" fill="#C9A27E" ${ST}/><ellipse cx="0" cy="24" rx="34" ry="36" fill="#C9A27E" ${ST}/><circle cx="0" cy="-22" r="30" fill="#C9A27E" ${ST}/><ellipse cx="0" cy="-14" rx="12" ry="9" fill="#F3E3CF"/><circle cx="-11" cy="-28" r="3.5" fill="${INK}"/><circle cx="11" cy="-28" r="3.5" fill="${INK}"/><circle cx="0" cy="-17" r="3.5" fill="${INK}"/><ellipse cx="0" cy="28" rx="18" ry="20" fill="#F3E3CF"/>`,
  globe: () => `<path d="M-34 34 h68 l8 26 h-84Z" fill="#B77B86" ${ST}/><circle cx="0" cy="-6" r="44" fill="#DCEBF5" ${ST}/><polygon points="-16,22 0,-22 16,22" fill="#9CC3AE"/><circle cx="-22" cy="-16" r="3" fill="#fff"/><circle cx="20" cy="-22" r="3" fill="#fff"/><circle cx="24" cy="6" r="3" fill="#fff"/><circle cx="-26" cy="10" r="3" fill="#fff"/>`,
  boots: () => `<path d="M-44 -40 h26 v62 h18 q10 0 10 14 v10 h-54Z" fill="#B79A86" ${ST}/><path d="M6 -40 h26 v62 h18 q10 0 10 14 v10 h-54Z" fill="#B79A86" ${ST}/><rect x="-46" y="-44" width="30" height="14" rx="6" fill="#fff" ${ST}/><rect x="4" y="-44" width="30" height="14" rx="6" fill="#fff" ${ST}/>`,
  brolly: () => `<path d="M0 -58 L0 44 q0 14 -12 14" fill="none" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/><path d="M-18 -50 Q0 -62 18 -50 L4 30 Q0 34 -4 30Z" fill="#C9B4D6" ${ST}/>`,
};
const item = (kind, col, x, y, s = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${s})" ${extra}>${fx(ITEM[kind](col))}</g>`;
