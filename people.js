// Figuren voor "Het kerstballenmysterie"
function head(o = {}) { // middelpunt 0,0, straal 41
  const { skin = '#FAD9C0', hair = '#9A6A4A', style = 'short', eyes = 'open', mouth = 'smile', glasses = false, moustache = false, hat = '', bow = false } = o;
  const soft = `stroke="${LINE}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".5"`;
  let d = '';
  if (style === 'long') d += `<path d="M-38 -24 Q-58 20 -52 62 Q-38 74 -24 62 Q-30 24 -20 -12Z" fill="${hair}"/><path d="M38 -24 Q58 20 52 62 Q38 74 24 62 Q30 24 20 -12Z" fill="${hair}"/><path d="M-44 10q-4 24 2 44M44 10q4 24 -2 44" ${soft}/>`;
  if (style === 'bun') d += `<circle cx="0" cy="-50" r="18" fill="${hair}" ${ST}/>`;
  if (style === 'curly') d += [-165, -140, -115, -90, -65, -40, -15].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 40).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 40).toFixed(1)}" r="16" fill="${hair}" ${ST}/>`).join('') + `<circle cx="-44" cy="14" r="13" fill="${hair}" ${ST}/><circle cx="44" cy="14" r="13" fill="${hair}" ${ST}/>`;
  if (style === 'bald' || style === 'short' || style === 'messy') d += `<circle cx="-40" cy="4" r="8" fill="${skin}" ${ST}/><circle cx="40" cy="4" r="8" fill="${skin}" ${ST}/>`;
  d += `<circle r="41" fill="${skin}" ${ST}/>`;
  if (style === 'short' || style === 'long' || style === 'bun') d += `<path d="M-43 6 Q-52 -50 0 -50 Q52 -50 43 6 Q34 -22 10 -26 Q-4 -10 -34 -14 Q-40 -6 -43 6Z" fill="${hair}"/><path d="M-16 -42q14 -5 30 0M-26 -32q8 -6 16 -6" ${soft}/>`;
  if (style === 'messy') d += `<path d="M-43 4 Q-54 -30 -36 -44 L-41 -59 L-25 -50 L-19 -67 L-6 -52 L4 -69 L12 -52 L27 -63 L28 -46 Q54 -34 43 4 Q36 -20 14 -24 Q0 -12 -30 -16 Q-40 -8 -43 4Z" fill="${hair}" ${ST}/><path d="M-20 -40l4 10M0 -44l2 12M18 -40l-2 10" ${soft}/>`;
  if (style === 'curly') d += [-150, -120, -90, -60, -30].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 30).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 30).toFixed(1)}" r="13" fill="${hair}"/>`).join('');
  if (style === 'bald') d += [[-41, -14, 10], [-45, -2, 9], [41, -14, 10], [45, -2, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hair}" ${ST}/>`).join('') + `<path d="M-20 -34q20 -10 38 -2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>`;
  if (hat === 'baker') d += `<circle cx="-22" cy="-66" r="19" fill="#fff" ${ST}/><circle cx="22" cy="-66" r="19" fill="#fff" ${ST}/><circle cx="0" cy="-76" r="22" fill="#fff" ${ST}/><rect x="-34" y="-58" width="68" height="24" rx="5" fill="#fff" ${ST}/><path d="M-22 -52v12M0 -52v12M22 -52v12" ${soft}/>`;
  if (bow) d += `<path d="M26 -38q-12 -12 -17 -1q4 9 17 1q10 -11 17 -3q-3 10 -17 3Z" fill="#E0736F" ${ST}/>`;
  if (eyes === 'happy') d += `<path d="M-19 8 q7 7 14 0 M6 8 q7 7 14 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  else if (eyes === 'sleep') d += `<path d="M-20 10 q7 5 14 0 M6 10 q7 5 14 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  else d += `<circle cx="-12" cy="9" r="${eyes === 'wide' ? 6 : 4.6}" fill="${INK}"/><circle cx="13" cy="9" r="${eyes === 'wide' ? 6 : 4.6}" fill="${INK}"/><circle cx="-13.4" cy="7.4" r="1.6" fill="#fff"/><circle cx="11.6" cy="7.4" r="1.6" fill="#fff"/>`;
  if (glasses) d += `<circle cx="-16" cy="9" r="13" fill="#fff" fill-opacity=".45" stroke="${INK}" stroke-width="2.2"/><circle cx="16" cy="9" r="13" fill="#fff" fill-opacity=".45" stroke="${INK}" stroke-width="2.2"/><path d="M-3 8q3 -3 6 0" stroke="${INK}" stroke-width="2.2" fill="none"/>`;
  d += `<path d="M-2 17q3 2.5 6 0" stroke="#D9A58A" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  d += `<circle cx="-25" cy="21" r="7.5" fill="#F0A0A0" opacity=".6"/><circle cx="26" cy="21" r="7.5" fill="#F0A0A0" opacity=".6"/>`;
  d += `<path d="${mouth === 'sad' ? 'M-9 31 q9 -7 18 0' : mouth === 'o' ? 'M-5 27 a5 6 0 1 0 10 0 a5 6 0 1 0 -10 0' : 'M-9 ' + (moustache ? 28 : 24) + ' q9 8 18 0'}" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  if (moustache) d += `<path d="M-24 23 Q-12 12 0 20 Q12 12 24 23 Q12 31 0 25 Q-12 31 -24 23Z" fill="${hair}" ${ST}/>`;
  return d;
}

// mens: oorsprong = voeten midden. tall = volwassene.
function person(x, y, s, o = {}) {
  const { tall = false, flip = false, top = '#E0736F', bottom = '#7C88A8', skirt = false, shoes = '#A98A72', pat = '', kneel = false, apron = false, hold = null, skin = '#FAD9C0', cls = '' } = o;
  const L = tall ? 120 : 66, Tn = tall ? 150 : 98, sh = tall ? 47 : 39, hem = tall ? 52 : 45, lw = tall ? 23 : 19;
  const tb = kneel ? -24 : -(12 + L) + 6, S = tb - Tn, hy = S - 50, aw = tall ? 24 : 21;
  const aR = o.aR || [sh + 14, S + (tall ? 112 : 74)], aL = o.aL || [-(sh + 14), S + (tall ? 112 : 74)];
  const soft = `stroke="${LINE}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".5"`;
  let d = `<ellipse cx="0" cy="0" rx="58" ry="7" fill="#56608A" opacity=".13"/>`;
  if (kneel) d += `<rect x="-78" y="-22" width="34" height="20" rx="9" fill="${shoes}" ${ST}/><rect x="${-hem - 14}" y="-32" width="${2 * hem + 20}" height="32" rx="15" fill="${bottom}" ${ST}/><path d="M-6 -30v26" stroke="${LINE}" stroke-width="1.5" opacity=".5"/>`;
  else {
    d += `<rect x="${-lw - 3}" y="${tb - 8}" width="${lw}" height="${L + 10}" fill="${bottom}" ${ST}/><rect x="3" y="${tb - 8}" width="${lw}" height="${L + 10}" fill="${bottom}" ${ST}/>`;
    d += `<rect x="-36" y="-18" width="33" height="18" rx="8" fill="${shoes}" ${ST}/><rect x="3" y="-18" width="33" height="18" rx="8" fill="${shoes}" ${ST}/>`;
  }
  d += `<path d="M${-(sh - 6)} ${S + 20} L${aL[0]} ${aL[1]}" stroke="${top}" stroke-width="${aw}" stroke-linecap="round"/><circle cx="${aL[0]}" cy="${aL[1]}" r="11" fill="${skin}" ${ST}/>`;
  const tEnd = skirt ? tb - 46 : tb, tHem = skirt ? sh + 6 : hem;
  if (skirt) d += `<path d="M${-(sh + 4)} ${tEnd - 4} Q0 ${tEnd + 8} ${sh + 4} ${tEnd - 4} L${hem + 6} ${tb} Q0 ${tb + 14} ${-(hem + 6)} ${tb}Z" fill="${bottom}" ${ST}/><path d="M-22 ${tEnd + 6}l-6 ${tb - tEnd - 6}M0 ${tEnd + 8}v${tb - tEnd}M22 ${tEnd + 6}l6 ${tb - tEnd - 6}" ${soft}/>`;
  const tp = `M${-sh} ${S} Q0 ${S - 26} ${sh} ${S} L${tHem} ${tEnd} Q0 ${tEnd + 14} ${-tHem} ${tEnd}Z`, id = 'tp' + (_uid++);
  d += `<clipPath id="${id}"><path d="${tp}"/></clipPath><path d="${tp}" fill="${top}" ${ST}/>`;
  const mid = (S + tEnd) / 2;
  if (pat === 'stars') d += `<g clip-path="url(#${id})" fill="#FFF3C4">${[[-24, 28], [8, 20], [28, 48], [-8, 54], [-30, 76], [20, 80], [-10, 96], [34, 104], [-36, 112], [4, 128]].map(([a, b]) => `<path transform="translate(${a} ${S + b}) scale(.62)" d="M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z"/>`).join('')}</g>`;
  if (pat === 'stripes') d += `<g clip-path="url(#${id})" stroke="#fff" stroke-width="5" opacity=".8">${[0, 1, 2, 3, 4, 5, 6, 7].map(j => `<path d="M-70 ${S + 14 + j * 20}H70"/>`).join('')}</g>`;
  if (pat === 'zig') d += `<g clip-path="url(#${id})" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M-70 ${mid - 16}H70M-70 ${mid + 14}H70" stroke-width="1.5"/><path d="M-66 ${mid + 5}${Array.from({ length: 19 }, (_, j) => `l7 ${j % 2 ? 11 : -11}`).join('')}"/></g>`;
  if (apron) d += `<path d="M${-sh * .62} ${S + 44} L${-sh * .8} ${S + 6}M${sh * .62} ${S + 44} L${sh * .8} ${S + 6}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M${-sh * .68} ${S + 42} H${sh * .68} V${tEnd + 6} H${-sh * .68}Z" fill="#fff" ${ST}/><path d="M-18 ${S + 86}H18V${S + 112}Q0 ${S + 120} -18 ${S + 112}Z" ${soft}/>`;
  d += `<path d="M-20 ${S - 6}q20 12 40 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`;
  d += `<g transform="translate(0 ${hy})">${head(o)}</g>`;
  d += `<path d="M${sh - 6} ${S + 20} L${aR[0]} ${aR[1]}" stroke="${top}" stroke-width="${aw}" stroke-linecap="round"/><circle cx="${aR[0]}" cy="${aR[1]}" r="11" fill="${skin}" ${ST}/>${hold ? hold(aR[0], aR[1]) : ''}`;
  return at(x, y, s, `<g class="${cls}">${fx(d)}</g>`, 0, 0, flip);
}
const WHO = {
  archie: { hair: '#D98A4E', style: 'messy', top: '#E0736F', bottom: '#7C88A8', shoes: '#8FB4DC', pat: 'zig' },
  archiePj: { hair: '#D98A4E', style: 'messy', top: '#8FC2A0', bottom: '#8FC2A0', shoes: '#F6E4E0', pat: 'stars' },
  papa: { tall: true, hair: '#8A5A3C', style: 'short', top: '#8FA9C4', bottom: '#6F7A99', shoes: '#8C6A5A', glasses: true },
  mama: { tall: true, hair: '#C9824A', style: 'long', top: '#EBA9C0', bottom: '#B77B86', skirt: true, shoes: '#B77B86', pat: 'zig' },
  annie: { hair: '#DCDFE7', style: 'bun', top: '#B9A2DB', glasses: true },
  koos: { hair: '#DCDFE7', style: 'bald', top: '#9CC3AE', moustache: true },
  fien: { hair: '#5A3A2A', style: 'curly', top: '#F2CE6B', skin: '#D9A982', bow: true },
  oma: { hair: '#E8EAF0', style: 'bun', top: '#8CC9C4', glasses: true },
  bas: { tall: true, hair: '#C9A27E', style: 'bald', top: '#F3DDA8', bottom: '#A98A72', moustache: true, hat: 'baker', apron: true },
};
const who = (n, x, y, s, o = {}) => person(x, y, s, { ...WHO[n], ...o });

// Mop de hond: oorsprong = poten midden, kijkt naar links
function mop(x, y, s, o = {}) {
  const { flip = false, glitter = false, hook = false, ball = null, eyes = 'open' } = o, A = '#D9A066', B = '#BF8A52';
  let d = `<ellipse cx="0" cy="0" rx="64" ry="7" fill="#56608A" opacity=".13"/>`;
  d += `<g class="tail" style="transform-origin:46px -48px"><path d="M46 -48 Q76 -54 70 -88" fill="none" stroke="${LINE}" stroke-width="13" stroke-linecap="round"/><path d="M46 -48 Q76 -54 70 -88" fill="none" stroke="${A}" stroke-width="10" stroke-linecap="round"/><path d="M71 -80q1 -6 -1 -9" stroke="#FFF6EA" stroke-width="9" stroke-linecap="round" fill="none"/>${hook ? `<path d="M70 -92q-2 -14 8 -14q10 0 8 10" fill="none" stroke="#D9A93F" stroke-width="3" stroke-linecap="round"/>` : ''}</g>`;
  d += [[-22, B], [34, B], [-38, A], [18, A]].map(([lx, c]) => `<rect x="${lx}" y="-24" width="14" height="24" rx="6" fill="${c}" ${ST}/><rect x="${lx - 1}" y="-9" width="16" height="9" rx="4.5" fill="#FFF6EA" ${ST}/>`).join('');
  d += `<ellipse cx="0" cy="-42" rx="54" ry="30" fill="${A}" ${ST}/><ellipse cx="-6" cy="-26" rx="30" ry="11" fill="#FFF6EA" opacity=".8"/><path d="M20 -66q14 4 22 16" fill="none" stroke="${B}" stroke-width="2" opacity=".6" stroke-linecap="round"/>`;
  d += `<path d="M-64 -92 Q-84 -104 -88 -82 Q-86 -70 -76 -76Z" fill="${B}" ${ST}/>`; // oor achter het hoofd
  d += `<circle cx="-50" cy="-70" r="30" fill="${A}" ${ST}/>`;
  d += `<path d="M-21 -63 A30 30 0 0 1 -43 -41" fill="none" stroke="${LINE}" stroke-width="11" stroke-linecap="round"/><path d="M-21 -63 A30 30 0 0 1 -43 -41" fill="none" stroke="#E0736F" stroke-width="8" stroke-linecap="round"/><path d="M-27 -50l1 4" stroke="${LINE}" stroke-width="2"/><circle cx="-25" cy="-42" r="5.5" fill="#F2CE6B" ${ST}/>`;
  d += `<ellipse cx="-72" cy="-61" rx="19" ry="15" fill="#FFF6EA" ${ST}/><ellipse cx="-88" cy="-67" rx="6.5" ry="5.5" fill="${INK}"/><circle cx="-90" cy="-69" r="1.6" fill="#fff" opacity=".7"/><path d="M-86 -58q6 7 15 3" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  d += eyes === 'sleep' ? `<path d="M-63 -78q5 4 10 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` : `<circle cx="-58" cy="-79" r="4.8" fill="${INK}"/><circle cx="-59.4" cy="-80.6" r="1.6" fill="#fff"/>`;
  d += `<path d="M-50 -99 Q-22 -106 -19 -78 Q-19 -56 -31 -55 Q-43 -58 -44 -80 Q-44 -92 -50 -99Z" fill="${B}" ${ST}/><path d="M-36 -90q8 8 8 24" fill="none" stroke="${LINE}" stroke-width="1.5" opacity=".4" stroke-linecap="round"/>`; // flapoor
  d += `<circle cx="-52" cy="-64" r="5.5" fill="#F0A0A0" opacity=".5"/>`;
  if (glitter) d += [[-80, -78, .7], [-64, -48, .55], [-36, -6, .6], [22, -8, .5]].map(([a, b, k]) => `<path class="tw" transform-origin="${a} ${b}" d="M${a} ${b - 11 * k}L${a + 3 * k} ${b - 3 * k}L${a + 11 * k} ${b}L${a + 3 * k} ${b + 3 * k}L${a} ${b + 11 * k}L${a - 3 * k} ${b + 3 * k}L${a - 11 * k} ${b}L${a - 3 * k} ${b - 3 * k}Z" fill="#F2CE6B" stroke="#D9A93F" stroke-width="1"/>`).join('');
  let extra = ball ? bauble(-100, -54, 15, ball[0], ball[1]).replace(/<path d="M-100 [^>]*v-34"[^>]*\/>/, '') : '';
  return at(x, y, s, `<g class="tap mop"><rect x="-100" y="-130" width="180" height="134" fill="transparent"/>${fx(d)}${extra}</g>`, 0, 0, flip);
}

// de tien kerstballen: altijd dezelfde tien
const BALLS = [['#E0736F', 'band'], ['#F2CE6B', 'zig'], ['#8FB4DC', 'dots'], ['#EBA9C0', 'stripe'], ['#B9A2DB', 'band'], ['#F3B27A', 'zig'], ['#6FB5C9', 'dots'], ['#D9779A', 'stripe'], ['#7C88C8', 'zig'], ['#C3CCDD', 'band']];
const TP = [[-34, -11], [33, -13], [-11, -17], [12, -12], [-22, -58], [22, -57], [0, -64], [-10, -99], [11, -103], [0, -126]];
const ballXY = (i, x, y, s) => [x + TP[i][0] * s, y + TP[i][1] * s];
const ball = (i, x, y, r, str = 4) => bauble(x, y, r, BALLS[i][0], BALLS[i][1]).replace('v-34', str ? 'v-' + str : 'v0');
// kerstboom met n ballen (de onderste verdwijnen het eerst)
function xtree(x, y, s, n = 10, o = {}) {
  let d = fx(`<path d="M${x - 26 * s / 2.9} ${y + 44 * s / 2.9}H${x + 26 * s / 2.9}L${x + 21 * s / 2.9} ${y + 84 * s / 2.9}H${x - 21 * s / 2.9}Z" fill="#CFA882" ${ST}/>`) + tree(x, y, s, { snow: false, col: '#8DBBA2' });
  if (o.lights !== false) d += `<g class="lights${o.off ? '' : ' on'}">` + [[-36, -3], [-18, 2], [2, 3], [22, 1], [40, -4], [-28, -49], [-8, -45], [14, -45], [30, -50], [-17, -92], [2, -89], [19, -93]].map(([a, b], i) => lamp(x + a * s, y + b * s, ['#FFD86B', '#FF9E8A', '#A9D6F7', '#F7A8C8'][i % 4], i)).join('') + `</g>`;
  d += star5(x, y - 150 * s, 8 * s);
  if (o.balls !== false) for (let i = 10 - n; i < 10; i++) { const [bx, by] = ballXY(i, x, y, s); d += ball(i, bx, by, 5.2 * s); }
  return d;
}
function bubble(x, y, lines, o = {}) {
  const w = o.w || 190, h = lines.length * 30 + 26, tx = o.tx ?? x - 30, ty = o.ty ?? y + h / 2 + 34;
  return `<g class="bub hid"><g>` + fx(`<path d="M${x - 16} ${y + h / 2 - 4}L${tx} ${ty}L${x + 16} ${y + h / 2 - 4}Z" fill="#fff" ${ST}/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="22" fill="#fff" ${ST}/><rect x="${x - 15}" y="${y + h / 2 - 8}" width="30" height="7" fill="#fff"/>`) +
    lines.map((l, i) => `<text class="svgt" x="${x}" y="${y - h / 2 + 38 + i * 30}" font-size="25" fill="#39425C" text-anchor="middle">${l}</text>`).join('') + `</g></g>`;
}
// rond kijkvenster: zo ziet de boom er thuis uit
function inset(x, y, r, n) {
  const id = 'in' + (_uid++);
  return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})"><rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#F7E6D6"/><rect x="${x - r}" y="${y + r * .52}" width="${2 * r}" height="${r}" fill="#EBD5BD"/>${xtree(x, y + r * .5, r / 95, n, { lights: false })}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="10"/><circle cx="${x}" cy="${y}" r="${r + 5}" fill="none" ${ST}/>`;
}
