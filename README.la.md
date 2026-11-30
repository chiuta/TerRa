# Terra — Terra in tempore reali

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine retis:** plene pro tabula, Sole, Luna, planetis et instantaneo satellitum inserto; renovatio TLE et fontes vivi interrete egent (ultima copia TLE deposita sine retis rursus onerari potest in https/localhost)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tabula et globus Terrae cum termino diei et noctis, Luna, planetis, satellitibus et modo "Caelum" (planetarium), in uno fasciculo HTML.

**In vivo:** https://chiuta.github.io/TerRa/

![Imago ecrani](screenshot.en.png)

## Quid sit

Terra · tempus reale (titulus paginae: "Terra in tempore reali — Terminator · Luna · Satellites") in navigatro computat positionem Solis, Lunae, planetarum et satellitum eosque exhibet in tabula 2D, in globo 3D vel in visu planetarii ("Caelum"). Instantaneum datorum orbitalium in fasciculo insertum est, itaque etiam sine interrete operatur; fontes vivi facultativi sunt.

## Facultates

- **Mensura in ellipsoide (2.0.0):** botton "📏 Metiri distantiam (tabula 2D)" in tabula temporis. Duo puncta in tabula 2D tange ut distantiam geodaesicam in ellipsoide WGS-84 (formula Vincentii, cum casu referentiae Flinders Peak–Buninyong = 54 972,271 m comprobata), distantiam sphaericam, differentiam, azimuth initialem et finalem, et altitudinem Solis in utroque puncto pro momento electo (dies / crepusculum civile, nauticum, astronomicum / nox) obtineas. Pro punctis paene antipodalibus methodus non convergit et sola distantia sphaerica ostenditur. Nota: computatur in ellipsoide, non in geoide EGM (applicatio exemplar geoidis non habet).
- **Dies/nox ad diem electum:** iam praesto est (campus "Momentum exactum"); v2.0.0 altitudinem Solis in punctis mensuratis addit. **Deriva continentium non includitur:** applicatio data palaeogeographica non habet, nec ulla fingitur.
- Modi: **2D**, **3D** et **Caelum**, praeterea itinera ducta: "▶ Iter ductum", "🌓 Termini", "🌒 Eclipses" et "🛸 Casus UAP/UFO".
- Terminator diei et noctis in tempore reali computatus, luces urbium in parte nocturna, punctum subsolare, punctum sublunare et phasis Lunae.
- Moderatio temporis: pausa/lusus, celeritates (1×, 60×, 600×, 3600×, 1 dies/s), saltus celeres (−7d … +7d, ±1h) et "Momentum exactum (locale)"; "⦿ Reditus ad nunc (vivum)".
- Satellites per SGP4 (orbitae humiles) et SDP4 (spatium profundum: geostationarii, GPS, Molniya; subsidium Kepleri-J2 in errore) propagati; categoriae: stationes spatiales, oculo nudo visibiles, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, scientifici, meteorologici, observationis Terrae, geostationarii; onus TLE tui (textus vel fasciculus).
- Planetae et Pluto/Charon ut puncta subplanetaria; res notabiles (ISS, Tiangong, Hubble), puncta Lagrangiana et sondae (JWST, Gaia, Euclid, SOHO, DSCOVR); index UFO relatorum (narrationes documentat, originem extraterrestrem non asserit).
- Strata: fines, aquae territoriales, ora maris particulatim expressa, flumina et lacus (Natural Earth), urbes / metropoles, reticulum lat/long, relevium fractale procedurale, tabula verticalis pro telephonis mobilibus.
- Modus "Caelum": Via Lactea, obiecta Messier, sidera (constellationes), imbres meteorici, ecliptica, observator in terra vel in aliis corporibus; "Monstrare in caelum (AR)" cum pyxide magnetica/gyroscopio telephoni.
- Transitus ISS visibiles per 48 h, cum monitu (vibratio + notificatio); ambitus superficiei et aestus aequilibrii pro loco electo.
- Fontes vivi facultativi: aeronavigia (ADS-B), balloni radiosondae meteorologici, radar meteorologicum, tempestas spatialis NOAA (Kp, ventus solaris, radii X, ovalis auroralis), terrae motus USGS (24 h), Movebank, fons GTFS-RT per procuratorem.
- In telephono in situ verticali: botton "⟳ Rotare tabulam" (tabula verticalis / horizontalis).
- Interfacies in 8 linguis: RO, EN, FR, IT, ES, PT, DE, HU (selector linguae).
- Compendia claviaturae: `1` / `2` / `3` (2D / 3D / Caelum), `Space` (pausa / continuatio), `N` (reditus ad "nunc"), `[` et `]` (perspectiva 3D), `Esc`; inactiva dum in campo scribis. Etiam in fenestra "De applicatione" describuntur.

## Omnia corpora ORARII (1.4.0)

TerRa nunc quodque ex 45 corporibus [ORARII](https://chiuta.github.io/orarium/) et ut observatorem et ut metam habet: Solem, planetas, Lunam, satellites (inter quos Phobos, Deimos, Hyperion et Charon, nunc addita), planetas nanos et asteroides (Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) et cometam 67P. Aerostatum Veneris ad 50 km corpus separatum non est: a Venere conligatur.

- Orbitae asteroidum et planetarum nanorum elementis veris JPL SBDB utuntur; Ceres, Eros et Eris cum JPL Horizons congruunt (≤ 0,007 AU). Pro Bennu momentum perihelii ad ephemeridem JPL diei 2026-10-18 accommodatum est (elementa JPL epocham 2010 habent). Satellites novi eodem exemplari circulari simplificato quo cetera utuntur.
- Tabula "🕰 Tempus in aliis mundis" omnia 45 corpora enumerat, cum angulo a Sole et "⚠ coniunctio", et tribus nexibus in quaque linea: ↗ pagina in ORARIO, 📡 fenestra transmissionis ex loco tuo, 👁 caelum ex illo corpore, in TerRa.
- Vicissim ORARIUM "↗ TerRa" pro omnibus 44 corporibus habet (inclusa utraque extremitate paris communicationis).
- Tempus locale (meridianus 0) solum pro Luna et planetis apparet; pro satellitibus et asteroidibus tempus in ORARIO vide.

## Nexus cum ORARIO (1.3.0)

TerRa et [ORARIUM](https://chiuta.github.io/orarium/) (tempus in omnibus mundis) in utramque partem conligantur, per nexus singulares, sine rete et sine servitore:

- **Tabula "🕰 Tempus in aliis mundis"**: tempus locale (meridianus 0) in Luna et in planetis ad momentum in vecte temporis, proximum meridiem et proximam mediam noctem, angulus a Sole et signum "⚠ coniunctio solaris". ↗ corpus in ORARIO aperit; 📡 fenestram transmissionis ex "Loco meo" aperit.
- **Modus "Caelum" ex alio corpore**: sub selectore observatoris tempus locale in corpore apparet (pro satellitibus lunaribus: tempus solare in Luna), cum nexibus ad paginam corporis et ad fenestram transmissionis ex loco tuo.
- Itinera **"Termini"** et **"Eclipses"**: in qualibet statione nexus "↗ Tempus in corpore / in Luna in ORARIO".
- **"🔗 + ORARIUM"**: duos nexus singulares copiat (visum in TerRa + tempus/transmissionem congruentem in ORARIO).
- Computationes in tabula iisdem formulis quibus ORARIUM utuntur (orientationes IAU, ephemerides Keplerianae simplificatae; accuratio ordinis minutorum) et eosdem eventus dant.

## Nexus singularis (1.2.0)

Botton **"🔗 Nexus singularis"** inscriptionem exactam visus currentis copiat: modum (2D / 3D / Caelum), observatorem in modo Caelum (ex Marte, ex Io…), momentum (UTC) et locum. Cum aperitur, nexus visum restituit, tempore fixo (in pausa) ad momentum in nexu positum. Formatum est fragmentum inscriptionis, sine servitore et sine petitionibus retis:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = observator in "Caelo" (e.g. `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = momentum ISO in UTC; `ll` = latitudo,longitudo.
- Parametri absentes vel invalidi neglegentur. Etiam ab [ORARIO](https://chiuta.github.io/orarium/) pro bottonibus "Vide in TerRa" adhibetur.

## Novae facultates (1.1.0)

Sectio **"Ephemerides locales"** tabulae (linea summaria) et fenestra **"Aperire ephemerides locales"**, localiter computatae, sine rete, per `FFF.ephem`, pro "Loco meo" et momento in moderatione temporis (inclusa simulata):

- **Summarium** in tabula: ortus/occasus Solis, phasis Lunae et illuminatio eius.
- **Fenestra:** Sol (ortus, transitus, occasus, longitudo diei, crepuscula), Luna (phasis, illuminatio, aetas, distantia, ortus/occasus, proximae phases) et tabula cum Sole, Luna et planetis (longitudo ecliptica cum signo, altitudo/azimuth, ortus/occasus, magnitudo, elongatio).
- Zona horaria pro horis: ea navigatri per defectum, mutabilis (nomen IANA).
- Accuratio declarata in fenestra est; tempora ad minutum rotundantur.
- Interfacies 8 linguas habet (RO, EN, FR, IT, ES, PT, DE, HU), ex selectore linguae electas. Versiones fr/it/es/pt/de/hu **automaticae sunt et a nativis non comprobatae**.
- Dum fenestra aperta est, compendia claviaturae applicationis (`1`/`2`/`3`/`Space`/`N`) inactiva sunt; `Esc` fenestram claudit.

## Manuale usoris

1. Paginam aperi; ex vecte superiore **2D**, **3D** vel **Caelum** elige.
2. Locum in tabula "Locus meus" constitue (botton "📍 Detegere" vel coordinatae manuales) pro transitibus ISS, aestibus et visu e terra.
3. ☰ aperi pro "Stratis" et aliis tabulis; signa quae videre vis.
4. Tempus ex vecte inferiore moderare (pausa, celeritas, saltus, "Momentum exactum"); "⦿ Reditus ad nunc (vivum)" ad tempus currens redit.
5. Trahe ad rotandum/movendum, rotula vel pressione digitorum ad zoom; satellitem vel signum tange pro singulis et semita orbitali. In modo 3D claves `[` et `]` perspectivas visus vicissim mutant.
6. Pro datis currentibus: "⟲ Renovare (interrete)" in tabula satellitum; "↺ Reditus ad instantaneum sine retis" ad data inserta redit.
7. Fontes vivi: bottones "Arcessere …" in tabulis respectivis preme (per defectum inactivi sunt).
8. Linguam bottone "EN"/"RO" muta.

## Fons TLE et aetas datorum (2.1.0)

- **Fons.** Elementa satellitum sunt TLE publici ex CelesTrak (data a 18th Space Defense Squadron). Instantaneum insertum 1 527 obiecta continet ex gregibus CelesTrak `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) et `geo` (573), praeterea ISS, Tiangong et Hubble ut obiecta "notabilia". "⟲ Renovare (interrete)" gregem a te electum ex `celestrak.org` deponit (subsidium: speculum in `raw.githubusercontent.com`).
- **Aetas instantanei inserti.** Epochae inter **2026-06-06 et 2026-07-01**, mediana **2026-06-28** (ex datis in fasciculo computata; dies depositionis exactus non est notatus, itaque instantaneum die 2026-07-01 vel postea captum est). Die 2026-10-27 mediana est ≈ 120 dierum vetusta. Positiones satellitum pro elementis tam vetustis approximatae sunt; applicatio monet cum septem diebus vetustiora sunt.
- **In applicatione.** Tabula "Fons datorum (TLE)" nunc fontem et ambitum/medianam epocharum ostendit (pro copia deposita: tempus depositionis et gregem; pro copia locali: quando deposita sit).
- **Copia sine retis (nova).** Post renovationem prosperam, ultima copia deposita in hoc navigatro servatur (Cache Storage; non in `localStorage`, non in tutelis `.fff.json`). Botton "💾 Ultima data deposita (copia localis)" eam sine interrete rursus oneratur et "Delere copiam localem" eam removet. Solum in https vel localhost operatur (non ex `file://`); copiae supra 6 MB non servantur. Instantaneum fons per defectum manet.
- **Correctio.** Conversio epochae TLE in diem Iulianum 1–2 dies nimis mature erat, itaque SGP4 per 1–2 dies nimis diu propagabat et satellites in locis erroneis pingebantur. Post correctionem, 72 satellites orbitae humilis ex instantaneo cum bibliotheca referentiae `sgp4` (Python) ad 0,001 km in +0, +6 h et +24 h congruunt; `tests/tle-cache.test.mjs` ISS comprobat. Non comprobata: obiecta spatii profundi (periodus > 225 min, inclusis geostationariis), quae exemplari simplificato Kepleri-J2 utuntur.

## Secretum et rete

- Applicatio crustulis non utitur et analytica non habet. Sola res in navigatro servata est lingua interfaciei electa (`localStorage`, clavis `terra.lang`); cetera localiter operantur et nihil aliud reponitur. In 2.1.0, post renovationem prosperam ultima copia TLE etiam in Cache Storage servatur (data publica, numquam alio missa; e tabula deleri potest).
- Sine actionibus tuis, applicatio nullas petitiones retis facit. Cum facultates interretiales actuas, navigator directe contactat:
  - `celestrak.org` (TLE satellitum) et, ut subsidium, `raw.githubusercontent.com` (speculum CelesTrak);
  - `services.swpc.noaa.gov` (tempestas spatialis, ovalis auroralis) et `earthquake.usgs.gov` (terrae motus);
  - `api.open-meteo.com` (tempestas currens in loco electo);
  - `opendata.adsb.fi` et `api.adsb.lol` (aeronavigia circa locum tuum, coordinatae in petitione mittuntur);
  - `api.v2.sondehub.org` (balloni radiosondae), `api.rainviewer.com` et `tilecache.rainviewer.com` (radar meteorologicum), `www.movebank.org` (data animalium, studia publica);
  - `corsproxy.io`, solum si procuratorem CORS pro fontibus accessum directum non permittentibus inscribis/adhibes; procurator illam petitionem videt (applicatio expresse monet).
- Geolocatio ("📍 Detegere") solum cum premitur petitur; notificationes pro monitu ISS solum si monitum actuas.

- 1.1.0: ephemerides locales nullas petitiones retis faciunt et nihil reponunt; "Locum meum" iam constitutum adhibent (geolocatio "📍 Detegere" ad petitionem manet, ut antea). Instrumentarium `fff-kit` (`core`, `label`, `bundle`, `ephem`) botton perspicuitatis addit; in initio nihil in `localStorage` scribit. Fontes interretiales supra enumerati non mutati sunt.
## Nota de casibus UFO/UAP

Index casuum narrationes documentat et originem extraterrestrem non asserit. Assertiones personis veris (testibus, investigatoribus, doctis) adscriptae ex litteris citatis reproducuntur et **independenter comprobatae non sunt**; nota etiam in pagina apparet (tabula "UFO relati" et sectio "De applicatione", RO/EN). Index nunc 94 casus continet (textus in pagina "plus quam 70" dicit, quod verum manet).

## Limites (novae facultates)

- **Ephemerides locales — accuratio.** Cum JPL DE421/DE423 comparatae: positiones apparentes Solis et planetarum ≤ 3″ (Neptunus ≤ 5″, Pluto ≤ 7″), Luna ≤ 1,5″; ortus/occasus Solis ≤ 6 s, Lunae ≤ 25 s; phases ≤ 30 s. Cum pyephem 4.2.1 (probatio in `tests/`) comparatae: ortus/occasus ≤ 0,5 s, phases ≤ 6 s, alt/az ≤ 0,003°. Tempora ad minutum rotundantur. In re ortus/occasus solis minutis differunt (refractio vera, terrenum, altitudo — non exemplata); ΔT incertum est ≈ ±1 s in 2027. Ad navigationem non idoneae. Computationes tabulae/globi/caeli exstantes (terminator, Luna, planetae in conspectu) non substitutae nec mutatae sunt; positio satellitum ab aetate elementorum TLE pendet.

## Probationes

`node tests/fff-r8.test.mjs` (Playwright ex `/opt/node-tools`, Chromium locale, rete clausum; `tests/_lib.mjs` auxilia communia habet). Valores referentiae in `tests/ref-c3a.json` sunt: momenta ortus/occasus/transitus (Sol, Luna; 5 loca × 4 dies), 56 momenta phasium et 54 positiones alt/az, independenter cum **pyephem 4.2.1** computata (solum sine retis ad numeros generandos adhibitum; pars applicationis non est). Quaeque probatio limen suum in codice scriptum habet; probatio accessibilitatis (axe-core, `bypassCSP`) etiam in dialogis/tabulis apertis, ad 1280×800 et 360×740, fit.

## Operatio localis / sine retis

Deposita `index.html` et in navigatro aperi. Positio Solis, Lunae, planetarum, terminatoris, eclipsium et satellitum in instantaneo inserto sine interrete operatur; renovatio TLE et fontes vivi interrete egent.

## Licentia

MIT — vide fasciculum LICENSE

## Auditio

2026-10-10: in navigatro comprobatum est in onere et in quiete nullam petitionem retis exire; petitiones solum in actionibus supra descriptis apparent. Pagina politicam CSP non habebat; die 2026-10-11 una addita est, cum `connect-src`/`img-src` ad `https:` limitatis (non ad indicem fixum hospitum), quia procurator CORS, inscriptio GTFS-RT et imago BirdCast ab usore inscribuntur et in quovis dominio HTTPS esse possunt. Accessibilitas correcta est (nomina pro commutatoribus, zoom permissum) sine mutationibus functionalibus.

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Contactus: alexio@trom.tf

## SDP4 pro spatio profundo (2.2.0)

- Satellites cum periodo ≥ 225 min (geostationarii, GPS, Molniya, orbitae 12 horarum) nunc per **SDP4** (perturbationes lunisolares + resonantiae geosynchronae et 12 horarum) propagantur loco exemplaris simplificati Kepleri-J2; exemplar Kepleri-J2 solum ut subsidium manet si SDP4 errorem nuntiat.
- **Cum bibliotheca Python `sgp4` 2.27 (WGS-72) comprobatum:** 6 080 puncta spatii profundi ex copia inserta (608 satellites × 10 epochae, a −7 ad +30 dies), deviatio maxima **2,7·10⁻⁸ km** (velocitas 3,7·10⁻¹² km/s), casus resonantiae irez 0/1/2 complectens; copia verificationis Vallado (33 TLE, 225 puncta profunda): 2,4·10⁻⁹ km. Referentia in `tests/sdp4-ref.json` (56 satellites, 455 puncta profunda) cum `tests/gen-sdp4-ref.py` regeneratur; `tests/sdp4.test.mjs`: 531/531.
- Limes: validatio contra exsecutionem referentiae SGP4/SDP4 in TLE fit, non contra positiones mensuratas; TLE inserti epochas Iunii 2026 habent, itaque circiter 4 menses vetusti sunt (vide "Fons datorum (TLE)").

## Historia / Acta mutationum

### 2.2.0 — 2026-10-27
- SDP4 pro spatio profundo, cum `sgp4` (Python) comprobatum.

- **2.0.0 — 2026-10-26:** mensura distantiae in ellipsoide WGS-84 (Vincenty) cum altitudine Solis ad momentum electum.
- **1.7.8 — 2026-10-22:** Textus et metae: minimum 12 px in cartis selectionis (valores telemetriae, tesserae), numerator itineris, monita claviaturae et notae pedis; nexus consolae ephemeridum (↗ 📡 👁) saltem 24 px sunt (44 px in indicibus grossis). Iterata auditio ad 360 et 1366 px: nulla meta infra 24 px nec ullus textus infra 12 px.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: metae tactiles et magnitudo textus minima; metae tactiles et magnitudo textus correctae.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterationes, tutela contra clickjacking

### 1.7.5 — 2026-10-22
- Mobile: textus saltem 12 px est et bottones et campi metas tactiles maiores in ecranis angustis habent.
- Accessibilitas: capsa TLE inserendi, campi fontium vivorum (GTFS-RT, Movebank, BirdCast, procurator CORS) et campi latitudinis/longitudinis nunc nomina a lectoribus ecrani enuntiata habent (8 linguae).
- In ecranis angustis botton fluitans “Buy Me a Coffee” celatur dum tabula moderationum aperta est, itaque textum tabulae non iam tegit.

- 1.7.4 — 2026-10-22: **correctio**: nomina planetarum, ingressus Hubble, tituli “Saltus celer” et “Momentum exactum (locale)” et tessera cartae UFO nunc linguam interfaciei sequuntur; indices planetarum, obiectorum notabilium et punctorum Lagrangianorum in mutatione linguae reaedificantur.
### 22 Octobris 2026 (v1.7.3)
- Instrumentum diei/noctis ("Tempus in corpore") correctum: linea Terrae non iam "angulus a Sole NaN°" nec numerum absurdum minutorum usque ad meridiem/mediam noctem ostendit (dies solaris Terrae in tabula periodorum deerat et angulus ad Solem pro Terra contra se ipsam computabatur).
- Interfacies: paragraphi manualis, sectio "Onerare TLE tuum", tituli aestuum, inscriptiones casuum ("relationes", "ab 1981"), legenda categoriarum satellitum, bottones "Ante/Retro" et titulus/descriptio paginae nunc linguam interfaciei in omnibus 8 linguis sequuntur.

### 21 Octobris 2026 (v1.7.2)
- Carta et gradus itineris Valea Plopului reformulata et adscripta sunt: "secundum narrationes … in fontibus citatis ut primus casus attestatus et a peritis aestimatus praesentatus … non independenter comprobatus; casus disputatus manet" (non iam ut factum affirmatur); dies est "Septembris 1972", locus "Poșești", mensura Iustino Capră "secundum narrationes" adscripta. Inscriptio itineris nunc in fr/it/es/pt/de/hu translata est (antea ad Anglicam recidebat). Textus Valea Plopului cum ValeaPlopului1972 conformatus est; probatio `tests/vp-case.test.mjs`.

### 19 Octobris 2026 (v1.6.0)
- Novum: "↗ Bolta" in modo Caelum (e terra): idem momentum et idem Locus in planetario sine retis Bolta; nullum t= cum tempus est "nunc", extra annos 1900–2100 celatum.
- Secretum: Locus ex GPS sumptus ad ~1 km rotundatur in nexibus ad ORARIUM et Bolta.
- "← retro" pro fontibus ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons.
- Botton "← retro" non iam a widget Buy Me a Coffee (in angulo sinistro inferiore) tegitur: supra eum sedet.
- Monitum discretum "Accuratio minuta post 2100: ΔT extrapolatum, Pluto non praesto." (ro/en, hu/de per en) solum cum dies simulatus vel is ex `t=` annum 2100 excedit.

### 18 Octobris 2026 (v1.5.0)
- Novum: parametrus `ufo=<casus>` (e.g. `#v=2d&ufo=valea-plopului`) tabulam 2D in casu ex indice UFO centrat et cartam aperit, "Loco meo" non mutato; valores ignoti neglegentur. `from=valeaplopului` botton "← retro" ad ValeaPlopului1972 ostendit. Textus casus non mutatus est.

### 18 Octobris 2026 (v1.4.0)
- Novum: omnia 45 corpora ORARII, cum 15 corporibus additis (Phobos, Deimos, Hyperion, Charon, Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) ut observatoribus et metis; tabula ORARII omnia corpora enumerat, cum nexibus in utramque partem.

### 18 Octobris 2026 (v1.3.0)
- Novum: nexus cum ORARIO (tabula "Tempus in aliis mundis", vexillum in modo Caelum, nexus in itineribus, nexus coniunctus "🔗 + ORARIUM").

### 18 Octobris 2026 (v1.2.0)
- Novum: nexus singularis (fragmentum URL) pro modo, observatore, momento et loco, praeterea botton "🔗 Nexus singularis"; nexus cum ORARIO.

### 14 Octobris 2026 (v1.1.0)
- Novum: "Ephemerides locales" (linea summaria in tabula + fenestra modalis: Sol, Luna, phases, planetae, crepuscula, zona horaria mutabilis, accuratio declarata); cyclus linguarum RO/EN/HU/DE pro novis facultatibus; instrumentarium `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 comprobationes, inclusa axe in thematibus claro et obscuro, ad 1280×800 et 360×740, cum fenestra aperta). Comparatio ante/post ad 1280×800: differentiae infra 0,05% pixelorum (strepitus animationis/WebGL), imago ecrani non mutata est; nova sectio in tabula moderationum est.

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026
- Correctum (vitium diuturnum structurae HTML): `</div>` superfluum tabulam moderationum praemature claudebat, itaque novem sectiones (Phasis Lunae, Planetae, Locus meus, Ambitus superficiei, Aestus etc.) e tabula excidebant nec tangi poterant; nunc omnes 19 sectiones in tabula sunt, et moderatio temporis titulum "Tempus — praeteritum / futurum" habet.
- "Locus meus": comma decimalis accipitur (`44,43`), et coordinatae extra ambitum nuntium erroris dant loco silenter praecidi.
- Botton "⟳ Rotare tabulam" in capite (solum 2D, in ecrano angusto in situ verticali) ad celerem mutationem inter tabulam verticalem et horizontalem; tituli in orientatione horizontali legibiles manent.
- Compendia claviaturae (1/2/3, Space, N), cum translatione EN in fenestra "De applicatione".
- Tituli in tabula 2D (stationes, planetae, puncta Lagrangiana, sondae, Sol, Luna, obiecta notabilia) non iam se tegunt: vertice moventur vel omittuntur.
- CSP: `script-src` per SHA-256 hash pro duobus scriptis, sine `'unsafe-inline'` (coniunctiones `https:` manent).
- In telephonis in situ verticali tabula 2D nunc in modo "Tabula verticalis" incipit (ecranum implet, tituli facilius leguntur); vectis superior fundum semitransparens habet.
- Tabula "Fons datorum (TLE)" monet cum elementa orbitalia inserta vetusta sunt (>7 dies; die 11.10.2026 instantaneum ~107 dies vetustum est, epocha mediana 2026-06-26): positiones satellitum approximatae sunt donec "Renovare (interrete)".
- Contentum in `<main>` involutum est (axe: 0 violationes); CSP addita est (`default-src 'none'`, nulla scripta externa, solum `https:` pro coniunctionibus).
- Non soluta: magnitudo 2,1 MB (texturae JPEG + data Natural Earth inserta); imagines recompressae solum ~5% lucrarentur cum damno visibili.
