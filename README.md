**Site: https://elod3.github.io/tamas/**

# Tamás Koréh: pagina de donații (demo)

Pagina e statică: `index.html`, `style.css` și `app.js`, în trei limbi (RO, HU, EN).
Limba se poate alege din link cu `?lang=hu` sau `?lang=en`.

Ca s-o vezi local: `python3 -m http.server` în folderul ăsta, apoi deschizi http://localhost:8000.

## Ce e inventat și trebuie confirmat

- Ce cumpără fiecare sumă (în `app.js`, la `buys`): 50 lei = o taxă de înscriere,
  100 = plinul până la cursă, 250 = o pereche de cauciucuri, 500 = un weekend de concurs.
- „În decembrie am concurat pe velodrom, în Bulgaria”: e scris din ce a povestit Előd, mai
  trebuie verificat.
- „Pe bicicletă din 2021” (sus, deasupra manifestului) e dedus din „cinci ani”.
- Numărul 212 e cel cu care apare în clasamentul U15 de pe cronometraj.ro (locul 3).
- Dacă tricoul tricolor de pe podiumul de la velodrom e de campion național, merită spus pe pagină.

Din 15 nov 2026 pagina e construită după codul site-ului lui Lando Norris (landonorris.com, făcut de OFF+BRAND): aceleași culori și aceeași scară de text luate din CSS-ul lor, fontul Mona Sans (open-source, ca la ei; în loc de Brier, care e cu licență, am pus Cormorant), banda care trece peste fiecare rând de text, galeria care merge pe orizontală, meniul care se deschide ca o elipsă, cardurile cu colț tăiat de la căști (aici: podiumurile) și footerul cu poza lui Tamás în lumină lime. Nu e copiat nimic din pozele, logo-ul sau textele lor. Semnătura e desenată de mine, provizoriu: ideal Tamás se semnează pe hârtie și o vectorizăm. GSAP (cu SplitText) și Lenis sunt locale, în `assets/js`.

Toată pagina e scrisă la persoana întâi, cu vocea lui Tamás, pentru sponsori. Secțiunea „Parteneri & firme” scrie live numele firmei pe pieptul tricoului.

## Plata

Totul se schimbă din `CONFIG`, la începutul lui `app.js`:
- `payLink`: linkul de Ko-fi. Cât timp nu e pus niciun link de plată, butonul deschide datele pentru transfer bancar.
- `bank`: titularul contului, IBAN-ul și banca.
- `sponsorEmail`: adresa pe care scriu firmele care vor să-l sponsorizeze.

## Fotografii

Pozele din `assets/img` vin de la tata și de la mama, pe WhatsApp, 14 oct 2026.
Cele de pe șosea sunt de la fotograful Linia20, care e trecut jos pe pagină.
