# Terra — i phuv ando kamlo vakht

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutno nevikeripen:** 2026-11-22

**Stare:** stabilo · **Offline:** kompleto vaś i karta, o Kham, o Čhon, o planeturi thaj o ando fajlo thodo snimko le sateliturenqo; o nevikeripen le TLE-qo thaj o živo thavdipen kamen internet (o palutno anlo set TLE šaj ovel na-neves anglal offline pe https/localhost)

Čhiba le interfejsosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh karta thaj jekh globus le phuvjaqo e terminatorea dive/rat, e Čhonea, e planeturenqe, e sateliturenqe thaj o modo "Ćeri" (planetariumo), ande jekh HTML fajlo.

**Živo:** https://chiuta.github.io/TerRa/

![Snimko le ekranosqo](screenshot.en.png)

## So si

Terra · ando kamlo vakht (o anav le patrinjaqo: "I phuv ando kamlo vakht — Terminatoro · Čhon · Sateliturja") rodel ando brauzeri o than le Khameqo, le Čhonesqo, le planeturenqo thaj le sateliturenqo thaj sikavel len pe jekh 2D karta, pe jekh 3D globus vaj ande jekh planetariumo ("Ćeri"). Jekh snimko le orbitalone datenqo si thodo ando fajlo, uzo kodo kerel buti thaj bi internetosqo; o živo thavdipen si opcionalo.

## Funkcie

- **Merdipen pe elipsoido (2.0.0):** o buton "📏 Merel i distanca (2D karta)" ando panelo le vaktesqo. Čhu i ungli pe duj punkturi pe 2D karta te lel i geodezikani distanca pe elipsoido WGS-84 (formula Vincenty, kontrolisardi pe referencako kazo Flinders Peak–Buninyong = 54.972,271 m), i sferikani distanca, i diferenca, o inicialo thaj o finalo azimuto thaj o ucipen le Khameqo ande sako punkto vaś o alosardo momento (dive / civilo, nautikano, astronomikano sirdarimos / rat). Vaś punkturi kotar duj buča palal e phuv o metodo na kerel konvergenca thaj sikavelas samo i sferikani distanca. Palpale: kalkulisardo pe elipsoido, na pe EGM geoido (i aplikacia nane lei modelo le geoidosqo).
- **Dive/rat ando alosardo dive:** si dija (o than "Egzakto momento"); i v2.0.0 vazdel o ucipen le Khameqo ande merdine punkturi. **O sikamo le kontinentenqo nane ando:** i aplikacia nane lei paleogeografikane datenqe, thaj khanči na si ćidi.
- Modurja: **2D**, **3D** thaj **Ćeri**, thaj bi-ka-sikado tururi: "▶ Sikado turo", "🌓 Terminatorja", "🌒 Pharavimata" thaj "🛸 Kazurja UAP/UFO".
- O terminatoro dive/rat kalkulisardo ando kamlo vakht, o švetlo le fororenqo pe rateski rig, o punkto sub-Kham, o punkto sub-Čhon thaj i faza le Čhonesqi.
- Kontrolo le vaktesqo: pauza/pušćipen, sigipena (1×, 60×, 600×, 3600×, 1 džives/sek), sigo xutipena (−7d … +7d, ±1o) thaj "Egzakto momento (lokalo)"; "⦿ Palpale ko akanutno (živo)".
- Sateliturja propagisarde e SGP4 (tikne orbite) thaj e SDP4 (dur kosmos: geostacionara, GPS, Molniya; rezervo Kepler-J2 kana si greshala); kategorie: kosmikane stacie, dikhle e ćhale jakhenca, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, sientifikane, meteorologikane, dikhipen le phuvjaqo, geostacionara; ladipen le korkore TLE (teksto vaj fajlo).
- Planeturi thaj Pluto/Charon sar subplanetaro punkturi; sikade objekturi (ISS, Tiangong, Hubble), punkturi Lagrange thaj sondi (JWST, Gaia, Euclid, SOHO, DSCOVR); jekh lista le phende UFO (dokumentil o phenipen, na phenel kaj si dolestar avri le phuvjatar).
- Sluji: granice, teritorialo paj, detaljno kraj, ćhave thaj taveni (Natural Earth), forurja / kapitali, rešeta latitudo/longitudo, proceduralo fraktalo relijefo, vertikalo karta vaś mobilo.
- Modo "Ćeri": o Rasto le Ćeresqo (Mlečni Drum), objekturi Messier, konstelacie, bršindo le meteoritenqo, i ekliptika, jekh dikhno pe phuv vaj pe aver trupurja; "Sikav ko ćeri (AR)" e kompasosqa/žiroskoposqa le telefonosqo.
- Dikhle ISS-qe thavdimata ande 48 ore, jekhe alarmosa (vibracia + patrin); okolija pe phuv thaj ravnotežne ciklurja (tide) vaś o alosardo than.
- Opcionalo živo thavdipen: avionura (ADS-B), meteorologikane balonura radiosonda, meteorologikano radaro, kosmikano vremeno NOAA (Kp, solarno balval, X-zrake, aurorako ovalo), USGS phuvjakere ćhinde (24 ore), Movebank, jekh GTFS-RT thavdipen prekal proksi.
- Pe telefono ande portreto: jekh buton "⟳ Phirav i karta" (vertikalo / orizontalo karta).
- Interfejso ande 8 čhiba: RO, EN, FR, IT, ES, PT, DE, HU (alosaripen le čhibaqo).
- Taste-kratkopa: `1` / `2` / `3` (2D / 3D / Ćeri), `Space` (pauza / pušćipen), `N` (palpale ko "akana"), `[` thaj `]` (3D perspektiva), `Esc`; na kerena buti kana pišines ande jekh than. Si lakhe opisime thaj ando prozoro "Vaś".

## Sa o trupurja le ORARIUM-estar (1.4.0)

TerRa akana si sar dikhno thaj sar ciljo sako jekh le 45 trupurenqo le [ORARIUM](https://chiuta.github.io/orarium/)-estar: o Kham, o planeturi, i Čhon, o sateliturja (lenqe Phobos, Deimos, Hyperion thaj Charon, thode akana), e kurke planeturi thaj asteroidurja (Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) thaj o kometa 67P. O aerostato 50 km pe Venera nane aver trupo: si leste linko kotar i Venera.

- E orbite le asteroidurenqe thaj le kurke planeturenqe xasnaren čačipnane elementurja JPL SBDB; Ceres, Eros thaj Eris si jekhe e JPL Horizons (≤ 0,007 AU). Vaś Bennu, o momento le perihelioqo si ladžardo pe JPL efemerida le 2026-10-18 (e JPL elementurja si epoha 2010). O neve sateliturja xasnaren o isto simplo kruglo modelo sar o aver.
- O panelo "🕰 Vakht pe aver lumi" listil sa o 45 trupurja, e kuntosa kotar o Kham thaj "⚠ konjunkcia", thaj trin linkuri ande sako rindo: ↗ i kartica ando ORARIUM, 📡 o prozoro le transmisiaqo kotar tyo than, 👁 o ćeri kotar kodo trupo, ando TerRa.
- Palpale, o ORARIUM si "↗ TerRa" vaś sa o 44 trupurja (lenqe sako rig le jekhe komunikaciakere duje).
- O lokalo vakht (meridiano 0) sikavelas samo vaś i Čhon thaj e planeturi; vaś o sateliturja thaj asteroidurja dikh o vakht ando ORARIUM.

## O link e ORARIUM-esa (1.3.0)

TerRa thaj [ORARIUM](https://chiuta.github.io/orarium/) (o vakht pe sa o lumi) si phandade ande duj riga, prekal jekhutne linkuri, bi rețeaqo thaj bi serveroskoro:

- **O panelo "🕰 Vakht pe aver lumi"**: lokalo vakht (meridiano 0) pe Čhon thaj pe planeturi ando momento kotar i bara le vaktesqi, o aglo mesačo thaj i aglo mesaratori, o kuntos kotar o Kham thaj o semnalo "⚠ solarno konjunkcia". ↗ phuterel o trupo ando ORARIUM; 📡 phuterel o prozoro le transmisiaqo kotar "Murro than".
- **O modo "Ćeri" kotar aver trupo**: tel o alosaripen le dikhnesqo sikavelas o lokalo vakht pe trupo (vaś o lunarane sateliturja: solarno vakht pe Čhon), e linkurenca ko kartica le trupesqi thaj ko prozoro le transmisiaqo kotar tyo than.
- E turura **"Terminatorja"** thaj **"Pharavimata"**: ande sako ačhipen, jekh link "↗ Vakht pe trupo / pe Čhon ando ORARIUM".
- **"🔗 + ORARIUM"**: kopiil duj jekhutne linkuri (o dikhipen ando TerRa + o vakht/transmisia kotar o ORARIUM).
- E kalkulacie ando panelo xasnaren e isti formule sar o ORARIUM (IAU orientacie, simple Kepler efemeride; čačipen pe orda le minutenqi) thaj denas e isto rezultaturi.

## Jekhutno link (1.2.0)

O buton **"🔗 Jekhutno link"** kopiil e egzakto adresa le akanutne dikhipnasqi: o modo (2D / 3D / Ćeri), o dikhno ando modo Ćeri (kotar i Marsa, kotar o Io…), o momento (UTC) thaj o than. Kana phuterel, o link anel palpale o dikhipen, e vaktesa phandado (pauza) ando momento le linkostar. O formato si jekh kotor kotar i adresa, bi serveroskoro thaj bi rețeaqe maripena:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = o dikhno ando "Ćeri" (sar `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = o ISO momento ando UTC; `ll` = latitudo,longitudo.
- Parametre so našti si vaj na si ašarde ignorisarde. Xasnarelas thaj [ORARIUM](https://chiuta.github.io/orarium/) vaś e butonura "Dikh ando TerRa".

## Neve funkcie (1.1.0)

O kotor **"Lokale efemeride"** le panelosqo (o rindo le rezumosqo) thaj o prozoro **"Phutar e lokale efemeride"**, kalkulisarde lokalo, bi rețeaqo, e `FFF.ephem`, vaś "Murro than" thaj o momento ando kontrolo le vaktesqo (lenqe o simulisardo vakht):

- **Rezumo** ando panelo: ušćipen/ladžipen le Khameqo, i faza le Čhonesqi thaj o švetlo late.
- **Prozoro:** o Kham (ušćipen, trečipen, ladžipen, lungimos le diveseqo, sirdarimata), i Čhon (faza, švetlo, vik, distanca, ušćipen/ladžipen, aglune fazi) thaj jekh tabela e Khamesa, e Čhonesa thaj e planeturenca (ekliptikano longitudo e semnosa, ucipen/azimuto, ušćipen/ladžipen, zvezdani bari, elongacia).
- O časovo kolo vaś e ore: kotar o brauzeri ando kozom, šaj ovel nevikerdo (IANA anav).
- I phendi akuratnost si ando prozoro; e ore si zaokružime ko minuto.
- O interfejso si ande 8 čhiba (RO, EN, FR, IT, ES, PT, DE, HU), alosarde kotar o alosaripen le čhibaqo. E prevodurja fr/it/es/pt/de/hu si **automatikane thaj na kontrolisarde le čhibakere dženendar**.
- Dok o prozoro si phutardo, e taste-kratkopa le aplikaciaqe (`1`/`2`/`3`/`Space`/`N`) na kerena buti; `Esc` phandel o prozoro.

## Ghid le xasnaritorqo

1. Phutar i patrin; alos **2D**, **3D** vaj **Ćeri** kotar i bara opral.
2. Thov o than ando panelo "Murro than" (o buton "📍 Arakh" vaj e koordinate vastesa) vaś o ISS thavdimata, ciklurja thaj o dikhipen kotar i phuv.
3. Phutar ☰ vaś "Sluji" thaj e aver paneluri; thov o dromo so kames te dikhes.
4. Kontrolisar o vakht kotar i tela bara (pauza, sigipen, xutipena, "Egzakto momento"); "⦿ Palpale ko akanutno (živo)" anel palpale ko akanutno vakht.
5. Vučar te phirares/te rodes, ruljar vaj ćid duj ungle te baryares; čhu pe jekh satelito vaj pe jekh markeri vaś detalja thaj o orbitalo drom. Ando 3D modo, e taste `[` thaj `]` phirnena e perspektive le dikhipnasqe.
6. Vaś akanutne dateni: "⟲ Nevikeripen (online)" ando panelo le sateliturenqo; "↺ Palpale ko offline snimko" anel palpale e thode datenqe.
7. Živo thavdipen: ačh pe e butonura "Anel …" ande lenqe paneluri (si phande sar kozom).
8. Pharav i čhiba e butonea "EN"/"RO".

## Gar le TLE thaj o vik le datenqo (2.1.0)

- **Gar.** E elementurja le sateliturenqe si publikane TLE kotar o CelesTrak (daten kotar o 18-to Skvadrono le Kosmikane Aračhipnasqo). O thodo snimko ćidel 1.527 objekturi kotar e CelesTrak grupe `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) thaj `geo` (573), thaj o ISS, o Tiangong thaj o Hubble sar "sikade" objekturi. "⟲ Nevikeripen (online)" ladel i grupa so alosares kotar `celestrak.org` (rezervo: jekh ogledalo pe `raw.githubusercontent.com`).
- **Vik le thode snimkosqo.** Epohe maškar **2026-06-06 thaj 2026-07-01**, medijana **2026-06-28** (kalkulisardi kotar e daten ando fajlo; o egzakto dive le ladipnasqo na zapisisardilo, vaj o snimko ladilo ko 2026-07-01 vaj pale). Ko 2026-10-27 i medijana si ≈ 120 diveske phuri. E thana le sateliturenqe si aproksimativne vaś asavke phure elementurja; i aplikacia phenel kana si mai phurane sar 7 dives.
- **Ando aplikacia.** O panelo "Gar le datenqo (TLE)" akana sikavel o gar thaj o rinjaripen/medijana le epohenqo (vaś jekh ladino set: o vakht le ladipnasqo thaj i grupa; vaś jekh lokalo kopia: kana ladilo).
- **Offline kopia (neve).** Palal jekh uspešno nevikeripen, o palutno ladino set ačhol ando kado brauzeri (Cache Storage; na ando `localStorage`, na ando rezervne kopie `.fff.json`). O buton "💾 Palutne ladine dateni (lokalo kopia)" ladel les palpale bi internetosqo thaj "Šin i lokalo kopia" čhivel les avri. Kerel buti samo pe https vaj localhost (na kotar `file://`); seturi maj bare sar 6 MB na si zapisime. O snimko ačhol o gar kotar o kozom.
- **Ladžardipen.** I konverzia le TLE epohaqi ando Julijano dive sas 1–2 dive maj anglal, vaj o SGP4 propagisarelas 1–2 dive maj but thaj o sateliturja sas cirde ande bišaćhe thana. Palal o ladžardipen, 72 satelituri tikne orbitenqe kotar o snimko si jekhe e referencako biblioteka `sgp4` (Python) ži-ko 0,001 km ko +0, +6 o thaj +24 o; `tests/tle-cache.test.mjs` kontrolil o ISS. Na kontrolisardo: objekturi le durje kosmosqo (perioda > 225 min, lenqe e geostacionara), save xasnaren jekh simplo Kepler-J2 modelo.

## Privatnost thaj rețea

- I aplikacia na xasnarel cookie thaj nane laće analitika. O jekh so ačhol ando brauzeri si i alosardi čhiba le interfejsosqi (`localStorage`, čavi `terra.lang`); o aver kerel buti lokalo thaj ništo aver na ačhol. Ando 2.1.0, palal jekh uspešno nevikeripen o palutno ladino set TLE si thodo thaj ando Cache Storage (publikane dateni, ni kana bičhade khanči; šaj ovel čhivdo avri kotar o panelo).
- Bi tire kerimata, i aplikacia na kerel rețeaqe maripena. Kana phutares e online funkcie, o brauzeri xutilel direktno:
  - `celestrak.org` (sateliturenqe TLE) thaj, sar rezervo, `raw.githubusercontent.com` (jekh ogledalo le CelesTrak);
  - `services.swpc.noaa.gov` (kosmikano vremeno, aurorako ovalo) thaj `earthquake.usgs.gov` (phuvjakere ćhinde);
  - `api.open-meteo.com` (akanutno vremeno ando alosardo than);
  - `opendata.adsb.fi` thaj `api.adsb.lol` (avionura pashe tyo than, e koordinate si bičhade ando maripen);
  - `api.v2.sondehub.org` (balonura radiosonda), `api.rainviewer.com` thaj `tilecache.rainviewer.com` (meteorologikano radaro), `www.movebank.org` (dateni vaś o džuvdipen, publikane studie);
  - `corsproxy.io`, samo te čhives/xasnares jekh CORS proksi vaś e gara so na mukhen direkto drom; o proksi dikhel kodo maripen (i aplikacia phenel les eksplicito).
- I geolokacia ("📍 Arakh") si mangli samo kana čhu pe lake; e patrina vaś o ISS alarmo samo te phutares o alarmo.

- 1.1.0: e lokale efemeride na keren rețeaqe maripena thaj ništo na thon; xasnaren o "Murro than" so si dija thodo (i geolokacia "📍 Arakh" ačhol pe mangipen, sar anglal). O kit `fff-kit` (`core`, `label`, `bundle`, `ephem`) thol o buton le transparencaqo; ko startiripen ništo na pišinel ando `localStorage`. E online thavdimata listime opral na pharadile.
## Bilačhi pe kazurja UFO/UAP

I lista le kazurenqi dokumentil o phenipen thaj na phenel kaj si dolestar avri le phuvjatar. E phenipena dine realone dženenqe (dikhne, rodne, sientistura) si lime kotar i anavdi literatura thaj **na si kontrolisarde korkoro**; i bilačhi si thaj pe patrin (o panelo "Phende UFO" thaj o kotor "Vaś", RO/EN). I lista akana ćidel 94 kazurja (o teksto pe patrin phenel "maj but sar 70", so ačhol čačipe).

## Limiturja (neve funkcie)

- **Lokale efemeride — akuratnost.** Kana si keriko paralelo e JPL DE421/DE423: dikhle thana le Khameqe thaj le planeturenqe ≤ 3″ (Neptun ≤ 5″, Pluto ≤ 7″), Čhon ≤ 1,5″; ušćipen/ladžipen le Khameqo ≤ 6 s, le Čhonesqo ≤ 25 s; fazi ≤ 30 s. Paralelo e pyephem 4.2.1 (testo ando `tests/`): ušćipen/ladžipen ≤ 0,5 s, fazi ≤ 6 s, ucipen/azimuto ≤ 0,003°. E ore si zaokružime ko minuto. Ando čačipen o ušćipen/ladžipen le Khameqo si aver pe minutura (čačipni refrakcia, tereno, ucipen — na si modelisarde); ΔT si na-sigurno ≈ ±1 s ando 2027. Na si lačho vaś navigacia. E egzistentne kalkulacie le kartaqe/globusosqe/ćeresqe (terminatoro, Čhon, planeturi ando dikhipen) na sas mudarde thaj na sas pharade; o than le sateliturenqo ačhol thaj dependento kotar o vik le elementurenqo TLE.

## Testurja

`node tests/fff-r8.test.mjs` (Playwright kotar `/opt/node-tools`, lokalo Chromium, rețea phandli; `tests/_lib.mjs` si le ćidine ažutorencar). E referencako vrednosti si ando `tests/ref-c3a.json`: e momenta le ušćipnasqe/ladžipnasqe/trečipnasqe (Kham, Čhon; 5 thana × 4 dive), 56 momenta le fazenqe thaj 54 thana ucipen/azimuto, kalkulisarde nezavisno e **pyephem 4.2.1** (xasnardo samo offline te kerel e numere; nane kotor le aplikaciaqo). Sako testo si lesko prago ramome ando kodo; o testo le dostupnostiqo (axe-core, `bypassCSP`) kerel buti thaj ande phutarde dijaloguri/paneluri, ko 1280×800 thaj 360×740.

## Čhivipen lokalo / offline

Lad o `index.html` thaj phutar les ando brauzeri. O than le Khameqo, le Čhonesqo, le planeturenqo, o terminatoro, e pharavimata thaj o sateliturja ando thodo snimko kerena buti bi internetosqo; o nevikeripen le TLE thaj o živo thavdipen kamen internet.

## Licenca

MIT — dikh o fajlo LICENSE

## Audito

2026-10-10: kontrolisardo ando brauzeri kaj kana ladel thaj kana si ando pokoj ni jekh rețeaqo maripen na nikljol; e maripena avena samo pe e kerimata opisime opral. I patrin nas CSP politika; ko 2026-10-11 thodilo jekh, e `connect-src`/`img-src` limitisarde pe `https:` (na pe jekh phandli lista kotar hosturi), bokh o CORS proksi, i adresa GTFS-RT thaj o ikono BirdCast si čhivde le xasnaritoresa thaj šaj aven pe sako HTTPS domeno. I dostupnost sas ladžarde (anava vaś o prekidačurja, o baryaripen si mukhlo) bi funkcionalone pharavimata.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## SDP4 vaś o dur kosmos (2.2.0)

- E sateliturja e perioda ≥ 225 min (geostacionara, GPS, Molniya, 12-orengere orbite) akana si propagisarde e **SDP4** (lunisolarne perturbacie + geosinhrone thaj 12-orengere rezonance) ando than le simplo Kepler-J2 modelosqo; o Kepler-J2 modelo ačhol samo sar rezervo te o SDP4 phenel greshala.
- **Validisardo e Python biblioteka `sgp4` 2.27 (WGS-72):** 6.080 punkturi le durje kosmosqe kotar o thodo set (608 satelituri × 10 epohe, kotar −7 ži-ko +30 dive), maksimalo diferenca **2,7·10⁻⁸ km** (sigipen 3,7·10⁻¹² km/s), so ćidel e kazurja le rezonancaqe irez 0/1/2; o set le kontrolaqo Vallado (33 TLE, 225 durje punkturi): 2,4·10⁻⁹ km. I referenca ando `tests/sdp4-ref.json` (56 satelituri, 455 durje punkturi) kerelas nevo e `tests/gen-sdp4-ref.py`; `tests/sdp4.test.mjs`: 531/531.
- Limito: i validacia si paše i referencako implementacia SGP4/SDP4 pe TLE, na paše e merdine thana; e thode TLE si epohe le Junijoske 2026, vaj si ≈ 4 čhona phurane (dikh "Gar le datenqo (TLE)").

## Istoria / Lista le pharavimatenqi

### 2.2.0 — 2026-10-27
- SDP4 vaś o dur kosmos, validisardo paše `sgp4` (Python).

- **2.0.0 — 2026-10-26:** merdipen le distancaqo pe elipsoido WGS-84 (Vincenty) e ucipnasa le Khameqo ando alosardo momento.
- **1.7.8 — 2026-10-22:** Teksto thaj ciljurja: minimum 12 px ande kartice le alosaripnasqe (vrednosti le telemetriaqe, taguri), o brojačo le turosqo, e poruke vaś e taste thaj e kotora tele; e linkuri le efemeridenqe konzolaqe (↗ 📡 👁) si minimum 24 px (44 px pe krupne pokazivači). Nevo audito ko 360 thaj 1366 px: ni jekh ciljo tele 24 px thaj ni jekh teksto tele 12 px.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: ciljurja vaś o čhuvipen thaj minimalo baripen le tekstosqo; ciljurja vaś o čhuvipen thaj baripen le tekstosqo ladžarde.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, aračhipen katar clickjacking

### 1.7.5 — 2026-10-22
- Mobilo: o teksto si minimum 12 px thaj e butonura thaj e thana si e maj bare ciljurjenca pe tikne ekrani.
- Dostupnost: o than vaś pastirimo le TLE, e thana le žive thavdimatenqe (GTFS-RT, Movebank, BirdCast, CORS proksi) thaj e thana latitudo/longitudo akana si e anavenca so phenen e čitače le ekranosqe (8 čhiba).
- Pe tikne ekrani, o plutitoro buton "Buy Me a Coffee" garavel pes dok o panelo le kontrolenqo si phutardo, vaj na pharavel maj o teksto le panelosqo.

- 1.7.4 — 2026-10-22: **ladžardipen**: e anava le planeturenqe, o than Hubble, e etiketi "Sigo xutipen" thaj "Egzakto momento (lokalo)" thaj o tag le kartiqo UFO akana džan palal i čhiba le interfejsosqi; e listi le planeturenqe, le sikade objekturenqe thaj le punkturenqe Lagrange si keride nevo kana pharavel i čhiba.
### 22 oktobre 2026 (v1.7.3)
- Ladžardo o widget dive/rat ("Vakht pe trupo"): o rindo le Phuvjaqo akana na sikavel "kuntos kotar o Kham NaN°" vaj jekh nelogikano numero minutenqo ži-ko mesačo/mesaratori (o solarno džives le Phuvjaqo našlas ando tabela le periodenqi thaj o kuntos ko Kham kalkulisardolas vaś i Phuv paše korkoři).
- Interfejso: e paragrafe le ghidosqe, o kotor "Lad tire TLE", e etiketi le ciklurenqe, e kapšiuni le kazurenqe ("phende", "kotar 1981"), i legenda le kategorienqi le sateliturenqi, e butonura "Anglal/Palpale" thaj o anav/opisipen le patrinjaqo akana džan palal i čhiba le interfejsosqi ande sa e 8 čhiba.

### 21 oktobre 2026 (v1.7.2)
- I kartica Valea Plopului thaj o pas le turosqo sas pale ramome thaj atribuisarde: "pala o phenipena … anda ande anavde gara sar o angluno ašarde thaj le ekspertonenca ćidino kazo … na kontrolisardo nezavisno; o kazo ačhol disputo" (na si maj phendo sar fakto); o dive si "septembri 1972", o than "Poșești", o merdipen atribuisardo e Justin Capră "pala o phenipena". I kapšiuna le turosqi akana si prevedime ando fr/it/es/pt/de/hu (angloda ačhelas ando engleziko). O teksto Valea Plopului si ladžardo e ValeaPlopului1972; testo `tests/vp-case.test.mjs`.

### 19 oktobre 2026 (v1.6.0)
- Neve: "↗ Bolta" ando modo Ćeri (kotar i phuv): o isto momento thaj o isto than ando offline planetariumo Bolta; bi t= kana o vakht si "akana", garado avri 1900–2100.
- Privatnost: jekh than lino kotar o GPS si zaokružimo pe ~1 km ande linkuri ko ORARIUM thaj Bolta.
- "← palpale" vaś e gara ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons.
- O buton "← palpale" na si maj pharado le widgetosa Buy Me a Coffee (tele livo): bešel opral lestar.
- Jekh tikno phendipen "Tikneder akuratnost palal 2100: ΔT ekstrapolisardo, Pluto na si." (ro/en, hu/de prekal en) samo kana o simulisardo dive vaj kodo kotar `t=` ikljol avri 2100.

### 18 oktobre 2026 (v1.5.0)
- Nevo: o parametro `ufo=<case>` (sar `#v=2d&ufo=valea-plopului`) thol ando maškar i 2D karta pe o kazo kotar i lista UFO thaj phuterel i kartica, bi te pharavel "Murro than"; e na-džanle vrednosti si ignorisarde. `from=valeaplopului` sikavel o buton "← palpale" ko ValeaPlopului1972. O teksto le kazosqo na sas pharado.

### 18 oktobre 2026 (v1.4.0)
- Nevo: sa o 45 trupurja le ORARIUM-estar, e 15 thode trupurjenca (Phobos, Deimos, Hyperion, Charon, Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) sar dikhne thaj ciljurja; o panelo ORARIUM listil sa e trupurja, e linkurenca ande duj riga.

### 18 oktobre 2026 (v1.3.0)
- Nevo: o link e ORARIUM-esa (o panelo "Vakht pe aver lumi", baneri ando modo Ćeri, linkuri ande turura, ćidino link "🔗 + ORARIUM").

### 18 oktobre 2026 (v1.2.0)
- Nevo: jekhutno link (kotor le URL-estar) vaś o modo, o dikhno, o momento thaj o than, thaj o buton "🔗 Jekhutno link"; link e ORARIUM-esa.

### 14 oktobre 2026 (v1.1.0)
- Nevo: "Lokale efemeride" (rindo rezumo ando panelo + modalo prozoro: Kham, Čhon, fazi, planeturi, sirdarimata, nevikerdo časovo kolo, phendi akuratnost); ciklo čhibaqo RO/EN/HU/DE vaś e neve funkcie; o kit `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 kontrole, lenqe axe ande švetlo thaj tuno temi, ko 1280×800 thaj 360×740, e prozoro phutardo). Paralelo anglal/palal ko 1280×800: diference tele 0,05% pikseluri (šumo animaciaqo/WebGL), o snimko le ekranosqo na pharadilo; o neve kotor si ando panelo le kontrolenqo.

### 12 oktobre 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: i versia thaj o dive le palutne nevikeripnasqo si sikade ando aplikacia

### 11 oktobre 2026
- Ladžardo (jekh phuro bilačhipen le HTML strukturaqo): jekh avrutno `</div>` phandelas o panelo le kontrolenqo anglal vakht, vaj nao kotora (Faza le Čhonesqi, Planeturi, Murro than, Okolija pe phuv, Ciklurja thaj aver) peras avri kotar o panelo thaj našti sas te čhues pe lende; akana sa o 19 kotora si ando panelo, thaj o kontrolo le vaktesqo si le titlosa "Vakht — nakhlo / avutnipen".
- "Murro than": i decimalo vurma si lini (`44,43`), thaj e koordinate avri le intervalosqo den jekh poruka vaś greshala ando than te si ćhinde bi lafo.
- Jekh buton "⟳ Phirav i karta" ando kapo (samo 2D, pe tikno ekrano ande portreto) vaś sigo pharavipen maškar i vertikalo thaj i orizontalo karta; e etiketi ačhon lasne te genen ande orizontalo orientacia.
- Taste-kratkopa (1/2/3, Space, N), e EN prevodosa ando prozoro "Vaś".
- E etiketi pe 2D karta (stacie, planeturi, punkturi Lagrange, sondi, Kham, Čhon, sikade objekturi) na čhuven pes maj upre jekh pe aver: si čhivde vertikalo vaj ladžarde.
- CSP: `script-src` pe SHA-256 hash vaś e duj skripturi, bi `'unsafe-inline'` (e xutilipena ačhon `https:`).
- Pe telefonurja ande portreto i 2D karta startil akana ando modo "Vertikalo karta" (bharel o ekrano, e etiketi si maj lasne te genen); i opral bara si e polu-prozračno fonosa.
- O panelo "Gar le datenqo (TLE)" phenel kana e thode orbitale elementurja si phurane (>7 dive; ko 11.10.2026 o snimko si ~107 dive phuro, medijana epohaqi 2026-06-26): e thana le sateliturenqe si aproksimativne dok na si "Nevikeripen (online)".
- O ćidipen si ando `<main>` (axe: 0 violacie); jekh CSP sas thodo (`default-src 'none'`, bi avrutne skripturi, samo `https:` vaś e xutilipena).
- Na rezolvisardo: o baripen 2,1 MB (JPEG teksturi + thode daten Natural Earth); o paluno kompresiripen le fotografienqo ladžaravelas samo ~5% e dikhle xasnaribnasa.
