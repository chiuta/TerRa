# Terra — Zem v reálnom čase

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne pre mapu, Slnko, Mesiac, planéty a vstavaný snímok satelitov; aktualizácia TLE a živé zdroje potrebujú internet (naposledy stiahnutú sadu TLE možno offline znova načítať na https/localhost)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mapa a glóbus Zeme s terminátorom dňa a noci, Mesiacom, planétami, satelitmi a režimom „Obloha“ (planetárium), v jedinom súbore HTML.

**Naživo:** https://chiuta.github.io/TerRa/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Terra · v reálnom čase (titulok stránky: „Zem v reálnom čase — Terminátor · Mesiac · Satelity“) počíta v prehliadači polohu Slnka, Mesiaca, planét a satelitov a zobrazuje ich na 2D mape, na 3D glóbuse alebo v planetáriovom zobrazení („Obloha“). Snímok obežných dát je vložený do súboru, takže funguje aj bez internetu; živé zdroje sú voliteľné.

## Funkcie

- **Meranie na elipsoide (2.0.0):** tlačidlo „📏 Zmerať vzdialenosť (2D mapa)“ v paneli času. Klepnite na dva body na 2D mape a získate geodetickú vzdialenosť na elipsoide WGS-84 (Vincentyho vzorec, overený na referenčnom prípade Flinders Peak–Buninyong = 54 972,271 m), sférickú vzdialenosť, rozdiel, počiatočný a koncový azimut a výšku Slnka v každom bode pre zvolený okamih (deň / občianske, námorné, astronomické súmrak / noc). Pre takmer protiľahlé body metóda nekonverguje a zobrazí sa iba sférická vzdialenosť. Poznámka: výpočet prebieha na elipsoide, nie na geoide EGM (aplikácia nemá model geoidu).
- **Deň/noc k zvolenému dátumu:** už je dostupné (pole „Presný okamih“); verzia 2.0.0 pridáva výšku Slnka v meraných bodoch. **Kontinentálny drift nie je zahrnutý:** aplikácia nemá paleogeografické údaje a žiadne sa nevymýšľajú.
- Režimy: **2D**, **3D** a **Obloha**, plus sprevádzané prehliadky: „▶ Sprevádzaná prehliadka“, „🌓 Terminátory“, „🌒 Zatmenia“ a „🛸 Prípady UAP/UFO“.
- Terminátor dňa a noci počítaný v reálnom čase, svetlá miest na nočnej strane, subsolárny bod, sublunárny bod a fáza Mesiaca.
- Ovládanie času: pauza/prehrávanie, rýchlosti (1×, 60×, 600×, 3600×, 1 deň/s), rýchle skoky (−7 d … +7 d, ±1 h) a „Presný okamih (miestny)“; „⦿ Späť na súčasnosť (naživo)“.
- Satelity propagované pomocou SGP4 (nízke dráhy) a SDP4 (hlboký vesmír: geostacionárne, GPS, Molnija; pri chybe náhradný model Kepler-J2); kategórie: vesmírne stanice, viditeľné voľným okom, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, vedecké, meteorologické, pozorovanie Zeme, geostacionárne; načítanie vlastných TLE (text alebo súbor).
- Planéty a Pluto/Charón ako subplanetárne body; pozoruhodné objekty (ISS, Tiangong, Hubble), Lagrangeove body a sondy (JWST, Gaia, Euclid, SOHO, DSCOVR); zoznam hlásených UFO (dokumentuje svedectvá, netvrdí mimozemský pôvod).
- Vrstvy: hranice, teritoriálne vody, podrobná pobrežná čiara, rieky a jazerá (Natural Earth), mestá / hlavné mestá, mriežka zemepisnej šírky/dĺžky, procedurálny fraktálny reliéf, zvislá mapa pre mobily.
- Režim „Obloha“: Mliečna dráha, Messierove objekty, súhvezdia, meteorické roje, ekliptika, pozorovateľ na zemi alebo na iných telesách; „Zamieriť na oblohu (AR)“ pomocou kompasu/gyroskopu telefónu.
- Viditeľné prelety ISS počas 48 h s upozornením (vibrácia + oznámenie); povrchové prostredie a rovnovážne prílivy pre zvolené miesto.
- Voliteľné živé zdroje: lietadlá (ADS-B), meteorologické rádiosondážne balóny, meteorologický radar, vesmírne počasie NOAA (Kp, slnečný vietor, röntgenové žiarenie, polárna žiara), zemetrasenia USGS (24 h), Movebank, zdroj GTFS-RT cez proxy.
- Na telefóne v orientácii na výšku: tlačidlo „⟳ Otočiť mapu“ (zvislá / vodorovná mapa).
- Rozhranie v 8 jazykoch: RO, EN, FR, IT, ES, PT, DE, HU (výber jazyka).
- Klávesové skratky: `1` / `2` / `3` (2D / 3D / Obloha), `Space` (pauza / pokračovanie), `N` (späť na „teraz“), `[` a `]` (3D perspektíva), `Esc`; sú neaktívne, kým píšete do poľa. Sú opísané aj v okne „O aplikácii“.

## Všetky telesá ORARIUM (1.4.0)

TerRa má teraz ako pozorovateľa a cieľ každé zo 45 telies z [ORARIUM](https://chiuta.github.io/orarium/): Slnko, planéty, Mesiac, satelity (vrátane Phobosu, Deimosu, Hyperiona a Charónu, pridaných teraz), trpasličie planéty a asteroidy (Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) a kométu 67P. Aerostat vo výške 50 km nad Venušou nie je samostatné teleso: odkaz naň vedie z Venuše.

- Dráhy asteroidov a trpasličích planét používajú skutočné prvky JPL SBDB; Ceres, Eros a Eris sa zhodujú s JPL Horizons (≤ 0,007 AU). Pre Bennu je okamih perihélia upravený podľa efemeridy JPL z 2026-10-18 (prvky JPL majú epochu 2010). Nové satelity používajú rovnaký zjednodušený kruhový model ako ostatné.
- Panel „🕰 Čas na iných svetoch“ uvádza všetkých 45 telies s uhlom od Slnka a „⚠ konjunkcia“ a s tromi odkazmi v každom riadku: ↗ karta v ORARIUM, 📡 okno prenosu z vašej polohy, 👁 obloha z tohto telesa v TerRa.
- Naopak, ORARIUM má „↗ TerRa“ pre všetkých 44 telies (vrátane každého konca komunikačného páru).
- Miestny čas (nultý poludník) sa zobrazuje len pre Mesiac a planéty; pre satelity a asteroidy pozrite čas v ORARIUM.

## Prepojenie s ORARIUM (1.3.0)

TerRa a [ORARIUM](https://chiuta.github.io/orarium/) (čas na všetkých svetoch) sú prepojené oboma smermi jedinečnými odkazmi, bez siete a bez servera:

- **Panel „🕰 Čas na iných svetoch“**: miestny čas (nultý poludník) na Mesiaci a na planétach v okamihu na časovej lište, najbližšie poludnie a najbližšia polnoc, uhol od Slnka a signál „⚠ slnečná konjunkcia“. ↗ otvorí teleso v ORARIUM; 📡 otvorí okno prenosu z „Mojej polohy“.
- **Režim „Obloha“ z iného telesa**: pod výberom pozorovateľa sa zobrazí miestny čas na telese (pre mesačné satelity: slnečný čas na Mesiaci) s odkazmi na kartu telesa a na okno prenosu z vašej polohy.
- Prehliadky **„Terminátory“** a **„Zatmenia“**: pri každej zastávke odkaz „↗ Čas na telese / na Mesiaci v ORARIUM“.
- **„🔗 + ORARIUM“**: skopíruje dva jedinečné odkazy (zobrazenie v TerRa + zodpovedajúci čas/prenos v ORARIUM).
- Výpočty v paneli používajú rovnaké vzorce ako ORARIUM (orientácie IAU, zjednodušené keplerovské efemeridy; presnosť rádovo v minútach) a dávajú identické výsledky.

## Jedinečný odkaz (1.2.0)

Tlačidlo **„🔗 Jedinečný odkaz“** skopíruje presnú adresu aktuálneho zobrazenia: režim (2D / 3D / Obloha), pozorovateľa v režime Obloha (z Marsu, z Io…), okamih (UTC) a miesto. Po otvorení odkaz obnoví zobrazenie s časom zafixovaným (pozastaveným) na okamihu v odkaze. Formát je fragment adresy, bez servera a bez sieťových požiadaviek:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = pozorovateľ v režime „Obloha“ (napr. `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = okamih ISO v UTC; `ll` = zemepisná šírka,zemepisná dĺžka.
- Chýbajúce alebo neplatné parametre sa ignorujú. Používa ich aj [ORARIUM](https://chiuta.github.io/orarium/) pre tlačidlá „Zobraziť v TerRa“.

## Nové funkcie (1.1.0)

Sekcia **„Miestne efemeridy“** v paneli (súhrnný riadok) a okno **„Otvoriť miestne efemeridy“**, počítané lokálne, bez siete, pomocou `FFF.ephem`, pre „Moju polohu“ a okamih v ovládaní času (vrátane simulovaného času):

- **Súhrn** v paneli: východ/západ Slnka, fáza Mesiaca a jeho osvetlenie.
- **Okno:** Slnko (východ, prechod, západ, dĺžka dňa, súmraky), Mesiac (fáza, osvetlenie, vek, vzdialenosť, východ/západ, nasledujúce fázy) a tabuľka so Slnkom, Mesiacom a planétami (znamienková ekliptikálna dĺžka, výška/azimut, východ/západ, magnitúda, elongácia).
- Časové pásmo pre hodiny: predvolene prehliadača, upraviteľné (názov IANA).
- Deklarovaná presnosť je uvedená v okne; časy sú zaokrúhlené na minútu.
- Rozhranie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU), vyberá sa vo výbere jazyka. Preklady fr/it/es/pt/de/hu sú **automatické a nie sú overené rodenými hovorcami**.
- Kým je okno otvorené, klávesové skratky aplikácie (`1`/`2`/`3`/`Space`/`N`) sú neaktívne; `Esc` okno zatvorí.

## Používateľská príručka

1. Otvorte stránku; v hornej lište zvoľte **2D**, **3D** alebo **Obloha**.
2. Nastavte polohu v paneli „Moja poloha“ (tlačidlo „📍 Zistiť“ alebo ručné súradnice) pre prelety ISS, prílivy a pohľad zo zeme.
3. Otvorte ☰ pre „Vrstvy“ a ďalšie panely; zaškrtnite, čo chcete vidieť.
4. Ovládajte čas zo spodnej lišty (pauza, rýchlosť, skoky, „Presný okamih“); „⦿ Späť na súčasnosť (naživo)“ vráti aktuálny čas.
5. Ťahaním otáčajte/posúvajte, kolieskom alebo štipnutím približujte; klepnutím na satelit alebo značku zobrazíte podrobnosti a dráhu. V režime 3D klávesy `[` a `]` prepínajú perspektívy zobrazenia.
6. Pre aktuálne údaje: „⟲ Aktualizovať (online)“ v paneli satelitov; „↺ Späť na offline snímok“ vráti vložené údaje.
7. Živé zdroje: stlačte tlačidlá „Stiahnuť …“ v príslušných paneloch (predvolene sú vypnuté).
8. Jazyk zmeníte tlačidlom „EN“/„RO“.

## Zdroj TLE a vek údajov (2.1.0)

- **Zdroj.** Prvky satelitov sú verejné TLE z CelesTrak (údaje 18. peruti vesmírnej obrany). Vložený snímok obsahuje 1 527 objektov zo skupín CelesTrak `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) a `geo` (573), plus ISS, Tiangong a Hubble ako „pozoruhodné“ objekty. „⟲ Aktualizovať (online)“ stiahne zvolenú skupinu z `celestrak.org` (náhradne: zrkadlo na `raw.githubusercontent.com`).
- **Vek vloženého snímku.** Epochy medzi **2026-06-06 a 2026-07-01**, medián **2026-06-28** (vypočítané z údajov v súbore; presný dátum stiahnutia nebol zaznamenaný, takže snímok bol urobený 2026-07-01 alebo neskôr). K 2026-10-27 je medián starý ≈ 120 dní. Polohy satelitov sú pri takto starých prvkoch približné; aplikácia upozorní, keď sú staršie ako 7 dní.
- **V aplikácii.** Panel „Zdroj údajov (TLE)“ teraz zobrazuje zdroj a rozsah/medián epoch (pre stiahnutú sadu: čas stiahnutia a skupinu; pre miestnu kópiu: kedy bola stiahnutá).
- **Offline kópia (nové).** Po úspešnej aktualizácii sa naposledy stiahnutá sada uchová v tomto prehliadači (Cache Storage; nie v `localStorage`, nie v zálohách `.fff.json`). Tlačidlo „💾 Naposledy stiahnuté údaje (miestna kópia)“ ju znova načíta bez internetu a „Odstrániť miestnu kópiu“ ju odstráni. Funguje len na https alebo localhost (nie z `file://`); sady nad 6 MB sa neukladajú. Predvoleným zdrojom zostáva snímok.
- **Oprava.** Prevod epochy TLE na juliánsky dátum bol o 1–2 dni skorý, takže SGP4 propagovalo o 1–2 dni príliš dlho a satelity sa kreslili na nesprávnych miestach. Po oprave sa 72 satelitov na nízkych dráhach zo snímku zhoduje s referenčnou knižnicou `sgp4` (Python) na 0,001 km pri +0, +6 h a +24 h; `tests/tle-cache.test.mjs` kontroluje ISS. Neoverené: objekty hlbokého vesmíru (perióda > 225 min, vrátane geostacionárnych), ktoré používajú zjednodušený model Kepler-J2.

## Súkromie a sieť

- Aplikácia nepoužíva cookies a nemá analytiku. Jediné, čo sa v prehliadači uchováva, je zvolený jazyk rozhrania (`localStorage`, kľúč `terra.lang`); zvyšok beží lokálne a nič iné sa neukladá. Vo verzii 2.1.0 sa po úspešnej aktualizácii uchováva v Cache Storage aj naposledy stiahnutá sada TLE (verejné údaje, nikdy nikam neodosielané; odstrániteľné z panela).
- Bez vašich akcií aplikácia nevykonáva žiadne sieťové požiadavky. Keď zapnete online funkcie, prehliadač sa spojí priamo s:
  - `celestrak.org` (TLE satelitov) a náhradne `raw.githubusercontent.com` (zrkadlo CelesTrak);
  - `services.swpc.noaa.gov` (vesmírne počasie, polárna žiara) a `earthquake.usgs.gov` (zemetrasenia);
  - `api.open-meteo.com` (aktuálne počasie na zvolenom mieste);
  - `opendata.adsb.fi` a `api.adsb.lol` (lietadlá v okolí vašej polohy, súradnice sa odosielajú v požiadavke);
  - `api.v2.sondehub.org` (rádiosondážne balóny), `api.rainviewer.com` a `tilecache.rainviewer.com` (meteorologický radar), `www.movebank.org` (údaje o zvieratách, verejné štúdie);
  - `corsproxy.io`, len ak zadáte/použijete proxy CORS pre zdroje, ktoré nepovoľujú priamy prístup; proxy túto požiadavku vidí (aplikácia na to výslovne upozorňuje).
- Geolokácia („📍 Zistiť“) sa vyžaduje len po stlačení; oznámenia pre upozornenie na ISS len ak upozornenie zapnete.

- 1.1.0: miestne efemeridy nevykonávajú žiadne sieťové požiadavky a nič neukladajú; používajú už nastavenú „Moju polohu“ (geolokácia „📍 Zistiť“ zostáva na požiadanie, ako predtým). Súprava `fff-kit` (`core`, `label`, `bundle`, `ephem`) pridáva tlačidlo transparentnosti; pri spustení nič nezapisuje do `localStorage`. Online zdroje uvedené vyššie sa nezmenili.
## Poznámka k prípadom UFO/UAP

Zoznam prípadov dokumentuje svedectvá a netvrdí mimozemský pôvod. Tvrdenia pripisované skutočným osobám (svedkom, vyšetrovateľom, výskumníkom) sú prevzaté z citovanej literatúry a **neboli nezávisle overené**; poznámka sa objavuje aj na stránke (panel „Hlásené UFO“ a sekcia „O aplikácii“, RO/EN). Zoznam v súčasnosti obsahuje 94 prípadov (text na stránke uvádza „viac ako 70“, čo zostáva pravdivé).

## Obmedzenia (nové funkcie)

- **Miestne efemeridy — presnosť.** V porovnaní s JPL DE421/DE423: zdanlivé polohy Slnka a planét ≤ 3″ (Neptún ≤ 5″, Pluto ≤ 7″), Mesiac ≤ 1,5″; východ/západ Slnka ≤ 6 s, Mesiaca ≤ 25 s; fázy ≤ 30 s. V porovnaní s pyephem 4.2.1 (test v `tests/`): východ/západ ≤ 0,5 s, fázy ≤ 6 s, výška/azimut ≤ 0,003°. Časy sú zaokrúhlené na minútu. V skutočnosti sa východy/západy Slnka líšia o minúty (skutočná refrakcia, terén, nadmorská výška — nemodelované); ΔT je neistá o ≈ ±1 s v roku 2027. Nevhodné na navigáciu. Existujúce výpočty mapy/glóbusu/oblohy (terminátor, Mesiac, planéty v zornom poli) neboli nahradené ani upravené; poloha satelitov zostáva závislá od veku prvkov TLE.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokálny Chromium, sieť zablokovaná; `tests/_lib.mjs` obsahuje spoločné pomocné funkcie). Referenčné hodnoty sú v `tests/ref-c3a.json`: okamihy východu/západu/prechodu (Slnko, Mesiac; 5 miest × 4 dátumy), 56 okamihov fáz a 54 polôh výška/azimut, vypočítané nezávisle pomocou **pyephem 4.2.1** (používaného len offline na generovanie čísel; nie je súčasťou aplikácie). Každý test má svoj prah zapísaný v kóde; test prístupnosti (axe-core, `bypassCSP`) beží aj v otvorených dialógoch/paneloch, pri 1280×800 a 360×740.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači. Poloha Slnka, Mesiaca, planét, terminátora, zatmení a satelitov vo vloženom snímku funguje bez internetu; aktualizácia TLE a živé zdroje vyžadujú internet.

## Licencia

MIT — pozri súbor LICENSE

## Audit

2026-10-10: v prehliadači overené, že pri načítaní a v pokoji neodchádza žiadna sieťová požiadavka; požiadavky sa objavia len pri vyššie opísaných akciách. Stránka nemala politiku CSP; 2026-10-11 bola pridaná, s `connect-src`/`img-src` obmedzenými na `https:` (nie na pevný zoznam hostiteľov), pretože proxy CORS, adresu GTFS-RT a obrázok BirdCast zadáva používateľ a môžu byť na ľubovoľnej doméne HTTPS. Prístupnosť bola opravená (názvy prepínačov, povolené približovanie) bez funkčných zmien.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## SDP4 pre hlboký vesmír (2.2.0)

- Satelity s periódou ≥ 225 min (geostacionárne, GPS, Molnija, 12-hodinové dráhy) sa teraz propagujú pomocou **SDP4** (lunisolárne poruchy + geosynchrónne a 12-hodinové rezonancie) namiesto zjednodušeného modelu Kepler-J2; model Kepler-J2 zostáva len ako náhrada, ak SDP4 ohlási chybu.
- **Overené voči knižnici Python `sgp4` 2.27 (WGS-72):** 6 080 bodov hlbokého vesmíru zo vloženej sady (608 satelitov × 10 epoch, od −7 do +30 dní), maximálna odchýlka **2,7·10⁻⁸ km** (rýchlosť 3,7·10⁻¹² km/s), pokrývajúce prípady rezonancie irez 0/1/2; overovacia sada Vallado (33 TLE, 225 bodov hlbokého vesmíru): 2,4·10⁻⁹ km. Referencia v `tests/sdp4-ref.json` (56 satelitov, 455 bodov hlbokého vesmíru) sa znovu generuje pomocou `tests/gen-sdp4-ref.py`; `tests/sdp4.test.mjs`: 531/531.
- Obmedzenie: overenie je voči referenčnej implementácii SGP4/SDP4 na TLE, nie voči nameraným polohám; vložené TLE majú epochy z júna 2026, teda sú staré asi 4 mesiace (pozri „Zdroj údajov (TLE)“).

## História / Zoznam zmien

### 2.2.0 — 2026-10-27
- SDP4 pre hlboký vesmír, overené voči `sgp4` (Python).

- **2.0.0 — 2026-10-26:** meranie vzdialenosti na elipsoide WGS-84 (Vincenty) s výškou Slnka v zvolenom okamihu.
- **1.7.8 — 2026-10-22:** Text a ciele: minimum 12 px v kartách výberu (hodnoty telemetrie, štítky), počítadlo prehliadky, klávesové nápovedy a poznámky v pätičke; odkazy efemeridovej konzoly (↗ 📡 👁) majú aspoň 24 px (44 px pri hrubých ukazovateľoch). Opätovný audit pri 360 a 1366 px: žiadny cieľ pod 24 px a žiadny text pod 12 px.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: dotykové ciele a minimálna veľkosť textu; opravené dotykové ciele a veľkosť textu.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.7.5 — 2026-10-22
- Mobil: text má aspoň 12 px a tlačidlá a polia majú väčšie dotykové ciele na úzkych obrazovkách.
- Prístupnosť: pole na vloženie TLE, polia živých zdrojov (GTFS-RT, Movebank, BirdCast, proxy CORS) a polia zemepisnej šírky/dĺžky majú teraz názvy, ktoré oznamujú čítačky obrazovky (8 jazykov).
- Na úzkych obrazovkách je plávajúce tlačidlo „Buy Me a Coffee“ skryté, kým je otvorený panel ovládania, takže už neprekrýva text panela.

- 1.7.4 — 2026-10-22: **oprava**: názvy planét, položka Hubble, popisky „Rýchly skok“ a „Presný okamih (miestny)“ a štítok karty UFO teraz sledujú jazyk rozhrania; zoznamy planét, pozoruhodných objektov a Lagrangeových bodov sa pri zmene jazyka znovu zostavujú.
### 22. október 2026 (v1.7.3)
- Opravený widget deň/noc („Čas na telese“): riadok Zeme už nezobrazuje „uhol od Slnka NaN°“ ani absurdný počet minút do poludnia/polnoci (slnečný deň Zeme chýbal v tabuľke periód a uhol k Slnku sa počítal pre Zem voči samotnej Zemi).
- Rozhranie: odseky príručky, sekcia „Načítať vlastné TLE“, popisky prílivov, popisky prípadov („hlásenia“, „od 1981“), legenda kategórií satelitov, tlačidlá „Dopredu/Dozadu“ a titulok/popis stránky teraz sledujú jazyk rozhrania vo všetkých 8 jazykoch.

### 21. október 2026 (v1.7.2)
- Karta a krok prehliadky Valea Plopului boli preformulované a priradené zdroju: „podľa svedectiev … v citovaných zdrojoch prezentovaný ako prvý doložený a odborne posúdený prípad … nie je nezávisle overený; prípad zostáva sporný“ (už sa neuvádza ako fakt); dátum je „september 1972“, lokalita „Poșești“, meranie sa pripisuje Justinovi Caprăovi „podľa svedectiev“. Popis prehliadky je teraz preložený do fr/it/es/pt/de/hu (predtým sa vracal k angličtine). Text Valea Plopului je zosúladený s ValeaPlopului1972; test `tests/vp-case.test.mjs`.

### 19. október 2026 (v1.6.0)
- Nové: „↗ Bolta“ v režime Obloha (zo zeme): rovnaký okamih a rovnaké miesto v offline planetáriu Bolta; žiadne t= pri čase „teraz“, skryté mimo rokov 1900–2100.
- Súkromie: Miesto získané z GPS sa v odkazoch na ORARIUM a Bolta zaokrúhľuje na ~1 km.
- „← späť“ pre zdroje ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons.
- Tlačidlo „← späť“ už neprekrýva widget Buy Me a Coffee (vľavo dole): je nad ním.
- Nenápadné upozornenie „Znížená presnosť po roku 2100: ΔT extrapolované, Pluto nedostupné.“ (ro/en, hu/de cez en) len keď simulovaný dátum alebo dátum z `t=` presiahne rok 2100.

### 18. október 2026 (v1.5.0)
- Nové: parameter `ufo=<case>` (napr. `#v=2d&ufo=valea-plopului`) vycentruje 2D mapu na prípad zo zoznamu UFO a otvorí kartu bez zmeny „Mojej polohy“; neznáme hodnoty sa ignorujú. `from=valeaplopului` zobrazí tlačidlo „← späť“ na ValeaPlopului1972. Text prípadu nebol zmenený.

### 18. október 2026 (v1.4.0)
- Nové: všetkých 45 telies ORARIUM, s 15 pridanými telesami (Phobos, Deimos, Hyperion, Charón, Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) ako pozorovateľmi a cieľmi; panel ORARIUM uvádza všetky telesá s odkazmi v oboch smeroch.

### 18. október 2026 (v1.3.0)
- Nové: prepojenie s ORARIUM (panel „Čas na iných svetoch“, banner v režime Obloha, odkazy v prehliadkach, kombinovaný odkaz „🔗 + ORARIUM“).

### 18. október 2026 (v1.2.0)
- Nové: jedinečný odkaz (fragment URL) pre režim, pozorovateľa, okamih a miesto, plus tlačidlo „🔗 Jedinečný odkaz“; prepojenie s ORARIUM.

### 14. október 2026 (v1.1.0)
- Nové: „Miestne efemeridy“ (súhrnný riadok v paneli + modálne okno: Slnko, Mesiac, fázy, planéty, súmraky, upraviteľné časové pásmo, deklarovaná presnosť); cyklus jazykov RO/EN/HU/DE pre nové funkcie; súprava `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 kontrol vrátane axe vo svetlej a tmavej téme, pri 1280×800 a 360×740, s otvoreným oknom). Porovnanie pred/po pri 1280×800: rozdiely pod 0,05 % pixelov (šum animácie/WebGL), snímka obrazovky sa nezmenila; nová sekcia je v paneli ovládania.

### 12. október 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. október 2026
- Opravené (dlhoročná chyba štruktúry HTML): nadbytočný `</div>` predčasne uzavrel panel ovládania, takže deväť sekcií (fáza Mesiaca, Planéty, Moja poloha, Povrchové prostredie, Prílivy atď.) vypadlo z panela a nedalo sa ich ovládať; teraz je všetkých 19 sekcií v paneli a ovládanie času má názov „Čas — minulosť / budúcnosť“.
- „Moja poloha“: akceptuje sa desatinná čiarka (`44,43`) a súradnice mimo rozsahu dávajú chybové hlásenie namiesto tichého orezania.
- Tlačidlo „⟳ Otočiť mapu“ v hlavičke (len 2D, na úzkej obrazovke na výšku) na rýchle prepínanie medzi zvislou a vodorovnou mapou; popisky zostávajú čitateľné aj vo vodorovnej orientácii.
- Klávesové skratky (1/2/3, Space, N) s prekladom EN v okne „O aplikácii“.
- Popisky na 2D mape (stanice, planéty, Lagrangeove body, sondy, Slnko, Mesiac, pozoruhodné objekty) sa už neprekrývajú: sú posunuté zvislo alebo vynechané.
- CSP: `script-src` podľa hashu SHA-256 pre dva skripty, bez `'unsafe-inline'` (pripojenia zostávajú `https:`).
- Na telefónoch na výšku sa 2D mapa teraz spúšťa v režime „Zvislá mapa“ (vyplní obrazovku, popisky sa lepšie čítajú); horná lišta má polopriehľadné pozadie.
- Panel „Zdroj údajov (TLE)“ upozorní, keď sú vložené obežné prvky staré (>7 dní; k 11.10.2026 je snímok starý ~107 dní, medián epochy 2026-06-26): polohy satelitov sú približné, kým nestlačíte „Aktualizovať (online)“.
- Obsah je zabalený do `<main>` (axe: 0 porušení); pridané CSP (`default-src 'none'`, žiadne externé skripty, len `https:` pre pripojenia).
- Nevyriešené: veľkosť 2,1 MB (textúry JPEG + vložené údaje Natural Earth); prekomprimovanie obrázkov by ušetrilo len ~5 % s viditeľnou stratou.
