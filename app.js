// Everything a non-programmer needs to change lives in CONFIG.
const CONFIG = {
  // Ko-fi link. Empty = the button shows the bank details instead.
  payLink: '',
  bank: { name: '', iban: '', bank: '', note: 'Tamás' },
  // Where companies write. Empty = the button stays hidden.
  sponsorEmail: '',
};

const T = {
  ro: {
    title: 'Tamás Koréh, ciclist', first: 'Tamás', last: 'Koréh',
    navFirms: 'Pentru firme', navGive: 'Susține',
    intro: 'Am 15 ani și concurez la ciclocros și șosea. Caut firme care să vină cu mine la start.',
    cta: 'Susține sezonul 2027',
    story1: 'Pedalez serios de cinci ani. Iarna e ciclocros, vara e șosea.',
    story2: 'Fiecare cursă începe la fel: o taxă de înscriere și un drum cu mașina.',
    podH: 'Podiumuri, din telefonul lui tata',
    pods: ['Pe velodrom', 'Mediaș Bike Marathon, mai 2025', 'Domeniul Cantacuzino', 'La mare', 'Mediaș', 'Cupa României, Medgidia', 'Aegyssus XCO, Tulcea', 'Cupa României'],
    giveH: 'Cât urci cu mine?', giveP: 'Banii merg pe înscrieri, drum și piese.', pick: 'Alege suma',
    buys: { 50: 'O taxă de înscriere', 100: 'Plinul până la cursă', 250: 'O pereche de cauciucuri', 500: 'Un weekend de concurs' }, any: 'Orice sumă ajută',
    other: 'Altă sumă, în lei', go: n => `Susține cu ${n} lei`,
    soon: 'Contul pentru donații nu e deschis încă. Revino în curând.', bank: ['Titular', 'IBAN', 'Banca', 'Mențiune'],
    firmH: 'Locul de pe piept e liber',
    firmP: 'Firma ta poate fi pe tricoul meu la fiecare start din 2027. Scrie numele, ca să vezi cum arată.',
    firmL: 'Numele firmei', firmPh: 'Firma ta', firmBtn: 'Vreau locul ăsta', mail: 'Vreau locul de pe tricoul lui Tamás',
    made: 'Pagină făcută de fratele meu.', credit: 'Fotografii: Linia20 și familia.', note: 'Ce acoperă fiecare sumă e orientativ.',
    altMe: 'Tamás înainte de start, cu casca pe cap', altRide: 'Tamás pe bicicleta de șosea, în tricou albastru', altDirt: 'Tamás pe o coborâre în pădure',
  },
  hu: {
    title: 'Koréh Tamás, kerékpáros', first: 'Koréh', last: 'Tamás',
    navFirms: 'Cégeknek', navGive: 'Támogatás',
    intro: '15 éves vagyok, cyclocrossban és országúton versenyzem. Cégeket keresek, akik velem jönnek a rajthoz.',
    cta: 'Támogasd a 2027-es szezont',
    story1: 'Öt éve tekerek komolyan. Télen cyclocross, nyáron országút.',
    story2: 'Minden verseny ugyanúgy kezdődik: egy nevezési díjjal és egy autóúttal.',
    podH: 'Dobogók, apa telefonjából',
    pods: ['A velodromon', 'Mediaș Bike Marathon, 2025. május', 'Domeniul Cantacuzino', 'A tengernél', 'Medgyes', 'Román Kupa, Medgidia', 'Aegyssus XCO, Tulcea', 'Román Kupa'],
    giveH: 'Meddig jössz velem?', giveP: 'A pénz nevezésekre, útra és alkatrészekre megy.', pick: 'Válassz összeget',
    buys: { 50: 'Egy nevezési díj', 100: 'Benzin a versenyig', 250: 'Egy pár gumi', 500: 'Egy versenyhétvége' }, any: 'Minden összeg segít',
    other: 'Más összeg, lejben', go: n => `Támogatom: ${n} lej`,
    soon: 'A támogatói számla még nincs megnyitva. Nézz vissza hamarosan.', bank: ['Számlatulajdonos', 'IBAN', 'Bank', 'Közlemény'],
    firmH: 'A mellkasomon még van hely',
    firmP: 'A céged ott lehet a mezemen 2027 minden rajtjánál. Írd be a nevét, és nézd meg, hogy mutat.',
    firmL: 'A cég neve', firmPh: 'A céged', firmBtn: 'Ezt a helyet kérem', mail: 'Szeretném a helyet Tamás mezén',
    made: 'Az oldalt a bátyám készítette.', credit: 'Fotók: Linia20 és a család.', note: 'Az összegeknél írt példák tájékoztató jellegűek.',
    altMe: 'Tamás a rajt előtt, sisakban', altRide: 'Tamás országúti kerékpáron, kék mezben', altDirt: 'Tamás egy erdei lejtőn',
  },
  en: {
    title: 'Tamás Koréh, cyclist', first: 'Tamás', last: 'Koréh',
    navFirms: 'For companies', navGive: 'Back me',
    intro: 'I’m 15 and I race cyclocross and road. I’m looking for companies to come to the start line with me.',
    cta: 'Back the 2027 season',
    story1: 'I’ve been riding seriously for five years. Cyclocross in winter, road in summer.',
    story2: 'Every race starts the same way: an entry fee and a drive.',
    podH: 'Podiums, from dad’s phone',
    pods: ['At the velodrome', 'Mediaș Bike Marathon, May 2025', 'Domeniul Cantacuzino', 'By the sea', 'Mediaș', 'Romanian Cup, Medgidia', 'Aegyssus XCO, Tulcea', 'Romanian Cup'],
    giveH: 'How far will you climb with me?', giveP: 'The money goes on entries, travel and parts.', pick: 'Choose an amount',
    buys: { 50: 'One entry fee', 100: 'Fuel to the race', 250: 'A pair of tyres', 500: 'A race weekend' }, any: 'Any amount helps',
    other: 'Other amount, in lei', go: n => `Give ${n} lei`,
    soon: 'The donation account isn’t open yet. Please check back soon.', bank: ['Account holder', 'IBAN', 'Bank', 'Reference'],
    firmH: 'The spot on my chest is free',
    firmP: 'Your company could be on my jersey at every start in 2027. Type the name to see how it looks.',
    firmL: 'Company name', firmPh: 'Your company', firmBtn: 'I want this spot', mail: 'I want the spot on Tamás’s jersey',
    made: 'Page made by my brother.', credit: 'Photos: Linia20 and family.', note: 'What each amount covers is a rough guide.',
    altMe: 'Tamás before the start, helmet on', altRide: 'Tamás on his road bike, in a blue jersey', altDirt: 'Tamás on a forest descent',
  },
};

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang = 'ro';
const t = () => T[lang];

// ---------- podium strip ----------
const strip = $('#strip');
strip.innerHTML = T.ro.pods.map((_, i) => `<figure><img src="assets/img/podium-${i + 1}.webp" alt=""><figcaption></figcaption></figure>`).join('');
const figs = [...strip.children];
function light() {
  const max = strip.scrollWidth - strip.clientWidth;
  // the reading point slides left to right with the scroll, so the first and last photo get their turn
  const x = strip.getBoundingClientRect().left + strip.clientWidth * (max > 0 ? .15 + .7 * strip.scrollLeft / max : .5);
  let best = figs[0], d = Infinity;
  for (const f of figs) { const r = f.getBoundingClientRect(), k = Math.abs(r.left + r.width / 2 - x); if (k < d) { d = k; best = f; } }
  figs.forEach(f => f.classList.toggle('on', f === best));
}
strip.addEventListener('scroll', light, { passive: true });

// ---------- the climb: a stage profile, the wheel rolls up to the chosen amount ----------
const climb = $('#climb'), svg = climb.querySelector('svg'), done = svg.querySelector('.done');
const AMTS = [50, 100, 250, 500], AT = [.13, .36, .62, .88];
// x and height of the road, both 0..1
const PROFILE = [[0, .1], [.06, .13], [.13, .24], [.2, .2], [.28, .31], [.36, .42], [.43, .37], [.52, .5], [.62, .64], [.69, .58], [.78, .75], [.88, .9], [1, .8]];
let pts = [], len = 0, pos = 0, raf = 0;
function heightAt(x) {
  const i = Math.max(1, PROFILE.findIndex(p => p[0] >= x)), [a, h] = PROFILE[i - 1], [b, k] = PROFILE[i];
  return h + (k - h) * (x - a) / (b - a);
}
function drawClimb() {
  const w = climb.clientWidth, h = climb.clientHeight, y = v => h * .97 - v * h * .8;
  const d = 'M' + PROFILE.map(([a, b]) => `${(a * w).toFixed(1)} ${y(b).toFixed(1)}`).join('L');
  svg.querySelector('.road').setAttribute('d', d);
  done.setAttribute('d', d);
  svg.querySelector('.hill').setAttribute('d', `${d}V${h}H0Z`);
  len = done.getTotalLength();
  climb.querySelectorAll('label').forEach((l, i) => { l.style.left = AT[i] * w + 'px'; l.style.top = Math.min(y(heightAt(AT[i])), h - 66) + 'px'; });
  pts = Array.from({ length: 401 }, (_, i) => done.getPointAtLength(len * i / 400).x / w);
  place(pos);
}
function place(x) {
  pos = x;
  const i = Math.max(1, pts.findIndex(p => p >= x));
  const s = len * (i - 1 + (x - pts[i - 1]) / (pts[i] - pts[i - 1])) / 400;
  const p = done.getPointAtLength(s), q = done.getPointAtLength(Math.min(len, s + 9)), o = done.getPointAtLength(Math.max(0, s - 9));
  const a = Math.atan2(q.y - o.y, q.x - o.x), r = 20;
  done.style.strokeDasharray = `${s} ${len}`;
  svg.querySelector('.wheel').setAttribute('transform', `translate(${p.x + Math.sin(a) * r} ${p.y - Math.cos(a) * r})`);
  svg.querySelector('.spin').setAttribute('transform', `rotate(${s / 17 * 57.3})`);
}
function target(n) {
  if (n <= 50) return AT[0] * n / 50;
  if (n >= 500) return AT[3];
  const i = AMTS.findIndex(a => a >= n);
  return AT[i - 1] + (AT[i] - AT[i - 1]) * (n - AMTS[i - 1]) / (AMTS[i] - AMTS[i - 1]);
}
function ride(to) {
  cancelAnimationFrame(raf);
  if (still) return place(to);
  const from = pos, t0 = performance.now(), ms = 500 + 1100 * Math.abs(to - from);
  const step = now => {
    const k = Math.min(1, Math.max(0, (now - t0) / ms)), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
    place(from + (to - from) * e);
    if (k < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}

const form = $('#give'), other = $('#other');
const amount = () => parseInt(other.value, 10) || parseInt(form.elements.amt.value, 10) || 100;
function paint() {
  const n = amount();
  $('#go').textContent = t().go(n);
  $('#buys').textContent = t().buys[n] || t().any;
}
form.addEventListener('change', e => { if (e.target.name === 'amt') { other.value = ''; paint(); ride(target(amount())); } });
other.addEventListener('input', () => {
  const n = parseInt(other.value, 10);
  form.querySelectorAll('[name=amt]').forEach(r => { r.checked = n ? +r.value === n : r.value === '100'; });
  paint(); ride(target(amount()));
});
function bank() {
  const b = CONFIG.bank, box = $('#bank');
  box.replaceChildren();
  if (!b.iban) { box.textContent = t().soon; return; }
  const dl = document.createElement('dl');
  [b.name, b.iban, b.bank, b.note].forEach((v, i) => {
    if (!v) return;
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = t().bank[i]; dd.textContent = v; dl.append(dt, dd);
  });
  box.append(dl);
}
form.addEventListener('submit', e => {
  e.preventDefault();
  if (CONFIG.payLink) { location.href = CONFIG.payLink; return; }
  $('#bank').hidden = false; $('#bank').focus();
});

// ---------- jersey ----------
const firm = $('#firm'), chest = $('#chest');
function wear() {
  const v = firm.value.trim();
  chest.textContent = (v || t().firmPh).toLocaleUpperCase(lang);
  chest.setAttribute('font-size', 44);
  const w = chest.getBBox().width, fs = Math.min(44, 44 * 180 / w);
  chest.setAttribute('font-size', fs);
  chest.setAttribute('y', 186 + fs * .36);
  if (CONFIG.sponsorEmail) {
    $('#firm-go').hidden = false;
    $('#firm-go').href = `mailto:${CONFIG.sponsorEmail}?subject=${encodeURIComponent(t().mail + (v ? `: ${v}` : ''))}`;
  }
}
firm.addEventListener('input', wear);

// ---------- language ----------
function setLang(l, save) {
  lang = T[l] ? l : 'ro';
  document.documentElement.lang = lang;
  document.title = t().title;
  $$('[data-t]').forEach(el => { el.textContent = t()[el.dataset.t]; });
  $$('[data-alt]').forEach(el => { el.alt = t()[el.dataset.alt]; });
  figs.forEach((f, i) => { f.lastChild.textContent = f.firstChild.alt = t().pods[i]; });
  $$('.langs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  firm.placeholder = t().firmPh;
  paint(); bank(); wear();
  if (save) try { localStorage.setItem('lang', lang); } catch (e) { /* private window */ }
}
$$('.langs button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

let saved = null;
try { saved = localStorage.getItem('lang'); } catch (e) { /* private window */ }
setLang(new URLSearchParams(location.search).get('lang') || saved || 'ro');
drawClimb();
light();
addEventListener('load', light);
new ResizeObserver(() => { drawClimb(); light(); }).observe(climb);
document.fonts.ready.then(wear);
// the wheel sets off when the climb comes into view
new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { io.disconnect(); ride(target(amount())); } }, { threshold: .5 }).observe(climb);
