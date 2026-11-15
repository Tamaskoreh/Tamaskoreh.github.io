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
    loading: 'Încarc sezonul',
    first: 'Tamás', last: 'Koréh',
    topBtn: 'Susține',
    rcTab: 'Sezonul 2027', cat: 'Șosea · MTB · Pistă',
    sideA: 'Ciclist', sideB: 'din România', scroll: 'Derulează',
    msgKicker: 'Mesaj de la Tamás',
    manifesto: 'Pedalez <em>serios</em> de cinci ani. Șosea, MTB și pistă. În decembrie am concurat pe <em>velodrom</em>, în Bulgaria. Acum caut firme care să vină cu mine la <em>start</em>.',
    capRoad: 'Șosea · Linia20', capPod1: 'Podium · pistă', capTrack: 'Înainte de start', capMtb: 'Munte · MTB',
    capPod2: 'Podium · Cupa României', capRoad2: 'Șosea', capPod3: 'Podium · MTB',
    q1: 'Fiecare cursă a mea începe cu <b>o taxă de înscriere</b> și <b>un drum</b>.',
    q2: 'Tricoul meu stă <b>pe podium</b>, în poze și în clasamente. Locul de pe piept <b>încă e liber</b>.',
    onA: 'Pe', onB: 'Șosea', onTxt: 'Curse de un weekend, cu plutonul, prin toată țara.',
    offA: 'Pe', offB: 'Pistă', offTxt: 'Velodromul, iarna. Și MTB, când e pământul uscat.',
    hallA: 'Podiumuri', hallB: 'din telefonul lui tata',
    hallTxt: 'Le-a făcut tata, de pe margine, la fiecare cursă. Pe rând, cum au venit.',
    hallEnd: 'Vreau să mai adaug câteva în 2027.', hallBtn: 'Ajută-mă', podium: 'Podium',
    stLabel: 'Sezonul 2027', stTitle: '<b>Pune-mă</b> <em>la</em> <b>start</b>',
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
    ftBig: '<b>Mereu</b> <em>la</em><br><b>start</b>.',
    made: 'Pagină făcută de fratele meu.',
    credit: 'Fotografii de curse: Linia20 și familia.',
    heroAlt: 'Tamás înainte de start, cu casca pe cap',
    roadAlt: 'Pluton la o cursă de șosea', mtbAlt: 'Coborâre pe pământ la o cursă de MTB', podAlt: 'Podium',
  },
  hu: {
    title: 'Koréh Tamás · kerékpár U15',
    loading: 'Töltöm a szezont',
    first: 'Koréh', last: 'Tamás',
    topBtn: 'Támogass',
    rcTab: '2027-es szezon', cat: 'Országúti · MTB · Pálya',
    sideA: 'Kerékpáros', sideB: 'Romániából', scroll: 'Görgess',
    msgKicker: 'Üzenet Tamástól',
    manifesto: 'Öt éve tekerek <em>komolyan</em>. Országúti, MTB és pálya. Decemberben <em>velodromon</em> versenyeztem, Bulgáriában. Most cégeket keresek, akik velem jönnek a <em>rajthoz</em>.',
    capRoad: 'Országúti · Linia20', capPod1: 'Dobogó · pálya', capTrack: 'Rajt előtt', capMtb: 'Hegyi · MTB',
    capPod2: 'Dobogó · Román Kupa', capRoad2: 'Országúti', capPod3: 'Dobogó · MTB',
    q1: 'Minden versenyem <b>egy nevezési díjjal</b> és <b>egy úttal</b> kezdődik.',
    q2: 'A mezem ott van <b>a dobogón</b>, a fotókon és az eredménylistákon. A mellkasomon <b>még szabad a hely</b>.',
    onA: 'Az', onB: 'Úton', onTxt: 'Hétvégi versenyek a mezőnnyel, az egész országban.',
    offA: 'A', offB: 'Pályán', offTxt: 'Télen a velodrom. És MTB, ha száraz a föld.',
    hallA: 'Dobogók', hallB: 'apa telefonjából',
    hallTxt: 'Apa fotózta őket a pálya széléről, minden versenyen. Sorban, ahogy jöttek.',
    hallEnd: '2027-ben szeretnék még néhányat hozzátenni.', hallBtn: 'Segíts', podium: 'Dobogó',
    stLabel: '2027-es szezon', stTitle: '<b>Állíts</b> <em>a</em> <b>rajthoz</b>',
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
    ftBig: '<b>Mindig</b> <em>a</em><br><b>rajtnál</b>.',
    made: 'Az oldalt a bátyám készítette.',
    credit: 'Versenyfotók: Linia20 és a család.',
    heroAlt: 'Tamás a rajt előtt, sisakban',
    roadAlt: 'Mezőny egy országúti versenyen', mtbAlt: 'Lejtmenet egy MTB-versenyen', podAlt: 'Dobogó',
  },
  en: {
    title: 'Tamás Koréh · U15 cycling',
    loading: 'Loading the season',
    first: 'Tamás', last: 'Koréh',
    topBtn: 'Back me',
    rcTab: '2027 season', cat: 'Road · MTB · Track',
    sideA: 'Cyclist', sideB: 'from Romania', scroll: 'Scroll',
    msgKicker: 'Message from Tamás',
    manifesto: 'Five years of <em>serious</em> riding. Road, MTB and track. In December I raced on the <em>velodrome</em>, in Bulgaria. Now I’m looking for companies to come with me to the <em>start</em>.',
    capRoad: 'Road · Linia20', capPod1: 'Podium · track', capTrack: 'Before the start', capMtb: 'Mountain · MTB',
    capPod2: 'Podium · Romanian Cup', capRoad2: 'Road', capPod3: 'Podium · MTB',
    q1: 'Every race of mine starts with <b>an entry fee</b> and <b>a drive</b>.',
    q2: 'My jersey is <b>on the podium</b>, in the photos and in the results. The spot on my chest <b>is still free</b>.',
    onA: 'On', onB: 'Road', onTxt: 'Weekend races with the bunch, all over the country.',
    offA: 'On', offB: 'Track', offTxt: 'The velodrome in winter. And MTB when the dirt is dry.',
    hallA: 'Podiums', hallB: 'from dad’s phone',
    hallTxt: 'Dad took them from the side of the road, at every race. One after another, as they came.',
    hallEnd: 'I want to add a few more in 2027.', hallBtn: 'Help me', podium: 'Podium',
    stLabel: '2027 season', stTitle: '<b>Put me</b> <em>on the</em> <b>start line</b>',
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
    ftBig: '<b>Always</b> <em>at the</em><br><b>start</b>.',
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

// the hall cards
$('#grid').innerHTML = PODIUMS.map((n, i) =>
  `<figure class="card"><div class="in"><img src="assets/img/pod${String(n).padStart(2, '0')}.webp" loading="lazy" alt=""></div>` +
  `<figcaption><span class="pl">Podium</span><b>${String(i + 1).padStart(2, '0')}</b></figcaption></figure>`).join('');

function setLang(l) {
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
  if (reManifesto) reManifesto();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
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

// ---------- jersey: the sponsor sees their name on his chest ----------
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
spName.addEventListener('input', () => {
  chest();
  chestEl.classList.remove('pop'); void chestEl.getBBox(); chestEl.classList.add('pop');
});

// ---------- header colour follows the section under it ----------
const themed = [...document.querySelectorAll('[data-theme]')];
function headerTheme() {
  const y = 40;
  const s = themed.find(el => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom > y; });
  let dark = s && s.dataset.theme === 'dark';
  if (s && s.classList.contains('scatter')) dark = s.dataset.now !== 'light';
  document.body.classList.toggle('on-dark', !!dark);
}

// ---------- motion ----------
function motion() {
  if (reduce || !window.gsap || !window.ScrollTrigger) { document.body.classList.add('no-motion'); addEventListener('scroll', headerTheme, { passive: true }); headerTheme(); return; }
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); const el = id.length > 1 && document.querySelector(id);
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: id === '#start' ? 0 : -10 }); }
    }));
  }
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: headerTheme });

  // hero: portrait rises in, then sinks a little as you leave
  gsap.from('.hero-cut', { yPercent: 12, opacity: 0, duration: 1.4, ease: 'expo.out', delay: .9 });
  gsap.from('.race-card, .hero-side', { y: 30, opacity: 0, duration: .9, ease: 'power3.out', delay: 1.3, stagger: .1 });
  gsap.to('.hero-cut', { yPercent: 10, scale: .94, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // the signature writes itself
  gsap.to('.sig path', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.sig-wrap', start: 'top 80%', end: 'bottom 45%', scrub: 1 } });
  gsap.from('.sig-photo', { scale: .8, opacity: 0, scrollTrigger: { trigger: '.sig-wrap', start: 'top 85%', end: 'top 40%', scrub: 1 } });

  // manifesto: words light up one by one, like Lando's statement
  const man = $('.manifesto');
  const splitWords = () => {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) frag.append(w);
            else { const s = document.createElement('span'); s.className = 'wd'; s.textContent = w; frag.append(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName === 'EM') { n.classList.add('wd'); }
      });
    };
    walk(man);
  };
  let manTween;
  const animateManifesto = () => {
    if (manTween) { manTween.scrollTrigger && manTween.scrollTrigger.kill(); manTween.kill(); }
    splitWords();
    manTween = gsap.fromTo(man.querySelectorAll('.wd'), { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: man, start: 'top 82%', end: 'bottom 55%', scrub: true } });
  };
  animateManifesto();
  reManifesto = animateManifesto;

  // scatter: the page bleaches from olive to paper while the photos drift at different speeds
  const sc = $('.scatter');
  gsap.timeline({ scrollTrigger: { trigger: sc, start: 'top 30%', end: 'bottom bottom', scrub: true, onUpdate: s => { sc.dataset.now = s.progress > .45 ? 'light' : 'dark'; } } })
    .to(sc, { backgroundColor: '#9a9b90', color: '#111112', duration: .5, ease: 'none' })
    .to(sc, { backgroundColor: '#f4f4ed', duration: .5, ease: 'none' });
  if (matchMedia('(min-width: 861px)').matches) {
    document.querySelectorAll('.ph').forEach(p => {
      gsap.to(p, { yPercent: parseFloat(p.dataset.speed) * -600, ease: 'none', scrollTrigger: { trigger: sc, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  }
  document.querySelectorAll('.q svg path').forEach(p => gsap.to(p, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', scrollTrigger: { trigger: p.closest('.q'), start: 'top 75%' } }));
  gsap.utils.toArray('.ph img').forEach(img => gsap.from(img, { clipPath: 'inset(100% 0 0 0)', duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: img, start: 'top 92%' } }));

  // split: the two cut-outs slide in from the edges
  gsap.from('.split-rider', { xPercent: -40, ease: 'none', scrollTrigger: { trigger: '.split', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.from('.split-face', { xPercent: 30, ease: 'none', scrollTrigger: { trigger: '.split', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.from('.sp-col .w > *', { yPercent: 100, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.split', start: 'top 55%' } });

  // hall: cover zooms out, cards rise in
  gsap.fromTo('.hall-cover img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.hall-cover', start: 'top bottom', end: 'bottom top', scrub: true } });
  ScrollTrigger.batch('.card', { start: 'top 92%', onEnter: els => gsap.from(els, { y: 80, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out' }) });

  // start + partners
  gsap.from('.bibcard', { rotate: -20, y: 80, opacity: 0, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.st-media', start: 'top 70%' } });
  gsap.from('.st-main, .st-small', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.out', stagger: .15, scrollTrigger: { trigger: '.st-media', start: 'top 80%' } });
  gsap.from('.jersey', { y: 60, rotate: 4, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.jersey', start: 'top 80%' } });
  gsap.to('.ft-sig path', { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: '.foot', start: 'top 40%' } });
}

// ---------- loader ----------
(function loader() {
  const pct = $('#ld-pct');
  if (reduce) { document.body.classList.add('ready', 'no-loader'); document.body.classList.remove('loading'); return; }
  const imgs = [...document.querySelectorAll('.hero img')];
  let done = 0, shown = 0, target = 10;
  const bump = () => { done++; target = Math.round(10 + 90 * done / (imgs.length + 1)); };
  imgs.forEach(im => (im.complete ? bump() : im.addEventListener('load', bump, { once: true })));
  let raf;
  const tick = () => { shown += (target - shown) * .12; pct.textContent = Math.round(shown); raf = requestAnimationFrame(tick); };
  raf = requestAnimationFrame(tick);
  const finish = () => {
    target = 100;
    setTimeout(() => { cancelAnimationFrame(raf); pct.textContent = '100'; document.body.classList.add('ready'); document.body.classList.remove('loading'); }, 300);
  };
  const minTime = new Promise(r => setTimeout(r, 1200));
  const loaded = new Promise(r => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
  const cap = new Promise(r => setTimeout(r, 4000));
  Promise.race([Promise.all([minTime, loaded]), cap]).then(finish);
})();

const q = new URLSearchParams(location.search).get('lang');
setLang(q || store('lang') || 'ro');
motion();
headerTheme();
