# Terra — la Tero en reala tempo

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Nekonektite:** plene por la mapo, la Suno, la Luno, la planedoj kaj la enkorpigita momentfoto de satelitoj; la ĝisdatigo de TLE kaj la vivaj fluoj postulas interreton (la laste elŝutita aro de TLE povas esti realŝargita nekonektite sur https/localhost)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mapo kaj globo de la Tero kun la tag/nokta terminatoro, la Luno, la planedoj, satelitoj kaj reĝimo "Ĉielo" (planetario), en unu sola HTML-dosiero.

**Vive:** https://chiuta.github.io/TerRa/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Terra · en reala tempo (la paĝa titolo: "La Tero en reala tempo — Terminatoro · Luno · Satelitoj") kalkulas en la retumilo la pozicion de la Suno, la Luno, la planedoj kaj la satelitoj kaj montras ilin sur 2D-mapo, sur 3D-globo aŭ en planetaria vido ("Ĉielo"). Momentfoto de orbitaj datumoj estas enkorpigita en la dosiero, do ĝi funkcias ankaŭ sen interreto; la vivaj fluoj estas laŭvolaj.

## Funkcioj

- **Mezurado sur la elipsoido (2.0.0):** la butono "📏 Mezuri distancon (2D-mapo)" en la tempa panelo. Tuŝu du punktojn sur la 2D-mapo por ricevi la geodezian distancon sur la elipsoido WGS-84 (formulo de Vincenty, kontrolita per la referenca kazo Flinders Peak–Buninyong = 54,972.271 m), la sferan distancon, la diferencon, la komencan kaj finan azimutojn, kaj la altecon de la Suno ĉe ĉiu punkto por la elektita momento (tago / civila, nautika, astronomia krepusko / nokto). Por preskaŭ antipodaj punktoj la metodo ne konverĝas kaj nur la sfera distanco estas montrata. Noto: kalkulita sur la elipsoido, ne sur la geoido EGM (la aplikaĵo ne havas geoidan modelon).
- **Tago/nokto je elektita dato:** jam disponebla (la kampo "Preciza momento"); v2.0.0 aldonas la altecon de la Suno ĉe la mezuritaj punktoj. **La drivo de kontinentoj ne estas inkluzivita:** la aplikaĵo ne havas paleogeografiajn datumojn, kaj neniuj estas inventitaj.
- Reĝimoj: **2D**, **3D** kaj **Ĉielo**, plus gviditaj vojaĝoj: "▶ Gvidita vojaĝo", "🌓 Terminatoroj", "🌒 Eklipsoj" kaj "🛸 Kazoj de UFO/UAP".
- La tag/nokta terminatoro kalkulita en reala tempo, lumoj de urboj sur la nokta flanko, la subsuna punkto, la sublun-punkto kaj la fazo de la Luno.
- Tempa regado: paŭzo/ludo, rapidoj (1×, 60×, 600×, 3600×, 1 tago/s), rapidaj saltoj (−7d … +7d, ±1h) kaj "Preciza momento (loka)"; "⦿ Reen al nun (viva)".
- Satelitoj propagataj per SGP4 (malaltaj orbitoj) kaj SDP4 (profunda spaco: geostacia, GPS, Molniya; Kepler-J2-rezerva modelo ĉe eraro); kategorioj: kosmostacioj, videblaj per nuda okulo, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, sciencaj, veteraj, observado de la Tero, geostaciaj; ŝargo de viaj propraj TLE (teksto aŭ dosiero).
- Planedoj kaj Plutono/Ĥarono kiel subplanedaj punktoj; rimarkindaj objektoj (ISS, Tiangong, Hubble), Lagrangeaj punktoj kaj enketiloj (JWST, Gaia, Euclid, SOHO, DSCOVR); listo de raportitaj UFO-oj (ĝi dokumentas rakontojn, ĝi ne asertas eksterteran devenon).
- Tavoloj: landlimoj, teritoriaj akvoj, detala marbordo, riveroj kaj lagoj (Natural Earth), urboj / ĉefurboj, kradlinioj de latitudo/longitudo, proceda frakta reliefo, vertikala mapo por poŝtelefono.
- Reĝimo "Ĉielo": la Lakta Vojo, objektoj de Messier, konstelacioj, meteoraj pluvoj, la ekliptiko, observanto sur la grundo aŭ sur aliaj korpoj; "Direkti al la ĉielo (AR)" per la kompaso/ĝiroskopo de la telefono.
- Videblaj transiroj de ISS dum 48 h, kun alarmo (vibro + sciigo); surfaca medio kaj ekvilibraj tajdoj por la elektita loko.
- Laŭvolaj vivaj fluoj: aviadiloj (ADS-B), veteraj radiosondaj balonoj, vetera radaro, kosma vetero de NOAA (Kp, suna vento, Rentgenaj radioj, aŭrora ovalo), tertremoj de USGS (24 h), Movebank, GTFS-RT-fluo per prokurilo.
- Sur telefono en portreta orientiĝo: butono "⟳ Turni la mapon" (vertikala / horizontala mapo).
- Interfaco en 8 lingvoj: RO, EN, FR, IT, ES, PT, DE, HU (lingva elektilo).
- Klavkombinoj: `1` / `2` / `3` (2D / 3D / Ĉielo), `Space` (paŭzi / daŭrigi), `N` (reen al "nun"), `[` kaj `]` (3D-perspektivo), `Esc`; malaktivaj dum vi tajpas en kampo. Ili estas priskribitaj ankaŭ en la fenestro "Pri".

## Ĉiuj korpoj de ORARIUM (1.4.0)

TerRa nun havas kiel observanton kaj kiel celon ĉiun el la 45 korpoj de [ORARIUM](https://chiuta.github.io/orarium/): la Sunon, la planedojn, la Lunon, la satelitojn (inkluzive de Fobo, Dejmo, Hiperiono kaj Ĥarono, aldonitaj nun), la nanoplanedojn kaj asteroidojn (Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) kaj la kometon 67P. La 50-km-alta aerostato de Venuso ne estas aparta korpo: ĝi estas ligita de Venuso.

- La orbitoj de asteroidoj kaj nanoplanedoj uzas realajn elementojn de JPL SBDB; Ceres, Eros kaj Eris konformas al JPL Horizons (≤ 0.007 AU). Por Bennu, la momento de perihelio estas alĝustigita laŭ la JPL-efemerido de 2026-10-18 (la JPL-elementoj havas epokon 2010). La novaj satelitoj uzas la saman simpligitan cirklan modelon kiel la ceteraj.
- La panelo "🕰 Tempo sur aliaj mondoj" listigas ĉiujn 45 korpojn, kun la angulo de la Suno kaj "⚠ konjunkcio", kaj tri ligilojn por ĉiu vico: ↗ la folio en ORARIUM, 📡 la dissendan fenestron de via loko, 👁 la ĉielon de tiu korpo, en TerRa.
- Konverse, ORARIUM havas "↗ TerRa" por ĉiuj 44 korpoj (inkluzive de ĉiu fino de komunika paro).
- Loka tempo (meridiano 0) aperas nur por la Luno kaj la planedoj; por satelitoj kaj asteroidoj vidu la tempon en ORARIUM.

## La ligo kun ORARIUM (1.3.0)

TerRa kaj [ORARIUM](https://chiuta.github.io/orarium/) (tempo sur ĉiuj mondoj) estas ligitaj en ambaŭ direktoj, per unikaj ligiloj, sen reto kaj sen servilo:

- **La panelo "🕰 Tempo sur aliaj mondoj"**: loka tempo (meridiano 0) sur la Luno kaj sur la planedoj je la momento en la tempa breto, la venonta tagmezo kaj la venonta noktomezo, la angulo de la Suno kaj la signalo "⚠ suna konjunkcio". ↗ malfermas la korpon en ORARIUM; 📡 malfermas la dissendan fenestron de "Mia loko".
- **Reĝimo "Ĉielo" de alia korpo**: sub la elektilo de observanto aperas la loka tempo sur la korpo (por lunaj satelitoj: suna tempo sur la Luno), kun ligiloj al la folio de la korpo kaj al la dissenda fenestro de via loko.
- La vojaĝoj **"Terminatoroj"** kaj **"Eklipsoj"**: ĉe ĉiu halto, ligilo "↗ Tempo sur la korpo / sur la Luno en ORARIUM".
- **"🔗 + ORARIUM"**: kopias du unikajn ligilojn (la vido en TerRa + la responda tempo/dissendo en ORARIUM).
- La kalkuloj en la panelo uzas la samajn formulojn kiel ORARIUM (IAU-orientiĝoj, simpligitaj keplerecaj efemeridoj; precizeco de la ordo de minutoj) kaj donas identajn rezultojn.

## Unika ligilo (1.2.0)

La butono **"🔗 Unika ligilo"** kopias la precizan adreson de la nuna vido: la reĝimon (2D / 3D / Ĉielo), la observanton en reĝimo Ĉielo (de Marso, de Io…), la momenton (UTC) kaj la lokon. Malfermite, la ligilo restarigas la vidon, kun la tempo fiksita (paŭzigita) je la momento en la ligilo. La formato estas adresfragmento, sen servilo kaj sen retaj petoj:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = la observanto en "Ĉielo" (ekz. `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = la ISO-momento en UTC; `ll` = latitudo,longitudo.
- Mankantaj aŭ nevalidaj parametroj estas ignorataj. Uzata ankaŭ de [ORARIUM](https://chiuta.github.io/orarium/) por la butonoj "Vidi en TerRa".

## Novaj funkcioj (1.1.0)

La sekcio **"Lokaj efemeridoj"** de la panelo (la resuma linio) kaj la fenestro **"Malfermi la lokajn efemeridojn"**, kalkulitaj loke, sen reto, per `FFF.ephem`, por "Mia loko" kaj la momento en la tempa regilo (inkluzive de simulita tempo):

- **Resumo** en la panelo: sunleviĝo/sunsubiro, la fazo de la Luno kaj ĝia lumigo.
- **Fenestro:** Suno (leviĝo, transiro, subiro, tagolongo, krepuskoj), Luno (fazo, lumigo, aĝo, distanco, leviĝo/subiro, venontaj fazoj) kaj tabelo kun la Suno, la Luno kaj la planedoj (signata ekliptika longitudo, alteco/azimuto, leviĝo/subiro, magnitudo, elongacio).
- La horzono por la horoj: tiu de la retumilo implicite, redaktebla (IANA-nomo).
- La deklarita precizeco estas en la fenestro; la tempoj estas rondigitaj al la minuto.
- La interfaco havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU), elektitajn per la lingva elektilo. La tradukoj fr/it/es/pt/de/hu estas **aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj**.
- Dum la fenestro estas malfermita, la klavkombinoj de la aplikaĵo (`1`/`2`/`3`/`Space`/`N`) estas malaktivaj; `Esc` fermas la fenestron.

## Uzgvidilo

1. Malfermu la paĝon; elektu **2D**, **3D** aŭ **Ĉielo** el la supra breto.
2. Fiksu la lokon en la panelo "Mia loko" (butono "📍 Detekti" aŭ mana koordinatoj) por transiroj de ISS, tajdoj kaj la vido de la grundo.
3. Malfermu ☰ por "Tavoloj" kaj la aliaj paneloj; markitu tion, kion vi volas vidi.
4. Regu la tempon el la suba breto (paŭzo, rapido, saltoj, "Preciza momento"); "⦿ Reen al nun (viva)" revenigas al la nuna tempo.
5. Trenu por turni/ŝovi, rulu aŭ pinĉu por zomi; tuŝu sateliton aŭ markilon por detaloj kaj la orbita spuro. En 3D-reĝimo, la klavoj `[` kaj `]` ciklas tra la rigardaj perspektivoj.
6. Por aktualaj datumoj: "⟲ Ĝisdatigi (rete)" en la satelita panelo; "↺ Reen al la nekonektita momentfoto" revenigas al la enkorpigitaj datumoj.
7. Vivaj fluoj: premu la butonojn "Preni …" en la respondaj paneloj (ili estas implicite malŝaltitaj).
8. Ŝanĝu la lingvon per la butono "EN"/"RO".

## Fonto de TLE kaj aĝo de la datumoj (2.1.0)

- **Fonto.** La elementoj de satelitoj estas publikaj TLE de CelesTrak (datumoj de la 18-a Kosmodefenda Eskadro). La enkorpigita momentfoto enhavas 1,527 objektojn el la CelesTrak-grupoj `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) kaj `geo` (573), plus ISS, Tiangong kaj Hubble kiel "rimarkindaj" objektoj. "⟲ Ĝisdatigi (rete)" elŝutas la grupon, kiun vi elektas, el `celestrak.org` (rezerve: spegulo ĉe `raw.githubusercontent.com`).
- **Aĝo de la enkorpigita momentfoto.** Epokoj inter **2026-06-06 kaj 2026-07-01**, mediano **2026-06-28** (kalkulita el la datumoj en la dosiero; la preciza elŝuta dato ne estis registrita, do la momentfoto estis farita en aŭ post 2026-07-01). En 2026-10-27 la mediano estas ≈ 120 tagojn malnova. La pozicioj de satelitoj estas proksimumaj por tiel malnovaj elementoj; la aplikaĵo avertas kiam ili estas pli ol 7 tagojn malnovaj.
- **En la aplikaĵo.** La panelo "Datumfonto (TLE)" nun montras la fonton kaj la amplekson/medianon de epokoj (por elŝutita aro: la elŝuta tempo kaj la grupo; por loka kopio: kiam ĝi estis elŝutita).
- **Nekonektita kopio (nova).** Post sukcesa ĝisdatigo, la laste elŝutita aro estas konservata en ĉi tiu retumilo (Cache Storage; ne en `localStorage`, ne en la sekurkopioj `.fff.json`). La butono "💾 Laste elŝutitaj datumoj (loka kopio)" realŝargas ĝin sen interreto kaj "Forigi la lokan kopion" forigas ĝin. Ĝi funkcias nur sur https aŭ localhost (ne de `file://`); aroj pli ol 6 MB ne estas konservataj. La momentfoto restas la implicita fonto.
- **Korekto.** La konverto de la TLE-epoko al julia dato estis 1–2 tagojn tro frua, do SGP4 propagis 1–2 tagojn tro longe kaj satelitoj estis desegnataj ĉe malĝustaj pozicioj. Post la korekto, 72 malaltorbitaj satelitoj el la momentfoto kongruas kun la referenca biblioteko `sgp4` (Python) ĝis 0.001 km je +0, +6 h kaj +24 h; `tests/tle-cache.test.mjs` kontrolas la ISS. Ne kontrolitaj: profundspacaj objektoj (periodo > 225 min, inkluzive de geostaciaj), kiuj uzas simpligitan modelon Kepler-J2.

## Privateco kaj reto

- La aplikaĵo uzas neniujn kuketojn kaj havas neniun analizilon. La sola afero konservata en la retumilo estas la elektita interfaca lingvo (`localStorage`, ŝlosilo `terra.lang`); la cetero funkcias loke kaj nenio alia estas konservata. En 2.1.0, post sukcesa ĝisdatigo, la laste elŝutita aro de TLE estas konservata ankaŭ en Cache Storage (publikaj datumoj, neniam senditaj ien; forigeblaj el la panelo).
- Sen viaj agoj, la aplikaĵo faras neniujn retajn petojn. Kiam vi ŝaltas rete-funkciojn, la retumilo rekte kontaktas:
  - `celestrak.org` (TLE de satelitoj) kaj, rezerve, `raw.githubusercontent.com` (spegulo de CelesTrak);
  - `services.swpc.noaa.gov` (kosma vetero, aŭrora ovalo) kaj `earthquake.usgs.gov` (tertremoj);
  - `api.open-meteo.com` (nuna vetero ĉe la elektita loko);
  - `opendata.adsb.fi` kaj `api.adsb.lol` (aviadiloj ĉirkaŭ via loko, la koordinatoj estas senditaj en la peto);
  - `api.v2.sondehub.org` (radiosondaj balonoj), `api.rainviewer.com` kaj `tilecache.rainviewer.com` (vetera radaro), `www.movebank.org` (datumoj pri bestoj, publikaj studoj);
  - `corsproxy.io`, nur se vi enigas/uzas CORS-prokurilon por fontoj, kiuj ne permesas rektan aliron; la prokurilo vidas tiun peton (la aplikaĵo eksplicite avertas).
- Geolokigo ("📍 Detekti") estas petata nur ĉe premo; sciigoj por la ISS-alarmo nur se vi ŝaltas la alarmon.

- 1.1.0: la lokaj efemeridoj faras neniujn retajn petojn kaj konservas nenion; ili uzas la jam fiksitan "Mia loko" (la geolokigo "📍 Detekti" restas laŭpete, kiel antaŭe). La ilaro `fff-kit` (`core`, `label`, `bundle`, `ephem`) aldonas la travideblan butonon; ĉe starto ĝi skribas nenion al `localStorage`. La rete-fluoj listigitaj supre ne ŝanĝiĝis.
## Noto pri kazoj de UFO/UAP

La listo de kazoj dokumentas rakontojn kaj ne asertas eksterteran devenon. Asertoj atribuitaj al realaj personoj (atestantoj, enketistoj, esploristoj) estas reproduktitaj el la citita literaturo kaj **ne estas sendepende kontrolitaj**; la noto aperas ankaŭ en la paĝo (la panelo "Raportitaj UFO-j" kaj la sekcio "Pri", RO/EN). La listo nuntempe enhavas 94 kazojn (la teksto en la paĝo diras "pli ol 70", kio restas vera).

## Limoj (novaj funkcioj)

- **Lokaj efemeridoj — precizeco.** Kompare kun JPL DE421/DE423: videblaj pozicioj de la Suno kaj planedoj ≤ 3″ (Neptuno ≤ 5″, Plutono ≤ 7″), Luno ≤ 1.5″; sunleviĝo/sunsubiro ≤ 6 s, Luno ≤ 25 s; fazoj ≤ 30 s. Kompare kun pyephem 4.2.1 (testo en `tests/`): leviĝo/subiro ≤ 0.5 s, fazoj ≤ 6 s, alt/az ≤ 0.003°. La tempoj estas rondigitaj al la minuto. Reale sunleviĝo/sunsubiro diferencas je minutoj (reala refrakto, tereno, alteco — ne modelitaj); ΔT estas necerta je ≈ ±1 s en 2027. Ne taŭga por navigado. La ekzistantaj kalkuloj de mapo/globo/ĉielo (terminatoro, Luno, planedoj en vido) ne estis anstataŭigitaj kaj ne estis modifitaj; la pozicio de la satelitoj restas dependa de la aĝo de la TLE-elementoj.

## Testoj

`node tests/fff-r8.test.mjs` (Playwright el `/opt/node-tools`, loka Chromium, reto blokita; `tests/_lib.mjs` havas la komunajn helpilojn). La referencaj valoroj estas en `tests/ref-c3a.json`: la momentoj de leviĝo/subiro/transiro (Suno, Luno; 5 lokoj × 4 datoj), 56 fazaj momentoj kaj 54 pozicioj alt/az, sendepende kalkulitaj per **pyephem 4.2.1** (uzita nur nekonektite por generi la nombrojn; ĝi ne estas parto de la aplikaĵo). Ĉiu testo havas sian sojlon skribitan en la kodo; la alirebla testo (axe-core, `bypassCSP`) funkcias ankaŭ en malfermitaj dialogoj/paneloj, je 1280×800 kaj 360×740.

## Loka / nekonektita rulado

Elŝutu `index.html` kaj malfermu ĝin en la retumilo. La pozicio de la Suno, la Luno, la planedoj, la terminatoro, la eklipsoj kaj la satelitoj en la enkorpigita momentfoto funkcias sen interreto; la ĝisdatigo de TLE kaj la vivaj fluoj postulas interreton.

## Licenco

MIT — vidu la dosieron LICENSE

## Revizio

2026-10-10: kontrolite en la retumilo, ke ĉe ŝargo kaj en ripozo neniu reta peto eliras; petoj aperas nur ĉe la agoj priskribitaj supre. La paĝo ne havis CSP-politikon; en 2026-10-11 unu estis aldonita, kun `connect-src`/`img-src` limigitaj al `https:` (ne al fiksa listo de gastigantoj), ĉar la CORS-prokurilo, la GTFS-RT-adreso kaj la BirdCast-bildo estas enigataj de la uzanto kaj povas esti en iu ajn HTTPS-domajno. Alirebleco estis korektita (nomoj por ŝaltiloj, zomado permesita) sen funkciaj ŝanĝoj.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## SDP4 por profunda spaco (2.2.0)

- Satelitoj kun periodo ≥ 225 min (geostaciaj, GPS, Molniya, 12-horaj orbitoj) nun estas propagataj per **SDP4** (lun-sunaj perturboj + geosinkronaj kaj 12-horaj resonancoj) anstataŭ la simpligita modelo Kepler-J2; la modelo Kepler-J2 restas nur kiel rezerva se SDP4 raportas eraron.
- **Validigita kontraŭ la Python-biblioteko `sgp4` 2.27 (WGS-72):** 6,080 profundspacaj punktoj el la enkorpigita aro (608 satelitoj × 10 epokoj, de −7 ĝis +30 tagoj), maksimuma devio **2.7·10⁻⁸ km** (rapido 3.7·10⁻¹² km/s), kovrante la resonancajn kazojn irez 0/1/2; la kontrola aro de Vallado (33 TLE, 225 profundaj punktoj): 2.4·10⁻⁹ km. La referenco en `tests/sdp4-ref.json` (56 satelitoj, 455 profundaj punktoj) estas regenerata per `tests/gen-sdp4-ref.py`; `tests/sdp4.test.mjs`: 531/531.
- Limo: la validigo estas kontraŭ la referenca realigo SGP4/SDP4 sur TLE, ne kontraŭ mezuritaj pozicioj; la enkorpigitaj TLE havas epokojn de junio 2026, do ĉirkaŭ 4 monatojn malnovaj (vidu "Datumfonto (TLE)").

## Historio / Ŝanĝolisto

### 2.2.0 — 2026-10-27
- SDP4 por profunda spaco, validigita kontraŭ `sgp4` (Python).

- **2.0.0 — 2026-10-26:** mezurado de distanco sur la elipsoido WGS-84 (Vincenty) kun la alteco de la Suno je la elektita momento.
- **1.7.8 — 2026-10-22:** Teksto kaj celoj: minimume 12 px en la elektaj kartoj (telemetriaj valoroj, etikedoj), la vojaĝa nombrilo, klavaj konsiletoj kaj subaj notoj; la ligiloj de la efemerida konzolo (↗ 📡 👁) estas almenaŭ 24 px (44 px ĉe malglataj montriloj). Reaŭdito je 360 kaj 1366 px: neniu celo sub 24 px kaj neniu teksto sub 12 px.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco; tuŝceloj kaj teksta grandeco korektitaj.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600,000 ripetoj, protekto kontraŭ clickjacking

### 1.7.5 — 2026-10-22
- Poŝtelefono: la teksto estas almenaŭ 12 px kaj butonoj kaj kampoj havas pli grandajn tuŝcelojn sur mallarĝaj ekranoj.
- Alirebleco: la TLE-algluujo, la kampoj de vivaj fluoj (GTFS-RT, Movebank, BirdCast, CORS-prokurilo) kaj la latitudo-/longitudokampoj nun havas nomojn anoncatajn de ekranlegiloj (8 lingvoj).
- Sur mallarĝaj ekranoj la flosanta butono “Buy Me a Coffee” estas kaŝita dum la regpanelo estas malfermita, do ĝi ne plu kovras la tekston de la panelo.

- 1.7.4 — 2026-10-22: **korekto**: nomoj de planedoj, la enigo de Hubble, la etikedoj “Rapida salto” kaj “Preciza momento (loka)” kaj la etikedo de la UFO-karto nun sekvas la interfacan lingvon; la listoj de planedoj, rimarkindaj objektoj kaj Lagrangeaj punktoj estas rekonstruataj ĉe lingvoŝanĝo.
### 22 oktobro 2026 (v1.7.3)
- Korektita la tag/nokta fenestraĵo ("Tempo sur la korpo"): la Tera vico ne plu montras "angulo de la Suno NaN°" aŭ absurdan nombron da minutoj ĝis tagmezo/noktomezo (la suna tago de la Tero mankis en la tabelo de periodoj kaj la angulo al la Suno estis kalkulita por la Tero kontraŭ si mem).
- Interfaco: la paragrafoj de la gvidilo, la sekcio "Ŝargi viajn proprajn TLE", la tajdaj etikedoj, la kazaj bildotekstoj ("raportoj", "ekde 1981"), la legendo de satelitaj kategorioj, la butonoj "Antaŭen/Malantaŭen" kaj la paĝa titolo/priskribo nun sekvas la interfacan lingvon en ĉiuj 8 lingvoj.

### 21 oktobro 2026 (v1.7.2)
- La karto kaj la vojaĝa paŝo de Valea Plopului estis reformulitaj kaj atribuitaj: "laŭ rakontoj … prezentita en la cititaj fontoj kiel la unua atestita kaj de fakuloj taksita kazo … ne sendepende kontrolita; la kazo restas disputata" (ne plu deklarita kiel fakto); la dato estas "septembro 1972", la loko "Poșești", la mezurado atribuita al Justin Capră "laŭ rakontoj". La vojaĝa bildoteksto nun estas tradukita en fr/it/es/pt/de/hu (antaŭe ĝi revenis al la angla). La teksto de Valea Plopului estas akordigita kun ValeaPlopului1972; testo `tests/vp-case.test.mjs`.

### 19 oktobro 2026 (v1.6.0)
- Nova: "↗ Bolta" en reĝimo Ĉielo (de la grundo): la sama momento kaj la sama Loko en la nekonektita planetario Bolta; neniu t= kiam la tempo estas "nun", kaŝita ekster 1900–2100.
- Privateco: Loko prenita de GPS estas rondigita al ~1 km en la ligiloj al ORARIUM kaj Bolta.
- "← reen" por la fontoj ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons.
- La butono "← reen" ne plu estas kovrata de la fenestraĵo Buy Me a Coffee (malsupre maldekstre): ĝi staras super ĝi.
- Diskreta averto "Reduktita precizeco post 2100: ΔT ekstrapolita, Plutono nedisponebla." (ro/en, hu/de per en) nur kiam la simulita dato aŭ tiu de `t=` superas 2100.

### 18 oktobro 2026 (v1.5.0)
- Nova: la parametro `ufo=<kazo>` (ekz. `#v=2d&ufo=valea-plopului`) centras la 2D-mapon sur la kazo el la UFO-listo kaj malfermas la karton, sen ŝanĝi "Mia loko"; nekonataj valoroj estas ignorataj. `from=valeaplopului` montras la butonon "← reen" al ValeaPlopului1972. La teksto de la kazo ne estis modifita.

### 18 oktobro 2026 (v1.4.0)
- Nova: ĉiuj 45 korpoj de ORARIUM, kun 15 aldonitaj korpoj (Phobos, Deimos, Hyperion, Charon, Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) kiel observantoj kaj celoj; la panelo de ORARIUM listigas ĉiujn korpojn, kun ligiloj en ambaŭ direktoj.

### 18 oktobro 2026 (v1.3.0)
- Nova: la ligo kun ORARIUM (panelo "Tempo sur aliaj mondoj", rubando en reĝimo Ĉielo, ligiloj en la vojaĝoj, kombinita ligilo "🔗 + ORARIUM").

### 18 oktobro 2026 (v1.2.0)
- Nova: unika ligilo (URL-fragmento) por reĝimo, observanto, momento kaj loko, plus la butono "🔗 Unika ligilo"; ligo kun ORARIUM.

### 14 oktobro 2026 (v1.1.0)
- Nova: "Lokaj efemeridoj" (resuma linio en la panelo + modala fenestro: Suno, Luno, fazoj, planedoj, krepuskoj, redaktebla horzono, deklarita precizeco); lingva ciklo RO/EN/HU/DE por la novaj funkcioj; la ilaro `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 kontroloj, inkluzive de axe en la helaj kaj malhelaj temoj, je 1280×800 kaj 360×740, kun malfermita fenestro). Komparo antaŭ/post je 1280×800: diferencoj sub 0.05% de pikseloj (bruo de animacio/WebGL), la ekrankopio ne ŝanĝiĝis; la nova sekcio estas en la regpanelo.

### 12 oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11 oktobro 2026
- Korektita (delonga difekto de HTML-strukturo): troa `</div>` fermis la regpanelon antaŭtempe, do naŭ sekcioj (Fazo de la Luno, Planedoj, Mia loko, Surfaca medio, Tajdoj ktp.) falis el la panelo kaj ne povis esti tuŝataj; nun ĉiuj 19 sekcioj estas en la panelo, kaj la tempa regilo havas la titolon "Tempo — pasinteco / estonteco".
- "Mia loko": la dekuma komo estas akceptata (`44,43`), kaj koordinatoj ekster la intervalo donas erarmesaĝon anstataŭ esti silente detranĉitaj.
- Butono "⟳ Turni la mapon" en la kaplinio (nur 2D, sur mallarĝa ekrano en portreto) por rapide ŝanĝi inter la vertikala kaj la horizontala mapo; la etikedoj restas legeblaj en horizontala orientiĝo.
- Klavkombinoj (1/2/3, Space, N), kun EN-traduko en la fenestro "Pri".
- La etikedoj en la 2D-mapo (stacioj, planedoj, Lagrangeaj punktoj, enketiloj, Suno, Luno, rimarkindaj objektoj) ne plu interkovras: ili estas movitaj vertikale aŭ preterlasitaj.
- CSP: `script-src` per SHA-256-haŝo por la du skriptoj, sen `'unsafe-inline'` (konektoj restas `https:`).
- Sur telefonoj en portreto la 2D-mapo nun komenciĝas en reĝimo "Vertikala mapo" (ĝi plenigas la ekranon, etikedoj estas pli facile legeblaj); la supra breto havas duontravideblan fonon.
- La panelo "Datumfonto (TLE)" avertas kiam la enkorpigitaj orbitaj elementoj estas malnovaj (>7 tagoj; en 11.10.2026 la momentfoto estas ~107 tagojn malnova, mediana epoko 2026-06-26): pozicioj de satelitoj estas proksimumaj ĝis "Ĝisdatigi (rete)".
- La enhavo estas envolvita en `<main>` (axe: 0 malobservoj); estis aldonita CSP (`default-src 'none'`, neniuj eksteraj skriptoj, nur `https:` por konektoj).
- Nesolvita: la grandeco de 2.1 MB (JPEG-teksturoj + enkorpigitaj datumoj de Natural Earth); rekunpremo de la bildoj gajnus nur ~5% kun videbla perdo.
