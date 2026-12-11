# Terra — Pământul în timp real

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.3.4 · **Ultima actualizare:** 2026-11-30

**Stare:** stabil · **Offline:** complet pentru hartă, Soare, Lună, planete și snapshotul de sateliți încorporat; actualizarea TLE și feedurile live cer internet (ultimul set TLE descărcat se poate reîncărca offline pe https/localhost)

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Harta și globul Pământului cu terminatorul zi/noapte, Luna, planetele, sateliții și un mod „Cer" (planetariu), într-un singur fișier HTML.

**Live:** https://chiuta.github.io/TerRa/

![Captura de ecran](screenshot.ro.png)

## Ce este

Terra · timp real (titlul paginii: „Pământul în timp real — Terminator · Lună · Sateliți") calculează în browser poziția Soarelui, a Lunii, a planetelor și a sateliților și le afișează pe o hartă 2D, pe un glob 3D sau într-o vedere de planetariu („Cer"). Un snapshot de date orbitale este încorporat în fișier, deci funcționează și fără internet; feedurile live sunt opționale.

## Funcții

- **Măsurare pe elipsoid (2.0.0):** butonul „📏 Măsoară distanța (hartă 2D)” din panoul de timp. Atingi două puncte pe harta 2D și obții distanța geodezică pe elipsoidul WGS-84 (formula lui Vincenty, verificată cu cazul de referință Flinders Peak–Buninyong = 54 972,271 m), distanța pe sferă, diferența, azimutul inițial și final și elevația Soarelui în fiecare punct la momentul ales (zi / amurg civil, nautic, astronomic / noapte). Pentru puncte aproape antipodale metoda nu converge și se afișează doar distanța pe sferă. Atenție: calculul este pe elipsoid, nu pe geoidul EGM (nu există model de geoid în aplicație).
- **Zi/noapte la dată aleasă:** exista deja (câmpul „Moment exact”); v2.0.0 adaugă elevația Soarelui în punctele măsurate. **Deriva continentală nu e inclusă:** aplicația nu conține date paleo-geografice, iar acestea nu se inventează.
- Moduri: **2D**, **3D** și **Cer**, plus turuburi ghidate: „▶ Tur ghidat", „🌓 Terminatoare", „🌒 Eclipse" și „🛸 Cazuri UAP/FAN".
- Terminatorul zi/noapte calculat în timp real, lumini urbane pe partea de noapte, punctul subsolar, punctul sublunar și faza Lunii.
- Control al timpului: pauză/redare, viteze (1×, 60×, 600×, 3600×, 1 zi/s), salt rapid (−7z … +7z, ±1h) și „Moment exact (local)"; „⦿ Revino la acum (live)".
- Sateliți propagați cu SGP4 (orbite joase) și SDP4 (spațiu adânc: geostaționari, GPS, Molniya; rezervă kepleriano-J2 la eroare); categorii: stații spațiale, vizibili cu ochiul liber, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, științifici, meteo, observarea Terrei, geostaționari; încărcare de TLE propriu (text sau fișier).
- Planete și Pluto/Charon ca puncte sub-planetare; obiecte notabile (ISS, Tiangong, Hubble), puncte Lagrange și sonde (JWST, Gaia, Euclid, SOHO, DSCOVR); listă de OZN-uri raportate (documentează relatări, nu afirmă origine extraterestră).
- Straturi: granițe, ape teritoriale, coastă detaliată, râuri și lacuri (Natural Earth), orașe / capitale, grilă lat/long, relief fractal procedural, hartă verticală pentru mobil.
- Modul „Cer": Calea Lactee, obiecte Messier, constelații, roiuri de meteori, ecliptica, observator de pe sol sau de pe alte corpuri; „Îndreaptă spre cer (AR)" cu busola/giroscopul telefonului.
- Treceri vizibile ale ISS pe 48 h, cu alertă (vibrație + notificare); mediu de suprafață și maree de echilibru pentru locația aleasă.
- Feeduri live opționale: avioane (ADS-B), baloane-sondă meteo, radar meteo, vreme spațială NOAA (Kp, vânt solar, raze X, oval auroral), cutremure USGS (24 h), Movebank, flux GTFS-RT prin proxy.
- Pe telefon în portret: buton „⟳ Rotește harta” (hartă verticală / orizontală).
- Interfață în 8 limbi: RO, EN, FR, IT, ES, PT, DE, HU (selector de limbă).
- Scurtături de tastatură: `1` / `2` / `3` (2D / 3D / Cer), `Spațiu` (pauză / reluare), `N` (înapoi la „acum”), `[` și `]` (perspectivă 3D), `Esc`; inactive cât scrii într-un câmp. Sunt descrise și în fereastra „Despre”.

## Toate corpurile din ORARIUM (1.4.0)

TerRa are acum ca observator și țintă fiecare dintre cele 45 de corpuri din [ORARIUM](https://chiuta.github.io/orarium/): Soarele, planetele, Luna, sateliții (inclusiv Phobos, Deimos, Hyperion și Charon, adăugați acum), planetele pitice și asteroizii (Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) și cometa 67P. Aerostatul Venus 50 km nu e un corp separat: are link din Venus.

- Orbitele asteroizilor și ale planetelor pitice folosesc elemente reale JPL SBDB; Ceres, Eros și Eris coincid cu JPL Horizons (≤ 0,007 UA). Pentru Bennu, momentul periheliului e ajustat pe efemerida JPL din 2026-10-18 (elementele JPL au epoca 2010). Sateliții noi folosesc același model circular simplificat ca restul.
- Panoul „🕰 Ora pe alte lumi” listează toate cele 45 de corpuri, cu unghiul față de Soare și „⚠ conjuncție”, și trei linkuri pe rând: ↗ fișa în ORARIUM, 📡 fereastra de transmisie din locația ta, 👁 cerul de pe acel corp, în TerRa.
- Invers, ORARIUM are „↗ TerRa” pentru toate cele 44 de corpuri (inclusiv fiecare capăt al unei perechi de comunicare).
- Ora locală (meridianul 0) apare doar pentru Lună și planete; pentru sateliți și asteroizi vezi ora în ORARIUM.

## Legătura cu ORARIUM (1.3.0)

TerRa și [ORARIUM](https://chiuta.github.io/orarium/) (ora pe toate lumile) se leagă în ambele sensuri, prin linkuri unice, fără rețea și fără server:

- **Panoul „🕰 Ora pe alte lumi”**: ora locală (meridianul 0) pe Lună și pe planete la momentul din bara de timp, următoarea amiază și următorul miez de noapte, unghiul față de Soare și semnalul „⚠ conjuncție solară”. ↗ deschide corpul în ORARIUM; 📡 deschide fereastra de transmisie din „Locația mea”.
- **Modul „Cer” de pe alt corp**: sub selectorul de observator apare ora locală pe corp (pentru sateliții lunari: ora solară pe Lună), cu linkuri spre fișa corpului și spre fereastra de transmisie din locația ta.
- **Tururile** „Terminatoare” și „Eclipse”: la fiecare oprire, link „↗ Ora pe corp / pe Lună în ORARIUM”.
- **„🔗 + ORARIUM”**: copiază două linkuri unice (vederea din TerRa + ora/transmisia corespunzătoare din ORARIUM).
- Calculele din panou folosesc aceleași formule ca ORARIUM (orientări IAU, efemeride kepleriene simplificate; precizie de ordinul minutelor) și dau rezultate identice.

## Link unic (1.2.0)

Butonul **„🔗 Link unic”** copiază adresa exactă a vederii curente: modul (2D / 3D / Cer), observatorul din modul Cer (de pe Marte, de pe Io…), momentul (UTC) și locația. Deschis, linkul readuce vederea, cu timpul fixat (pauză) la momentul din link. Formatul e un fragment de adresă, fără server și fără cereri de rețea:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = observatorul din „Cer” (ex. `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = momentul ISO în UTC; `ll` = latitudine,longitudine.
- Parametrii lipsă sau invalizi sunt ignorați. Folosit și de [ORARIUM](https://chiuta.github.io/orarium/) pentru butoanele „Vezi în TerRa”.

## Funcții noi (1.1.0)

Secțiunea **„Efemeride locale”** din panou (linia-rezumat) și fereastra **„Deschide efemeridele locale”**, calculate local, fără rețea, cu `FFF.ephem`, pentru „Locația mea” și momentul din controlul de timp (inclusiv timp simulat):

- **Rezumat** în panou: răsărit/apus Soare, faza Lunii și iluminarea.
- **Fereastră:** Soare (răsărit, trecere, apus, durata zilei, crepuscule), Lună (fază, iluminare, vârstă, distanță, răsărit/apus, următoarele faze) și tabel cu Soare, Lună și planete (longitudine ecliptică cu semn, altitudine/azimut, răsărit/apus, magnitudine, elongație).
- Fusul orar pentru ore: al browserului implicit, editabil (nume IANA).
- Precizia declarată e în fereastră; orele sunt rotunjite la minut.
- Interfața are 8 limbi (RO, EN, FR, IT, ES, PT, DE, HU), alese din selectorul de limbă. Traducerile fr/it/es/pt/de/hu sunt **automate și neverificate nativ**.
- Cât timp fereastra e deschisă, scurtăturile de tastatură ale aplicației (`1`/`2`/`3`/`Spațiu`/`N`) sunt inactive; `Esc` închide fereastra.

## Manual de utilizare

1. Deschideți pagina; alegeți **2D**, **3D** sau **Cer** din bara de sus.
2. Setați locația în panoul „Locația mea" (buton „📍 Detectează" sau coordonate manuale) pentru treceri ISS, maree și vederea de pe sol.
3. Deschideți ☰ pentru „Straturi" și celelalte panouri; bifați ce doriți să vedeți.
4. Controlați timpul din bara de jos (pauză, viteză, salturi, „Moment exact"); „⦿ Revino la acum (live)" revine la ora curentă.
5. Trageți pentru a roti/panorama, derulați sau ciupiți pentru zoom; atingeți un satelit sau un marcator pentru detalii și urma orbitală. În modul 3D, tastele `[` și `]` derulează perspectivele de observare.
6. Pentru date actuale: „⟲ Actualizează (online)" în panoul de sateliți; „↺ Revino la snapshotul offline" revine la datele încorporate.
7. Feeduri live: apăsați butoanele „Adu …" din panourile respective (ele sunt oprite implicit).
8. Schimbați limba cu butonul „EN"/„RO".

## Sursa TLE și vechimea datelor (2.1.0)

- **Sursa.** Elementele sateliților sunt TLE publice de la CelesTrak (date ale 18th Space Defense Squadron). Snapshotul încorporat conține 1 527 de obiecte din grupurile CelesTrak `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) și `geo` (573), plus ISS, Tiangong și Hubble ca obiecte „notabile”. „⟲ Actualizează (online)” descarcă grupul ales de pe `celestrak.org` (rezervă: o oglindă pe `raw.githubusercontent.com`).
- **Vechimea snapshotului.** Epoci între **2026-06-06 și 2026-07-01**, mediană **2026-06-28** (calculate din datele din fișier; data exactă a descărcării nu a fost înregistrată, deci snapshotul a fost făcut la 2026-07-01 sau după). La 2026-10-27 mediana are ≈ 120 de zile. Pozițiile sateliților sunt aproximative pentru elemente atât de vechi; aplicația avertizează când au peste 7 zile.
- **În aplicație.** Panoul „Sursă de date (TLE)” arată acum sursa și intervalul/mediana epocilor (pentru un set descărcat: ora descărcării și grupul; pentru o copie locală: când a fost descărcată).
- **Copie offline (nou).** După o actualizare reușită, ultimul set descărcat se păstrează în acest browser (Cache Storage; nu în `localStorage`, nu în copiile `.fff.json`). Butonul „💾 Ultimele date descărcate (copie locală)” îl reîncarcă fără internet, iar „Șterge copia locală” îl elimină. Funcționează doar pe https sau localhost (nu din `file://`); seturile peste 6 MB nu se salvează. Snapshotul rămâne sursa implicită.
- **Corecție.** Conversia epocii TLE în zi iuliană ieșea cu 1–2 zile prea devreme, deci SGP4 propaga cu 1–2 zile prea mult, iar sateliții erau desenați în poziții greșite. După corecție, 72 de sateliți de orbită joasă din snapshot coincid cu biblioteca de referință `sgp4` (Python) la 0,001 km la +0, +6 h și +24 h; `tests/tle-cache.test.mjs` verifică ISS. Neverificat: obiectele de spațiu adânc (perioadă > 225 min, inclusiv geostaționarii), care folosesc un model kepleriano-J2 simplificat.

## Confidențialitate și rețea

- Aplicația nu folosește cookie-uri și nu are analitice. Singurul lucru păstrat în browser este limba aleasă a interfeței (`localStorage`, cheia `terra.lang`); restul rulează local și nu se stochează nimic altceva. În 2.1.0, după o actualizare reușită, ultimul set TLE descărcat se păstrează și în Cache Storage (date publice, nu pleacă nicăieri; se pot șterge din panou).
- Fără acțiunile dumneavoastră, aplicația nu face cereri de rețea. Când activați funcții online, browserul contactează direct:
  - `celestrak.org` (TLE sateliți) și, ca rezervă, `raw.githubusercontent.com` (oglindă CelesTrak);
  - `services.swpc.noaa.gov` (vreme spațială, oval auroral) și `earthquake.usgs.gov` (cutremure);
  - `api.open-meteo.com` (meteo curent la locația aleasă);
  - `opendata.adsb.fi` și `api.adsb.lol` (avioane în jurul locației dumneavoastră, coordonatele sunt trimise în cerere);
  - `api.v2.sondehub.org` (baloane-sondă), `api.rainviewer.com` și `tilecache.rainviewer.com` (radar meteo), `www.movebank.org` (date de animale, studii publice);
  - `corsproxy.io`, doar dacă introduceți/folosiți un proxy CORS pentru surse care nu permit accesul direct; proxy-ul vede cererea respectivă (aplicația avertizează explicit).
- Geolocația („📍 Detectează") se cere doar la apăsare; notificările pentru alerta ISS doar dacă activați alerta.

- 1.1.0: efemeridele locale nu fac cereri de rețea și nu stochează nimic; folosesc „Locația mea” deja setată (geolocația „📍 Detectează” rămâne la cerere, ca înainte). Kitul `fff-kit` (`core`, `label`, `bundle`, `ephem`) adaugă butonul de transparență; la pornire nu scrie nimic în `localStorage`. Feedurile online enumerate mai sus nu s-au schimbat.
## Notă despre cazurile OZN/UAP

Lista de cazuri documentează relatări și nu afirmă origine extraterestră. Afirmațiile atribuite unor persoane reale (martori, anchetatori, cercetători) sunt redate din literatura citată și **nu au fost verificate independent**; nota apare și în pagină (panoul „OZN-uri raportate” și secțiunea „Despre”, RO/EN). Lista conține în prezent 94 de cazuri (textul din pagină spune „peste 70”, ceea ce rămâne adevărat).

## Limite (funcțiile noi)

- **Efemeride locale — precizie.** Față de JPL DE421/DE423: poziții aparente ale Soarelui și planetelor ≤ 3″ (Neptun ≤ 5″, Pluto ≤ 7″), Luna ≤ 1,5″; răsărit/apus Soare ≤ 6 s, Lună ≤ 25 s; faze ≤ 30 s. Față de pyephem 4.2.1 (test în `tests/`): răsărit/apus ≤ 0,5 s, faze ≤ 6 s, alt/az ≤ 0,003°. Orele sunt rotunjite la minut. În realitate răsăritul/apusul diferă cu minute (refracție reală, relief, altitudine — nemodelate); ΔT e incert cu ≈ ±1 s în 2027. Nu e potrivit pentru navigație. Calculele existente ale hărții/globului/cerului (terminator, Lună, planete în vedere) nu au fost înlocuite și nu au fost modificate; poziția sateliților rămâne dependentă de vârsta elementelor TLE.

## Teste

`node tests/fff-r8.test.mjs` (Playwright din `/opt/node-tools`, Chromium local, rețeaua blocată; `tests/_lib.mjs` are ajutoarele comune). Valorile de referință sunt în `tests/ref-c3a.json`: momentele de răsărit/apus/trecere (Soare, Lună; 5 locuri × 4 date), 56 de momente de fază și 54 de poziții alt/az, calculate independent cu **pyephem 4.2.1** (folosit doar offline pentru a genera numerele; nu face parte din aplicație). Fiecare test are pragul scris în cod; testul de accesibilitate (axe-core, `bypassCSP`) rulează și în dialoguri/panouri deschise, la 1280×800 și 360×740.

## Rulare locală / offline

Descărcați `index.html` și deschideți-l în browser. Poziția Soarelui, Lunii, planetelor, terminatorul, eclipsele și sateliții din snapshotul încorporat funcționează fără internet; actualizarea TLE și feedurile live necesită internet.

## Licență

Apache-2.0 — vezi fișierul LICENSE

## Audit

2026-10-10: verificat în browser că la încărcare și în repaus nu pleacă nicio cerere de rețea; cererile apar doar la acțiunile descrise mai sus. Pagina nu avea politică CSP; la 2026-10-11 a fost adăugată una, cu `connect-src`/`img-src` limitate la `https:` (nu la o listă fixă de gazde), fiindcă proxy-ul CORS, adresa GTFS-RT și imaginea BirdCast sunt introduse de utilizator și pot fi pe orice domeniu HTTPS. Corectate accesibilitatea (nume pentru comutatoare, zoom permis) fără modificări de funcționalitate.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Contact: alexio@trom.tf

## Rezumat

Terra este un vizualizator în timp real al Pământului într-un singur fișier: terminator zi/noapte, Lună, planete, sateliți (SGP4), eclipse, un glob 3D și un mod de planetariu al cerului, cu interfață RO/EN. Un instantaneu orbital este încorporat, deci funcționează offline. Fluxurile live opționale contactează CelesTrak, NOAA SWPC, USGS, Open-Meteo, adsb.fi/adsb.lol, SondeHub, RainViewer, Movebank și, dacă este configurat, un proxy CORS (corsproxy.io). Fără stocare locală. Licență Apache-2.0.

## SDP4 pentru spațiu adânc (2.2.0)

- Sateliții cu perioadă ≥ 225 min (geostaționari, GPS, Molniya, orbite de 12 h) se propagă acum cu **SDP4** (perturbații lunisolare + rezonanțe geosincronă și de 12 h), nu cu modelul kepleriano-J2 simplificat; modelul kepleriano-J2 rămâne doar ca rezervă dacă SDP4 raportează eroare.
- **Validare față de biblioteca Python `sgp4` 2.27 (WGS-72):** 6 080 de puncte de spațiu adânc din setul încorporat (608 sateliți × 10 momente, între −7 și +30 de zile), abatere maximă **2,7·10⁻⁸ km** (viteză 3,7·10⁻¹² km/s), acoperind rezonanțele irez 0/1/2; setul de verificare Vallado (33 de TLE, 225 de puncte deep): 2,4·10⁻⁹ km. Referința din `tests/sdp4-ref.json` (56 de sateliți, 455 de puncte deep) se regenerează cu `tests/gen-sdp4-ref.py`; `tests/sdp4.test.mjs`: 531/531.
- Limită: validarea e față de implementarea de referință SGP4/SDP4 pe TLE-uri, nu față de poziții măsurate; TLE-urile încorporate au epoci din iunie 2026, deci ≈ 4 luni vechime (vezi „Sursă de date (TLE)”).

## Istoric / Changelog

### 2.2.0 — 2026-10-27
- SDP4 pentru spațiu adânc, validat față de `sgp4` (Python).

- **2.0.0 — 2026-10-26:** măsurare de distanțe pe elipsoidul WGS-84 (Vincenty) cu elevația Soarelui la momentul ales.
- **1.7.8 — 2026-10-22:** Text și ținte: minimum 12 px în cardurile de selecție (valori de telemetrie, etichete), contorul turului, indiciile de tastatură și notele din subsol; legăturile din consola de efemeride (↗ 📡 👁) au cel puțin 24 px (44 px pe pointer grosier). Re-audit la 360 și 1366 px: nicio țintă sub 24 px și niciun text sub 12 px.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: ținte tactile și text minim; ținte tactile/text corectate.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterații, protecție anti-clickjacking

### 1.7.5 — 2026-10-22
- Mobil: textul are cel puțin 12 px, iar butoanele și câmpurile au ținte tactile mai mari pe ecrane înguste.
- Accesibilitate: caseta de lipire TLE, câmpurile fluxurilor live (GTFS-RT, Movebank, BirdCast, proxy CORS) și câmpurile latitudine/longitudine au acum nume anunțate de cititoarele de ecran (8 limbi).
- Pe ecrane înguste, butonul flotant „Buy Me a Coffee” este ascuns cât timp panoul de comenzi e deschis, deci nu mai acoperă textul panoului.

- 1.7.4 — 2026-10-22: **remediere**: numele planetelor, intrarea Hubble, etichetele „Salt rapid” și „Moment exact (local)” și eticheta cardului OZN urmează acum limba interfeței; listele de planete, obiecte notabile și puncte Lagrange se reconstruiesc la schimbarea limbii.
### 22 octombrie 2026 (v1.7.3)
- Reparat widgetul zi/noapte („Ora pe corp”): rândul Pământ nu mai afișează „unghi față de Soare NaN°” și un număr absurd de minute până la amiază/miez de noapte (lipsea ziua solară a Pământului din tabelul de perioade, iar unghiul față de Soare era calculat pentru Pământ față de el însuși).
- Interfață: paragrafele din ghid, secțiunea „Încarcă TLE propriu”, etichetele de maree, legendele cazurilor („relatări”, „din 1981”), legenda categoriilor de sateliți, butoanele „Înainte/Înapoi” și titlul/descrierea paginii urmează acum limba interfeței în toate cele 8 limbi.

### 21 octombrie 2026 (v1.7.2)
- Cardul și pasul de tur Valea Plopului au fost reformulate și atribuite: „potrivit relatărilor … prezentat în sursele citate drept primul caz atestat și expertizat … neverificat independent; cazul rămâne disputat” (nu mai este afirmat ca fapt); data este „septembrie 1972”, localitatea „Poșești”, măsurătoarea atribuită lui Justin Capră „potrivit relatărilor”. Legenda turului este acum tradusă în fr/it/es/pt/de/hu (înainte cădea pe engleză). Textul Valea Plopului este aliniat cu ValeaPlopului1972; test `tests/vp-case.test.mjs`.

### 19 octombrie 2026 (v1.6.0)
- Nou: „↗ Bolta” în modul Cer (de la sol): același moment și aceeași Locație în planetariul offline Bolta; fără t= când ora e „acum”, ascuns în afara 1900–2100.
- Confidențialitate: o Locație luată din GPS se rotunjește la ~1 km în linkurile spre ORARIUM și Bolta.
- „← înapoi” pentru sursele ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons.
- Butonul „← înapoi” nu mai e acoperit de widgetul Buy Me a Coffee (stânga-jos): stă deasupra lui.
- Avertisment discret „Precizie scăzută după 2100: ΔT extrapolat, Pluto indisponibil.” (ro/en, hu/de prin en) doar când data simulată sau din `t=` depășește 2100.

### 18 octombrie 2026 (v1.5.0)
- Nou: parametrul `ufo=<caz>` (ex. `#v=2d&ufo=valea-plopului`) centrează harta 2D pe cazul din lista OZN și deschide cardul, fără a schimba „Locația mea”; valorile necunoscute sunt ignorate. `from=valeaplopului` afișează butonul „← înapoi” către ValeaPlopului1972. Textul cazului nu a fost modificat.

### 18 octombrie 2026 (v1.4.0)
- Nou: toate cele 45 de corpuri din ORARIUM, cu 15 corpuri adăugate (Phobos, Deimos, Hyperion, Charon, Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) ca observatoare și ținte; panoul ORARIUM listează toate corpurile, cu linkuri în ambele sensuri.

### 18 octombrie 2026 (v1.3.0)
- Nou: legătura cu ORARIUM (panou „Ora pe alte lumi”, banner în modul Cer, linkuri în tururi, link combinat „🔗 + ORARIUM”).

### 18 octombrie 2026 (v1.2.0)
- Nou: link unic (fragment URL) pentru mod, observator, moment și locație, plus butonul „🔗 Link unic”; legătură cu ORARIUM.

### 14 octombrie 2026 (v1.1.0)
- Nou: „Efemeride locale” (linie-rezumat în panou + fereastră modală: Soare, Lună, faze, planete, crepuscule, fus orar editabil, precizie declarată); ciclu de limbi RO/EN/HU/DE pentru funcțiile noi; kitul `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 de verificări, inclusiv axe în tema luminoasă și cea întunecată, la 1280×800 și 360×740, cu fereastra deschisă). Comparație înainte/după la 1280×800: diferențe sub 0,05 % din pixeli (zgomot de animație/WebGL), captura de ecran nu s-a schimbat; noua secțiune e în panoul de comenzi.

### 12 octombrie 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiunea și data ultimei actualizări sunt afișate în aplicație

### 11 octombrie 2026
- Reparat (defect vechi de structură HTML): un `</div>` în plus închidea prematur panoul de comenzi, deci nouă secțiuni (Faza Lunii, Planete, Locația mea, Mediu de suprafață, Maree etc.) ieșeau din panou și nu puteau fi atinse; acum toate cele 19 secțiuni sunt în panou, iar controlul timpului are titlul „Timp — trecut / viitor”.
- „Locația mea”: virgula zecimală este acceptată (`44,43`), iar coordonatele în afara intervalului dau un mesaj de eroare în loc să fie tăiate în tăcere.
- Buton „⟳ Rotește harta” în antet (doar în 2D, pe ecran îngust în portret) pentru a comuta rapid între harta verticală și cea orizontală; etichetele rămân citibile în orientarea orizontală.
- Scurtături de tastatură (1/2/3, Spațiu, N), cu traducere EN în fereastra „Despre”.
- Etichetele din harta 2D (stații, planete, puncte Lagrange, sonde, Soare, Lună, obiecte notabile) nu se mai suprapun: se mută pe verticală sau se omit.
- CSP: `script-src` pe hash SHA-256 pentru cele două scripturi, fără `'unsafe-inline'` (conexiunile rămân `https:`).
- Pe telefoane în portret harta 2D pornește acum în modul „Hartă verticală” (umple ecranul, etichete mai ușor de citit); bara de sus are fundal semitransparent.
- Panoul „Sursă de date (TLE)” avertizează când elementele orbitale încorporate sunt vechi (>7 zile; la 11.10.2026 snapshotul are ~107 zile, epocă mediană 2026-06-26): pozițiile sateliților sunt aproximative până la „Actualizează (online)”.
- Conținutul este încadrat în `<main>` (axe: 0 încălcări); adăugat CSP (`default-src 'none'`, fără scripturi externe, doar `https:` pentru conexiuni).
- Nerezolvat: dimensiunea de 2,1 MB (texturi JPEG + date Natural Earth încorporate); recomprimarea imaginilor ar câștiga doar ~5% cu pierdere vizibilă.
