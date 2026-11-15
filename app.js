// Everything a non-programmer needs to change lives in CONFIG.
const CONFIG = {
  // Ko-fi / Stripe link. Empty = the button opens the bank transfer details instead.
  payLink: '',
  bank: {
    name: '',      // account holder, e.g. a parent
    iban: '',
    bank: '',
    note: 'Tamás',
  },
  sponsorEmail: '',
};

// podium photos in the hall, with the label shown in the card notch
const PODIUMS = [1, 4, 2, 6, 3, 12, 5, 10, 7, 8, 9, 11];

const T = {
  ro: {
    title: 'Tamás Koréh · ciclism U15',
    menu: 'Meniu', langL: 'Limba', since: 'U15 · pe bicicletă din 2021', capTrack2: 'Pistă', capPod4: 'Podium · șosea', againBtn: 'Pune-mă la start', trackAlt: 'Tamás în tricoul albastru, pe bicicleta de cursă',
    loading: 'Încarc sezonul',
    first: 'Tamás', last: 'Koréh',
    topBtn: 'Susține',
    rcTab: 'Sezonul 2027', cat: 'Șosea · MTB · Pistă',
    sideA: 'Ciclist', sideB: 'din România', scroll: 'Derulează',
    msgKicker: 'Mesaj de la Tamás',
    manifesto: '<strong>Pedalez</strong> serios de cinci ani. Șosea, MTB și pistă. În decembrie am concurat pe <strong>velodrom</strong>, în Bulgaria. Acum caut firme care să vină cu mine la <strong>start</strong>.',
    capRoad: 'Șosea · Linia20', capPod1: 'Podium · pistă', capTrack: 'Înainte de start', capMtb: 'Munte · MTB',
    capPod2: 'Podium · Cupa României', capRoad2: 'Șosea', capPod3: 'Podium · MTB',
    q1: 'Fiecare cursă a mea începe cu <span>o taxă de înscriere</span> și <span>un drum</span>.',
    q2: 'Tricoul meu stă <span>pe podium</span>, în poze și în clasamente. Locul de pe piept <span>încă e liber</span>.',
    onA: 'Pe', onB: 'Șosea', onTxt: 'Curse de un weekend, cu plutonul, prin toată țara.',
    offA: 'Pe', offB: 'Pistă', offTxt: 'Velodromul, iarna. Și MTB, când e pământul uscat.',
    hallA: 'Podiumuri', hallB: 'din telefonul lui tata',
    hallTxt: 'Le-a făcut tata, de pe margine, la fiecare cursă. Pe rând, cum au venit.',
    hallEnd: 'Vreau să mai adaug câteva în 2027.', hallBtn: 'Ajută-mă', podium: 'Podium',
    stLabel: 'Sezonul 2027', stTitle: '<span>Pune-mă</span> <em>la</em> <span>start</span>',
    stLede: 'Banii merg pe taxe de înscriere, drum și piese. Alegi suma, eu îți spun pe ce se duce.',
    pick: 'Alege suma', other: 'Altă sumă', otherPh: 'altă sumă',
    give: n => `Susține-mă cu ${n} lei`,
    buys: { 50: 'o taxă de înscriere', 100: 'plinul până la cursă', 250: 'o pereche de cauciucuri', 500: 'un weekend de concurs' },
    buysOther: 'orice ajută',
    bank: 'Sau prin transfer bancar',
    holder: 'Titular', ibanL: 'IBAN', bankL: 'Banca', noteL: 'Mențiune',
    soon: 'Detaliile contului vin în curând.',
    ptA: 'Parteneri', ptB: '& firme',
    ptTxt: 'Firma ta pe pieptul meu, la fiecare start și pe fiecare podium. Scrie numele și vezi cum arată.',
    spType: 'Scrie numele firmei', spPh: 'Firma ta', spBtn: 'Vreau locul ăsta',
    spMail: 'Vreau locul de pe tricoul lui Tamás',
    ftPages: 'Pagina', ftHome: 'Acasă', ftNote: 'Notă',
    demo: 'Demo · texte și sume provizorii',
    ftBig: '<span>Mereu</span> <em>la</em><br><span>start</span>.',
    made: 'Pagină făcută de fratele meu.',
    credit: 'Fotografii de curse: Linia20 și familia.',
    heroAlt: 'Tamás înainte de start, cu casca pe cap',
    roadAlt: 'Pluton la o cursă de șosea', mtbAlt: 'Coborâre pe pământ la o cursă de MTB', podAlt: 'Podium',
  },
  hu: {
    title: 'Koréh Tamás · kerékpár U15',
    menu: 'Menü', langL: 'Nyelv', since: 'U15 · 2021 óta kerékpáron', capTrack2: 'Pálya', capPod4: 'Dobogó · országúti', againBtn: 'Állíts rajthoz', trackAlt: 'Tamás kék mezben, versenykerékpáron',
    loading: 'Töltöm a szezont',
    first: 'Koréh', last: 'Tamás',
    topBtn: 'Támogass',
    rcTab: '2027-es szezon', cat: 'Országúti · MTB · Pálya',
    sideA: 'Kerékpáros', sideB: 'Romániából', scroll: 'Görgess',
    msgKicker: 'Üzenet Tamástól',
    manifesto: 'Öt éve <strong>tekerek</strong> komolyan. Országúti, MTB és pálya. Decemberben <strong>velodromon</strong> versenyeztem, Bulgáriában. Most cégeket keresek, akik velem jönnek a <strong>rajthoz</strong>.',
    capRoad: 'Országúti · Linia20', capPod1: 'Dobogó · pálya', capTrack: 'Rajt előtt', capMtb: 'Hegyi · MTB',
    capPod2: 'Dobogó · Román Kupa', capRoad2: 'Országúti', capPod3: 'Dobogó · MTB',
    q1: 'Minden versenyem <span>egy nevezési díjjal</span> és <span>egy úttal</span> kezdődik.',
    q2: 'A mezem ott van <span>a dobogón</span>, a fotókon és az eredménylistákon. A mellkasomon <span>még szabad a hely</span>.',
    onA: 'Az', onB: 'Úton', onTxt: 'Hétvégi versenyek a mezőnnyel, az egész országban.',
    offA: 'A', offB: 'Pályán', offTxt: 'Télen a velodrom. És MTB, ha száraz a föld.',
    hallA: 'Dobogók', hallB: 'apa telefonjából',
    hallTxt: 'Apa fotózta őket a pálya széléről, minden versenyen. Sorban, ahogy jöttek.',
    hallEnd: '2027-ben szeretnék még néhányat hozzátenni.', hallBtn: 'Segíts', podium: 'Dobogó',
    stLabel: '2027-es szezon', stTitle: '<span>Állíts</span> <em>a</em> <span>rajthoz</span>',
    stLede: 'A pénz nevezési díjakra, útra és alkatrészekre megy. Te választod az összeget, én megmondom, mire megy.',
    pick: 'Válassz összeget', other: 'Más összeg', otherPh: 'más összeg',
    give: n => `Támogass ${n} lejjel`,
    buys: { 50: 'egy nevezési díj', 100: 'a benzin a versenyig', 250: 'egy pár gumi', 500: 'egy verseny-hétvége' },
    buysOther: 'minden számít',
    bank: 'Vagy banki átutalással',
    holder: 'Számlatulajdonos', ibanL: 'IBAN', bankL: 'Bank', noteL: 'Közlemény',
    soon: 'A számlaadatok hamarosan jönnek.',
    ptA: 'Partnerek', ptB: '& cégek',
    ptTxt: 'A céged a mellkasomon, minden rajtnál és minden dobogón. Írd be a nevet, és nézd meg, hogy mutat.',
    spType: 'Írd be a céged nevét', spPh: 'A céged', spBtn: 'Ezt a helyet kérem',
    spMail: 'Szeretném a helyet Tamás mezén',
    ftPages: 'Oldal', ftHome: 'Kezdőlap', ftNote: 'Megjegyzés',
    demo: 'Demó · a szövegek és összegek ideiglenesek',
    ftBig: '<span>Mindig</span> <em>a</em><br><span>rajtnál</span>.',
    made: 'Az oldalt a bátyám készítette.',
    credit: 'Versenyfotók: Linia20 és a család.',
    heroAlt: 'Tamás a rajt előtt, sisakban',
    roadAlt: 'Mezőny egy országúti versenyen', mtbAlt: 'Lejtmenet egy MTB-versenyen', podAlt: 'Dobogó',
  },
  en: {
    title: 'Tamás Koréh · U15 cycling',
    menu: 'Menu', langL: 'Language', since: 'U15 · riding since 2021', capTrack2: 'Track', capPod4: 'Podium · road', againBtn: 'Put me on the start line', trackAlt: 'Tamás in the blue jersey, on his race bike',
    loading: 'Loading the season',
    first: 'Tamás', last: 'Koréh',
    topBtn: 'Back me',
    rcTab: '2027 season', cat: 'Road · MTB · Track',
    sideA: 'Cyclist', sideB: 'from Romania', scroll: 'Scroll',
    msgKicker: 'Message from Tamás',
    manifesto: 'Five years of <strong>serious</strong> riding. Road, MTB and track. In December I raced on the <strong>velodrome</strong>, in Bulgaria. Now I’m looking for companies to come with me to the <strong>start</strong>.',
    capRoad: 'Road · Linia20', capPod1: 'Podium · track', capTrack: 'Before the start', capMtb: 'Mountain · MTB',
    capPod2: 'Podium · Romanian Cup', capRoad2: 'Road', capPod3: 'Podium · MTB',
    q1: 'Every race of mine starts with <span>an entry fee</span> and <span>a drive</span>.',
    q2: 'My jersey is <span>on the podium</span>, in the photos and in the results. The spot on my chest <span>is still free</span>.',
    onA: 'On', onB: 'Road', onTxt: 'Weekend races with the bunch, all over the country.',
    offA: 'On', offB: 'Track', offTxt: 'The velodrome in winter. And MTB when the dirt is dry.',
    hallA: 'Podiums', hallB: 'from dad’s phone',
    hallTxt: 'Dad took them from the side of the road, at every race. One after another, as they came.',
    hallEnd: 'I want to add a few more in 2027.', hallBtn: 'Help me', podium: 'Podium',
    stLabel: '2027 season', stTitle: '<span>Put me</span> <em>on the</em> <span>start line</span>',
    stLede: 'The money goes on entry fees, travel and parts. You pick the amount, I tell you what it pays for.',
    pick: 'Choose an amount', other: 'Other amount', otherPh: 'other amount',
    give: n => `Back me with ${n} lei`,
    buys: { 50: 'one entry fee', 100: 'fuel to the race', 250: 'a pair of tyres', 500: 'a race weekend' },
    buysOther: 'every bit helps',
    bank: 'Or by bank transfer',
    holder: 'Account holder', ibanL: 'IBAN', bankL: 'Bank', noteL: 'Reference',
    soon: 'Account details coming soon.',
    ptA: 'Partners', ptB: '& companies',
    ptTxt: 'Your company on my chest, at every start and on every podium. Type the name and see how it looks.',
    spType: 'Type your company name', spPh: 'Your company', spBtn: 'I want this spot',
    spMail: "I want the spot on Tamás's jersey",
    ftPages: 'Pages', ftHome: 'Home', ftNote: 'Note',
    demo: 'Demo · copy and amounts are placeholders',
    ftBig: '<span>Always</span> <em>at the</em><br><span>start</span>.',
    made: 'Page made by my brother.',
    credit: 'Race photos: Linia20 and the family.',
    heroAlt: 'Tamás before the start, helmet on',
    roadAlt: 'The bunch in a road race', mtbAlt: 'A dirt descent in an MTB race', podAlt: 'Podium',
  },
};

const $ = s => document.querySelector(s);
const give = $('#give'), go = $('#go'), buys = $('#buys'), other = $('#other');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('still');
let lang = 'ro';
let reManifesto = null;

function store(k, v) { try { v === undefined ? (v = localStorage.getItem(k)) : localStorage.setItem(k, v); } catch (e) { v = null; } return v; }

function amount() {
  const o = parseInt(other.value, 10);
  if (o > 0) return o;
  return parseInt(give.querySelector('input[name=amt]:checked')?.value || '100', 10);
}

function paint() {
  const t = T[lang], n = amount();
  go.querySelector('span').textContent = t.give(n);
  buys.textContent = '= ' + (t.buys[n] || t.buysOther);
}

// the hall cards: notched frame like Lando's helmet grid
const frame = '<svg class="FR" viewBox="0 0 407 411" preserveAspectRatio="none" aria-hidden="true"><use href="#frame"/></svg>';
$('#grid').innerHTML = PODIUMS.map((n, i) =>
  `<figure class="card">${frame.replace('FR', 'frame')}${frame.replace('FR', 'frame-hi')}` +
  `<div class="img"><img src="assets/img/pod${String(n).padStart(2, '0')}.webp" loading="lazy" alt=""><i class="reveal"></i></div>` +
  `<figcaption><span class="pl">Podium</span><b>${String(i + 1).padStart(2, '0')}</b></figcaption></figure>`).join('');

let afterLang = null;
function setLang(l) {
  clearSplits();
  if (!T[l]) l = 'ro';
  lang = l;
  const t = T[l];
  document.documentElement.lang = l;
  document.title = t.title;
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = t[el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { const v = t[el.dataset.i18nHtml]; if (typeof v === 'string') el.innerHTML = v; });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = t[el.dataset.i18nAlt]; });
  document.querySelectorAll('#grid img').forEach(el => { el.alt = t.podAlt; });
  document.querySelectorAll('#grid .pl').forEach(el => { el.textContent = t.podium; });
  document.querySelectorAll('.langs button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  $('#sp-name').placeholder = t.spPh;
  other.placeholder = t.otherPh;
  chest();
  bankData();
  paint();
  store('lang', l);
  if (afterLang) afterLang();
}

function bankData() {
  const t = T[lang], b = CONFIG.bank, dl = $('#bank-data');
  if (!b.iban) { dl.innerHTML = `<dd style="grid-column:1/-1">${t.soon}</dd>`; return; }
  const rows = [[t.holder, b.name], [t.ibanL, b.iban], [t.bankL, b.bank], [t.noteL, b.note]].filter(r => r[1]);
  dl.innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}

give.addEventListener('change', e => { if (e.target.name === 'amt') other.value = ''; paint(); });
other.addEventListener('input', () => {
  if (other.value) give.querySelectorAll('input[name=amt]').forEach(r => { r.checked = false; });
  paint();
});
give.addEventListener('submit', e => {
  e.preventDefault();
  if (CONFIG.payLink) { location.href = CONFIG.payLink; return; }
  const d = give.querySelector('.bank');
  d.open = true;
  d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});
document.querySelectorAll('.langs button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

// ---------- jersey ----------
const spName = $('#sp-name'), chestEl = $('#chest'), jersey = $('.jersey');
function chest() {
  const v = spName.value.trim().toUpperCase();
  chestEl.textContent = v || T[lang].spPh.toUpperCase();
  let fs = 46;
  chestEl.setAttribute('font-size', fs);
  for (let k = 0; k < 3; k++) {
    const w = chestEl.getBBox().width;
    if (w <= 168) break;
    fs = fs * 168 / w;
    chestEl.setAttribute('font-size', fs.toFixed(1));
  }
  jersey.classList.toggle('filled', !!v);
  const mail = CONFIG.sponsorEmail;
  const subj = encodeURIComponent(T[lang].spMail + (v ? ` · ${spName.value.trim()}` : ''));
  $('#sp-go').href = mail ? `mailto:${mail}?subject=${subj}` : '#sponsori';
}
spName.addEventListener('input', () => { chest(); chestEl.classList.remove('pop'); void chestEl.getBBox(); chestEl.classList.add('pop'); });

// ---------- menu ----------
const ham = $('#ham'), menu = $('#menu');
let lenis = null;
function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  ham.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-hidden', String(!open));
  if (lenis) open ? lenis.stop() : lenis.start();
}
ham.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// ---------- nav colour follows whatever is under it ----------
const themed = [...document.querySelectorAll('[data-nav]')];
function navTheme() {
  const y = 50;
  let hit = null;
  for (const el of themed) { const r = el.getBoundingClientRect(); if (r.top <= y && r.bottom > y) hit = el; }
  let dark = hit && hit.dataset.nav === 'dark';
  if (hit && hit.classList.contains('htrack')) dark = !hit.classList.contains('is-light');
  document.body.classList.toggle('nav-dark', !!dark);
}

// ---------- motion ----------
const COLORS = { lime: '#d2ff00', 'lime-off': '#b2c73a' };
let splits = [];
// Lando's "high lines": each line is clipped open from the left while a colour bar wipes off to the right
function clearSplits() {
  splits.forEach(s => { s.st && s.st.kill(); s.tl && s.tl.kill(); s.split.revert(); });
  splits = [];
}
function highLines() {
  clearSplits();
  document.querySelectorAll('[data-high]').forEach(el => {
    const color = COLORS[el.dataset.high] || COLORS.lime;
    const split = new SplitText(el, { type: 'lines', linesClass: 'line' });
    const tl = gsap.timeline({ paused: true });
    split.lines.forEach((ln, i) => {
      const bar = document.createElement('i');
      bar.className = 'hl'; bar.style.background = color;
      ln.appendChild(bar);
      gsap.set(ln, { clipPath: 'inset(0 100% 0 0)' });
      tl.to(ln, { clipPath: 'inset(0 0% 0 0)', duration: .6, ease: 'power2.out' }, i * .15)
        .to(bar, { scaleX: 0, duration: .6, ease: 'power2.inOut' }, i * .15 + .3);
    });
    const inTrack = el.closest('.h-track');
    const st = ScrollTrigger.create(inTrack && hTween
      ? { trigger: el, containerAnimation: hTween, start: 'left 85%', once: true, onEnter: () => tl.play() }
      : { trigger: el, start: 'top 90%', once: true, onEnter: () => tl.play() });
    splits.push({ split, tl, st });
  });
}

let hTween = null;
function motion() {
  if (reduce || !window.gsap || !window.ScrollTrigger) {
    document.body.classList.add('no-motion');
    addEventListener('scroll', navTheme, { passive: true });
    // without motion the horizontal strip just scrolls sideways by hand
    const sticky = $('.h-sticky'); sticky.style.position = 'relative'; sticky.style.overflowX = 'auto';
    return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);

  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); const el = id.length > 1 && document.querySelector(id);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { duration: 2, easing: t => (t < .5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2) }); }
    }));
  }
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: navTheme });

  // hero
  gsap.from('.hero-cut', { yPercent: 14, opacity: 0, duration: 2, ease: 'expo.out', delay: 1 });
  gsap.fromTo('.next', { clipPath: 'ellipse(100% 0% at 50% 0)' }, { clipPath: 'ellipse(100% 120% at 50% 0)', duration: 1.5, ease: 'power2.inOut', delay: 1.4 });
  gsap.to('.hero-cut', { yPercent: 8, scale: .95, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // message: signature is written by the scroll, photos cross-fade behind it
  gsap.to('.sig path', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.msg', start: 'top center', end: 'bottom 80%', scrub: 1 } });
  const ph = gsap.utils.toArray('.msg-photos img');
  const pt = gsap.timeline({ scrollTrigger: { trigger: '.msg', start: 'top bottom', end: 'bottom top', scrub: true } });
  ph.forEach((im, i) => { if (i) pt.to(ph[i - 1], { opacity: 0, duration: 1 }, i).to(im, { opacity: .55, duration: 1 }, i); });
  gsap.from('.msg-win', { scale: .7, ease: 'none', scrollTrigger: { trigger: '.msg', start: 'top bottom', end: 'center center', scrub: true } });

  // horizontal track: section is as tall as the strip is wide
  const sec = $('.htrack'), track = $('.h-track');
  const size = () => { sec.style.height = (track.scrollWidth - innerWidth + innerHeight) + 'px'; };
  size();
  hTween = gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true, onRefreshInit: size,
    onUpdate: s => { sec.classList.toggle('is-light', s.progress > .45); } } });
  gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true } })
    .to(sec, { backgroundColor: '#535450', color: '#111112', ease: 'none', duration: .45 })
    .to(sec, { backgroundColor: '#f4f4ed', ease: 'none', duration: .55 });
  gsap.utils.toArray('.h-img img').forEach(img => gsap.fromTo(img, { x: '-4rem' }, { x: '0rem', ease: 'none', scrollTrigger: { trigger: img.parentNode, containerAnimation: hTween, start: 'left right', end: 'right left', scrub: true } }));
  gsap.utils.toArray('.h-quote svg path').forEach(p => gsap.to(p, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: p.closest('.h-quote'), containerAnimation: hTween, start: 'left 75%' } }));

  // on road / on track, then the photo opens up into the podium wall
  gsap.from('.otot-rider', { xPercent: -40, ease: 'none', scrollTrigger: { trigger: '.otot', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.from('.otot-face', { xPercent: 30, ease: 'none', scrollTrigger: { trigger: '.otot', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.from('.otot-w > *', { yPercent: 100, clipPath: 'inset(0 0 100% 0)', stagger: .08, duration: 1.5, ease: 'power2.inOut', scrollTrigger: { trigger: '.otot', start: 'top 55%' } });
  gsap.to('.otot-end-img', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.otot-end', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.fromTo('.otot-end-img img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.otot-end', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  // podium wall
  ScrollTrigger.batch('.card', { start: 'top 95%', onEnter: els => gsap.from(els, { y: 120, opacity: 0, stagger: .1, duration: 1.5, ease: 'expo.out' }) });

  // start + partners + footer
  gsap.from('.bibcard', { rotate: -22, y: 90, opacity: 0, duration: .9, ease: 'elastic.out(1, 0.75)', scrollTrigger: { trigger: '.st-media', start: 'top 70%' } });
  gsap.from('.st-main, .st-small', { clipPath: 'ellipse(100% 0% at 50% 0)', duration: 1.5, ease: 'power2.inOut', stagger: .15, scrollTrigger: { trigger: '.st-media', start: 'top 80%' } });
  gsap.from('.jersey', { y: 60, rotate: 4, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.jersey', start: 'top 80%' } });
  gsap.from('.ft-glow', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.ft-plate', start: 'top 60%', end: 'bottom bottom', scrub: true } });
  gsap.from('.ft-cut', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.ft-plate', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.to('.ft-sig path', { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: '.ft-plate', start: 'top 50%' } });

  document.fonts.ready.then(() => { highLines(); ScrollTrigger.refresh(); });
  afterLang = () => { highLines(); ScrollTrigger.refresh(); };
}

// ---------- loader ----------
(function loader() {
  if (reduce) { document.body.classList.add('ready', 'no-loader'); document.body.classList.remove('loading'); return; }
  const finish = () => { document.body.classList.add('ready'); document.body.classList.remove('loading'); };
  const minTime = new Promise(r => setTimeout(r, 1300));
  const loaded = new Promise(r => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
  const cap = new Promise(r => setTimeout(r, 4000));
  Promise.race([Promise.all([minTime, loaded]), cap]).then(finish);
})();

const q = new URLSearchParams(location.search).get('lang');
setLang(q || store('lang') || 'ro');
motion();
navTheme();
