# Terra — Toka në kohë reale

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** i plotë për hartën, Diellin, Henën, planetët dhe fotografinë e ngulitur të satelitëve; përditësimi i TLE-ve dhe burimet e drejtpërdrejta kërkojnë internet (grupi i fundit i shkarkuar i TLE-ve mund të ringarkohet jashtë linje në https/localhost)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një hartë dhe një glob i Tokës me terminatorin ditë/natë, Henën, planetët, satelitët dhe një mënyrë "Qielli" (planetarium), në një skedar të vetëm HTML.

**Drejtpërdrejt:** https://chiuta.github.io/TerRa/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Terra · në kohë reale (titulli i faqes: "Toka në kohë reale — Terminatori · Hëna · Satelitët") llogarit në shfletues pozicionin e Diellit, të Henës, të planetëve dhe të satelitëve dhe i shfaq në një hartë 2D, në një glob 3D ose në pamjen e planetariumit ("Qielli"). Në skedar është e ngulitur një fotografi e të dhënave orbitale, kështu që funksionon edhe pa internet; burimet e drejtpërdrejta janë opsionale.

## Veçoritë

- **Matje mbi elipsoid (2.0.0):** butoni "📏 Mat distancën (harta 2D)" në panelin e kohës. Prek dy pika në hartën 2D për të marrë distancën gjeodezike mbi elipsoidin WGS-84 (formula e Vincenty-t, e kontrolluar me rastin e referencës Flinders Peak–Buninyong = 54,972.271 m), distancën sferike, ndryshimin, azimutin fillestar dhe përfundimtar, si dhe lartësinë e Diellit në secilën pikë për momentin e zgjedhur (ditë / muzg civil, nautik, astronomik / natë). Për pika pothuajse antipodale metoda nuk konvergjon dhe shfaqet vetëm distanca sferike. Shënim: llogaritur mbi elipsoid, jo mbi gjeoidin EGM (aplikacioni nuk ka model gjeoidi).
- **Dita/nata në një datë të zgjedhur:** e disponueshme tashmë (fusha "Momenti i saktë"); v2.0.0 shton lartësinë e Diellit në pikat e matura. **Zhvendosja e kontinenteve nuk përfshihet:** aplikacioni nuk ka të dhëna paleogjeografike dhe nuk shpiket asnjë.
- Mënyrat: **2D**, **3D** dhe **Qielli**, plus udhëtime të udhëhequra: "▶ Udhëtim i udhëhequr", "🌓 Terminatorët", "🌒 Eklipset" dhe "🛸 Raste UAP/UFO".
- Terminatori ditë/natë i llogaritur në kohë reale, dritat e qyteteve në anën e natës, pika nënsolare, pika nënhënore dhe faza e Henës.
- Kontrolli i kohës: pauzë/luaj, shpejtësi (1×, 60×, 600×, 3600×, 1 ditë/s), kërcime të shpejta (−7d … +7d, ±1h) dhe "Momenti i saktë (vendor)"; "⦿ Kthehu te tani (drejtpërdrejt)".
- Satelitë të propaguar me SGP4 (orbita të ulëta) dhe SDP4 (hapësira e thellë: gjeostacionarë, GPS, Molniya; zgjidhje rezervë Kepleriane-J2 në rast gabimi); kategoritë: stacione hapësinore, të dukshëm me sy të lirë, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, shkencorë, të motit, vëzhgim i Tokës, gjeostacionarë; ngarkim i TLE-ve tuaja (tekst ose skedar).
- Planetët dhe Plutoni/Charoni si pika nënplanetare; objekte të shquara (ISS, Tiangong, Hubble), pikat e Lagranzhit dhe sonda (JWST, Gaia, Euclid, SOHO, DSCOVR); një listë e UFO-ve të raportuara (dokumenton rrëfime, nuk pohon origjinë jashtëtokësore).
- Shtresat: kufijtë, ujërat territoriale, vija bregdetare e detajuar, lumenj dhe liqene (Natural Earth), qytete / kryeqytete, rrjeta gjerësi/gjatësi, reliev fraktal procedural, hartë vertikale për celular.
- Mënyra "Qielli": Rruga e Qumështit, objektet Messier, yjësitë, rrebeshet e meteorëve, ekliptika, një vëzhgues në tokë ose në trupa të tjerë; "Drejto nga qielli (AR)" me busullën/xhiroskopin e telefonit.
- Kalime të dukshme të ISS-it gjatë 48 orëve, me njoftim (dridhje + njoftim); mjedisi sipërfaqësor dhe baticat e ekuilibrit për vendndodhjen e zgjedhur.
- Burime të drejtpërdrejta opsionale: avionë (ADS-B), balona meteorologjikë radiosondë, radari meteorologjik, moti hapësinor i NOAA-s (Kp, era diellore, rrezet X, ovali i aurorës), tërmetet e USGS-së (24 orë), Movebank, një burim GTFS-RT përmes një ndërmjetësi (proxy).
- Në telefon në pozicion portret: një buton "⟳ Rrotullo hartën" (hartë vertikale / horizontale).
- Ndërfaqe në 8 gjuhë: RO, EN, FR, IT, ES, PT, DE, HU (zgjedhësi i gjuhës).
- Shkurtore të tastierës: `1` / `2` / `3` (2D / 3D / Qielli), `Space` (pauzë / vazhdim), `N` (kthim te "tani"), `[` dhe `]` (perspektiva 3D), `Esc`; joaktive ndërsa po shkruani në një fushë. Ato përshkruhen edhe në dritaren "Rreth".

## Të gjithë trupat e ORARIUM (1.4.0)

TerRa tani ka si vëzhgues dhe si objektiv secilin nga 45 trupat e [ORARIUM](https://chiuta.github.io/orarium/): Diellin, planetët, Henën, satelitët (përfshirë Phobosin, Deimosin, Hyperionin dhe Charonin, shtuar tani), planetët xhuxhë dhe asteroidët (Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) dhe kometën 67P. Aerostati i Venusit në 50 km nuk është trup më vete: lidhet nga Venusi.

- Orbitat e asteroidëve dhe të planetëve xhuxhë përdorin elemente të vërteta JPL SBDB; Ceres, Eros dhe Eris përputhen me JPL Horizons (≤ 0.007 AU). Për Bennun, momenti i perihelit është rregulluar sipas efemeridës JPL të 2026-10-18 (elementet JPL kanë epokën 2010). Satelitët e rinj përdorin të njëjtin model rrethor të thjeshtuar si të tjerët.
- Paneli "🕰 Koha në botë të tjera" liston të 45 trupat, me këndin nga Dielli dhe "⚠ konjuksion", dhe tri lidhje për çdo rresht: ↗ fleta në ORARIUM, 📡 dritarja e transmetimit nga vendndodhja juaj, 👁 qielli nga ai trup, në TerRa.
- Anasjelltas, ORARIUM ka "↗ TerRa" për të 44 trupat (përfshirë çdo skaj të një çifti komunikimi).
- Koha vendore (meridiani 0) shfaqet vetëm për Henën dhe planetët; për satelitët dhe asteroidët shihni orën në ORARIUM.

## Lidhja me ORARIUM (1.3.0)

TerRa dhe [ORARIUM](https://chiuta.github.io/orarium/) (koha në të gjitha botët) janë të lidhur në të dy drejtimet, përmes lidhjeve unike, pa rrjet dhe pa server:

- **Paneli "🕰 Koha në botë të tjera"**: koha vendore (meridiani 0) në Hënë dhe në planetë në momentin e shiritit të kohës, mesditën dhe mesnatën e radhës, këndi nga Dielli dhe sinjali "⚠ konjuksion diellor". ↗ hap trupin në ORARIUM; 📡 hap dritaren e transmetimit nga "Vendndodhja ime".
- **Mënyra "Qielli" nga një trup tjetër**: nën zgjedhësin e vëzhguesit shfaqet koha vendore në trup (për satelitët hënorë: koha diellore në Hënë), me lidhje te fleta e trupit dhe te dritarja e transmetimit nga vendndodhja juaj.
- Udhëtimet **"Terminatorët"** dhe **"Eklipset"**: në çdo ndalesë, një lidhje "↗ Koha në trup / në Hënë në ORARIUM".
- **"🔗 + ORARIUM"**: kopjon dy lidhje unike (pamja në TerRa + koha/transmetimi përkatës në ORARIUM).
- Llogaritjet në panel përdorin të njëjtat formula si ORARIUM (orientimet IAU, efemeridat Kepleriane të thjeshtuara; saktësia e rendit të minutave) dhe japin rezultate identike.

## Lidhja unike (1.2.0)

Butoni **"🔗 Lidhje unike"** kopjon adresën e saktë të pamjes aktuale: mënyrën (2D / 3D / Qielli), vëzhguesin në mënyrën Qielli (nga Marsi, nga Io…), momentin (UTC) dhe vendndodhjen. Kur hapet, lidhja rikthen pamjen, me kohën të fiksuar (në pauzë) në momentin e lidhjes. Formati është një fragment adrese, pa server dhe pa kërkesa rrjeti:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = vëzhguesi në "Qielli" (p.sh. `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = momenti ISO në UTC; `ll` = gjerësia,gjatësia.
- Parametrat që mungojnë ose janë të pavlefshëm shpërfillen. Përdoret edhe nga [ORARIUM](https://chiuta.github.io/orarium/) për butonat "Shiko në TerRa".

## Veçori të reja (1.1.0)

Seksioni **"Efemeridat vendore"** i panelit (rreshti përmbledhës) dhe dritarja **"Hap efemeridat vendore"**, të llogaritura lokalisht, pa rrjet, me `FFF.ephem`, për "Vendndodhjen time" dhe momentin në kontrollin e kohës (përfshirë kohën e simuluar):

- **Përmbledhje** në panel: lindja/perëndimi i Diellit, faza e Henës dhe ndriçimi i saj.
- **Dritarja:** Dielli (lindja, kalimi, perëndimi, gjatësia e ditës, muzgjet), Hëna (faza, ndriçimi, mosha, distanca, lindja/perëndimi, fazat e radhës) dhe një tabelë me Diellin, Henën dhe planetët (gjatësia ekliptike me shenjë, lartësia/azimuti, lindja/perëndimi, magnituda, elongacioni).
- Zona kohore për orët: ajo e shfletuesit si parazgjedhje, e redaktueshme (emër IANA).
- Saktësia e deklaruar është në dritare; kohët rrumbullakohen në minutë.
- Ndërfaqja ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU), të zgjedhura nga zgjedhësi i gjuhës. Përkthimet fr/it/es/pt/de/hu janë **automatike dhe të paverifikuara nga folës amtarë**.
- Ndërsa dritarja është e hapur, shkurtoret e tastierës së aplikacionit (`1`/`2`/`3`/`Space`/`N`) janë joaktive; `Esc` mbyll dritaren.

## Udhëzues përdorimi

1. Hapni faqen; zgjidhni **2D**, **3D** ose **Qielli** nga shiriti i sipërm.
2. Vendosni vendndodhjen në panelin "Vendndodhja ime" (butoni "📍 Zbulo" ose koordinata manuale) për kalimet e ISS-it, baticat dhe pamjen nga toka.
3. Hapni ☰ për "Shtresat" dhe panelet e tjera; shënoni çfarë dëshironi të shihni.
4. Kontrolloni kohën nga shiriti i poshtëm (pauzë, shpejtësi, kërcime, "Momenti i saktë"); "⦿ Kthehu te tani (drejtpërdrejt)" kthen te koha aktuale.
5. Tërhiqni për të rrotulluar/zhvendosur, rrotulloni ose bashkoni gishtat për të zmadhuar; prekni një satelit ose një shenjë për detaje dhe gjurmën orbitale. Në mënyrën 3D, tastet `[` dhe `]` ndërrojnë perspektivat e shikimit.
6. Për të dhëna aktuale: "⟲ Përditëso (online)" në panelin e satelitëve; "↺ Kthehu te fotografia jashtë linje" kthen te të dhënat e ngulitura.
7. Burimet e drejtpërdrejta: shtypni butonat "Merr …" në panelet përkatëse (janë të çaktivizuara si parazgjedhje).
8. Ndryshoni gjuhën me butonin "EN"/"RO".

## Burimi i TLE-ve dhe mosha e të dhënave (2.1.0)

- **Burimi.** Elementet e satelitëve janë TLE publike nga CelesTrak (të dhëna nga Skuadrilja e 18-të e Mbrojtjes Hapësinore). Fotografia e ngulitur përmban 1,527 objekte nga grupet CelesTrak `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) dhe `geo` (573), plus ISS, Tiangong dhe Hubble si objekte "të shquara". "⟲ Përditëso (online)" shkarkon grupin që zgjidhni nga `celestrak.org` (zgjidhje rezervë: një pasqyrë në `raw.githubusercontent.com`).
- **Mosha e fotografisë së ngulitur.** Epoka mes **2026-06-06 dhe 2026-07-01**, mediana **2026-06-28** (llogaritur nga të dhënat në skedar; data e saktë e shkarkimit nuk u regjistrua, pra fotografia u mor më 2026-07-01 ose më pas). Më 2026-10-27 mediana është ≈ 120 ditë e vjetër. Pozicionet e satelitëve janë të përafërta për elemente kaq të vjetra; aplikacioni paralajmëron kur janë më të vjetra se 7 ditë.
- **Në aplikacion.** Paneli "Burimi i të dhënave (TLE)" tani tregon burimin dhe intervalin/medianën e epokave (për një grup të shkarkuar: ora e shkarkimit dhe grupi; për një kopje lokale: kur është shkarkuar).
- **Kopje jashtë linje (e re).** Pas një përditësimi të suksesshëm, grupi i fundit i shkarkuar ruhet në këtë shfletues (Cache Storage; jo në `localStorage`, jo në kopjet rezervë `.fff.json`). Butoni "💾 Të dhënat e fundit të shkarkuara (kopje lokale)" e ringarkon pa internet dhe "Fshij kopjen lokale" e heq. Funksionon vetëm në https ose localhost (jo nga `file://`); grupet mbi 6 MB nuk ruhen. Fotografia mbetet burimi parazgjedhës.
- **Korrigjim.** Konvertimi i epokës TLE në datë julian ishte 1–2 ditë shumë herët, kështu që SGP4 propagonte 1–2 ditë më gjatë dhe satelitët vizatoheshin në pozicione të gabuara. Pas korrigjimit, 72 satelitë të orbitës së ulët nga fotografia përputhen me bibliotekën e referencës `sgp4` (Python) deri në 0.001 km në +0, +6 h dhe +24 h; `tests/tle-cache.test.mjs` kontrollon ISS-in. Të pakontrolluara: objektet e hapësirës së thellë (periudha > 225 min, përfshirë gjeostacionarët), që përdorin një model të thjeshtuar Keplerian-J2.

## Privatësia dhe rrjeti

- Aplikacioni nuk përdor cookies dhe nuk ka analitikë. E vetmja gjë që ruhet në shfletues është gjuha e zgjedhur e ndërfaqes (`localStorage`, çelësi `terra.lang`); pjesa tjetër ekzekutohet lokalisht dhe asgjë tjetër nuk ruhet. Në 2.1.0, pas një përditësimi të suksesshëm, grupi i fundit i shkarkuar i TLE-ve ruhet edhe në Cache Storage (të dhëna publike, asnjëherë të dërguara diku; të fshirshme nga paneli).
- Pa veprimet tuaja, aplikacioni nuk bën asnjë kërkesë rrjeti. Kur aktivizoni funksionet online, shfletuesi kontakton drejtpërdrejt:
  - `celestrak.org` (TLE-të e satelitëve) dhe, si zgjidhje rezervë, `raw.githubusercontent.com` (një pasqyrë e CelesTrak);
  - `services.swpc.noaa.gov` (moti hapësinor, ovali i aurorës) dhe `earthquake.usgs.gov` (tërmetet);
  - `api.open-meteo.com` (moti aktual në vendndodhjen e zgjedhur);
  - `opendata.adsb.fi` dhe `api.adsb.lol` (avionë rreth vendndodhjes suaj, koordinatat dërgohen në kërkesë);
  - `api.v2.sondehub.org` (balona radiosondë), `api.rainviewer.com` dhe `tilecache.rainviewer.com` (radari meteorologjik), `www.movebank.org` (të dhëna kafshësh, studime publike);
  - `corsproxy.io`, vetëm nëse futni/përdorni një ndërmjetës CORS për burime që nuk lejojnë qasje të drejtpërdrejtë; ndërmjetësi e sheh atë kërkesë (aplikacioni paralajmëron shprehimisht).
- Gjeolokalizimi ("📍 Zbulo") kërkohet vetëm kur shtypet; njoftimet për alarmin e ISS-it vetëm nëse e aktivizoni alarmin.

- 1.1.0: efemeridat vendore nuk bëjnë kërkesa rrjeti dhe nuk ruajnë asgjë; ato përdorin "Vendndodhjen time" të vendosur tashmë (gjeolokalizimi "📍 Zbulo" mbetet sipas kërkesës, si më parë). Paketa `fff-kit` (`core`, `label`, `bundle`, `ephem`) shton butonin e transparencës; në nisje nuk shkruan asgjë në `localStorage`. Burimet online të listuara më sipër nuk kanë ndryshuar.
## Shënim mbi rastet UFO/UAP

Lista e rasteve dokumenton rrëfime dhe nuk pohon origjinë jashtëtokësore. Pohimet që i atribuohen personave realë (dëshmitarë, hetues, studiues) riprodhohen nga literatura e cituar dhe **nuk janë verifikuar në mënyrë të pavarur**; shënimi shfaqet edhe në faqe (paneli "UFO të raportuara" dhe seksioni "Rreth", RO/EN). Lista aktualisht përmban 94 raste (teksti në faqe thotë "mbi 70", që mbetet i vërtetë).

## Kufizimet (veçoritë e reja)

- **Efemeridat vendore — saktësia.** Krahasuar me JPL DE421/DE423: pozicionet e dukshme të Diellit dhe planetëve ≤ 3″ (Neptuni ≤ 5″, Plutoni ≤ 7″), Hëna ≤ 1.5″; lindja/perëndimi i Diellit ≤ 6 s, i Henës ≤ 25 s; fazat ≤ 30 s. Krahasuar me pyephem 4.2.1 (test në `tests/`): lindja/perëndimi ≤ 0.5 s, fazat ≤ 6 s, alt/az ≤ 0.003°. Kohët rrumbullakohen në minutë. Në realitet lindja/perëndimi i Diellit ndryshojnë me minuta (refraksioni real, terreni, lartësia mbi nivelin e detit — nuk modelohen); ΔT është e pasigurt me ≈ ±1 s në 2027. Nuk është i përshtatshëm për lundrim. Llogaritjet ekzistuese të hartës/globit/qiellit (terminatori, Hëna, planetët në pamje) nuk u zëvendësuan dhe nuk u modifikuan; pozicioni i satelitëve mbetet i varur nga mosha e elementeve TLE.

## Testet

`node tests/fff-r8.test.mjs` (Playwright nga `/opt/node-tools`, Chromium lokal, rrjeti i bllokuar; `tests/_lib.mjs` ka ndihmësit e përbashkët). Vlerat e referencës janë në `tests/ref-c3a.json`: momentet e lindjes/perëndimit/kalimit (Dielli, Hëna; 5 vende × 4 data), 56 momente fazash dhe 54 pozicione alt/az, llogaritur në mënyrë të pavarur me **pyephem 4.2.1** (përdorur vetëm jashtë linje për të gjeneruar numrat; nuk është pjesë e aplikacionit). Çdo test ka pragun e vet të shkruar në kod; testi i aksesueshmërisë (axe-core, `bypassCSP`) ekzekutohet edhe në dialogët/panelet e hapura, në 1280×800 dhe 360×740.

## Ekzekutimi lokal / jashtë linje

Shkarkoni `index.html` dhe hapeni në shfletues. Pozicioni i Diellit, i Henës, i planetëve, i terminatorit, i eklipseve dhe i satelitëve në fotografinë e ngulitur funksionojnë pa internet; përditësimi i TLE-ve dhe burimet e drejtpërdrejta kërkojnë internet.

## Licenca

MIT — shihni skedarin LICENSE

## Auditimi

2026-10-10: u verifikua në shfletues që gjatë ngarkimit dhe në pushim asnjë kërkesë rrjeti nuk del; kërkesat shfaqen vetëm pas veprimeve të përshkruara më sipër. Faqja nuk kishte politikë CSP; më 2026-10-11 u shtua një, me `connect-src`/`img-src` të kufizuara në `https:` (jo në një listë fikse hostesh), sepse ndërmjetësi CORS, adresa GTFS-RT dhe imazhi BirdCast futen nga përdoruesi dhe mund të jenë në çdo domen HTTPS. Aksesueshmëria u korrigjua (emra për çelësat, zmadhimi i lejuar) pa ndryshime funksionale.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## SDP4 për hapësirën e thellë (2.2.0)

- Satelitët me periudhë ≥ 225 min (gjeostacionarë, GPS, Molniya, orbita 12-orëshe) tani propagohen me **SDP4** (përçarje henore-diellore + rezonanca gjeosinkrone dhe 12-orëshe) në vend të modelit të thjeshtuar Keplerian-J2; modeli Keplerian-J2 mbetet vetëm si zgjidhje rezervë nëse SDP4 raporton një gabim.
- **Validuar kundrejt bibliotekës Python `sgp4` 2.27 (WGS-72):** 6,080 pika të hapësirës së thellë nga bashkësia e ngulitur (608 satelitë × 10 epoka, nga −7 në +30 ditë), devijimi maksimal **2.7·10⁻⁸ km** (shpejtësia 3.7·10⁻¹² km/s), duke mbuluar rastet e rezonancës irez 0/1/2; bashkësia verifikuese e Vallado-s (33 TLE, 225 pika të thella): 2.4·10⁻⁹ km. Referenca në `tests/sdp4-ref.json` (56 satelitë, 455 pika të thella) rigjenerohet me `tests/gen-sdp4-ref.py`; `tests/sdp4.test.mjs`: 531/531.
- Kufizim: validimi është kundrejt zbatimit referues SGP4/SDP4 mbi TLE, jo kundrejt pozicioneve të matura; TLE-të e ngulitura kanë epoka të qershorit 2026, pra rreth 4 muaj të vjetra (shihni "Burimi i të dhënave (TLE)").

## Historiku / Regjistri i ndryshimeve

### 2.2.0 — 2026-10-27
- SDP4 për hapësirën e thellë, validuar kundrejt `sgp4` (Python).

- **2.0.0 — 2026-10-26:** matja e distancës mbi elipsoidin WGS-84 (Vincenty) me lartësinë e Diellit në momentin e zgjedhur.
- **1.7.8 — 2026-10-22:** Teksti dhe objektivat: minimumi 12 px te kartat e përzgjedhjes (vlerat e telemetrisë, etiketat), numëruesi i udhëtimit, këshillat e tastierës dhe shënimet e fundit; lidhjet e konsolës së efemeridave (↗ 📡 👁) janë të paktën 24 px (44 px te treguesit e trashë). Riaudit në 360 dhe 1366 px: asnjë objektiv nën 24 px dhe asnjë tekst nën 12 px.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes dhe madhësia e tekstit u korrigjuan.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600,000 përsëritje, mbrojtje kundër clickjacking

### 1.7.5 — 2026-10-22
- Celular: teksti është të paktën 12 px dhe butonat e fushat kanë objektiva prekjeje më të mëdha në ekrane të ngushta.
- Aksesueshmëria: kutia e ngjitjes së TLE-ve, fushat e burimeve të drejtpërdrejta (GTFS-RT, Movebank, BirdCast, ndërmjetësi CORS) dhe fushat e gjerësisë/gjatësisë tani kanë emra që lexohen nga lexuesit e ekranit (8 gjuhë).
- Në ekrane të ngushta butoni lundrues “Buy Me a Coffee” fshihet ndërsa paneli i kontrolleve është i hapur, kështu që nuk e mbulon më tekstin e panelit.

- 1.7.4 — 2026-10-22: **korrigjim**: emrat e planetëve, hyrja e Hubble-it, etiketat “Kërcim i shpejtë” dhe “Momenti i saktë (vendor)” dhe etiketa e kartës UFO tani ndjekin gjuhën e ndërfaqes; listat e planetëve, objekteve të shquara dhe pikave të Lagranzhit rindërtohen kur ndryshon gjuha.
### 22 tetor 2026 (v1.7.3)
- U korrigjua miniaplikacioni ditë/natë ("Koha në trup"): rreshti i Tokës nuk shfaq më "këndi nga Dielli NaN°" ose një numër absurd minutash deri në mesditë/mesnatë (dita diellore e Tokës mungonte nga tabela e periudhave dhe këndi me Diellin llogaritej për Tokën kundrejt vetvetes).
- Ndërfaqja: paragrafët e udhëzuesit, seksioni "Ngarko TLE-të e tua", etiketat e baticave, titrat e rasteve ("raporte", "nga 1981"), legjenda e kategorive të satelitëve, butonat "Përpara/Prapa" dhe titulli/përshkrimi i faqes tani ndjekin gjuhën e ndërfaqes në të 8 gjuhët.

### 21 tetor 2026 (v1.7.2)
- Karta dhe hapi i udhëtimit për Valea Plopului u riformuluan dhe u atribuuan: "sipas rrëfimeve … paraqitur në burimet e cituara si rasti i parë i dëshmuar dhe i vlerësuar nga ekspertë … i paverifikuar në mënyrë të pavarur; rasti mbetet i diskutueshëm" (nuk shprehet më si fakt); data është "shtator 1972", vendbanimi "Poșești", matja i atribuohet Justin Capră "sipas rrëfimeve". Titulli i udhëtimit tani është përkthyer në fr/it/es/pt/de/hu (më parë kalonte në anglisht). Teksti i Valea Plopului është harmonizuar me ValeaPlopului1972; testi `tests/vp-case.test.mjs`.

### 19 tetor 2026 (v1.6.0)
- E re: "↗ Bolta" në mënyrën Qielli (nga toka): i njëjti moment dhe e njëjta Vendndodhje në planetariumin jashtë linje Bolta; pa t= kur koha është "tani", e fshehur jashtë 1900–2100.
- Privatësia: një Vendndodhje e marrë nga GPS rrumbullakohet në ~1 km në lidhjet drejt ORARIUM dhe Bolta.
- "← mbrapa" për burimet ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons.
- Butoni "← mbrapa" nuk mbulohet më nga miniaplikacioni Buy Me a Coffee (poshtë majtas): ndodhet mbi të.
- Një paralajmërim i përmbajtur "Saktësi e reduktuar pas 2100: ΔT i ekstrapoluar, Plutoni i padisponueshëm." (ro/en, hu/de përmes en) vetëm kur data e simuluar ose ajo nga `t=` tejkalon 2100.

### 18 tetor 2026 (v1.5.0)
- E re: parametri `ufo=<rast>` (p.sh. `#v=2d&ufo=valea-plopului`) përqendron hartën 2D te rasti nga lista e UFO-ve dhe hap kartën, pa ndryshuar "Vendndodhjen time"; vlerat e panjohura shpërfillen. `from=valeaplopului` shfaq butonin "← mbrapa" drejt ValeaPlopului1972. Teksti i rastit nuk u modifikua.

### 18 tetor 2026 (v1.4.0)
- E re: të gjithë 45 trupat e ORARIUM, me 15 trupa të shtuar (Phobos, Deimos, Hyperion, Charon, Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) si vëzhgues dhe objektiva; paneli ORARIUM liston të gjithë trupat, me lidhje në të dy drejtimet.

### 18 tetor 2026 (v1.3.0)
- E re: lidhja me ORARIUM (paneli "Koha në botë të tjera", banderola në mënyrën Qielli, lidhje në udhëtime, lidhja e kombinuar "🔗 + ORARIUM").

### 18 tetor 2026 (v1.2.0)
- E re: një lidhje unike (fragment URL) për mënyrën, vëzhguesin, momentin dhe vendndodhjen, plus butoni "🔗 Lidhje unike"; lidhja me ORARIUM.

### 14 tetor 2026 (v1.1.0)
- E re: "Efemeridat vendore" (rreshti përmbledhës në panel + dritarja modale: Dielli, Hëna, fazat, planetët, muzgjet, zonë kohore e redaktueshme, saktësia e deklaruar); cikli i gjuhëve RO/EN/HU/DE për veçoritë e reja; paketa `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 kontrolle, përfshirë axe në temat e çelët dhe të errët, në 1280×800 dhe 360×740, me dritaren e hapur). Krahasim para/pas në 1280×800: ndryshime nën 0.05% të pikselëve (zhurmë animacioni/WebGL), pamja e ekranit nuk ndryshoi; seksioni i ri është në panelin e kontrolleve.

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026
- U korrigjua (një e metë e vjetër e strukturës HTML): një `</div>` shtesë mbyllte paraprakisht panelin e kontrolleve, kështu që nëntë seksione (Faza e Henës, Planetët, Vendndodhja ime, Mjedisi sipërfaqësor, Baticat etj.) dilnin jashtë panelit dhe nuk preshin; tani të 19 seksionet janë në panel, dhe kontrolli i kohës ka titullin "Koha — e kaluara / e ardhmja".
- "Vendndodhja ime": pranohet presja dhjetore (`44,43`), dhe koordinatat jashtë intervalit japin mesazh gabimi në vend që të shkurtohen heshtazi.
- Një buton "⟳ Rrotullo hartën" në krye (vetëm 2D, në ekran të ngushtë në portret) për të kaluar shpejt midis hartës vertikale dhe horizontale; etiketat mbeten të lexueshme në orientimin horizontal.
- Shkurtore të tastierës (1/2/3, Space, N), me përkthim EN në dritaren "Rreth".
- Etiketat në hartën 2D (stacione, planetë, pika të Lagranzhit, sonda, Dielli, Hëna, objekte të shquara) nuk mbivendosen më: zhvendosen vertikalisht ose lihen jashtë.
- CSP: `script-src` sipas hashit SHA-256 për të dy skriptet, pa `'unsafe-inline'` (lidhjet mbeten `https:`).
- Në telefona në portret harta 2D tani nis në mënyrën "Hartë vertikale" (mbush ekranin, etiketat lexohen më lehtë); shiriti i sipërm ka sfond gjysmë të tejdukshëm.
- Paneli "Burimi i të dhënave (TLE)" paralajmëron kur elementet orbitale të ngulitura janë të vjetra (>7 ditë; më 11.10.2026 fotografia është ~107 ditë e vjetër, epoka mediane 2026-06-26): pozicionet e satelitëve janë të përafërta deri në "Përditëso (online)".
- Përmbajtja është mbështjellë në `<main>` (axe: 0 shkelje); u shtua një CSP (`default-src 'none'`, pa skripte të jashtme, vetëm `https:` për lidhjet).
- E pazgjidhur: madhësia prej 2.1 MB (teksturat JPEG + të dhënat e ngulitura Natural Earth); ngjeshja e re e imazheve do të fitonte vetëm ~5% me humbje të dukshme.
