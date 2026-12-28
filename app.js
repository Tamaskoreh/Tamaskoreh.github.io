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
    title: 'Tamás Koréh, ciclist',
    navFirms: 'Pentru firme', navGive: 'Susține',
    intro: 'Am 15 ani și concurez la ciclocros și șosea.',
    podH: 'Podiumuri',
    pods: ['Cupa României la ciclocros, decembrie 2026', 'Pe velodrom', 'Mediaș Bike Marathon, mai 2025', 'Domeniul Cantacuzino', 'La mare', 'Mediaș', 'Cupa României, Medgidia', 'Aegyssus XCO, Tulcea', 'Cupa României'],
    giveH: 'Ajută-mă să ajung la start', giveP: 'Banii merg pe înscrieri, drum și piese.', pick: 'Alege suma',
    buys: { 50: 'O taxă de înscriere', 100: 'Plinul până la cursă', 250: 'O pereche de cauciucuri', 500: 'Un weekend de concurs' }, any: 'Orice sumă ajută',
    other: 'Altă sumă, în lei', go: n => `Susține cu ${n} lei`,
    soon: 'Contul pentru donații nu e deschis încă. Revino în curând.', bank: ['Titular', 'IBAN', 'Banca', 'Mențiune'],
    firmH: 'Locul de pe piept e liber',
    firmP: 'Caut firme care să vină cu mine la start în 2027, cu numele pe tricou.', firmBtn: 'Scrie-ne', mail: 'Vreau locul de pe tricoul lui Tamás',
    made: 'Pagină făcută de fratele meu.', credit: 'Fotografii: Linia20, A Pedal Forward, Performance Training Systems și familia.', note: 'Ce acoperă fiecare sumă e orientativ.',
    altMe: 'Tamás înainte de start, cu casca pe cap', altRide: 'Tamás pe bicicleta de șosea, în tricou albastru', altDirt: 'Tamás pe o coborâre în pădure',
    name: 'Tamás Koréh',
    story: 'Pedalez serios de cinci ani. Fiecare cursă începe cu o taxă de înscriere și un drum cu mașina.',
    altRace: 'Tamás în cursă, pe șosea',
    altClimb: 'Tamás în față, urmat de un alt ciclist',
    winsH: 'Rezultate', wins: [['Dec. 2026', 'Cupa României la ciclocros, ultima etapă, U17', 'locul 1'], ['Mar. 2025', 'Criteriul Primăverii, XCO, U15', 'locul 1'], ['2024–2025', 'Campionatul Național de ciclocros, U15', 'locul 3']],
    quote: '„După ce am reluat colaborarea, reușește deja să bifeze prima victorie a sezonului.”', quoteBy: 'József Attila Málnási, antrenorul meu, 27 decembrie 2026',
    altMud: 'Roata din față prin noroi, la ciclocros', altCross: 'Tamás la ciclocros, prin pădure',
  },
  hu: {
    title: 'Koréh Tamás, kerékpáros',
    navFirms: 'Cégeknek', navGive: 'Támogatás',
    intro: '15 éves vagyok, cyclocrossban és országúton versenyzem.',
    podH: 'Dobogók',
    pods: ['Román Kupa, cyclocross, 2026. december', 'A velodromon', 'Mediaș Bike Marathon, 2025. május', 'Domeniul Cantacuzino', 'A tengernél', 'Medgyes', 'Román Kupa, Medgidia', 'Aegyssus XCO, Tulcea', 'Román Kupa'],
    giveH: 'Segíts, hogy ott legyek a rajtnál', giveP: 'A pénz nevezésekre, útra és alkatrészekre megy.', pick: 'Válassz összeget',
    buys: { 50: 'Egy nevezési díj', 100: 'Benzin a versenyig', 250: 'Egy pár gumi', 500: 'Egy versenyhétvége' }, any: 'Minden összeg segít',
    other: 'Más összeg, lejben', go: n => `Támogatom: ${n} lej`,
    soon: 'A támogatói számla még nincs megnyitva. Nézz vissza hamarosan.', bank: ['Számlatulajdonos', 'IBAN', 'Bank', 'Közlemény'],
    firmH: 'A mellkasomon még van hely',
    firmP: 'Cégeket keresek, akik 2027-ben velem jönnek a rajthoz, névvel a mezen.', firmBtn: 'Írj nekünk', mail: 'Szeretném a helyet Tamás mezén',
    made: 'Az oldalt a bátyám készítette.', credit: 'Fotók: Linia20, A Pedal Forward, Performance Training Systems és a család.', note: 'Az összegeknél írt példák tájékoztató jellegűek.',
    altMe: 'Tamás a rajt előtt, sisakban', altRide: 'Tamás országúti kerékpáron, kék mezben', altDirt: 'Tamás egy erdei lejtőn',
    name: 'Koréh Tamás',
    story: 'Öt éve tekerek komolyan. Minden verseny egy nevezési díjjal és egy autóúttal kezdődik.',
    altRace: 'Tamás verseny közben, országúton',
    altClimb: 'Tamás elöl, mögötte egy másik versenyző',
    winsH: 'Eredmények', wins: [['2026. dec.', 'Román Kupa, cyclocross, utolsó forduló, U17', '1. hely'], ['2025. márc.', 'Criteriul Primăverii, XCO, U15', '1. hely'], ['2024–2025', 'Országos cyclocross-bajnokság, U15', '3. hely']],
    quote: '„Miután újra együtt dolgozunk, máris megszerezte a szezon első győzelmét.”', quoteBy: 'Málnási József Attila, az edzőm, 2026. december 27.',
    altMud: 'Az első kerék a sárban, cyclocrosson', altCross: 'Tamás cyclocrosson, az erdőben',
  },
  en: {
    title: 'Tamás Koréh, cyclist',
    navFirms: 'For companies', navGive: 'Back me',
    intro: 'I’m 15 and I race cyclocross and road.',
    podH: 'Podiums',
    pods: ['Romanian Cup, cyclocross, December 2026', 'At the velodrome', 'Mediaș Bike Marathon, May 2025', 'Domeniul Cantacuzino', 'By the sea', 'Mediaș', 'Romanian Cup, Medgidia', 'Aegyssus XCO, Tulcea', 'Romanian Cup'],
    giveH: 'Help me get to the start line', giveP: 'The money goes on entries, travel and parts.', pick: 'Choose an amount',
    buys: { 50: 'One entry fee', 100: 'Fuel to the race', 250: 'A pair of tyres', 500: 'A race weekend' }, any: 'Any amount helps',
    other: 'Other amount, in lei', go: n => `Give ${n} lei`,
    soon: 'The donation account isn’t open yet. Please check back soon.', bank: ['Account holder', 'IBAN', 'Bank', 'Reference'],
    firmH: 'The spot on my chest is free',
    firmP: 'I’m looking for companies to come to the start line with me in 2027, with their name on the jersey.', firmBtn: 'Write to us', mail: 'I want the spot on Tamás’s jersey',
    made: 'Page made by my brother.', credit: 'Photos: Linia20, A Pedal Forward, Performance Training Systems and family.', note: 'What each amount covers is a rough guide.',
    altMe: 'Tamás before the start, helmet on', altRide: 'Tamás on his road bike, in a blue jersey', altDirt: 'Tamás on a forest descent',
    name: 'Tamás Koréh',
    story: 'I’ve been riding seriously for five years. Every race starts with an entry fee and a drive.',
    altRace: 'Tamás racing on the road',
    altClimb: 'Tamás in front, another rider behind him',
    winsH: 'Results', wins: [['Dec 2026', 'Romanian Cup cyclocross, final round, U17', '1st'], ['Mar 2025', 'Criteriul Primăverii, XCO, U15', '1st'], ['2024–2025', 'National cyclocross championships, U15', '3rd']],
    quote: '“Since we started working together again, he has already taken his first win of the season.”', quoteBy: 'József Attila Málnási, my coach, 27 December 2026',
    altMud: 'Front wheel in the mud at a cyclocross race', altCross: 'Tamás riding cyclocross through the woods',
  },
};

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let lang = 'ro';
const t = () => T[lang];

// ---------- podium strip ----------
const strip = $('#strip');
strip.innerHTML = T.ro.pods.map((_, i) => `<figure><img src="assets/img/podium-${i || 9}.webp" alt=""><figcaption></figcaption></figure>`).join('');
const figs = [...strip.children];

// ---------- giving ----------
const form = $('#give'), other = $('#other');
const amount = () => parseInt(other.value, 10) || parseInt(form.elements.amt.value, 10) || 100;
function paint() {
  const n = amount();
  $('#go').textContent = t().go(n);
  $('#buys').textContent = t().buys[n] || t().any;
}
form.addEventListener('change', e => { if (e.target.name === 'amt') { other.value = ''; paint(); } });
other.addEventListener('input', () => {
  const n = parseInt(other.value, 10);
  form.querySelectorAll('[name=amt]').forEach(r => { r.checked = n ? +r.value === n : r.value === '100'; });
  paint();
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

if (CONFIG.sponsorEmail) $('#firm-go').hidden = false;

// ---------- language ----------
function setLang(l, save) {
  lang = T[l] ? l : 'ro';
  document.documentElement.lang = lang;
  document.title = t().title;
  $$('[data-t]').forEach(el => { el.textContent = t()[el.dataset.t]; });
  $$('[data-alt]').forEach(el => { el.alt = t()[el.dataset.alt]; });
  $('#wins').innerHTML = t().wins.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('');
  figs.forEach((f, i) => { f.lastChild.textContent = f.firstChild.alt = t().pods[i]; });
  $$('.langs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('#firm-go').href = `mailto:${CONFIG.sponsorEmail}?subject=${encodeURIComponent(t().mail)}`;
  paint(); bank();
  if (save) try { localStorage.setItem('lang', lang); } catch (e) { /* private window */ }
}
$$('.langs button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

let saved = null;
try { saved = localStorage.getItem('lang'); } catch (e) { /* private window */ }
setLang(new URLSearchParams(location.search).get('lang') || saved || 'ro');
