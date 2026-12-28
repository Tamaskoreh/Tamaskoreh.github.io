**Site: https://elod3.github.io/tamas/**

# Tamás Koréh: pagina de donații (demo)

Pagina e statică: `index.html`, `style.css` și `app.js`, în trei limbi (RO, HU, EN).
Limba se poate alege din link cu `?lang=hu` sau `?lang=en`.

Ca s-o vezi local: `python3 -m http.server` în folderul ăsta, apoi deschizi http://localhost:8000.

## Ce trebuie confirmat

- Ce cumpără fiecare sumă (în `app.js`, la `buys`): 50 lei = o taxă de înscriere,
  100 = plinul până la cursă, 250 = o pereche de cauciucuri, 500 = un weekend de concurs.
- Legendele podiumurilor (`pods`) sunt citite de pe panourile din poze.

Din 28 dec 2026 pagina e alb-negru, dusă de pozele de cursă, cu un singur font (Mona Sans) și fără biblioteci.
Versiunile vechi sunt la tagurile git `v-lando` și `v-taupe`.

## Plata

Totul se schimbă din `CONFIG`, la începutul lui `app.js`:
- `payLink`: linkul de Ko-fi. Cât timp nu e pus niciun link de plată, butonul deschide datele pentru transfer bancar.
- `bank`: titularul contului, IBAN-ul și banca.
- `sponsorEmail`: adresa pe care scriu firmele. Cât timp e goală, butonul „Scrie-ne” nu apare.

## Fotografii

Pozele din `assets/img` vin de la tata și de la mama, pe WhatsApp, 14 oct 2026.
Cele de pe șosea sunt de la fotograful Linia20, care e trecut jos pe pagină.
