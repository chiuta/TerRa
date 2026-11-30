# Terra — Zemlja u stvarnom vremenu

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno za kartu, Sunce, Mjesec, planete i ugrađenu snimku satelita; ažuriranje TLE-a i izravni izvori zahtijevaju internet (zadnji preuzeti skup TLE-a može se ponovno učitati izvan mreže na https/localhostu)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Karta i globus Zemlje s terminatorom dana i noći, Mjesecom, planetima, satelitima i načinom „Nebo“ (planetarij), u jednoj jedinoj HTML datoteci.

**Uživo:** https://chiuta.github.io/TerRa/

![Snimka zaslona](screenshot.en.png)

## Što je to

Terra · u stvarnom vremenu (naslov stranice: „Zemlja u stvarnom vremenu — Terminator · Mjesec · Sateliti“) u pregledniku izračunava položaj Sunca, Mjeseca, planeta i satelita te ih prikazuje na 2D karti, na 3D globusu ili u prikazu planetarija („Nebo“). Snimka orbitalnih podataka ugrađena je u datoteku pa radi i bez interneta; izravni izvori nisu obvezni.

## Značajke

- **Mjerenje na elipsoidu (2.0.0):** gumb „📏 Izmjeri udaljenost (2D karta)“ u ploči vremena. Dodirnite dvije točke na 2D karti da biste dobili geodetsku udaljenost na elipsoidu WGS-84 (Vincentyjeva formula, provjerena na referentnom slučaju Flinders Peak–Buninyong = 54 972,271 m), sfernu udaljenost, razliku, početni i završni azimut te visinu Sunca u svakoj točki za odabrani trenutak (dan / građanski, nautički, astronomski sumrak / noć). Za gotovo antipodne točke metoda ne konvergira i prikazuje se samo sferna udaljenost. Napomena: izračunato na elipsoidu, ne na geoidu EGM (aplikacija nema model geoida).
- **Dan/noć za odabrani datum:** već je dostupno (polje „Točan trenutak“); verzija 2.0.0 dodaje visinu Sunca u izmjerenim točkama. **Kontinentalni pomak nije uključen:** aplikacija nema paleogeografskih podataka i nikakvi se ne izmišljaju.
- Načini: **2D**, **3D** i **Nebo**, uz vođene ture: „▶ Vođena tura“, „🌓 Terminatori“, „🌒 Pomrčine“ i „🛸 Slučajevi NLO-a/UAP-a“.
- Terminator dana i noći izračunat u stvarnom vremenu, svjetla gradova na noćnoj strani, subsolarna točka, sublunarna točka i mjesečeva mijena.
- Upravljanje vremenom: pauza/reprodukcija, brzine (1×, 60×, 600×, 3600×, 1 dan/s), brzi skokovi (−7 d … +7 d, ±1 h) i „Točan trenutak (lokalni)“; „⦿ Natrag na sada (uživo)“.
- Sateliti propagirani pomoću SGP4 (niske orbite) i SDP4 (duboki svemir: geostacionarni, GPS, Molnija; zamjenski model Kepler-J2 u slučaju pogreške); kategorije: svemirske postaje, vidljivi golim okom, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, znanstveni, meteorološki, promatranje Zemlje, geostacionarni; učitavanje vlastitog TLE-a (tekst ili datoteka).
- Planeti i Pluton/Haron kao subplanetarne točke; značajni objekti (ISS, Tiangong, Hubble), Lagrangeove točke i sonde (JWST, Gaia, Euclid, SOHO, DSCOVR); popis prijavljenih NLO-a (dokumentira izvještaje, ne tvrdi izvanzemaljsko podrijetlo).
- Slojevi: granice, teritorijalne vode, detaljna obala, rijeke i jezera (Natural Earth), gradovi / glavni gradovi, mreža geografske širine/dužine, proceduralni fraktalni reljef, okomita karta za mobitele.
- Način „Nebo“: Mliječna staza, Messierovi objekti, zviježđa, meteorski rojevi, ekliptika, promatrač na tlu ili na drugim tijelima; „Usmjeri prema nebu (AR)“ pomoću kompasa/žiroskopa telefona.
- Vidljivi prelasci ISS-a u 48 h, s upozorenjem (vibracija + obavijest); površinski okoliš i ravnotežne plime za odabranu lokaciju.
- Neobvezni izravni izvori: zrakoplovi (ADS-B), meteorološki radiosondažni baloni, meteorološki radar, svemirsko vrijeme NOAA-e (Kp, solarni vjetar, rendgensko zračenje, auroralni oval), potresi USGS-a (24 h), Movebank, izvor GTFS-RT preko proxyja.
- Na telefonu u portretnom položaju: gumb „⟳ Zakreni kartu“ (okomita / vodoravna karta).
- Sučelje na 8 jezika: RO, EN, FR, IT, ES, PT, DE, HU (odabir jezika).
- Tipkovnički prečaci: `1` / `2` / `3` (2D / 3D / Nebo), `Space` (pauza / nastavak), `N` (natrag na „sada“), `[` i `]` (3D perspektiva), `Esc`; neaktivni su dok upisujete u polje. Opisani su i u prozoru „O aplikaciji“.

## Sva tijela ORARIUM-a (1.4.0)

TerRa sada ima kao promatrača i cilj svako od 45 tijela iz [ORARIUM-a](https://chiuta.github.io/orarium/): Sunce, planete, Mjesec, satelite (uključujući Fobos, Deimos, Hiperion i Haron, dodane sada), patuljaste planete i asteroide (Ceres, Vesta, Palada, Higija, Psiha, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) i komet 67P. Aerostat na Veneri na 50 km nije zasebno tijelo: povezan je s Venere.

- Orbite asteroida i patuljastih planeta koriste stvarne elemente JPL SBDB-a; Ceres, Eros i Eris slažu se s JPL Horizonsom (≤ 0,007 AU). Za Bennu je trenutak perihela prilagođen JPL-ovoj efemeridi od 2026-10-18 (elementi JPL-a imaju epohu 2010.). Novi sateliti koriste isti pojednostavljeni kružni model kao i ostali.
- Ploča „🕰 Vrijeme na drugim svjetovima“ navodi svih 45 tijela, s kutom od Sunca i „⚠ konjunkcija“, te s tri poveznice po retku: ↗ kartica u ORARIUM-u, 📡 prozor prijenosa s vaše lokacije, 👁 nebo s tog tijela, u TerRi.
- Obrnuto, ORARIUM ima „↗ TerRa“ za svih 44 tijela (uključujući svaki kraj komunikacijskog para).
- Lokalno vrijeme (nulti meridijan) prikazuje se samo za Mjesec i planete; za satelite i asteroide pogledajte vrijeme u ORARIUM-u.

## Veza s ORARIUM-om (1.3.0)

TerRa i [ORARIUM](https://chiuta.github.io/orarium/) (vrijeme na svim svjetovima) povezani su u oba smjera jedinstvenim poveznicama, bez mreže i bez poslužitelja:

- **Ploča „🕰 Vrijeme na drugim svjetovima“**: lokalno vrijeme (nulti meridijan) na Mjesecu i planetima u trenutku na vremenskoj traci, sljedeće podne i sljedeća ponoć, kut od Sunca i signal „⚠ solarna konjunkcija“. ↗ otvara tijelo u ORARIUM-u; 📡 otvara prozor prijenosa iz „Moje lokacije“.
- **Način „Nebo“ s drugog tijela**: ispod odabira promatrača prikazuje se lokalno vrijeme na tijelu (za mjesečeve satelite: solarno vrijeme na Mjesecu), s poveznicama na karticu tijela i na prozor prijenosa s vaše lokacije.
- Ture **„Terminatori“** i **„Pomrčine“**: na svakoj postaji poveznica „↗ Vrijeme na tijelu / na Mjesecu u ORARIUM-u“.
- **„🔗 + ORARIUM“**: kopira dvije jedinstvene poveznice (prikaz u TerRi + odgovarajuće vrijeme/prijenos u ORARIUM-u).
- Izračuni u ploči koriste iste formule kao ORARIUM (orijentacije IAU-a, pojednostavljene keplerovske efemeride; točnost reda veličine minute) i daju identične rezultate.

## Jedinstvena poveznica (1.2.0)

Gumb **„🔗 Jedinstvena poveznica“** kopira točnu adresu trenutnog prikaza: način (2D / 3D / Nebo), promatrača u načinu Nebo (s Marsa, s Ija…), trenutak (UTC) i lokaciju. Pri otvaranju poveznica vraća prikaz, s vremenom fiksiranim (pauziranim) na trenutku iz poveznice. Format je fragment adrese, bez poslužitelja i bez mrežnih zahtjeva:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = promatrač u načinu „Nebo“ (npr. `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = ISO trenutak u UTC-u; `ll` = geografska širina,geografska dužina.
- Parametri koji nedostaju ili su nevažeći zanemaruju se. Koristi ih i [ORARIUM](https://chiuta.github.io/orarium/) za gumbe „Vidi u TerRi“.

## Nove značajke (1.1.0)

Odjeljak **„Lokalne efemeride“** u ploči (sažeti redak) i prozor **„Otvori lokalne efemeride“**, izračunati lokalno, bez mreže, pomoću `FFF.ephem`, za „Moju lokaciju“ i trenutak u upravljanju vremenom (uključujući simulirano vrijeme):

- **Sažetak** u ploči: izlazak/zalazak Sunca, mjesečeva mijena i njezina osvijetljenost.
- **Prozor:** Sunce (izlazak, prolaz, zalazak, trajanje dana, sumraci), Mjesec (mijena, osvijetljenost, starost, udaljenost, izlazak/zalazak, sljedeće mijene) i tablica sa Suncem, Mjesecom i planetima (ekliptička dužina s predznakom, visina/azimut, izlazak/zalazak, magnituda, elongacija).
- Vremenska zona za sate: zadano ona preglednika, može se uređivati (IANA naziv).
- Deklarirana točnost nalazi se u prozoru; vremena su zaokružena na minutu.
- Sučelje ima 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU), a biraju se u odabiru jezika. Prijevodi fr/it/es/pt/de/hu **automatski su i nisu provjereni od izvornih govornika**.
- Dok je prozor otvoren, tipkovnički prečaci aplikacije (`1`/`2`/`3`/`Space`/`N`) neaktivni su; `Esc` zatvara prozor.

## Korisnički vodič

1. Otvorite stranicu; na gornjoj traci odaberite **2D**, **3D** ili **Nebo**.
2. Postavite lokaciju u ploči „Moja lokacija“ (gumb „📍 Otkrij“ ili ručne koordinate) za prelaske ISS-a, plime i pogled s tla.
3. Otvorite ☰ za „Slojeve“ i ostale ploče; označite što želite vidjeti.
4. Upravljajte vremenom s donje trake (pauza, brzina, skokovi, „Točan trenutak“); „⦿ Natrag na sada (uživo)“ vraća trenutno vrijeme.
5. Povlačenjem zakrećite/pomičite, kotačićem ili štipanjem zumirajte; dodirnite satelit ili oznaku za pojedinosti i orbitalnu stazu. U 3D načinu tipke `[` i `]` kružno mijenjaju perspektive prikaza.
6. Za aktualne podatke: „⟲ Ažuriraj (online)“ u ploči satelita; „↺ Natrag na snimku izvan mreže“ vraća ugrađene podatke.
7. Izravni izvori: pritisnite gumbe „Preuzmi …“ u odgovarajućim pločama (zadano su isključeni).
8. Promijenite jezik gumbom „EN“/„RO“.

## Izvor TLE-a i starost podataka (2.1.0)

- **Izvor.** Elementi satelita javni su TLE-ovi s CelesTraka (podaci 18. svemirske obrambene eskadrile). Ugrađena snimka sadrži 1 527 objekata iz grupa CelesTraka `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) i `geo` (573), plus ISS, Tiangong i Hubble kao „značajne“ objekte. „⟲ Ažuriraj (online)“ preuzima grupu koju odaberete s `celestrak.org` (zamjenski: zrcalo na `raw.githubusercontent.com`).
- **Starost ugrađene snimke.** Epohe između **2026-06-06 i 2026-07-01**, medijan **2026-06-28** (izračunato iz podataka u datoteci; točan datum preuzimanja nije zabilježen pa je snimka nastala 2026-07-01 ili kasnije). Na dan 2026-10-27 medijan je star ≈ 120 dana. Položaji satelita približni su za tako stare elemente; aplikacija upozorava kada su stariji od 7 dana.
- **U aplikaciji.** Ploča „Izvor podataka (TLE)“ sada prikazuje izvor i raspon/medijan epoha (za preuzeti skup: vrijeme preuzimanja i grupu; za lokalnu kopiju: kada je preuzeta).
- **Kopija izvan mreže (novo).** Nakon uspješnog ažuriranja zadnji preuzeti skup čuva se u ovom pregledniku (Cache Storage; ne u `localStorage`, ne u sigurnosnim kopijama `.fff.json`). Gumb „💾 Zadnji preuzeti podaci (lokalna kopija)“ ponovno ga učitava bez interneta, a „Izbriši lokalnu kopiju“ uklanja ga. Radi samo na https-u ili localhostu (ne iz `file://`); skupovi veći od 6 MB ne spremaju se. Snimka ostaje zadani izvor.
- **Ispravak.** Pretvorba epohe TLE-a u julijanski datum bila je 1–2 dana prerana, pa je SGP4 propagirao 1–2 dana predugo i sateliti su se crtali na pogrešnim položajima. Nakon ispravka 72 satelita u niskoj orbiti iz snimke podudaraju se s referentnom bibliotekom `sgp4` (Python) na 0,001 km pri +0, +6 h i +24 h; `tests/tle-cache.test.mjs` provjerava ISS. Nije provjereno: objekti dubokog svemira (period > 225 min, uključujući geostacionarne), koji koriste pojednostavljeni model Kepler-J2.

## Privatnost i mreža

- Aplikacija ne koristi kolačiće i nema analitiku. Jedino što se čuva u pregledniku jest odabrani jezik sučelja (`localStorage`, ključ `terra.lang`); ostalo radi lokalno i ništa se drugo ne pohranjuje. U verziji 2.1.0, nakon uspješnog ažuriranja, zadnji preuzeti skup TLE-a čuva se i u Cache Storageu (javni podaci, nikad se nikamo ne šalju; mogu se izbrisati iz ploče).
- Bez vaših radnji aplikacija ne šalje nikakve mrežne zahtjeve. Kada uključite online značajke, preglednik se izravno povezuje s:
  - `celestrak.org` (TLE-ovi satelita) i, kao zamjena, `raw.githubusercontent.com` (zrcalo CelesTraka);
  - `services.swpc.noaa.gov` (svemirsko vrijeme, auroralni oval) i `earthquake.usgs.gov` (potresi);
  - `api.open-meteo.com` (trenutno vrijeme na odabranoj lokaciji);
  - `opendata.adsb.fi` i `api.adsb.lol` (zrakoplovi oko vaše lokacije, koordinate se šalju u zahtjevu);
  - `api.v2.sondehub.org` (radiosondažni baloni), `api.rainviewer.com` i `tilecache.rainviewer.com` (meteorološki radar), `www.movebank.org` (podaci o životinjama, javne studije);
  - `corsproxy.io`, samo ako unesete/koristite CORS proxy za izvore koji ne dopuštaju izravan pristup; proxy vidi taj zahtjev (aplikacija izričito upozorava).
- Geolokacija („📍 Otkrij“) traži se samo pritiskom; obavijesti za upozorenje o ISS-u samo ako uključite upozorenje.

- 1.1.0: lokalne efemeride ne šalju mrežne zahtjeve i ništa ne pohranjuju; koriste već postavljenu „Moju lokaciju“ (geolokacija „📍 Otkrij“ ostaje na zahtjev, kao prije). Komplet `fff-kit` (`core`, `label`, `bundle`, `ephem`) dodaje gumb transparentnosti; pri pokretanju ništa ne upisuje u `localStorage`. Gore navedeni online izvori nisu se promijenili.
## Napomena o slučajevima NLO-a/UAP-a

Popis slučajeva dokumentira izvještaje i ne tvrdi izvanzemaljsko podrijetlo. Tvrdnje pripisane stvarnim osobama (svjedocima, istražiteljima, istraživačima) preuzete su iz citirane literature i **nisu neovisno provjerene**; napomena se pojavljuje i na stranici (ploča „Prijavljeni NLO-i“ i odjeljak „O aplikaciji“, RO/EN). Popis trenutno sadrži 94 slučaja (tekst na stranici kaže „više od 70“, što ostaje istinito).

## Ograničenja (nove značajke)

- **Lokalne efemeride — točnost.** U usporedbi s JPL DE421/DE423: prividni položaji Sunca i planeta ≤ 3″ (Neptun ≤ 5″, Pluton ≤ 7″), Mjesec ≤ 1,5″; izlazak/zalazak Sunca ≤ 6 s, Mjeseca ≤ 25 s; mijene ≤ 30 s. U usporedbi s pyephem 4.2.1 (test u `tests/`): izlazak/zalazak ≤ 0,5 s, mijene ≤ 6 s, visina/azimut ≤ 0,003°. Vremena su zaokružena na minutu. U stvarnosti se izlasci/zalasci Sunca razlikuju za minute (stvarna refrakcija, teren, nadmorska visina — nisu modelirani); ΔT je nesigurna za ≈ ±1 s u 2027. Nije prikladno za navigaciju. Postojeći izračuni karte/globusa/neba (terminator, Mjesec, planeti u vidnom polju) nisu zamijenjeni niti izmijenjeni; položaj satelita i dalje ovisi o starosti elemenata TLE-a.

## Testovi

`node tests/fff-r8.test.mjs` (Playwright iz `/opt/node-tools`, lokalni Chromium, mreža blokirana; `tests/_lib.mjs` sadrži zajedničke pomoćne funkcije). Referentne vrijednosti nalaze se u `tests/ref-c3a.json`: trenuci izlaska/zalaska/prolaza (Sunce, Mjesec; 5 mjesta × 4 datuma), 56 trenutaka mijena i 54 položaja visina/azimut, izračunati neovisno pomoću **pyephem 4.2.1** (koristi se samo izvan mreže za generiranje brojeva; nije dio aplikacije). Svaki test ima svoj prag zapisan u kodu; test pristupačnosti (axe-core, `bypassCSP`) izvodi se i u otvorenim dijalozima/pločama, pri 1280×800 i 360×740.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Položaj Sunca, Mjeseca, planeta, terminatora, pomrčina i satelita u ugrađenoj snimci radi bez interneta; ažuriranje TLE-a i izravni izvori zahtijevaju internet.

## Licenca

MIT — vidi datoteku LICENSE

## Revizija

2026-10-10: u pregledniku je provjereno da pri učitavanju i u mirovanju ne izlazi nijedan mrežni zahtjev; zahtjevi se pojavljuju samo pri gore opisanim radnjama. Stranica nije imala CSP politiku; 2026-10-11 dodana je, s `connect-src`/`img-src` ograničenima na `https:` (a ne na fiksni popis hostova), jer CORS proxy, adresu GTFS-RT-a i sliku BirdCasta unosi korisnik i mogu biti na bilo kojoj HTTPS domeni. Pristupačnost je ispravljena (nazivi za prekidače, dopušteno zumiranje) bez funkcionalnih promjena.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## SDP4 za duboki svemir (2.2.0)

- Sateliti s periodom ≥ 225 min (geostacionarni, GPS, Molnija, 12-satne orbite) sada se propagiraju pomoću **SDP4** (lunisolarne perturbacije + geosinkrone i 12-satne rezonancije) umjesto pojednostavljenog modela Kepler-J2; model Kepler-J2 ostaje samo kao zamjena ako SDP4 prijavi pogrešku.
- **Validirano naspram Python biblioteke `sgp4` 2.27 (WGS-72):** 6 080 točaka dubokog svemira iz ugrađenog skupa (608 satelita × 10 epoha, od −7 do +30 dana), najveće odstupanje **2,7·10⁻⁸ km** (brzina 3,7·10⁻¹² km/s), uključujući slučajeve rezonancije irez 0/1/2; Vallado skup za provjeru (33 TLE-a, 225 točaka dubokog svemira): 2,4·10⁻⁹ km. Referenca u `tests/sdp4-ref.json` (56 satelita, 455 točaka dubokog svemira) ponovno se generira pomoću `tests/gen-sdp4-ref.py`; `tests/sdp4.test.mjs`: 531/531.
- Ograničenje: validacija je naspram referentne implementacije SGP4/SDP4 na TLE-ovima, a ne naspram izmjerenih položaja; ugrađeni TLE-ovi imaju epohe iz lipnja 2026., dakle stari su oko 4 mjeseca (vidi „Izvor podataka (TLE)“).

## Povijest / Popis promjena

### 2.2.0 — 2026-10-27
- SDP4 za duboki svemir, validirano naspram `sgp4` (Python).

- **2.0.0 — 2026-10-26:** mjerenje udaljenosti na elipsoidu WGS-84 (Vincenty) s visinom Sunca u odabranom trenutku.
- **1.7.8 — 2026-10-22:** Tekst i ciljevi: najmanje 12 px u karticama odabira (vrijednosti telemetrije, oznake), brojaču ture, tipkovničkim naputcima i bilješkama u podnožju; poveznice konzole efemerida (↗ 📡 👁) imaju najmanje 24 px (44 px na grubim pokazivačima). Ponovna revizija pri 360 i 1366 px: nijedan cilj ispod 24 px i nijedan tekst ispod 12 px.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta; ciljevi dodira i veličina teksta ispravljeni.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga

### 1.7.5 — 2026-10-22
- Mobilni uređaji: tekst je najmanje 12 px, a gumbi i polja imaju veće ciljeve dodira na uskim zaslonima.
- Pristupačnost: okvir za lijepljenje TLE-a, polja izravnih izvora (GTFS-RT, Movebank, BirdCast, CORS proxy) i polja geografske širine/dužine sada imaju nazive koje čitači zaslona najavljuju (8 jezika).
- Na uskim zaslonima plutajući gumb „Buy Me a Coffee“ skriven je dok je ploča upravljanja otvorena, pa više ne prekriva tekst ploče.

- 1.7.4 — 2026-10-22: **ispravak**: nazivi planeta, stavka Hubble, oznake „Brzi skok“ i „Točan trenutak (lokalni)“ te oznaka kartice NLO-a sada slijede jezik sučelja; popisi planeta, značajnih objekata i Lagrangeovih točaka ponovno se grade pri promjeni jezika.
### 22. listopada 2026. (v1.7.3)
- Ispravljen widget dan/noć („Vrijeme na tijelu“): redak Zemlje više ne prikazuje „kut od Sunca NaN°“ niti apsurdan broj minuta do podneva/ponoći (solarni dan Zemlje nedostajao je u tablici perioda, a kut prema Suncu izračunavao se za Zemlju naspram same Zemlje).
- Sučelje: odlomci vodiča, odjeljak „Učitaj vlastiti TLE“, oznake plime, opisi slučajeva („izvještaji“, „od 1981.“), legenda kategorija satelita, gumbi „Naprijed/Natrag“ te naslov/opis stranice sada slijede jezik sučelja na svih 8 jezika.

### 21. listopada 2026. (v1.7.2)
- Kartica i korak ture Valea Plopului preformulirani su i pripisani izvorima: „prema izvještajima … u citiranim izvorima predstavljen kao prvi posvjedočeni i stručno ocijenjeni slučaj … nije neovisno provjeren; slučaj ostaje spor“ (više se ne navodi kao činjenica); datum je „rujan 1972.“, mjesto „Poșești“, mjerenje se pripisuje Justinu Capră „prema izvještajima“. Opis ture sada je preveden na fr/it/es/pt/de/hu (prije je padao na engleski). Tekst o Valei Plopului usklađen je s ValeaPlopului1972; test `tests/vp-case.test.mjs`.

### 19. listopada 2026. (v1.6.0)
- Novo: „↗ Bolta“ u načinu Nebo (s tla): isti trenutak i ista lokacija u planetariju Bolta izvan mreže; bez t= kada je vrijeme „sada“, skriveno izvan 1900–2100.
- Privatnost: lokacija preuzeta s GPS-a zaokružuje se na ~1 km u poveznicama na ORARIUM i Boltu.
- „← natrag“ za izvore ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons.
- Gumb „← natrag“ više ne prekriva widget Buy Me a Coffee (dolje lijevo): nalazi se iznad njega.
- Diskretno upozorenje „Smanjena točnost nakon 2100.: ΔT ekstrapolirano, Pluton nedostupan.“ (ro/en, hu/de preko en) samo kada simulirani datum ili datum iz `t=` premaši 2100.

### 18. listopada 2026. (v1.5.0)
- Novo: parametar `ufo=<case>` (npr. `#v=2d&ufo=valea-plopului`) centrira 2D kartu na slučaj s popisa NLO-a i otvara karticu, bez promjene „Moje lokacije“; nepoznate vrijednosti zanemaruju se. `from=valeaplopului` prikazuje gumb „← natrag“ prema ValeaPlopului1972. Tekst slučaja nije mijenjan.

### 18. listopada 2026. (v1.4.0)
- Novo: svih 45 tijela ORARIUM-a, s 15 dodanih tijela (Fobos, Deimos, Hiperion, Haron, Ceres, Vesta, Palada, Higija, Psiha, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) kao promatračima i ciljevima; ploča ORARIUM navodi sva tijela, s poveznicama u oba smjera.

### 18. listopada 2026. (v1.3.0)
- Novo: veza s ORARIUM-om (ploča „Vrijeme na drugim svjetovima“, natpis u načinu Nebo, poveznice u turama, kombinirana poveznica „🔗 + ORARIUM“).

### 18. listopada 2026. (v1.2.0)
- Novo: jedinstvena poveznica (fragment URL-a) za način, promatrača, trenutak i lokaciju, plus gumb „🔗 Jedinstvena poveznica“; veza s ORARIUM-om.

### 14. listopada 2026. (v1.1.0)
- Novo: „Lokalne efemeride“ (sažeti redak u ploči + modalni prozor: Sunce, Mjesec, mijene, planeti, sumraci, uređiva vremenska zona, deklarirana točnost); ciklus jezika RO/EN/HU/DE za nove značajke; komplet `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 provjera, uključujući axe u svijetloj i tamnoj temi, pri 1280×800 i 360×740, s otvorenim prozorom). Usporedba prije/poslije pri 1280×800: razlike ispod 0,05 % piksela (šum animacije/WebGL-a), snimka zaslona nije se promijenila; novi odjeljak nalazi se u ploči upravljanja.

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026.
- Ispravljeno (dugogodišnja greška strukture HTML-a): višak `</div>` prerano je zatvarao ploču upravljanja, pa je devet odjeljaka (mjesečeva mijena, Planeti, Moja lokacija, Površinski okoliš, Plime itd.) ispalo iz ploče i nije ih se moglo dodirnuti; sada je svih 19 odjeljaka u ploči, a upravljanje vremenom ima naslov „Vrijeme — prošlost / budućnost“.
- „Moja lokacija“: prihvaća se decimalni zarez (`44,43`), a koordinate izvan raspona daju poruku o pogrešci umjesto da se tiho obrežu.
- Gumb „⟳ Zakreni kartu“ u zaglavlju (samo 2D, na uskom zaslonu u portretnom položaju) za brzo prebacivanje između okomite i vodoravne karte; oznake ostaju čitljive u vodoravnoj orijentaciji.
- Tipkovnički prečaci (1/2/3, Space, N), s prijevodom EN u prozoru „O aplikaciji“.
- Oznake na 2D karti (postaje, planeti, Lagrangeove točke, sonde, Sunce, Mjesec, značajni objekti) više se ne preklapaju: pomiču se okomito ili izostavljaju.
- CSP: `script-src` po SHA-256 hashu za dvije skripte, bez `'unsafe-inline'` (veze ostaju `https:`).
- Na telefonima u portretnom položaju 2D karta sada počinje u načinu „Okomita karta“ (ispunjava zaslon, oznake se lakše čitaju); gornja traka ima poluprozirnu pozadinu.
- Ploča „Izvor podataka (TLE)“ upozorava kada su ugrađeni orbitalni elementi stari (>7 dana; na 11.10.2026. snimka je stara ~107 dana, medijan epohe 2026-06-26): položaji satelita približni su dok ne pritisnete „Ažuriraj (online)“.
- Sadržaj je omotan u `<main>` (axe: 0 povreda); dodan je CSP (`default-src 'none'`, bez vanjskih skripti, samo `https:` za veze).
- Neriješeno: veličina od 2,1 MB (JPEG teksture + ugrađeni podaci Natural Eartha); ponovna kompresija slika dobila bi samo ~5 % uz vidljiv gubitak.
