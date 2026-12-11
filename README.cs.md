# Terra — Země v reálném čase

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní · **Offline:** kompletní pro mapu, Slunce, Měsíc, planety a vestavěný snímek satelitů; aktualizace TLE a živé kanály potřebují internet (naposledy stažená sada TLE se dá offline znovu načíst na https/localhost)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mapa a glóbus Země s terminátorem (hranicí dne a noci), Měsícem, planetami, satelity a režimem „Obloha“ (planetárium), v jediném souboru HTML.

**Živě:** https://chiuta.github.io/TerRa/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Terra · v reálném čase (název stránky: „Země v reálném čase — Terminátor · Měsíc · Satelity“) počítá v prohlížeči polohu Slunce, Měsíce, planet a satelitů a zobrazuje je na 2D mapě, na 3D glóbu nebo v zobrazení planetária („Obloha“). Snímek orbitálních dat je vložen do souboru, takže funguje i bez internetu; živé kanály jsou volitelné.

## Funkce

- **Měření na elipsoidu (2.0.0):** tlačítko „📏 Změřit vzdálenost (2D mapa)“ v panelu času. Klepněte na dva body na 2D mapě a získáte geodetickou vzdálenost na elipsoidu WGS-84 (Vincentyho vzorec, ověřený na referenčním případu Flinders Peak–Buninyong = 54 972,271 m), sférickou vzdálenost, rozdíl, počáteční a koncový azimut a výšku Slunce v každém bodě pro zvolený okamžik (den / občanský, námořní, astronomický soumrak / noc). Pro téměř protilehlé body metoda nekonverguje a zobrazí se pouze sférická vzdálenost. Poznámka: počítáno na elipsoidu, nikoli na geoidu EGM (aplikace nemá model geoidu).
- **Den/noc ve zvoleném datu:** už je k dispozici (pole „Přesný okamžik“); verze 2.0.0 přidává výšku Slunce v měřených bodech. **Posun kontinentů není zahrnut:** aplikace nemá paleogeografická data a žádná si nevymýšlí.
- Režimy: **2D**, **3D** a **Obloha**, plus prohlídky s průvodcem: „▶ Prohlídka s průvodcem“, „🌓 Terminátory“, „🌒 Zatmění“ a „🛸 Případy UAP/UFO“.
- Terminátor dne a noci počítaný v reálném čase, světla měst na noční straně, subsolární bod, sublunární bod a fáze Měsíce.
- Ovládání času: pauza/přehrávání, rychlosti (1×, 60×, 600×, 3600×, 1 den/s), rychlé skoky (−7d … +7d, ±1h) a „Přesný okamžik (místní)“; „⦿ Zpět na současnost (živě)“.
- Satelity propagované modelem SGP4 (nízké oběžné dráhy) a SDP4 (hluboký vesmír: geostacionární, GPS, Molnija; při chybě záložní model Kepler-J2); kategorie: kosmické stanice, viditelné pouhým okem, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, vědecké, meteorologické, pozorování Země, geostacionární; načtení vlastních TLE (text nebo soubor).
- Planety a Pluto/Charon jako subplanetární body; význačné objekty (ISS, Tiangong, Hubble), Lagrangeovy body a sondy (JWST, Gaia, Euclid, SOHO, DSCOVR); seznam hlášených UFO (dokumentuje výpovědi, netvrdí mimozemský původ).
- Vrstvy: hranice, teritoriální vody, podrobné pobřeží, řeky a jezera (Natural Earth), města / hlavní města, zeměpisná síť, procedurální fraktální reliéf, svislá mapa pro mobil.
- Režim „Obloha“: Mléčná dráha, Messierovy objekty, souhvězdí, meteorické roje, ekliptika, pozorovatel na zemi nebo na jiných tělesech; „Zaměřit na oblohu (AR)“ pomocí kompasu/gyroskopu telefonu.
- Viditelné přelety ISS během 48 h s upozorněním (vibrace + oznámení); povrchové prostředí a rovnovážné slapy pro zvolené místo.
- Volitelné živé kanály: letadla (ADS-B), meteorologické radiosondové balony, meteorologický radar, kosmické počasí NOAA (Kp, sluneční vítr, rentgenové záření, polární oválná zóna), zemětřesení USGS (24 h), Movebank, kanál GTFS-RT přes proxy.
- Na telefonu na výšku: tlačítko „⟳ Otočit mapu“ (svislá / vodorovná mapa).
- Rozhraní v 8 jazycích: RO, EN, FR, IT, ES, PT, DE, HU (volba jazyka).
- Klávesové zkratky: `1` / `2` / `3` (2D / 3D / Obloha), `Space` (pauza / pokračovat), `N` (zpět na „teď“), `[` a `]` (3D perspektiva), `Esc`; neaktivní, když píšete do pole. Jsou popsány také v okně „O aplikaci“.

## Všechna tělesa ORARIUM (1.4.0)

TerRa má nyní jako pozorovatele i cíl každé z 45 těles [ORARIUM](https://chiuta.github.io/orarium/): Slunce, planety, Měsíc, satelity (včetně Phobosu, Deimosu, Hyperionu a Charonu, které byly přidány nyní), trpasličí planety a planetky (Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) a kometu 67P. Venušin aerostat ve výšce 50 km není samostatné těleso: je odkazován z Venuše.

- Dráhy planetek a trpasličích planet používají skutečné prvky JPL SBDB; Ceres, Eros a Eris souhlasí s JPL Horizons (≤ 0,007 AU). U Bennu je okamžik přísluní upraven podle efemeridy JPL z 2026-10-18 (prvky JPL mají epochu 2010). Nové satelity používají stejný zjednodušený kruhový model jako ostatní.
- Panel „🕰 Čas na jiných světech“ uvádí všech 45 těles s úhlem od Slunce a „⚠ konjunkcí“ a se třemi odkazy na řádek: ↗ list v ORARIUM, 📡 okno přenosu z vašeho místa, 👁 obloha z onoho tělesa, v TerRa.
- Naopak ORARIUM má „↗ TerRa“ pro všech 44 těles (včetně každého konce komunikační dvojice).
- Místní čas (poledník 0) se zobrazuje jen pro Měsíc a planety; u satelitů a planetek viz čas v ORARIUM.

## Spojení s ORARIUM (1.3.0)

TerRa a [ORARIUM](https://chiuta.github.io/orarium/) (čas na všech světech) jsou propojeny oběma směry pomocí jedinečných odkazů, bez sítě a bez serveru:

- **Panel „🕰 Čas na jiných světech“**: místní čas (poledník 0) na Měsíci a na planetách v okamžiku z časové lišty, příští poledne a příští půlnoc, úhel od Slunce a signál „⚠ sluneční konjunkce“. ↗ otevře těleso v ORARIUM; 📡 otevře okno přenosu z „Mého místa“.
- **Režim „Obloha“ z jiného tělesa**: pod volbou pozorovatele se zobrazí místní čas na tělese (u měsíců: sluneční čas na Měsíci), s odkazy na list tělesa a na okno přenosu z vašeho místa.
- Prohlídky **„Terminátory“** a **„Zatmění“**: u každé zastávky odkaz „↗ Čas na tělese / na Měsíci v ORARIUM“.
- **„🔗 + ORARIUM“**: zkopíruje dva jedinečné odkazy (zobrazení v TerRa + odpovídající čas/přenos v ORARIUM).
- Výpočty v panelu používají stejné vzorce jako ORARIUM (orientace IAU, zjednodušené keplerovské efemeridy; přesnost řádově minuty) a dávají shodné výsledky.

## Jedinečný odkaz (1.2.0)

Tlačítko **„🔗 Jedinečný odkaz“** zkopíruje přesnou adresu aktuálního zobrazení: režim (2D / 3D / Obloha), pozorovatele v režimu Obloha (z Marsu, z Io…), okamžik (UTC) a místo. Po otevření odkaz obnoví zobrazení s časem zafixovaným (pozastaveným) v okamžiku z odkazu. Formát je fragment adresy, bez serveru a bez síťových požadavků:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = pozorovatel v „Obloze“ (např. `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = okamžik ve formátu ISO v UTC; `ll` = zeměpisná šířka,délka.
- Chybějící nebo neplatné parametry se ignorují. Používá jej také [ORARIUM](https://chiuta.github.io/orarium/) pro tlačítka „Zobrazit v TerRa“.

## Nové funkce (1.1.0)

Sekce **„Místní efemeridy“** panelu (souhrnný řádek) a okno **„Otevřít místní efemeridy“**, počítané lokálně, bez sítě, pomocí `FFF.ephem`, pro „Moje místo“ a okamžik v ovládání času (včetně simulovaného času):

- **Souhrn** v panelu: východ/západ Slunce, fáze Měsíce a jeho osvětlení.
- **Okno:** Slunce (východ, průchod poledníkem, západ, délka dne, soumraky), Měsíc (fáze, osvětlení, stáří, vzdálenost, východ/západ, příští fáze) a tabulka se Sluncem, Měsícem a planetami (znaménková ekliptikální délka, výška/azimut, východ/západ, hvězdná velikost, elongace).
- Časové pásmo pro hodiny: ve výchozím nastavení pásmo prohlížeče, upravitelné (název IANA).
- Deklarovaná přesnost je uvedena v okně; časy jsou zaokrouhleny na minuty.
- Rozhraní má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU), volených v přepínači jazyka. Překlady fr/it/es/pt/de/hu jsou **automatické a nebyly ověřeny rodilými mluvčími**.
- Dokud je okno otevřené, jsou klávesové zkratky aplikace (`1`/`2`/`3`/`Space`/`N`) neaktivní; `Esc` okno zavře.

## Uživatelská příručka

1. Otevřete stránku; v horní liště zvolte **2D**, **3D** nebo **Obloha**.
2. Nastavte místo v panelu „Moje místo“ (tlačítko „📍 Zjistit“ nebo ruční souřadnice) pro přelety ISS, slapy a zobrazení ze země.
3. Otevřete ☰ pro „Vrstvy“ a další panely; zaškrtněte, co chcete vidět.
4. Čas ovládejte ze spodní lišty (pauza, rychlost, skoky, „Přesný okamžik“); „⦿ Zpět na současnost (živě)“ vrátí aktuální čas.
5. Tažením otáčejte/posouvejte, kolečkem nebo štípnutím přibližujte; klepnutím na satelit nebo značku zobrazíte podrobnosti a orbitální dráhu. V režimu 3D klávesy `[` a `]` přepínají pohledové perspektivy.
6. Pro aktuální data: „⟲ Aktualizovat (online)“ v panelu satelitů; „↺ Zpět na offline snímek“ vrátí vestavěná data.
7. Živé kanály: stiskněte tlačítka „Stáhnout …“ v příslušných panelech (ve výchozím stavu jsou vypnuté).
8. Jazyk změníte tlačítkem „EN“/„RO“.

## Zdroj TLE a stáří dat (2.1.0)

- **Zdroj.** Prvky satelitů jsou veřejné TLE z CelesTrak (data od 18th Space Defense Squadron). Vestavěný snímek obsahuje 1 527 objektů ze skupin CelesTrak `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) a `geo` (573), plus ISS, Tiangong a Hubble jako „význačné“ objekty. „⟲ Aktualizovat (online)“ stáhne vámi zvolenou skupinu z `celestrak.org` (záloha: zrcadlo na `raw.githubusercontent.com`).
- **Stáří vestavěného snímku.** Epochy mezi **2026-06-06 a 2026-07-01**, medián **2026-06-28** (vypočteno z dat v souboru; přesné datum stažení nebylo zaznamenáno, snímek tedy byl pořízen 2026-07-01 nebo později). K 2026-10-27 je medián stár ≈ 120 dní. Polohy satelitů jsou u tak starých prvků přibližné; aplikace upozorní, jsou-li starší než 7 dní.
- **V aplikaci.** Panel „Zdroj dat (TLE)“ nyní ukazuje zdroj a rozsah/medián epoch (u stažené sady: čas stažení a skupinu; u lokální kopie: kdy byla stažena).
- **Offline kopie (nové).** Po úspěšné aktualizaci se naposledy stažená sada uchovává v tomto prohlížeči (Cache Storage; ne v `localStorage`, ne v zálohách `.fff.json`). Tlačítko „💾 Naposledy stažená data (lokální kopie)“ ji znovu načte bez internetu a „Smazat lokální kopii“ ji odstraní. Funguje jen na https nebo localhost (ne z `file://`); sady nad 6 MB se neukládají. Snímek zůstává výchozím zdrojem.
- **Oprava.** Převod epochy TLE na juliánské datum byl o 1–2 dny dříve, takže SGP4 propagoval o 1–2 dny déle a satelity se kreslily na špatných místech. Po opravě 72 satelitů na nízkých drahách ze snímku souhlasí s referenční knihovnou `sgp4` (Python) na 0,001 km v +0, +6 h a +24 h; `tests/tle-cache.test.mjs` kontroluje ISS. Neověřeno: objekty hlubokého vesmíru (perioda > 225 min, včetně geostacionárních), které používají zjednodušený model Kepler-J2.

## Soukromí a síť

- Aplikace nepoužívá cookies a nemá analytiku. Jediné, co se v prohlížeči uchovává, je zvolený jazyk rozhraní (`localStorage`, klíč `terra.lang`); zbytek běží lokálně a nic dalšího se neukládá. Ve verzi 2.1.0 se po úspěšné aktualizaci uchovává v Cache Storage také naposledy stažená sada TLE (veřejná data, nikam se neodesílají; lze je smazat z panelu).
- Bez vašich akcí aplikace nevytváří žádné síťové požadavky. Když povolíte online funkce, prohlížeč se přímo spojí s:
  - `celestrak.org` (TLE satelitů) a jako záloha `raw.githubusercontent.com` (zrcadlo CelesTrak);
  - `services.swpc.noaa.gov` (kosmické počasí, polární oválná zóna) a `earthquake.usgs.gov` (zemětřesení);
  - `api.open-meteo.com` (aktuální počasí na zvoleném místě);
  - `opendata.adsb.fi` a `api.adsb.lol` (letadla kolem vašeho místa, souřadnice se odesílají v požadavku);
  - `api.v2.sondehub.org` (radiosondové balony), `api.rainviewer.com` a `tilecache.rainviewer.com` (meteorologický radar), `www.movebank.org` (data o zvířatech, veřejné studie);
  - `corsproxy.io`, jen pokud zadáte/použijete proxy CORS pro zdroje, které nepovolují přímý přístup; proxy tento požadavek vidí (aplikace na to výslovně upozorňuje).
- Geolokace („📍 Zjistit“) se vyžaduje jen po stisku; oznámení pro upozornění na ISS jen pokud upozornění povolíte.

- 1.1.0: místní efemeridy nevytvářejí síťové požadavky a nic neukládají; používají již nastavené „Moje místo“ (geolokace „📍 Zjistit“ zůstává na požádání, jako dříve). Sada `fff-kit` (`core`, `label`, `bundle`, `ephem`) přidává tlačítko transparentnosti; při spuštění nic nezapisuje do `localStorage`. Online kanály uvedené výše se nezměnily.
## Poznámka k případům UFO/UAP

Seznam případů dokumentuje výpovědi a netvrdí mimozemský původ. Tvrzení připisovaná skutečným osobám (svědkům, vyšetřovatelům, badatelům) jsou převzata z citované literatury a **nebyla nezávisle ověřena**; poznámka se objevuje také na stránce (panel „Hlášená UFO“ a sekce „O aplikaci“, RO/EN). Seznam v současnosti obsahuje 94 případů (text na stránce říká „více než 70“, což zůstává pravda).

## Omezení (nové funkce)

- **Místní efemeridy — přesnost.** V porovnání s JPL DE421/DE423: zdánlivé polohy Slunce a planet ≤ 3″ (Neptun ≤ 5″, Pluto ≤ 7″), Měsíc ≤ 1,5″; východ/západ Slunce ≤ 6 s, Měsíce ≤ 25 s; fáze ≤ 30 s. V porovnání s pyephem 4.2.1 (test v `tests/`): východ/západ ≤ 0,5 s, fáze ≤ 6 s, výška/azimut ≤ 0,003°. Časy jsou zaokrouhleny na minuty. Ve skutečnosti se východy/západy Slunce liší o minuty (skutečná refrakce, terén, nadmořská výška — nemodelováno); ΔT je nejisté asi o ±1 s v roce 2027. Nevhodné pro navigaci. Stávající výpočty mapy/glóbu/oblohy (terminátor, Měsíc, planety v zobrazení) nebyly nahrazeny ani upraveny; poloha satelitů nadále závisí na stáří prvků TLE.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokální Chromium, síť zablokována; `tests/_lib.mjs` obsahuje sdílené pomocné funkce). Referenční hodnoty jsou v `tests/ref-c3a.json`: okamžiky východu/západu/průchodu (Slunce, Měsíc; 5 míst × 4 data), 56 okamžiků fází a 54 poloh výška/azimut, vypočtených nezávisle pomocí **pyephem 4.2.1** (použit pouze offline k vygenerování čísel; není součástí aplikace). Každý test má svůj práh zapsaný v kódu; test přístupnosti (axe-core, `bypassCSP`) běží také v otevřených dialozích/panelech, při 1280×800 a 360×740.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Poloha Slunce, Měsíce, planet, terminátor, zatmění a satelity ve vestavěném snímku fungují bez internetu; aktualizace TLE a živé kanály vyžadují internet.

## Licence

MIT — viz soubor LICENSE

## Audit

2026-10-10: v prohlížeči ověřeno, že při načtení a v klidu neodchází žádný síťový požadavek; požadavky se objevují jen při akcích popsaných výše. Stránka neměla politiku CSP; 2026-10-11 byla přidána, s `connect-src`/`img-src` omezenými na `https:` (nikoli na pevný seznam hostitelů), protože proxy CORS, adresu GTFS-RT a obrázek BirdCast zadává uživatel a mohou být na libovolné doméně HTTPS. Přístupnost byla opravena (názvy přepínačů, povoleno zoomování) bez funkčních změn.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## SDP4 pro hluboký vesmír (2.2.0)

- Satelity s periodou ≥ 225 min (geostacionární, GPS, Molnija, 12hodinové dráhy) jsou nyní propagovány modelem **SDP4** (měsíčně-sluneční poruchy + geosynchronní a 12hodinové rezonance) místo zjednodušeného modelu Kepler-J2; model Kepler-J2 zůstává jen jako záloha, pokud SDP4 ohlásí chybu.
- **Ověřeno proti knihovně Pythonu `sgp4` 2.27 (WGS-72):** 6 080 bodů hlubokého vesmíru ze vestavěné sady (608 satelitů × 10 epoch, od −7 do +30 dní), maximální odchylka **2,7·10⁻⁸ km** (rychlost 3,7·10⁻¹² km/s), pokrývající případy rezonance irez 0/1/2; ověřovací sada Vallado (33 TLE, 225 bodů hlubokého vesmíru): 2,4·10⁻⁹ km. Reference v `tests/sdp4-ref.json` (56 satelitů, 455 bodů hlubokého vesmíru) se znovu generuje pomocí `tests/gen-sdp4-ref.py`; `tests/sdp4.test.mjs`: 531/531.
- Omezení: ověření probíhá proti referenční implementaci SGP4/SDP4 na TLE, nikoli proti naměřeným polohám; vestavěná TLE mají epochy z června 2026, tedy jsou stará asi 4 měsíce (viz „Zdroj dat (TLE)“).

## Historie / Seznam změn

### 2.2.0 — 2026-10-27
- SDP4 pro hluboký vesmír, ověřeno proti `sgp4` (Python).

- **2.0.0 — 2026-10-26:** měření vzdálenosti na elipsoidu WGS-84 (Vincenty) s výškou Slunce ve zvoleném okamžiku.
- **1.7.8 — 2026-10-22:** Text a cíle: minimálně 12 px v kartách výběru (hodnoty telemetrie, štítky), počitadle prohlídky, klávesových nápovědách a poznámkách v patičce; odkazy konzole efemerid (↗ 📡 👁) mají nejméně 24 px (44 px u hrubých ukazovacích zařízení). Opětovný audit při 360 a 1366 px: žádný cíl pod 24 px a žádný text pod 12 px.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu; dotykové cíle a velikost textu opraveny.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu

### 1.7.5 — 2026-10-22
- Mobil: text má nejméně 12 px a tlačítka a pole mají na úzkých obrazovkách větší dotykové cíle.
- Přístupnost: pole pro vložení TLE, pole živých kanálů (GTFS-RT, Movebank, BirdCast, proxy CORS) a pole zeměpisné šířky/délky mají nyní názvy oznamované čtečkami obrazovky (8 jazyků).
- Na úzkých obrazovkách je plovoucí tlačítko „Buy Me a Coffee“ skryto, dokud je otevřený ovládací panel, takže už nezakrývá text panelu.

- 1.7.4 — 2026-10-22: **oprava**: názvy planet, položka Hubble, popisky „Rychlý skok“ a „Přesný okamžik (místní)“ a štítek karty UFO nyní odpovídají jazyku rozhraní; seznamy planet, význačných objektů a Lagrangeových bodů se při změně jazyka sestavují znovu.
### 22. října 2026 (v1.7.3)
- Opraven widget den/noc („Čas na tělese“): řádek Země už neukazuje „úhel od Slunce NaN°“ ani absurdní počet minut do poledne/půlnoci (v tabulce period chyběl sluneční den Země a úhel ke Slunci se počítal pro Zemi vůči sobě samé).
- Rozhraní: odstavce průvodce, sekce „Načíst vlastní TLE“, popisky slapů, popisky případů („hlášení“, „od 1981“), legenda kategorií satelitů, tlačítka „Vpřed/Zpět“ a název/popis stránky nyní odpovídají jazyku rozhraní ve všech 8 jazycích.

### 21. října 2026 (v1.7.2)
- Karta Valea Plopului a krok prohlídky byly přeformulovány a opatřeny přiřazením zdrojů: „podle výpovědí … v citovaných zdrojích prezentován jako první doložený a odborně posouzený případ … nebylo nezávisle ověřeno; případ zůstává sporný“ (už není uváděno jako fakt); datum je „září 1972“, lokalita „Poșești“, měření je připsáno Justinu Caprăovi „podle výpovědí“. Popisek prohlídky je nyní přeložen do fr/it/es/pt/de/hu (dříve se vracel k angličtině). Text o Valea Plopului je sladěn s ValeaPlopului1972; test `tests/vp-case.test.mjs`.

### 19. října 2026 (v1.6.0)
- Nové: „↗ Bolta“ v režimu Obloha (ze země): stejný okamžik a stejné místo v offline planetáriu Bolta; bez t=, když je čas „teď“, skryto mimo roky 1900–2100.
- Soukromí: místo získané z GPS je v odkazech na ORARIUM a Boltu zaokrouhleno na ~1 km.
- „← zpět“ pro zdroje ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons.
- Tlačítko „← zpět“ už není zakryto widgetem Buy Me a Coffee (vlevo dole): je nad ním.
- Nenápadné upozornění „Snížená přesnost po roce 2100: ΔT extrapolováno, Pluto nedostupné.“ (ro/en, hu/de přes en) jen tehdy, když simulované datum nebo datum z `t=` přesáhne rok 2100.

### 18. října 2026 (v1.5.0)
- Nové: parametr `ufo=<případ>` (např. `#v=2d&ufo=valea-plopului`) vystředí 2D mapu na případ ze seznamu UFO a otevře kartu, aniž by změnil „Moje místo“; neznámé hodnoty se ignorují. `from=valeaplopului` zobrazí tlačítko „← zpět“ do ValeaPlopului1972. Text případu nebyl upraven.

### 18. října 2026 (v1.4.0)
- Nové: všech 45 těles ORARIUM, s 15 přidanými tělesy (Phobos, Deimos, Hyperion, Charon, Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) jako pozorovateli a cíli; panel ORARIUM uvádí všechna tělesa s odkazy v obou směrech.

### 18. října 2026 (v1.3.0)
- Nové: spojení s ORARIUM (panel „Čas na jiných světech“, banner v režimu Obloha, odkazy v prohlídkách, kombinovaný odkaz „🔗 + ORARIUM“).

### 18. října 2026 (v1.2.0)
- Nové: jedinečný odkaz (fragment URL) pro režim, pozorovatele, okamžik a místo, plus tlačítko „🔗 Jedinečný odkaz“; propojení s ORARIUM.

### 14. října 2026 (v1.1.0)
- Nové: „Místní efemeridy“ (souhrnný řádek v panelu + modální okno: Slunce, Měsíc, fáze, planety, soumraky, upravitelné časové pásmo, deklarovaná přesnost); jazykový cyklus RO/EN/HU/DE pro nové funkce; sada `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 kontrol, včetně axe ve světlém a tmavém motivu, při 1280×800 a 360×740, s otevřeným oknem). Porovnání před/po při 1280×800: rozdíly pod 0,05 % pixelů (šum animace/WebGL), snímek obrazovky se nezměnil; nová sekce je v ovládacím panelu.

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026
- Opraveno (dlouhodobá chyba struktury HTML): nadbytečné `</div>` předčasně uzavíralo ovládací panel, takže devět sekcí (Fáze Měsíce, Planety, Moje místo, Povrchové prostředí, Slapy atd.) vypadlo z panelu a nedalo se jich dotknout; nyní je všech 19 sekcí v panelu a ovládání času má název „Čas — minulost / budoucnost“.
- „Moje místo“: přijímá se desetinná čárka (`44,43`) a souřadnice mimo rozsah vyvolají chybovou zprávu místo tichého oříznutí.
- Tlačítko „⟳ Otočit mapu“ v záhlaví (jen 2D, na úzké obrazovce na výšku) pro rychlé přepínání mezi svislou a vodorovnou mapou; popisky zůstávají čitelné ve vodorovné orientaci.
- Klávesové zkratky (1/2/3, Space, N) s překladem EN v okně „O aplikaci“.
- Popisky na 2D mapě (stanice, planety, Lagrangeovy body, sondy, Slunce, Měsíc, význačné objekty) se už nepřekrývají: jsou svisle posunuty nebo vynechány.
- CSP: `script-src` pomocí hashe SHA-256 pro dva skripty, bez `'unsafe-inline'` (spojení zůstávají `https:`).
- Na telefonech na výšku nyní 2D mapa startuje v režimu „Svislá mapa“ (vyplní obrazovku, popisky se čtou snáze); horní lišta má poloprůhledné pozadí.
- Panel „Zdroj dat (TLE)“ upozorňuje, když jsou vestavěné orbitální prvky staré (>7 dní; k 11.10.2026 je snímek starý ~107 dní, mediánová epocha 2026-06-26): polohy satelitů jsou přibližné, dokud nedojde k „Aktualizovat (online)“.
- Obsah je zabalen do `<main>` (axe: 0 porušení); byla přidána CSP (`default-src 'none'`, žádné externí skripty, jen `https:` pro spojení).
- Nevyřešeno: velikost 2,1 MB (textury JPEG + vložená data Natural Earth); přepakování obrázků by ušetřilo jen ~5 % s viditelnou ztrátou.
