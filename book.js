// "Het kerstballenmysterie" - bedacht door Rosa
const room = (wall = '#F7E6D6', floor = '#EBD5BD') => `<rect x="-600" y="-500" width="2300" height="1300" fill="${wall}"/>` + fx(`<path d="M-600 470 H1700 V1300 H-600Z" fill="${floor}" ${ST}/>`) + `<rect x="-616" y="-504" width="2300" height="959" fill="url(#wp)"/><path d="M-600 461 H1700" stroke="#fff" stroke-width="12" opacity=".8"/><path d="M-600 540H1700M-600 620H1700M-600 700H1700M-600 780H1700M-600 860H1700M-260 470V540M1400 470V540M-100 540V620M1250 540V620M-330 620V700M1450 620V700M300 700V780M900 700V780M180 470V540M620 470V540M990 470V540M400 540V620M830 540V620M130 620V700M560 620V700M1010 620V700" stroke="#B79A86" stroke-width="1.6" opacity=".35"/>`;
const T = (x, y, size, txt, fill = '#B5566A', extra = '', cls = '') => `<text class="svgt ${cls}" x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" ${extra}>${txt}</text>`;
const win = (x, y, kind = 'day') => { // raam: het sneeuwt buiten; tik = vogeltje (of 's nachts een vallende ster)
  const id = 'wc' + (_uid++), R = rng(x + y);
  return `<g class="wnd tap" data-k="${kind}"><clipPath id="${id}"><rect x="${x}" y="${y}" width="210" height="180"/></clipPath>` +
    fx(`<rect x="${x}" y="${y}" width="210" height="180" fill="${SKY[kind]}"/>${kind === 'night' ? `<circle cx="${x + 150}" cy="${y + 50}" r="20" fill="#FFF3C4"/><circle class="tw" cx="${x + 40}" cy="${y + 36}" r="2.5" fill="#fff"/><circle class="tw" cx="${x + 84}" cy="${y + 64}" r="2" fill="#fff"/><circle cx="${x + 60}" cy="${y + 110}" r="2" fill="#fff"/>` : ''}<path d="M${x} ${y + 130} q105 -34 210 0 v50 h-210Z" fill="#fff"/><polygon points="${x + 30},${y + 126} ${x + 48},${y + 70} ${x + 66},${y + 126}" fill="#9CC3AE"/>`) +
    `<g clip-path="url(#${id})">${Array.from({ length: 11 }, (_, i) => `<circle class="wsn" cx="${(x + 8 + R() * 194).toFixed(0)}" cy="${y - 12}" r="${(2.2 + R() * 2).toFixed(1)}" fill="#fff" style="animation-duration:${(3.5 + R() * 3.5).toFixed(1)}s;animation-delay:-${(R() * 7).toFixed(1)}s"/>`).join('')}` +
    (kind === 'night' ? `<g class="fl2"><path d="M${x + 240} ${y + 14}l-34 13" stroke="#FFF3C4" stroke-width="3" stroke-linecap="round" opacity=".7"/><circle cx="${x + 204}" cy="${y + 28}" r="5" fill="#FFF3C4"/></g>`
      : `<g class="fl2"><g transform="translate(${x - 30} ${y + 78})"><path d="M-17 -3l-13 -6l3 11Z" fill="#B07A5A"/><ellipse rx="17" ry="12" fill="#B07A5A" stroke="${LINE}" stroke-width="1.5"/><ellipse cx="6" cy="4" rx="9" ry="7" fill="#E0736F"/><path d="M-9 -3q7 -17 15 0Z" fill="#8C6248" stroke="${LINE}" stroke-width="1.2"/><circle cx="9" cy="-4" r="2" fill="${INK}"/><path d="M16 -2l8 2l-8 3Z" fill="#F3B27A"/></g></g>`) + `</g>` +
    fx(`<rect x="${x}" y="${y}" width="210" height="180" fill="none" stroke="#fff" stroke-width="12"/><path d="M${x + 105} ${y} v180 M${x} ${y + 90} h210" stroke="#fff" stroke-width="7"/><rect x="${x - 14}" y="${y + 178}" width="238" height="14" rx="5" fill="#fff" ${ST}/>`) + `</g>`;
};
// koekoeksklok met slinger; tik = koekoek
const cuckoo = (x, y) => `<g class="cuckoo tap"><rect x="${x - 60}" y="${y - 80}" width="120" height="250" fill="transparent"/><g class="pend">${fx(`<path d="M${x} ${y + 60}v70" stroke="${WOOD}" stroke-width="4"/><circle cx="${x}" cy="${y + 138}" r="12" fill="#F2CE6B" ${ST}/>`)}</g>` +
  fx(`<path d="M${x - 46} ${y - 18}H${x + 46}V${y + 66}H${x - 46}Z" fill="#C79A7A" ${ST}/><rect x="${x - 13}" y="${y - 12}" width="26" height="24" rx="12" fill="#5A4636" ${ST}/>`) +
  fx(`<path d="M${x - 62} ${y - 14}L${x} ${y - 70}L${x + 62} ${y - 14}Z" fill="#A9705A" ${ST}/><path d="M${x - 62} ${y - 14}L${x} ${y - 70}L${x + 62} ${y - 14}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y + 40}" r="21" fill="#FFF6EA" ${ST}/><path d="M${x} ${y + 40}v-13M${x} ${y + 40}l9 5" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`) + `<g class="cu"><g>${fx(`<ellipse cx="${x}" cy="${y + 2}" rx="11" ry="10" fill="#8FB4DC" ${ST}/><circle cx="${x - 4}" cy="${y - 1}" r="1.8" fill="${INK}"/><circle cx="${x + 4}" cy="${y - 1}" r="1.8" fill="${INK}"/><path d="M${x - 4} ${y + 4}h8l-4 6Z" fill="#F3B27A"/>`)}</g></g>` + `</g>`;
// schilderijtje: sneeuwpop Doris uit het andere boek
const painting = (x, y) => { const id = 'pc' + (_uid++); return `<g class="pic tap"><g><clipPath id="${id}"><rect x="${x}" y="${y}" width="120" height="140"/></clipPath><path d="M${x + 60} ${y - 26}l-22 20M${x + 60} ${y - 26}l22 20" stroke="${LINE}" stroke-width="1.5"/><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="120" height="140" fill="url(#sk)"/><ellipse cx="${x + 60}" cy="${y + 150}" rx="110" ry="36" fill="#fff"/>${doris(x + 60, y + 128, .3, { wear: 'all', cheeks: true })}</g>${fx(`<rect x="${x - 5}" y="${y - 5}" width="130" height="150" fill="none" stroke="#D9A93F" stroke-width="10"/><rect x="${x - 10}" y="${y - 10}" width="140" height="160" fill="none" ${ST}/>`)}</g></g>`; };
const fire = (x, y, k = 1) => `<g class="flame"><path d="M${x - 26 * k} ${y}Q${x - 34 * k} ${y - 30 * k} ${x - 12 * k} ${y - 44 * k}Q${x - 10 * k} ${y - 26 * k} ${x} ${y - 64 * k}Q${x + 22 * k} ${y - 40 * k} ${x + 14 * k} ${y - 26 * k}Q${x + 34 * k} ${y - 30 * k} ${x + 26 * k} ${y}Z" fill="#F3B27A"/><path d="M${x - 12 * k} ${y}Q${x - 14 * k} ${y - 20 * k} ${x} ${y - 36 * k}Q${x + 14 * k} ${y - 20 * k} ${x + 12 * k} ${y}Z" fill="#FFE08A"/></g>`;
const steam = (x, y) => [0, 1, 2].map(i => `<path class="steamy" style="animation-delay:-${i * .85}s" d="M${x - 14 + i * 14} ${y}q-6 -9 0 -17q6 -8 0 -16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>`).join('');
const night = (op = .58) => `<rect x="-600" y="-500" width="2300" height="1800" fill="#27305C" opacity="${op}" pointer-events="none"/>`;
const mug = (hx, hy) => `<g class="mug tap"><circle cx="${hx - 14}" cy="${hy - 14}" r="30" fill="transparent"/><path class="steam" d="M${hx - 20} ${hy - 34}q-5 -8 0 -15q5 -7 0 -14M${hx - 8} ${hy - 34}q-5 -8 0 -15q5 -7 0 -14" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M${hx - 28} ${hy - 28}h28v26q-14 6 -28 0Z" fill="#fff" ${ST}/><path d="M${hx - 28} ${hy - 20}q-10 0 -10 8q0 8 10 8" fill="none" stroke="${LINE}" stroke-width="2.5"/><path d="M${hx - 23} ${hy - 22}h18" stroke="#B77B5A" stroke-width="4" stroke-linecap="round"/></g>`;
const face = (n, x, y, k, cls, o = {}) => `<g class="${cls}"><g><g transform="translate(${x} ${y}) scale(${k})">${fx(head({ ...WHO[n], ...o }))}</g></g></g>`;
const loaf = (x, y, k = 1) => fx(`<ellipse cx="${x}" cy="${y}" rx="${40 * k}" ry="${23 * k}" fill="#DDA868" ${ST}/><path d="M${x - 18 * k} ${y - 12 * k}q8 10 2 22M${x - 2 * k} ${y - 14 * k}q8 10 2 26M${x + 14 * k} ${y - 12 * k}q8 10 2 22" fill="none" stroke="#B97F47" stroke-width="2.5" stroke-linecap="round"/>`);
const dayPage = (n, mid, extra) => outdoor('day', mid) + inset(185, 205, 118, n) + T(185, 62, 30, 'Thuis:', '#39425C') + extra + flakes(30, 40 + n);
const show = (el) => { el.classList.remove('hid'); again(el.firstElementChild || el, 'pop'); };

const SCENES = [
{ // 0 kaft
  alt: 'Archie met een vergrootglas bij de kerstboom, hond Mop kijkt toe',
  svg: room() + win(110, 400) + xtree(830, 540, 2.9, 10) + who('archie', 640, 692, 1, { aR: [58, -196], hold: (hx, hy) => `<path d="M${hx} ${hy}l10 -22" stroke="${WOOD}" stroke-width="8" stroke-linecap="round"/><circle cx="${hx + 20}" cy="${hy - 44}" r="25" fill="#DCEBF5" fill-opacity=".7" stroke="${LINE}" stroke-width="6"/><path d="M${hx + 6} ${hy - 50}q6 -12 18 -12" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>` }) + mop(960, 702, .9, { glitter: true }),
  html: `<h1 class="title" style="font-size:6.6cqw">Het kerstballen-<br>mysterie</h1><p class="sub" style="top:29%">Een verhaal van Rosa</p><p class="txt" style="top:76%;left:27%;width:30%"></p>`,
  init(sc) { sc.querySelector('.txt').remove(); }
},
{ // 1 versieren
  alt: 'Archie, papa Tom en mama Saar versieren de kerstboom',
  svg: room() + win(110, 110) + painting(372, 120) + mop(300, 482, .8, { flip: true }) + who('papa', 556, 655, 1, { aR: [84, -306], eyes: 'happy' }) + who('mama', 1022, 655, 1, { flip: true, aR: [80, -296], eyes: 'happy' }) + xtree(800, 520, 2.9, 0, { off: true }) +
    fx(`<path d="M690 668H1086L1076 712H700Z" fill="#DDBE9E" ${ST}/><path d="M690 668H1086" stroke="#fff" stroke-width="3" opacity=".6"/>`) + who('archie', 628, 696, .92, { aR: [60, -196] }) +
    BALLS.map((b, i) => { const [bx, by] = ballXY(i, 800, 520, 2.9); return `<g class="hb tap mv" style="transform:translate(${716 + i * 38 - bx}px,${682 - by}px)">${ball(i, bx, by, 15)}</g>`; }).join('') + ring(716, 682, 34),
  text: 'Het was bijna Kerstmis. Archie versierde de boom, samen met papa Tom en mama Saar. Tien mooie kerstballen! Hang jij ze erin?',
  init(sc) { let n = 0; on(sc, '.hb', el => { if (el.dataset.done) return; el.dataset.done = 1; el.style.transform = 'translate(0px,0px)'; whoosh(); n++; setTimeout(() => pling(n - 1), 350); if (n === 10) setTimeout(() => { sc.querySelector('.lights').classList.add('on'); burst(sc, 800, 300, 16); chord(); }, 800); }); }
},
{ // 2 nacht
  alt: 'Het is nacht; achter de kerstboom steekt de staart van Mop uit',
  svg: room() + win(110, 110, 'night') + mop(935, 592, 1) + xtree(800, 520, 2.9, 8) + [0, 1].map(i => { const [bx, by] = ballXY(i, 800, 520, 2.9); return `<g class="fall" style="transition:transform 1.4s cubic-bezier(.5,0,.7,1)">${ball(i, bx, by, 15)}</g>`; }).join('') + night() + ring(1000, 520, 44),
  text: 'Toen ging iedereen slapen. Nou ja… bijna iedereen. Zie jij wie er nog wakker is?', tcls: 'lt',
  init(sc) { on(sc, '.mop', () => { sc.querySelectorAll('.fall').forEach((b, i) => { b.style.transform = i ? 'translate(-28px,96px)' : 'translate(128px,84px)'; }); tingeling(); }); }
},
{ // 3 dag 1: de buren
  alt: 'Archie belt aan bij buurvrouw Annie en buurman Koos',
  svg: dayPage(8, house(470) + house(760, { body: '#BFD3E6', roof: '#8C9AC8', door: '#E9A6A0', wreath: false, lit: false }),
    `<clipPath id="w3a"><rect x="682" y="332" width="70" height="62"/></clipPath><clipPath id="w3b"><rect x="972" y="332" width="70" height="62"/></clipPath><g clip-path="url(#w3a)">${face('annie', 717, 372, .56, 'nb hid')}</g><g clip-path="url(#w3b)">${face('koos', 1007, 372, .56, 'nb hid')}</g>` +
    [0, 1].map(i => `<rect class="bell tap" data-i="${i}" x="${595 + i * 290}" y="355" width="72" height="116" fill="transparent"/>`).join('') +
    who('archie', 540, 655, .9, { aR: [62, -186] }) + mop(820, 670, .85, { glitter: true }) + bubble(717, 236, ['Nee hoor,', 'ik niet!'], { w: 170, tx: 717, ty: 326 }) + bubble(1000, 236, ['Nee hoor,', 'ik niet!'], { w: 170, tx: 1007, ty: 326 }) + ring(631, 415, 44)),
  text: 'Dag één. ‘O nee! Twee kerstballen weg!’ Archie ging naar buurvrouw Annie en buurman Koos. ‘Hebben jullie onze kerstballen gezien?’ Bel jij aan?', tcls: 'sm', tstyle: 'top:67%',
  init(sc) { const nb = sc.querySelectorAll('.nb'), bub = sc.querySelectorAll('.bub'); on(sc, '.bell', el => { const i = +el.dataset.i; dingdong(); setTimeout(() => { nb[i].classList.remove('hid'); show(bub[i]); }, 700); }); }
},
{ // 4 dag 2: de overkant
  alt: 'Archie belt aan bij Fien aan de overkant',
  svg: dayPage(6, house(560, { body: '#F3DDA8', roof: '#C79A7A', door: '#9CB8D6' }) + tree(980, 446, 1.2) + tree(1066, 452, .9),
    `<clipPath id="w4"><rect x="772" y="332" width="70" height="62"/></clipPath><g clip-path="url(#w4)">${face('fien', 807, 374, .56, 'nb hid')}</g><rect class="bell tap" x="685" y="355" width="72" height="116" fill="transparent"/>` +
    who('archie', 580, 655, .9, { aR: [62, -186] }) + mop(930, 672, .85, { hook: true }) + bubble(807, 250, ['Nee hoor,', 'ik niet!'], { tx: 807, ty: 326 }) + ring(721, 415, 44)),
  text: 'Dag twee. ‘O nee! Wéér twee ballen weg!’ Archie stak de straat over, naar Fien. ‘Heb jij onze kerstballen gezien?’ Bel jij aan?', tcls: 'sm', tstyle: 'top:67%',
  init(sc) { on(sc, '.bell', () => { dingdong(); setTimeout(() => { sc.querySelector('.nb').classList.remove('hid'); show(sc.querySelector('.bub')); }, 700); }); }
},
{ // 5 dag 3: oma bellen
  alt: 'Archie belt oma Jet',
  svg: room() + win(510, 96) + xtree(890, 520, 2.5, 4) + mop(1010, 702, .8, { glitter: true }) +
    `<g class="call tap">` + fx(`<circle cx="455" cy="372" r="13" fill="#fff" ${ST}/><circle cx="500" cy="408" r="8" fill="#fff" ${ST}/><circle cx="300" cy="240" r="128" fill="#fff" ${ST}/>`) +
    `<g class="ph">${fx(`<rect x="258" y="232" width="84" height="46" rx="12" fill="#E0736F" ${ST}/><path d="M250 232q50 -52 100 0l-16 14q-34 -30 -68 0Z" fill="#E0736F" ${ST}/><circle cx="300" cy="256" r="12" fill="#fff" ${ST}/>`)}<path class="tw" d="M236 196q-10 -14 -4 -30M364 196q10 -14 4 -30" stroke="#E0736F" stroke-width="5" fill="none" stroke-linecap="round"/></g>` +
    face('oma', 300, 214, 1.3, 'omaf hid') + `<g class="omat hid">${T(300, 322, 25, 'Nee hoor, ik niet!', '#39425C')}</g>` +
    who('archie', 640, 668, .95, { aR: [30, -206], hold: (hx, hy) => `<rect x="${hx - 2}" y="${hy - 40}" width="19" height="42" rx="6" fill="#6F7A99" ${ST}/>` }) + `</g>` + ring(300, 240, 70),
  text: 'Dag drie. ‘O nee! Wéér twee ballen weg!’ Archie belde oma Jet. ‘Oma, heb jij onze kerstballen gezien?’ Laat jij de telefoon rinkelen?', tcls: 'sm', tstyle: 'top:67%',
  init(sc) { on(sc, '.call', () => { phoneRing(); setTimeout(() => { sc.querySelector('.ph').classList.add('hid'); show(sc.querySelector('.omaf')); show(sc.querySelector('.omat')); }, 1700); }); }
},
{ // 6 dag 4: bakker Bas
  alt: 'Archie vraagt het aan bakker Bas in de bakkerij',
  svg: room('#F6EBDD', '#EAD9C4') + fx(`<rect x="40" y="34" width="1020" height="130" fill="#FBF6EE" ${ST}/><rect x="40" y="154" width="1020" height="14" fill="#D9B99B" ${ST}/>`) + [120, 250, 520, 650, 930].map((x, i) => `<g class="bk tap"><g>${loaf(x, 130, i % 2 ? .9 : 1)}</g></g>`).join('') +
    fx(`<path d="M352 148L372 54M384 150L408 58M418 148L446 60" stroke="${LINE}" stroke-width="19" stroke-linecap="round"/><path d="M352 148L372 54M384 150L408 58M418 148L446 60" stroke="#E3B578" stroke-width="15" stroke-linecap="round"/>` + [760, 810, 860].map(x => `<g class="bk tap"><g><path d="M${x - 18} 132h36l-6 20h-24Z" fill="#EBA9C0" ${ST}/><circle cx="${x}" cy="124" r="17" fill="#FFF6EA" ${ST}/><circle cx="${x}" cy="106" r="5" fill="#E0736F" ${ST}/></g></g>`).join('')) +
    `<g class="oven tap">${fx(`<path d="M306 400V268Q306 206 404 206Q502 206 502 268V400Z" fill="#D9A08A" ${ST}/><path d="M306 300H502M306 350H502M350 216V300M404 206V300M458 216V300M328 300V350M380 300V350M430 300V350M480 300V350M354 350V400M404 350V400M456 350V400" stroke="#B77B6A" stroke-width="1.6" opacity=".6"/><path d="M334 400V296Q334 244 404 244Q474 244 474 296V400Z" fill="#4A3A3A" ${ST}/>`)}<circle cx="404" cy="360" r="74" fill="url(#gl)" opacity=".8"/>${fire(404, 398, 1)}${fire(366, 398, .55)}${fire(442, 398, .6)}<g class="ovl"><g>${loaf(404, 330, .6)}</g></g>${fx(`<rect x="296" y="396" width="216" height="14" rx="5" fill="#C9A98B" ${ST}/>`)}</g>` + inset(170, 340, 98, 2) + `<g class="bas tap">${who('bas', 850, 600, 1)}</g>` +
    fx(`<rect x="640" y="436" width="500" height="260" fill="#D9B99B" ${ST}/><rect x="626" y="418" width="520" height="26" rx="6" fill="#E3C7A8" ${ST}/><path d="M760 446V696M880 446V696M1000 446V696" stroke="${LINE}" stroke-width="1.5" opacity=".4"/>`) + loaf(1030, 398, .9) + steam(1030, 370) + `<g class="cbell tap"><g>${fx(`<path d="M700 414q0 -26 24 -26q24 0 24 26Z" fill="#F2CE6B" ${ST}/><rect x="692" y="412" width="64" height="8" rx="4" fill="#D9A93F" ${ST}/><circle cx="724" cy="384" r="5" fill="#D9A93F" ${ST}/>`)}</g></g>` +
    `<g class="arch tap">${who('archie', 585, 668, .9, { eyes: 'open', mouth: 'o' })}</g><g class="tov hid">${T(612, 384, 38, 'Toverij?!')}</g>` + mop(735, 700, .75, { glitter: true }) + bubble(1000, 236, ['Nee hoor,', 'ik niet!'], { w: 170, tx: 912, ty: 262 }) + ring(850, 274, 64),
  text: 'Dag vier. ‘O nee! Wéér twee ballen weg!’ Archie vroeg het aan bakker Bas. ‘Heb jij onze kerstballen gezien?’ Hm… Dan is het vast toverij!', tcls: 'sm', tstyle: 'top:67%',
  init(sc) { on(sc, '.bas', el => { again(el, 'wig'); show(sc.querySelector('.bub')); boop(); }); let bn = 0; on(sc, '.bk', el => { again(el.firstElementChild, 'hop'); pling(bn++); }); on(sc, '.cbell', el => { again(el.firstElementChild, 'wig'); bell(1568, 1.2, .14); }); on(sc, '.oven', el => { el.classList.add('flare'); again(el.querySelector('.ovl').firstElementChild, 'hop'); whoosh(); sparkle(); setTimeout(() => el.classList.remove('flare'), 1200); }); on(sc, '.arch', () => { show(sc.querySelector('.tov')); burst(sc, 612, 390, 14); sparkle(); }); }
},
{ // 7 dag 5: lege boom
  alt: 'De kerstboom is helemaal leeg; Archie kijkt verdrietig, Mop kijkt weg',
  svg: room() + win(110, 110) + cuckoo(480, 170) + `<g class="tr tap">${xtree(800, 520, 2.9, 0)}</g>` + who('archie', 612, 670, .95, { eyes: 'open', mouth: 'sad' }) + mop(950, 702, .88, { flip: true, glitter: true }),
  text: 'Dag vijf. Nu waren álle kerstballen weg. De boom was helemaal leeg. Arme Archie. Wie o wie doet dat toch?',
  init(sc) { on(sc, '.tr', el => { again(el, 'wig'); boop(); }); }
},
{ // 8 nacht in bed
  alt: 'Archie ligt in bed en hoort iets onder zijn bed',
  svg: room('#8A93BD', '#75709A') + win(110, 110, 'night') + fx(`<rect x="574" y="470" width="20" height="98" fill="#B79A86" ${ST}/><rect x="1040" y="470" width="20" height="98" fill="#B79A86" ${ST}/><rect x="594" y="474" width="446" height="90" fill="#353A63"/><rect x="1046" y="296" width="32" height="184" rx="12" fill="#C9A98B" ${ST}/><rect x="556" y="440" width="516" height="34" rx="8" fill="#C9A98B" ${ST}/><rect x="566" y="404" width="490" height="40" rx="12" fill="#F6F2EA" ${ST}/><rect x="924" y="372" width="120" height="38" rx="18" fill="#fff" ${ST}/>`) +
    face('archiePj', 978, 356, .9, 'ah', { eyes: 'wide', mouth: 'o' }) + fx(`<path d="M566 410 Q610 366 720 378 Q840 368 936 392 L946 444 H566Z" fill="#8FC2A0" ${ST}/>` + [[620, 416], [690, 400], [760, 420], [830, 402], [890, 424]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(.7)" d="M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z" fill="#FFF3C4"/>`).join('') + `<circle cx="930" cy="398" r="10" fill="#FAD9C0" ${ST}/><circle cx="954" cy="402" r="10" fill="#FAD9C0" ${ST}/>`) +
    `<g class="eyes hid"><g><ellipse cx="800" cy="520" rx="9" ry="11" fill="#FFE08A"/><ellipse cx="832" cy="520" rx="9" ry="11" fill="#FFE08A"/><circle cx="802" cy="522" r="4" fill="#353A63"/><circle cx="834" cy="522" r="4" fill="#353A63"/></g></g><g class="wrd hid">${T(815, 630, 38, 'tik… rol… tingeling!', '#FFF3C4')}</g><rect class="under tap" x="594" y="474" width="446" height="90" fill="transparent"/>` + ring(816, 520, 46),
  text: 'Die nacht lag Archie in bed. Toen hoorde hij iets… Onder zijn bed! Wat was dát? Tik jij eens onder het bed?', tcls: 'lt',
  init(sc) { on(sc, '.under', () => { show(sc.querySelector('.eyes')); show(sc.querySelector('.wrd')); tingeling(); }); }
},
{ // 9 papa en mama wakker maken
  alt: 'Archie maakt papa en mama wakker',
  svg: room('#8A93BD', '#75709A') + win(110, 110, 'night') + fx(`<rect x="590" y="240" width="470" height="210" rx="26" fill="#C9A98B" ${ST}/><rect x="616" y="330" width="190" height="76" rx="28" fill="#fff" ${ST}/><rect x="842" y="330" width="190" height="76" rx="28" fill="#fff" ${ST}/>`) +
    `<g class="par tap">${face('papa', 712, 352, .95, 'sl', { eyes: 'sleep', glasses: false })}${face('mama', 936, 352, .95, 'sl', { eyes: 'sleep' })}${face('papa', 712, 352, .95, 'aw hid', { eyes: 'wide', mouth: 'o', glasses: false })}${face('mama', 936, 352, .95, 'aw hid', { eyes: 'wide', mouth: 'o' })}<rect x="640" y="290" width="380" height="120" fill="transparent"/></g>` +
    fx(`<path d="M574 420 Q824 384 1076 420 L1096 680 H556Z" fill="#EBA9C0" ${ST}/><path d="M690 406L668 680M824 400V680M958 406L982 680M566 500Q824 470 1086 500M560 590Q824 560 1092 590" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`) +
    `<g class="zzz">${T(826, 218, 54, 'Z z z', '#fff')}</g>` + who('archiePj', 548, 672, .9, { aR: [64, -176], eyes: 'wide', mouth: 'o' }) + bubble(824, 176, ['Huh? Wat is er?'], { w: 270, tx: 760, ty: 262 }) + ring(824, 350, 70),
  text: 'Archie trippelde naar papa en mama. ‘Wakker worden! Er zit iets onder mijn bed!’ Maak jij ze wakker?', tcls: 'lt',
  init(sc) { on(sc, '.par', () => { sc.querySelectorAll('.sl').forEach(e => e.classList.add('hid')); sc.querySelectorAll('.aw').forEach(e => e.classList.remove('hid')); sc.querySelector('.zzz').classList.add('hid'); show(sc.querySelector('.bub')); boop(); }); }
},
{ // 10 onder het bed
  alt: 'Papa, mama en Archie knielen naast het bed; eronder ligt Mop met alle tien de kerstballen',
  svg: room('#DDE2F0', '#CFC6D8') + fx(`<rect x="1092" y="250" width="34" height="200" rx="12" fill="#C9A98B" ${ST}/><rect x="554" y="436" width="540" height="192" fill="#B4AECB"/><rect x="534" y="436" width="22" height="194" fill="#B79A86" ${ST}/><rect x="1088" y="436" width="22" height="194" fill="#B79A86" ${ST}/><rect x="960" y="296" width="124" height="44" rx="20" fill="#fff" ${ST}/><path d="M524 412 Q560 322 700 334 Q900 320 1100 340 L1112 412Z" fill="#8FC2A0" ${ST}/><rect x="512" y="408" width="620" height="30" rx="7" fill="#C9A98B" ${ST}/>` + [[600, 376], [700, 362], [800, 380], [900, 360], [1010, 378]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(.8)" d="M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z" fill="#FFF3C4"/>`).join('')) +
    [[600, 598], [652, 604], [622, 556], [674, 562], [940, 600], [992, 604], [1044, 598], [964, 556], [1016, 558], [1064, 552]].map(([x, y], i) => ball(i, x, y, 21, 0)).join('') + mop(812, 616, 1) +
    `<polygon class="cone hid fade" points="536,606 1088,440 1088,628" fill="#FFE9A8" opacity=".3" pointer-events="none"/><rect class="dark fade" x="556" y="438" width="532" height="190" fill="#262B50" opacity=".96"/><g class="glint"><ellipse class="tw" cx="752" cy="540" rx="6" ry="7" fill="#FFE08A"/><ellipse class="tw" cx="770" cy="540" rx="6" ry="7" fill="#FFE08A"/></g>` +
    who('mama', 112, 650, 1, { kneel: true, eyes: 'wide', mouth: 'o' }) + who('papa', 256, 654, 1, { kneel: true, eyes: 'wide', mouth: 'o' }) + who('archiePj', 400, 660, .92, { kneel: true, eyes: 'wide', mouth: 'o', aR: [84, -52] }) +
    `<g class="torch tap"><circle cx="505" cy="610" r="46" fill="transparent"/><g transform="translate(34 154)">${fx(`<rect x="430" y="440" width="52" height="24" rx="7" fill="#6F7A99" ${ST}/><path d="M482 436L502 428V476L482 468Z" fill="#F2CE6B" ${ST}/><rect x="446" y="436" width="14" height="6" rx="2" fill="#E0736F"/>`)}</g></g><g class="cap hid">${T(820, 250, 33, 'Mop! Met alle tien de kerstballen!')}</g>` + ring(500, 608, 40),
  text: 'Samen keken ze onder het bed. Het was er pikkedonker. Maar Archie had een zaklamp. Doe jij hem aan?', tstyle: 'top:7%;width:44%',
  init(sc) { let done = 0; on(sc, '.torch', () => { click(); if (done) return; done = 1; sc.querySelector('.dark').classList.add('hid'); sc.querySelector('.glint').classList.add('hid'); sc.querySelector('.cone').classList.remove('hid'); setTimeout(() => { show(sc.querySelector('.cap')); woof(); chord(); burst(sc, 812, 500, 16); }, 600); }); }
},
{ // 11 tellen en terughangen
  alt: 'Archie en Mop hangen de tien kerstballen terug in de boom',
  svg: room() + win(110, 110) + xtree(830, 520, 2.9, 0) + who('archie', 598, 588, .8, { eyes: 'happy', aR: [60, -190] }) + mop(960, 704, .9) + T(600, 330, 110, '0', '#B5566A', '', 'cnt') +
    BALLS.map((b, i) => { const [bx, by] = ballXY(i, 830, 520, 2.9), sx = i < 5 ? 545 + i * 52 : 571 + (i - 5) * 52, sy = i < 5 ? 652 : 698; return `<g class="hb tap mv" style="transform:translate(${sx - bx}px,${sy - by}px)">${ball(i, bx, by, 15)}</g>`; }).join('') + ring(545, 652, 34),
  text: '‘Mop toch!’ lachte Archie. ‘Dat zijn geen speelballen!’ Samen hingen ze alles terug. Tel je mee?', tstyle: 'top:74%;width:36%',
  init(sc) { let n = 0; on(sc, '.hb', el => { if (el.dataset.done) return; el.dataset.done = 1; el.style.transform = 'translate(0px,0px)'; whoosh(); n++; const k = n; sc.querySelector('.cnt').textContent = k === 10 ? '10!' : k; setTimeout(() => pling(k - 1), 350); if (k === 10) setTimeout(() => { burst(sc, 830, 300, 18); chord(); woof(); }, 800); }); }
},
{ // 12 chocomelk
  alt: 'Papa, Archie en mama drinken chocomelk op de bank, Mop zit ernaast, de boom is weer vol',
  svg: room() + win(706, 60, 'eve') + `<g class="xt tap">${xtree(250, 424, 2, 10)}</g>` + fx(`<rect x="560" y="366" width="480" height="190" rx="34" fill="#B9C6DE" ${ST}/>`) +
    who('papa', 690, 668, 1, { aR: [40, -196], eyes: 'happy', hold: mug }) + who('mama', 932, 668, 1, { flip: true, aR: [40, -196], eyes: 'happy', hold: mug }) + who('archiePj', 812, 640, .95, { aR: [34, -150], eyes: 'happy', hold: mug }) +
    fx(`<path d="M548 522 Q800 500 1052 522 L1064 680 H536Z" fill="#E9B7B4" ${ST}/><path d="M650 514L640 680M800 506V680M950 514L960 680M544 566Q800 546 1056 566M540 610Q800 590 1060 610" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><rect x="524" y="450" width="56" height="236" rx="24" fill="#A9B8D6" ${ST}/><rect x="1020" y="450" width="56" height="236" rx="24" fill="#A9B8D6" ${ST}/>`) + mop(445, 700, .85, { flip: true }),
  text: 'En toen? Toen dronken ze samen warme chocomelk. Papa, mama, Archie… en Mop. Het mysterie was opgelost! <em>Einde</em>',
  init(sc) { on(sc, '.mug', el => { again(el.querySelector('.steam'), 'pop'); slurp(); }); on(sc, '.xt', el => { el.querySelector('.lights').classList.toggle('on'); click(); if (el.querySelector('.lights.on')) sparkle(); }); }
}];

// ---------- motor ----------
const book = document.getElementById('book');
function on(sc, sel, fn) { sc.querySelectorAll(sel).forEach(el => el.addEventListener('click', e => { e.stopPropagation(); sc.classList.add('touched'); fn(el, e); })); }
function again(el, cls) { el.classList.remove(cls); el.getBoundingClientRect(); el.classList.add(cls); }
function pt(sc, e) { const svg = sc.querySelector('svg'), r = svg.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 1100, y: (e.clientY - r.top) / r.height * 720 }; }
function wave(sc) { const a = sc.querySelector('.armR'); if (a) again(a, 'wave'); }
function burst(sc, x, y, n = 10) {
  const svg = sc.querySelector('svg'), NS = 'http://www.w3.org/2000/svg';
  for (let i = 0; i < n; i++) {
    const a = Math.PI * 2 * i / n + Math.random(), d = 70 + Math.random() * 90, p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M${x} ${y - 13} l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4Z`); p.setAttribute('fill', ['#F6D98A', '#fff', '#F0A0A0', '#9CC3AE'][i % 4]);
    p.setAttribute('class', 'spk'); p.style.setProperty('--dx', Math.cos(a) * d + 'px'); p.style.setProperty('--dy', Math.sin(a) * d + 'px');
    svg.appendChild(p); setTimeout(() => p.remove(), 900);
  }
}
function pay(sc) { const r = sc.querySelector('.reward'); r.classList.remove('hid'); again(r.firstElementChild, 'pop'); coinDrop(0); setTimeout(() => coinDrop(2), 140); }
// ---------- geluid (alles gemaakt met Web Audio, geen bestanden) ----------
let ac, bus;
function out() { // uitgang met een zacht echootje, zodat het minder kaal klinkt
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    bus = ac.createGain(); bus.gain.value = .9; bus.connect(ac.destination);
    const dl = ac.createDelay(.5), fb = ac.createGain(), wet = ac.createGain(), lp = ac.createBiquadFilter();
    dl.delayTime.value = .13; fb.gain.value = .28; wet.gain.value = .22; lp.type = 'lowpass'; lp.frequency.value = 2600;
    bus.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(wet); wet.connect(ac.destination);
  }
  if (ac.state === 'suspended') ac.resume();
  return bus;
}
const safe = fn => (...a) => { try { fn(...a); } catch (e) { } };
// losse toon met eigen omhullende; f2 = glijdt naar die toonhoogte
const tone = safe((f, d = .18, type = 'sine', v = .12, when = 0, f2 = 0) => {
  const dst = out(), t = ac.currentTime + when, osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(f, t); if (f2) osc.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + d);
  osc.connect(g).connect(dst); osc.start(t); osc.stop(t + d + .03);
});
// klokkenspel: grondtoon met twee korte boventonen
const bell = safe((f, d = .7, v = .13, when = 0) => { [[1, 1, 1], [2.76, .32, .45], [5.4, .12, .22]].forEach(([m, a, k]) => tone(f * m, d * k, 'sine', v * a, when)); });
// ruis door een filter (wind, tikjes, geritsel)
const noise = safe((d, o = {}) => {
  const dst = out(), t = ac.currentTime + (o.when || 0), len = Math.ceil(ac.sampleRate * d), buf = ac.createBuffer(1, len, ac.sampleRate), ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
  const n = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = buf;
  fl.type = o.type || 'bandpass'; fl.Q.value = o.q || 1; fl.frequency.setValueAtTime(o.f || 1000, t); if (o.f2) fl.frequency.exponentialRampToValueAtTime(o.f2, t + d);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(o.v || .1, t + (o.att || .01)); g.gain.exponentialRampToValueAtTime(.0005, t + d);
  n.connect(fl).connect(g).connect(dst); n.start(t);
});
const NOTES = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
const pling = (i = 0) => bell(NOTES[i % NOTES.length], .8, .13);
const chord = () => { [523, 659, 784, 1047, 1319].forEach((f, i) => bell(f, 1.1, .1, i * .085)); [2093, 2637, 3136].forEach((f, i) => tone(f, .25, 'sine', .03, .45 + i * .06)); };
const sparkle = () => [1568, 2093, 1760, 2637].forEach((f, i) => tone(f, .16, 'sine', .045, i * .045));
const whoosh = (up = true) => noise(.4, { f: up ? 300 : 1400, f2: up ? 1500 : 350, q: .9, v: .09, att: .12 });
const thump = () => { tone(150, .16, 'sine', .22, 0, 60); noise(.09, { type: 'lowpass', f: 500, v: .09 }); };
const plop = () => { tone(260, .09, 'sine', .2, 0, 760); tone(520, .16, 'sine', .1, .08, 300); };
const boop = () => { tone(300, .1, 'sine', .1, 0, 220); tone(240, .12, 'sine', .08, .09, 180); };
const klep = () => { noise(.05, { type: 'lowpass', f: 900, v: .22 }); tone(190, .07, 'triangle', .14, 0, 110); noise(.04, { type: 'highpass', f: 2500, v: .05, when: .045 }); };
const click = () => noise(.025, { type: 'highpass', f: 3000, v: .12 });
const squeak = () => { tone(1300, .09, 'sine', .05, 0, 2100); tone(1500, .09, 'sine', .05, .1, 2400); };
const rattle = () => { for (let i = 0; i < 7; i++) { noise(.03, { f: 4200 + Math.random() * 2500, q: 6, v: .09, when: i * .055 + Math.random() * .02 }); tone(2600 + Math.random() * 1400, .05, 'sine', .03, i * .055); } };
const coinDrop = (i = 0) => { bell(2093 + i * 180, .5, .08); tone(3136 + i * 120, .3, 'sine', .04, .05); noise(.02, { type: 'highpass', f: 5000, v: .06 }); };
const kaching = () => { click(); noise(.12, { f: 3500, q: 3, v: .05, when: .03 }); bell(1976, .5, .1, .08); bell(2637, .9, .11, .17); };
const shopBell = () => [0, .22, .5].forEach((w, i) => { [[1, 1], [2.4, .4], [3.95, .2], [5.9, .1]].forEach(([m, a]) => tone((i === 1 ? 1568 : 1318) * m, 1.1 / m + .2, 'sine', .09 * a, w)); });
const woof = () => [0, .24].forEach(w => { tone(340, .13, 'sawtooth', .1, w, 170); tone(520, .1, 'triangle', .08, w, 260); noise(.11, { type: 'lowpass', f: 1100, v: .12, when: w }); });
const dingdong = () => { bell(784, 1.2, .14); bell(622, 1.5, .14, .38); };
const phoneRing = () => { for (let i = 0; i < 14; i++) tone(i % 2 ? 1568 : 1319, .05, 'square', .035, i * .05); for (let i = 0; i < 14; i++) tone(i % 2 ? 1568 : 1319, .05, 'square', .035, 1 + i * .05); };
const tingeling = () => { tone(1900, .03, 'square', .05); noise(.5, { type: 'lowpass', f: 500, f2: 250, v: .09, when: .25, att: .1 }); [2093, 2637, 3136, 2637].forEach((f, i) => bell(f, .5, .07, .85 + i * .09)); };
const slurp = () => { noise(.35, { f: 900, f2: 2600, q: 4, v: .08, att: .1 }); tone(300, .12, 'sine', .08, .38, 520); };
const chirp = () => [0, .11, .24].forEach((w, i) => { tone(2500 + i * 250, .07, 'sine', .07, w, 3600 + i * 200); tone(3600, .05, 'sine', .04, w + .06, 2800); });
const brrSynth = safe(() => { // bibberend "brrr": trillende stem, klappertanden en een vlaagje wind
  const dst = out(), t = ac.currentTime, o = ac.createOscillator(), f = ac.createBiquadFilter(), trem = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(), env = ac.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(215, t); o.frequency.linearRampToValueAtTime(150, t + .95);
  f.type = 'lowpass'; f.frequency.value = 700; f.Q.value = 3;
  trem.gain.value = .5; lfo.type = 'sine'; lfo.frequency.setValueAtTime(21, t); lfo.frequency.linearRampToValueAtTime(27, t + .9); lg.gain.value = .5; lfo.connect(lg).connect(trem.gain);
  env.gain.setValueAtTime(.0001, t); env.gain.exponentialRampToValueAtTime(.24, t + .07); env.gain.setValueAtTime(.24, t + .7); env.gain.exponentialRampToValueAtTime(.001, t + 1.05);
  o.connect(f).connect(trem).connect(env).connect(dst); o.start(t); lfo.start(t); o.stop(t + 1.1); lfo.stop(t + 1.1);
  noise(1.3, { f: 400, f2: 900, q: 1.2, v: .07, att: .4 });
  for (let i = 0; i < 9; i++) tone(i % 2 ? 2300 : 1700, .022, 'square', .035, .25 + i * .075);
});

SCENES.forEach((s, i) => {
  const pg = document.createElement('section'); pg.className = 'page'; pg.setAttribute('aria-label', i ? 'Bladzijde ' + i : 'Kaft');
  const svg = s.svg.replace(/fill="(var\([^"]+\))"/g, 'style="fill:$1"');
  pg.innerHTML = `<div class="scene"><svg viewBox="0 0 1100 720" role="img" aria-label="${s.alt}">${svg}</svg>${s.html || ''}${s.text ? `<p class="txt ${s.tcls || ''}" style="${s.tstyle || ''}">${s.text}</p>` : ''}${i ? `<span class="pn">${i}</span>` : ''}</div>`;
  book.appendChild(pg); const sc = pg.querySelector('.scene');
  s.init && s.init(sc);
  if (i === SCENES.length - 1) { // helemaal opnieuw beginnen: alles terug naar het begin
    const again = document.createElement('button'); again.className = 'restart'; again.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v5h5"/></svg> Begin opnieuw';
    again.addEventListener('click', () => { history.replaceState(null, '', location.pathname); location.reload(); });
    pg.appendChild(again);
  }
  on(sc, '.mop', el => { again(el, 'wag'); again(el, 'hop'); woof(); });
  on(sc, '.wnd', el => { const n = el.dataset.k === 'night'; again(el.querySelector('.fl2'), n ? 'shoot' : 'fly'); n ? sparkle() : chirp(); });
  on(sc, '.cuckoo', el => { again(el.querySelector('.cu'), 'cuout'); [0, .55].forEach(w => { tone(784, .2, 'sine', .16, w); tone(622, .3, 'sine', .16, w + .2); }); });
  on(sc, '.pic', el => { again(el.firstElementChild, 'wig'); pling(5); });
});


const pages = [...book.children], prev = document.getElementById('prev'), next = document.getElementById('next');
let cur = 0;
const io = new IntersectionObserver(es => es.forEach(e => { e.target.classList.toggle('active', e.isIntersecting); if (e.isIntersecting) { cur = pages.indexOf(e.target); prev.disabled = cur === 0; next.disabled = cur === pages.length - 1; try { history.replaceState(null, '', '#' + cur); } catch (x) { } } }), { root: book, threshold: .6 });
pages.forEach(p => io.observe(p));
const go = d => pages[Math.max(0, Math.min(pages.length - 1, cur + d))].scrollIntoView({ behavior: 'smooth', inline: 'start' });
prev.onclick = () => go(-1); next.onclick = () => go(1);
addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === ' ') go(1); if (e.key === 'ArrowLeft') go(-1); });
const start = +location.hash.slice(1); if (start > 0 && pages[start]) pages[start].scrollIntoView({ inline: 'start' });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
