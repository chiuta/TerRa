# Terra — Ziemia w czasie rzeczywistym

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełne dla mapy, Słońca, Księżyca, planet i wbudowanej migawki satelitów; aktualizacja TLE i kanały na żywo wymagają internetu (ostatnio pobrany zestaw TLE można ponownie wczytać offline na https/localhost)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mapa i globus Ziemi z terminatorem dnia i nocy, Księżycem, planetami, satelitami oraz trybem „Niebo” (planetarium), w jednym pliku HTML.

**Na żywo:** https://chiuta.github.io/TerRa/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Terra · czas rzeczywisty (tytuł strony: „Ziemia w czasie rzeczywistym — Terminator · Księżyc · Satelity”) oblicza w przeglądarce położenie Słońca, Księżyca, planet i satelitów i wyświetla je na mapie 2D, na globusie 3D lub w widoku planetarium („Niebo”). Migawka danych orbitalnych jest wbudowana w plik, więc aplikacja działa także bez internetu; kanały na żywo są opcjonalne.

## Funkcje

- **Pomiar na elipsoidzie (2.0.0):** przycisk „📏 Zmierz odległość (mapa 2D)” w panelu czasu. Dotknij dwóch punktów na mapie 2D, aby uzyskać odległość geodezyjną na elipsoidzie WGS-84 (wzór Vincenty’ego, sprawdzony na przypadku wzorcowym Flinders Peak–Buninyong = 54 972,271 m), odległość sferyczną, różnicę, azymut początkowy i końcowy oraz wysokość Słońca w każdym punkcie dla wybranej chwili (dzień / zmierzch cywilny, nawigacyjny, astronomiczny / noc). Dla punktów niemal antypodycznych metoda nie jest zbieżna i pokazywana jest tylko odległość sferyczna. Uwaga: obliczenia na elipsoidzie, nie na geoidzie EGM (aplikacja nie ma modelu geoidy).
- **Dzień/noc w wybranej dacie:** już dostępne (pole „Dokładna chwila”); wersja 2.0.0 dodaje wysokość Słońca w mierzonych punktach. **Dryf kontynentów nie jest uwzględniony:** aplikacja nie ma danych paleogeograficznych i żadne nie zostały wymyślone.
- Tryby: **2D**, **3D** i **Niebo**, a także wycieczki z przewodnikiem: „▶ Wycieczka z przewodnikiem”, „🌓 Terminatory”, „🌒 Zaćmienia” i „🛸 Przypadki UAP/UFO”.
- Terminator dnia i nocy obliczany w czasie rzeczywistym, światła miast po nocnej stronie, punkt podsłoneczny, punkt podksiężycowy i faza Księżyca.
- Sterowanie czasem: pauza/odtwarzanie, prędkości (1×, 60×, 600×, 3600×, 1 dzień/s), szybkie skoki (−7d … +7d, ±1h) oraz „Dokładna chwila (lokalna)”; „⦿ Powrót do teraz (na żywo)”.
- Satelity propagowane przy użyciu SGP4 (niskie orbity) i SDP4 (głęboka przestrzeń: geostacjonarne, GPS, Mołnia; zapasowy model keplerowski z J2 w razie błędu); kategorie: stacje kosmiczne, widoczne gołym okiem, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, naukowe, meteorologiczne, obserwacji Ziemi, geostacjonarne; wczytywanie własnego TLE (tekst lub plik).
- Planety oraz Pluton/Charon jako punkty subplanetarne; znaczące obiekty (ISS, Tiangong, Hubble), punkty Lagrange’a i sondy (JWST, Gaia, Euclid, SOHO, DSCOVR); lista zgłoszonych UFO (dokumentuje relacje, nie twierdzi, że mają pozaziemskie pochodzenie).
- Warstwy: granice, wody terytorialne, szczegółowa linia brzegowa, rzeki i jeziora (Natural Earth), miasta / stolice, siatka szerokości/długości geograficznej, proceduralna rzeźba fraktalna, pionowa mapa dla urządzeń mobilnych.
- Tryb „Niebo”: Droga Mleczna, obiekty Messiera, gwiazdozbiory, roje meteorów, ekliptyka, obserwator na ziemi lub na innych ciałach; „Wskaż niebo (AR)” za pomocą kompasu/żyroskopu telefonu.
- Widoczne przeloty ISS w ciągu 48 h, z alertem (wibracja + powiadomienie); środowisko powierzchniowe i pływy równowagowe dla wybranego miejsca.
- Opcjonalne kanały na żywo: samoloty (ADS-B), balony radiosondażowe, radar pogodowy, pogoda kosmiczna NOAA (Kp, wiatr słoneczny, promieniowanie rentgenowskie, owal zorzowy), trzęsienia ziemi USGS (24 h), Movebank, kanał GTFS-RT przez proxy.
- Na telefonie w orientacji pionowej: przycisk „⟳ Obróć mapę” (mapa pionowa / pozioma).
- Interfejs w 8 językach: RO, EN, FR, IT, ES, PT, DE, HU (wybór języka).
- Skróty klawiszowe: `1` / `2` / `3` (2D / 3D / Niebo), `Space` (pauza / wznowienie), `N` (powrót do „teraz”), `[` i `]` (perspektywa 3D), `Esc`; nieaktywne podczas wpisywania w polu. Są również opisane w oknie „O programie”.

## Wszystkie ciała ORARIUM (1.4.0)

TerRa ma teraz jako obserwatora i cel każde z 45 ciał [ORARIUM](https://chiuta.github.io/orarium/): Słońce, planety, Księżyc, satelity (w tym Fobosa, Deimosa, Hyperiona i Charona, dodane teraz), planety karłowate i planetoidy (Ceres, Westa, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) oraz kometę 67P. Aerostat Wenus na wysokości 50 km nie jest osobnym ciałem: jest podlinkowany z Wenus.

- Orbity planetoid i planet karłowatych używają rzeczywistych elementów JPL SBDB; Ceres, Eros i Eris zgadzają się z JPL Horizons (≤ 0,007 AU). Dla Bennu moment przejścia przez peryhelium jest dopasowany do efemerydy JPL z 2026-10-18 (elementy JPL mają epokę 2010). Nowe satelity używają tego samego uproszczonego modelu kołowego co pozostałe.
- Panel „🕰 Czas na innych światach” wymienia wszystkie 45 ciał, z kątem od Słońca i „⚠ koniunkcja”, oraz trzema linkami w każdym wierszu: ↗ karta w ORARIUM, 📡 okno transmisji z twojej lokalizacji, 👁 niebo z tego ciała, w TerRa.
- Z kolei ORARIUM ma „↗ TerRa” dla wszystkich 44 ciał (w tym dla każdego końca pary komunikacyjnej).
- Czas lokalny (południk 0) pojawia się tylko dla Księżyca i planet; dla satelitów i planetoid zobacz czas w ORARIUM.

## Powiązanie z ORARIUM (1.3.0)

TerRa i [ORARIUM](https://chiuta.github.io/orarium/) (czas na wszystkich światach) są powiązane w obu kierunkach za pomocą unikalnych linków, bez sieci i bez serwera:

- **Panel „🕰 Czas na innych światach”**: czas lokalny (południk 0) na Księżycu i planetach w chwili z paska czasu, następne południe i następna północ, kąt od Słońca oraz sygnał „⚠ koniunkcja ze Słońcem”. ↗ otwiera ciało w ORARIUM; 📡 otwiera okno transmisji z „Mojej lokalizacji”.
- **Tryb „Niebo” z innego ciała**: pod wyborem obserwatora pojawia się czas lokalny na ciele (dla satelitów Księżyca: czas słoneczny na Księżycu), z linkami do karty ciała i do okna transmisji z twojej lokalizacji.
- Wycieczki **„Terminatory”** i **„Zaćmienia”**: na każdym przystanku link „↗ Czas na ciele / na Księżycu w ORARIUM”.
- **„🔗 + ORARIUM”**: kopiuje dwa unikalne linki (widok w TerRa + odpowiadający mu czas/transmisja w ORARIUM).
- Obliczenia w panelu używają tych samych wzorów co ORARIUM (orientacje IAU, uproszczone efemerydy keplerowskie; dokładność rzędu minut) i dają identyczne wyniki.

## Unikalny link (1.2.0)

Przycisk **„🔗 Unikalny link”** kopiuje dokładny adres bieżącego widoku: tryb (2D / 3D / Niebo), obserwatora w trybie Niebo (z Marsa, z Io…), chwilę (UTC) i lokalizację. Po otwarciu link przywraca widok, z czasem ustalonym (wstrzymanym) na chwili z linku. Format to fragment adresu, bez serwera i bez żądań sieciowych:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = obserwator w trybie „Niebo” (np. `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = chwila ISO w UTC; `ll` = szerokość,długość geograficzna.
- Brakujące lub nieprawidłowe parametry są ignorowane. Używany także przez [ORARIUM](https://chiuta.github.io/orarium/) dla przycisków „Zobacz w TerRa”.

## Nowe funkcje (1.1.0)

Sekcja **„Efemerydy lokalne”** panelu (wiersz podsumowania) i okno **„Otwórz efemerydy lokalne”**, obliczane lokalnie, bez sieci, za pomocą `FFF.ephem`, dla „Mojej lokalizacji” i chwili ze sterowania czasem (łącznie z czasem symulowanym):

- **Podsumowanie** w panelu: wschód/zachód Słońca, faza Księżyca i jego oświetlenie.
- **Okno:** Słońce (wschód, górowanie, zachód, długość dnia, zmierzchy), Księżyc (faza, oświetlenie, wiek, odległość, wschód/zachód, następne fazy) oraz tabela ze Słońcem, Księżycem i planetami (podpisana długość ekliptyczna, wysokość/azymut, wschód/zachód, jasność, elongacja).
- Strefa czasowa dla godzin: domyślnie przeglądarki, edytowalna (nazwa IANA).
- Deklarowana dokładność jest w oknie; czasy są zaokrąglane do minuty.
- Interfejs ma 8 języków (RO, EN, FR, IT, ES, PT, DE, HU), wybieranych w selektorze języka. Tłumaczenia fr/it/es/pt/de/hu są **automatyczne i nie zostały zweryfikowane przez native speakerów**.
- Gdy okno jest otwarte, skróty klawiszowe aplikacji (`1`/`2`/`3`/`Space`/`N`) są nieaktywne; `Esc` zamyka okno.

## Instrukcja obsługi

1. Otwórz stronę; wybierz **2D**, **3D** lub **Niebo** z górnego paska.
2. Ustaw lokalizację w panelu „Moja lokalizacja” (przycisk „📍 Wykryj” lub ręczne współrzędne) dla przelotów ISS, pływów i widoku z ziemi.
3. Otwórz ☰, aby zobaczyć „Warstwy” i inne panele; zaznacz to, co chcesz zobaczyć.
4. Steruj czasem z dolnego paska (pauza, prędkość, skoki, „Dokładna chwila”); „⦿ Powrót do teraz (na żywo)” przywraca bieżący czas.
5. Przeciągnij, aby obrócić/przesunąć, przewiń lub uszczypnij, aby przybliżyć; dotknij satelity lub znacznika, aby zobaczyć szczegóły i tor orbitalny. W trybie 3D klawisze `[` i `]` przełączają perspektywy widzenia.
6. Dla aktualnych danych: „⟲ Aktualizuj (online)” w panelu satelitów; „↺ Powrót do migawki offline” przywraca wbudowane dane.
7. Kanały na żywo: naciśnij przyciski „Pobierz …” w odpowiednich panelach (domyślnie są wyłączone).
8. Zmień język przyciskiem „EN”/„RO”.

## Źródło TLE i wiek danych (2.1.0)

- **Źródło.** Elementy satelitów to publiczne TLE z CelesTrak (dane 18. Eskadry Obrony Kosmicznej). Wbudowana migawka zawiera 1 527 obiektów z grup CelesTrak `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) i `geo` (573), a także ISS, Tiangong i Hubble’a jako obiekty „znaczące”. „⟲ Aktualizuj (online)” pobiera wybraną grupę z `celestrak.org` (zapasowo: mirror na `raw.githubusercontent.com`).
- **Wiek wbudowanej migawki.** Epoki między **2026-06-06 a 2026-07-01**, mediana **2026-06-28** (obliczone z danych w pliku; dokładna data pobrania nie została zapisana, więc migawka została wykonana w dniu 2026-07-01 lub później). Na dzień 2026-10-27 mediana ma ≈ 120 dni. Położenia satelitów są przybliżone dla tak starych elementów; aplikacja ostrzega, gdy są starsze niż 7 dni.
- **W aplikacji.** Panel „Źródło danych (TLE)” pokazuje teraz źródło oraz zakres/medianę epok (dla pobranego zestawu: czas pobrania i grupę; dla kopii lokalnej: kiedy została pobrana).
- **Kopia offline (nowość).** Po udanej aktualizacji ostatnio pobrany zestaw jest przechowywany w tej przeglądarce (Cache Storage; nie w `localStorage`, nie w kopiach zapasowych `.fff.json`). Przycisk „💾 Ostatnio pobrane dane (kopia lokalna)” wczytuje go ponownie bez internetu, a „Usuń kopię lokalną” ją usuwa. Działa tylko na https lub localhost (nie z `file://`); zestawy powyżej 6 MB nie są zapisywane. Migawka pozostaje domyślnym źródłem.
- **Poprawka.** Konwersja epoki TLE na datę juliańską była o 1–2 dni za wczesna, więc SGP4 propagował o 1–2 dni za długo, a satelity były rysowane w błędnych położeniach. Po poprawce 72 satelity niskoorbitalne z migawki zgadzają się z biblioteką wzorcową `sgp4` (Python) co do 0,001 km przy +0, +6 h i +24 h; `tests/tle-cache.test.mjs` sprawdza ISS. Niesprawdzone: obiekty głębokiej przestrzeni (okres > 225 min, w tym geostacjonarne), które używają uproszczonego modelu keplerowskiego z J2.

## Prywatność i sieć

- Aplikacja nie używa plików cookie i nie ma analityki. Jedyną rzeczą przechowywaną w przeglądarce jest wybrany język interfejsu (`localStorage`, klucz `terra.lang`); reszta działa lokalnie i nic więcej nie jest przechowywane. W wersji 2.1.0, po udanej aktualizacji, ostatnio pobrany zestaw TLE jest także przechowywany w Cache Storage (dane publiczne, nigdzie nie wysyłane; do usunięcia z panelu).
- Bez twoich działań aplikacja nie wykonuje żadnych żądań sieciowych. Gdy włączysz funkcje online, przeglądarka łączy się bezpośrednio z:
  - `celestrak.org` (TLE satelitów) i, zapasowo, `raw.githubusercontent.com` (mirror CelesTrak);
  - `services.swpc.noaa.gov` (pogoda kosmiczna, owal zorzowy) i `earthquake.usgs.gov` (trzęsienia ziemi);
  - `api.open-meteo.com` (aktualna pogoda w wybranym miejscu);
  - `opendata.adsb.fi` i `api.adsb.lol` (samoloty w pobliżu twojej lokalizacji, współrzędne są wysyłane w żądaniu);
  - `api.v2.sondehub.org` (balony radiosondażowe), `api.rainviewer.com` i `tilecache.rainviewer.com` (radar pogodowy), `www.movebank.org` (dane o zwierzętach, badania publiczne);
  - `corsproxy.io`, tylko jeśli wpiszesz/użyjesz proxy CORS dla źródeł, które nie pozwalają na bezpośredni dostęp; proxy widzi to żądanie (aplikacja wyraźnie ostrzega).
- Geolokalizacja („📍 Wykryj”) jest żądana tylko po naciśnięciu; powiadomienia dla alertu ISS tylko jeśli włączysz alert.

- 1.1.0: efemerydy lokalne nie wykonują żadnych żądań sieciowych i niczego nie przechowują; używają już ustawionej „Mojej lokalizacji” (geolokalizacja „📍 Wykryj” pozostaje na żądanie, jak wcześniej). Zestaw `fff-kit` (`core`, `label`, `bundle`, `ephem`) dodaje przycisk przejrzystości; przy uruchomieniu nic nie zapisuje w `localStorage`. Wymienione wyżej kanały online nie uległy zmianie.
## Uwaga o przypadkach UFO/UAP

Lista przypadków dokumentuje relacje i nie twierdzi, że mają pozaziemskie pochodzenie. Twierdzenia przypisywane rzeczywistym osobom (świadkom, badaczom, naukowcom) są odtworzone z cytowanej literatury i **nie zostały niezależnie zweryfikowane**; uwaga pojawia się także na stronie (panel „Zgłoszone UFO” i sekcja „O programie”, RO/EN). Lista zawiera obecnie 94 przypadki (tekst na stronie mówi „ponad 70”, co pozostaje prawdą).

## Ograniczenia (nowe funkcje)

- **Efemerydy lokalne — dokładność.** W porównaniu z JPL DE421/DE423: pozorne położenia Słońca i planet ≤ 3″ (Neptun ≤ 5″, Pluton ≤ 7″), Księżyca ≤ 1,5″; wschód/zachód Słońca ≤ 6 s, Księżyca ≤ 25 s; fazy ≤ 30 s. W porównaniu z pyephem 4.2.1 (test w `tests/`): wschód/zachód ≤ 0,5 s, fazy ≤ 6 s, wys./azym. ≤ 0,003°. Czasy są zaokrąglane do minuty. W rzeczywistości wschody/zachody Słońca różnią się o minuty (rzeczywista refrakcja, ukształtowanie terenu, wysokość — niemodelowane); ΔT jest niepewne o ≈ ±1 s w 2027. Nie nadaje się do nawigacji. Istniejące obliczenia mapy/globusa/nieba (terminator, Księżyc, planety w widoku) nie zostały zastąpione i nie zostały zmodyfikowane; położenie satelitów nadal zależy od wieku elementów TLE.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokalny Chromium, sieć zablokowana; `tests/_lib.mjs` zawiera wspólne funkcje pomocnicze). Wartości odniesienia znajdują się w `tests/ref-c3a.json`: momenty wschodu/zachodu/górowania (Słońce, Księżyc; 5 miejsc × 4 daty), 56 momentów faz i 54 położenia wys./azym., obliczone niezależnie za pomocą **pyephem 4.2.1** (używanego tylko offline do wygenerowania liczb; nie jest częścią aplikacji). Każdy test ma swój próg zapisany w kodzie; test dostępności (axe-core, `bypassCSP`) działa także w otwartych oknach/panelach, w rozdzielczościach 1280×800 i 360×740.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz w przeglądarce. Położenie Słońca, Księżyca, planet, terminatora, zaćmień i satelitów we wbudowanej migawce działa bez internetu; aktualizacja TLE i kanały na żywo wymagają internetu.

## Licencja

MIT — zobacz plik LICENSE

## Audyt

2026-10-10: zweryfikowano w przeglądarce, że przy ładowaniu i w stanie spoczynku nie wychodzi żadne żądanie sieciowe; żądania pojawiają się tylko przy opisanych wyżej działaniach. Strona nie miała polityki CSP; 2026-10-11 dodano ją, z `connect-src`/`img-src` ograniczonymi do `https:` (nie do stałej listy hostów), ponieważ proxy CORS, adres GTFS-RT i obraz BirdCast są wpisywane przez użytkownika i mogą znajdować się w dowolnej domenie HTTPS. Poprawiono dostępność (nazwy przełączników, dozwolone powiększanie) bez zmian funkcjonalnych.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## SDP4 dla głębokiej przestrzeni (2.2.0)

- Satelity o okresie ≥ 225 min (geostacjonarne, GPS, Mołnia, orbity 12-godzinne) są teraz propagowane za pomocą **SDP4** (zaburzenia księżycowo-słoneczne + rezonanse geosynchroniczne i 12-godzinne) zamiast uproszczonego modelu keplerowskiego z J2; model keplerowski z J2 pozostaje tylko jako rozwiązanie zapasowe, jeśli SDP4 zgłosi błąd.
- **Zwalidowano względem biblioteki Python `sgp4` 2.27 (WGS-72):** 6 080 punktów głębokiej przestrzeni z wbudowanego zestawu (608 satelitów × 10 epok, od −7 do +30 dni), maksymalne odchylenie **2,7·10⁻⁸ km** (prędkość 3,7·10⁻¹² km/s), obejmujące przypadki rezonansu irez 0/1/2; zestaw weryfikacyjny Vallado (33 TLE, 225 punktów głębokiej przestrzeni): 2,4·10⁻⁹ km. Odniesienie w `tests/sdp4-ref.json` (56 satelitów, 455 punktów głębokiej przestrzeni) jest generowane ponownie za pomocą `tests/gen-sdp4-ref.py`; `tests/sdp4.test.mjs`: 531/531.
- Ograniczenie: walidacja odbywa się względem wzorcowej implementacji SGP4/SDP4 na TLE, a nie względem zmierzonych położeń; wbudowane TLE mają epoki z czerwca 2026, czyli około 4 miesiące (zobacz „Źródło danych (TLE)”).

## Historia / Dziennik zmian

### 2.2.0 — 2026-10-27
- SDP4 dla głębokiej przestrzeni, zwalidowany względem `sgp4` (Python).

- **2.0.0 — 2026-10-26:** pomiar odległości na elipsoidzie WGS-84 (Vincenty) z wysokością Słońca w wybranej chwili.
- **1.7.8 — 2026-10-22:** Tekst i cele dotykowe: minimum 12 px w kartach wyboru (wartości telemetrii, tagi), liczniku wycieczki, wskazówkach klawiszowych i notkach w stopce; linki konsoli efemeryd (↗ 📡 👁) mają co najmniej 24 px (44 px dla wskaźników dotykowych). Ponowny audyt przy 360 i 1366 px: brak celu poniżej 24 px i brak tekstu poniżej 12 px.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe i rozmiar tekstu.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.7.5 — 2026-10-22
- Mobilne: tekst ma co najmniej 12 px, a przyciski i pola mają większe cele dotykowe na wąskich ekranach.
- Dostępność: pole wklejania TLE, pola kanałów na żywo (GTFS-RT, Movebank, BirdCast, proxy CORS) oraz pola szerokości/długości geograficznej mają teraz nazwy odczytywane przez czytniki ekranu (8 języków).
- Na wąskich ekranach pływający przycisk „Buy Me a Coffee” jest ukryty, gdy panel sterowania jest otwarty, więc nie zasłania już tekstu panelu.

- 1.7.4 — 2026-10-22: **poprawka**: nazwy planet, wpis Hubble’a, etykiety „Szybki skok” i „Dokładna chwila (lokalna)” oraz tag karty UFO podążają teraz za językiem interfejsu; listy planet, obiektów znaczących i punktów Lagrange’a są odbudowywane przy zmianie języka.
### 22 października 2026 (v1.7.3)
- Naprawiono widżet dnia/nocy („Czas na ciele”): wiersz Ziemi nie pokazuje już „kąt od Słońca NaN°” ani absurdalnej liczby minut do południa/północy (brakowało doby słonecznej Ziemi w tabeli okresów, a kąt do Słońca był liczony dla Ziemi względem samej siebie).
- Interfejs: akapity przewodnika, sekcja „Wczytaj własne TLE”, etykiety pływów, podpisy przypadków („zgłoszenia”, „od 1981”), legenda kategorii satelitów, przyciski „Do przodu/Do tyłu” oraz tytuł/opis strony podążają teraz za językiem interfejsu we wszystkich 8 językach.

### 21 października 2026 (v1.7.2)
- Karta i krok wycieczki Valea Plopului zostały przeformułowane i opatrzone atrybucją: „według relacji … przedstawiany w cytowanych źródłach jako pierwszy poświadczony i oceniony przez ekspertów przypadek … niezweryfikowany niezależnie; przypadek pozostaje sporny” (nie jest już przedstawiany jako fakt); data to „wrzesień 1972”, miejscowość „Poșești”, pomiar przypisany Justinowi Caprze „według relacji”. Podpis wycieczki jest teraz przetłumaczony w fr/it/es/pt/de/hu (wcześniej wracał do angielskiego). Tekst o Valea Plopului jest zgodny z ValeaPlopului1972; test `tests/vp-case.test.mjs`.

### 19 października 2026 (v1.6.0)
- Nowość: „↗ Bolta” w trybie Niebo (z ziemi): ta sama chwila i ta sama Lokalizacja w planetarium offline Bolta; bez t=, gdy czas to „teraz”, ukryte poza zakresem 1900–2100.
- Prywatność: Lokalizacja pobrana z GPS jest zaokrąglana do ~1 km w linkach do ORARIUM i Bolta.
- „← wstecz” dla źródeł ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons.
- Przycisk „← wstecz” nie jest już zasłaniany przez widżet Buy Me a Coffee (lewy dolny róg): znajduje się nad nim.
- Dyskretne ostrzeżenie „Zmniejszona dokładność po 2100: ΔT ekstrapolowane, Pluton niedostępny.” (ro/en, hu/de przez en) tylko wtedy, gdy data symulowana lub ta z `t=` przekracza 2100.

### 18 października 2026 (v1.5.0)
- Nowość: parametr `ufo=<case>` (np. `#v=2d&ufo=valea-plopului`) centruje mapę 2D na przypadku z listy UFO i otwiera kartę, bez zmiany „Mojej lokalizacji”; nieznane wartości są ignorowane. `from=valeaplopului` pokazuje przycisk „← wstecz” do ValeaPlopului1972. Tekst przypadku nie został zmodyfikowany.

### 18 października 2026 (v1.4.0)
- Nowość: wszystkie 45 ciał ORARIUM, z 15 dodanymi ciałami (Fobos, Deimos, Hyperion, Charon, Ceres, Westa, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) jako obserwatorami i celami; panel ORARIUM wymienia wszystkie ciała, z linkami w obu kierunkach.

### 18 października 2026 (v1.3.0)
- Nowość: powiązanie z ORARIUM (panel „Czas na innych światach”, baner w trybie Niebo, linki w wycieczkach, połączony link „🔗 + ORARIUM”).

### 18 października 2026 (v1.2.0)
- Nowość: unikalny link (fragment URL) dla trybu, obserwatora, chwili i lokalizacji, plus przycisk „🔗 Unikalny link”; powiązanie z ORARIUM.

### 14 października 2026 (v1.1.0)
- Nowość: „Efemerydy lokalne” (wiersz podsumowania w panelu + okno modalne: Słońce, Księżyc, fazy, planety, zmierzchy, edytowalna strefa czasowa, deklarowana dokładność); cykl języków RO/EN/HU/DE dla nowych funkcji; zestaw `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 kontroli, w tym axe w motywach jasnym i ciemnym, w rozdzielczościach 1280×800 i 360×740, z otwartym oknem). Porównanie przed/po w 1280×800: różnice poniżej 0,05% pikseli (szum animacji/WebGL), zrzut ekranu się nie zmienił; nowa sekcja znajduje się w panelu sterowania.

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są pokazywane w aplikacji

### 11 października 2026
- Naprawiono (wieloletni błąd struktury HTML): dodatkowy `</div>` przedwcześnie zamykał panel sterowania, więc dziewięć sekcji (Faza Księżyca, Planety, Moja lokalizacja, Środowisko powierzchniowe, Pływy itd.) wypadało z panelu i nie można ich było dotknąć; teraz wszystkie 19 sekcji jest w panelu, a sterowanie czasem ma tytuł „Czas — przeszłość / przyszłość”.
- „Moja lokalizacja”: akceptowany jest przecinek dziesiętny (`44,43`), a współrzędne spoza zakresu dają komunikat o błędzie zamiast być po cichu przycinane.
- Przycisk „⟳ Obróć mapę” w nagłówku (tylko 2D, na wąskim ekranie w orientacji pionowej) do szybkiego przełączania między mapą pionową a poziomą; etykiety pozostają czytelne w orientacji poziomej.
- Skróty klawiszowe (1/2/3, Space, N), z tłumaczeniem EN w oknie „O programie”.
- Etykiety na mapie 2D (stacje, planety, punkty Lagrange’a, sondy, Słońce, Księżyc, znaczące obiekty) już się nie nakładają: są przesuwane w pionie lub pomijane.
- CSP: `script-src` według skrótu SHA-256 dla dwóch skryptów, bez `'unsafe-inline'` (połączenia pozostają `https:`).
- Na telefonach w orientacji pionowej mapa 2D startuje teraz w trybie „Mapa pionowa” (wypełnia ekran, etykiety są łatwiejsze do odczytania); górny pasek ma półprzezroczyste tło.
- Panel „Źródło danych (TLE)” ostrzega, gdy wbudowane elementy orbitalne są stare (>7 dni; 11.10.2026 migawka ma ~107 dni, mediana epoki 2026-06-26): położenia satelitów są przybliżone do czasu „Aktualizuj (online)”.
- Zawartość jest opakowana w `<main>` (axe: 0 naruszeń); dodano CSP (`default-src 'none'`, brak zewnętrznych skryptów, tylko `https:` dla połączeń).
- Nierozwiązane: rozmiar 2,1 MB (tekstury JPEG + wbudowane dane Natural Earth); ponowna kompresja obrazów dałaby tylko ~5% przy widocznej utracie jakości.
