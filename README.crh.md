# Terra — Yer real vaqıtta

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** stabil · **Oflayn:** harita, Küneş, Ay, sayyareler ve içine yerleştirilgen peyk kesiti içün tam; TLE yañartması ve canlı akımlar internet talap ete (soñki yüklengen TLE toplamı https/localhost üzerinde oflayn tekrar yüklenip ola)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Yerniñ kün-tün terminatorı, Ay, sayyareler, peykler ve "Kök" (planetarii) rejimi olğan haritası ve globusı, bir tek HTML dosyasında.

**Canlı:** https://chiuta.github.io/TerRa/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Terra · real vaqıtta (saife başlığı: "Yer real vaqıtta — Terminator · Ay · Peykler") brauzerde Küneşniñ, Aynıñ, sayyarelerniñ ve peyklerniñ ornunı esaplay ve olarnı 2D haritada, 3D globusta yaki planetarii körünişinde ("Kök") kösterir. Orbital malümatnıñ bir kesiti dosyağa yerleştirilgen, bunıñ içün internetsiz de çalışa; canlı akımlar ihtiyariydir.

## İmkânlar

- **Elipsoid üzerinde ölçüv (2.0.0):** vaqıt panelindeki "📏 Mesafeni ölç (2D harita)" töğmesi. 2D haritada eki noktağa basıñız: WGS-84 elipsoidindeki geodezik mesafe (Vincenty formulası, Flinders Peak–Buninyong etalon vaqialığı = 54,972.271 m ile tekşerilgen), sferik mesafe, ikisiniñ ayrımı, başlanğıç ve soñki azimut, ve saylanğan an içün er noktada Küneşniñ yüksekligi (kün / medeniy, nautik, astronomik alacaqaranlıq / tün) alınır. Deyarlı antipod noktalar içün usul yaqınlaşmay ve yalıñız sferik mesafe kösterile. Not: elipsoidte esaplanğan, EGM geoidinde degil (ilovada geoid modeli yoq).
- **Saylanğan tarihte kün/tün:** evelden bar ("Anıq an" sahası); v2.0.0 ölçülgen noktalarda Küneşniñ yüksekligini ekley. **Kontinent kaymasınıñ esabı yoq:** ilovada paleocoğrafik malümat yoq ve hiç biri uydurılmay.
- Rejimler: **2D**, **3D** ve **Kök**, bundan ğayrı yol köstergen turlar: "▶ Yol köstergen tur", "🌓 Terminatorlar", "🌒 Tutulmalar" ve "🛸 UAP/UFO vaqialari".
- Real vaqıtta esaplanğan kün/tün terminatorı, tün tarafındaki şeer yaruğı, subsolyar nokta, sublunar nokta ve Ay fazası.
- Vaqıt idaresi: pauza/oynat, tezlikler (1×, 60×, 600×, 3600×, 1 kün/san.), tez atlavlar (−7k … +7k, ±1s) ve "Anıq an (yerli)"; "⦿ Şimdiğe qayt (canlı)".
- SGP4 (aşağı orbitalar) ve SDP4 (derin kosmos: geostatsionar, GPS, Molniya; hata olğanda Keplerian-J2 yedegi) ile propagatsiya etilgen peykler; kategoriyalar: kosmos istansiyaları, çıplaq közge körüngen, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, ilmiy, meteorologik, Yerni közetüv, geostatsionar; öz TLE'ñizni yüklev (metin yaki dosya).
- Sayyareler ve Plutondan/Charondan subplanetar noktalar kibi; ahamiyetli cisimler (ISS, Tiangong, Hubble), Lagranj noktaları ve zondlar (JWST, Gaia, Euclid, SOHO, DSCOVR); bildirilgen UFO'lar cedveli (rivayetlerni belgeley, yerdenfaş menşeni tasdıqlamay).
- Qatlamlar: sınırlar, territorial suvlar, tafsilâtlı deñiz kenarı, ırmaqlar ve kölller (Natural Earth), şeerler / paytahtlar, en/boylam tor, proçedur fraktal relyef, mobil içün tik harita.
- "Kök" rejimi: Süt Yolu, Messier cisimleri, yıldız topluları, meteor yağmurları, ekliptika, yerdeki yaki ğayrı cisimlerdeki közetüvçi; telefonnıñ kompası/jiroskopı ile "Kökke yönel (AR)".
- 48 saat içinde ISS'niñ körüngen keçüvleri, ihtar ile (titreşim + bildirim); saylanğan yer içün üzdeki muhit ve muvazenet suv kötermeleri.
- İhtiyariy canlı akımlar: tayyareler (ADS-B), meteorologik radiozond şarları, meteoradar, NOAA kosmik havası (Kp, Küneş yeli, X-şuaları, qutup yaruğı ovalı), USGS yer tebrenüvleri (24 s), Movebank, proksi vastasıyla GTFS-RT akımı.
- Telefonda tik vaziyette: "⟳ Haritanı çevir" töğmesi (tik / yatay harita).
- 8 tilde interfeys: RO, EN, FR, IT, ES, PT, DE, HU (til saylayıcısı).
- Klaviatura qısqa yolları: `1` / `2` / `3` (2D / 3D / Kök), `Space` (pauza / devam), `N` ("şimdi"ge qayt), `[` ve `]` (3D perspektiva), `Esc`; sahağa yazğanıñızda faal degil. Olar "Aqqında" penceresinde de tarif etilgen.

## ORARIUM'nıñ barcha cisimleri (1.4.0)

TerRa endi közetüvçi ve maqsat olaraq [ORARIUM](https://chiuta.github.io/orarium/)'nıñ 45 cisminiñ er birine saip: Küneş, sayyareler, Ay, peykler (şimdi ekleñgen Phobos, Deimos, Hyperion ve Charon da dail), cüce sayyareler ve asteroidler (Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) ve 67P kometası. Venera üzerindeki 50 km'lik aerostat ayrı cisim degil: Venera'dan bağlanılğan.

- Asteroidlerniñ ve cüce sayyarelerniñ orbitaları aqiqiy JPL SBDB elementlerini qullana; Ceres, Eros ve Eris JPL Horizons ile (≤ 0.007 AB) uyğun. Bennu içün perigeliy ani 2026-10-18 JPL efemeridine köre tüzetilgen (JPL elementleriniñ epohası 2010). Yañı peykler qalğanı kibi aynı sadeleştirilgen daire modelini qullana.
- "🕰 Başqa dünyalarda vaqıt" paneli 45 cismiñ barchasını, Küneşten açı ve "⚠ konjunktsiya" ile, ve er satırda üç bağlantı ile cedvelleştire: ↗ ORARIUM'daki kartoçka, 📡 yeriñizden berilgen uzatuv penceresi, 👁 şu cismiñ kökü, TerRa'da.
- Aksine, ORARIUM'da 44 cisim içün "↗ TerRa" bar (bir alaqa çiftiniñ er ekki ucu da dail).
- Yerli vaqıt (0 meridiyan) yalıñız Ay ve sayyareler içün körüne; peykler ve asteroidler içün ORARIUM'daki vaqıtqa baqıñız.

## ORARIUM ile bağlantı (1.3.0)

TerRa ve [ORARIUM](https://chiuta.github.io/orarium/) (barcha dünyalardaki vaqıt) eki yönde, tek bağlantılar vastasıyla, şebekesiz ve serversiz bağlanğan:

- **"🕰 Başqa dünyalarda vaqıt" paneli**: vaqıt çizgisindeki anda Ayda ve sayyarelerde yerli vaqıt (0 meridiyan), keleyatqan ögle ve keleyatqan yarım tün, Küneşten açı ve "⚠ Küneş konjunktsiyası" işareti. ↗ cismni ORARIUM'da açar; 📡 "Meniñ yerim"den uzatuv penceresini açar.
- **Ğayrı cisimden "Kök" rejimi**: közetüvçi saylayıcısınıñ astında cismdeki yerli vaqıt körüne (Ay peykleri içün: Aydaki Küneş vaqıtı), cismniñ kartoçkasına ve yeriñizden uzatuv penceresine bağlantılar ile.
- **"Terminatorlar"** ve **"Tutulmalar"** turları: er toqtavda "↗ ORARIUM'da cismdeki / Aydaki vaqıt" bağlantısı.
- **"🔗 + ORARIUM"**: eki tek bağlantını kopiyalay (TerRa'daki körünüş + ORARIUM'daki muvafıq vaqıt/uzatuv).
- Paneldeki esaplar ORARIUM ile aynı formulalarnı (IAU yönelişleri, sadeleştirilgen Kepler efemeridleri; daqiqa mertebesinde doğrulıq) qullana ve aynı neticelerni bere.

## Tek bağlantı (1.2.0)

**"🔗 Tek bağlantı"** töğmesi cari körünüşniñ anıq adresini kopiyalay: rejim (2D / 3D / Kök), "Kök" rejimindeki közetüvçi (Marstan, Ioden…), an (UTC) ve yer. Açılğanda bağlantı körünüşni, bağlantıdaki anğa tüzelgen (pauzadaki) vaqıt ile, tiklej. Format adres parçasıdır, serversiz ve şebeke soravsız:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = "Kök"teki közetüvçi (meselâ `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = UTC'deki ISO ani; `ll` = en,boylam.
- Yoq yaki yañlış parametrler közge alınmay. [ORARIUM](https://chiuta.github.io/orarium/) da "TerRa'da qara" töğmeleri içün qullana.

## Yañı imkânlar (1.1.0)

Panelniñ **"Yerli efemeridler"** bölümi (hulâsa satırı) ve yerli esaplanğan, şebekesiz, `FFF.ephem` ile, "Meniñ yerim" ve vaqıt idaresindeki an (simulyatsiya etilgen vaqıt da dail) içün **"Yerli efemeridlerni aç"** penceresi:

- Paneldeki **hulâsa**: Küneşniñ doğuvı/batuvı, Ayıñ fazası ve yaruğı.
- **Pencere:** Küneş (doğuv, tranzit, batuv, kün uzunlığı, alacaqaranlıqlar), Ay (faza, yaruq, yaş, mesafe, doğuv/batuv, keleyatqan fazalar) ve Küneş, Ay ve sayyareler olğan cedvel (işaretli ekliptik boylam, yükseklik/azimut, doğuv/batuv, yıldız büyüklik, elongatsiya).
- Saatler içün saat quşağı: brauzernikı kendiliginden, tüzetilip ola (IANA adı).
- Beyan etilgen doğrulıq pencerede; vaqıtlar daqiqağa qadar yuvarlaqlana.
- İnterfeysniñ 8 tili bar (RO, EN, FR, IT, ES, PT, DE, HU), til saylayıcısından saylana. fr/it/es/pt/de/hu tercimeleri **avtomatik ve ana til sahipleri tarafından tekşerilmegen**.
- Pencere açıq olğanda ilovanıñ klaviatura qısqa yolları (`1`/`2`/`3`/`Space`/`N`) faal degil; `Esc` pencereni yapa.

## Qullanıcı rehberi

1. Saifeni açıñız; üst çizgiden **2D**, **3D** yaki **Kök**ni saylañız.
2. ISS keçüvleri, suv kötermeleri ve yerden körünüş içün "Meniñ yerim" panelinde yerni belgileñiz ("📍 Tap" töğmesi yaki qolnen koordinatlar).
3. "Qatlamlar" ve ğayrı paneller içün ☰'nı açıñız; körmek istegenñizni işaretleñiz.
4. Vaqıtnı aşağıdaki çizgiden idare etiñiz (pauza, tezlik, atlavlar, "Anıq an"); "⦿ Şimdiğe qayt (canlı)" cari vaqıtqa qaytara.
5. Aylandırmaq/sürüştirmek içün sürüñiz, yaqınlaştırmaq içün aylandırıñız yaki iki barmaq ile tartıñız; tafsilât ve orbital iz içün peykke yaki işaretke basıñız. 3D rejiminde `[` ve `]` tuşları körüş perspektivaları arasında deñişe.
6. Cari malümat içün: peyk panelinde "⟲ Yañart (onlayn)"; "↺ Oflayn kesitke qayt" yerleştirilgen malümatqa qaytara.
7. Canlı akımlar: tiyişli panellerde "Al …" töğmelerine basıñız (kendiliginden sönük).
8. Tilni "EN"/"RO" töğmesi ile deñiştiriñiz.

## TLE menbası ve malümat yaşı (2.1.0)

- **Menba.** Peyk elementleri CelesTrak'tan (18-nci Kosmik Müdafaa Eskadronınıñ malümatı) açıq TLE'lerdir. Yerleştirilgen kesit CelesTrak `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) ve `geo` (573) toplamlarından 1,527 cisimni, bundan ğayrı "ahamiyetli" cisimler olaraq ISS, Tiangong ve Hubble'nı tuta. "⟲ Yañart (onlayn)" saylağan toplamnı `celestrak.org`'dan yükley (yedek: `raw.githubusercontent.com`'daki ayna).
- **Yerleştirilgen kesitniñ yaşı.** Epohalar **2026-06-06 ile 2026-07-01** arasında, medianası **2026-06-28** (dosyadaki malümattan esaplanğan; anıq yüklev tarihi qayd etilmegen, şuña köre kesit 2026-07-01'de yaki soñra alınğan). 2026-10-27'de medianası ≈ 120 kün eskidir. Peyklerniñ ornı bu qadar eski elementler içün yaqınlaştırılğandır; ilova 7 künden eski olğanda ihtar bere.
- **İlovada.** "Malümat menbası (TLE)" paneli endi menbanı ve epohalar aralığını/medianasını köstere (yüklengen toplam içün: yüklev vaqıtı ve toplam; yerli kopiya içün: qaçan yüklengeni).
- **Oflayn kopiya (yañı).** Muvafaqiyetli yañartmadan soñ soñki yüklengen toplam bu brauzerde saqlana (Cache Storage; `localStorage`'de degil, `.fff.json` yedeklerinde degil). "💾 Soñki yüklengen malümat (yerli kopiya)" töğmesi onı internetsiz tekrar yükley, "Yerli kopiyanı sil" ise onı ketere. Yalıñız https yaki localhost'ta çalışa (`file://`'den degil); 6 MB'dan büyük toplamlar saqlanmay. Kesit kendiliginden menba olaraq qala.
- **Tüzetme.** TLE epohasınıñ Yulian kününe çevirilüvi 1–2 kün çabuq edi, bunıñ içün SGP4 1–2 kün artıq propagatsiya ete ve peykler yañlış yerlerde çizile edi. Tüzetmeden soñ kesitten 72 aşağı orbitalı peyk +0, +6 s ve +24 s'te `sgp4` (Python) etalon kitaphanesine 0.001 km doğrulıqta uyğun kele; `tests/tle-cache.test.mjs` ISS'ni tekşere. Tekşerilmegen: derin kosmos cisimleri (devir > 225 daq., geostatsionar da dail), olar sadeleştirilgen Keplerian-J2 modelini qullana.

## Mahremiyet ve şebeke

- İlova cookie qullanmay ve analitikası yoq. Brauzerde saqlanğan yalıñız saylanğan interfeys tilidir (`localStorage`, açar `terra.lang`); qalğanı yerli çalışa ve başqa bir şey saqlanmay. 2.1.0'da muvafaqiyetli yañartmadan soñ soñki yüklengen TLE toplamı da Cache Storage'da saqlana (açıq malümat, hiç bir yerge yibermey; paneldan silinip ola).
- Sizniñ areketleriñizsiz ilova hiç bir şebeke soravı yapmay. Onlayn imkânlarnı açqanıñızda brauzer to'ğrudan bunlarğa muracaat ete:
  - `celestrak.org` (peyk TLE'leri) ve yedek olaraq `raw.githubusercontent.com` (CelesTrak aynası);
  - `services.swpc.noaa.gov` (kosmik hava, qutup yaruğı ovalı) ve `earthquake.usgs.gov` (yer tebrenüvleri);
  - `api.open-meteo.com` (saylanğan yerde cari hava);
  - `opendata.adsb.fi` ve `api.adsb.lol` (yeriñiz etrafındaki tayyareler, koordinatlar soravda yiberile);
  - `api.v2.sondehub.org` (radiozond şarları), `api.rainviewer.com` ve `tilecache.rainviewer.com` (meteoradar), `www.movebank.org` (ayvan malümatı, açıq tedqiqatlar);
  - `corsproxy.io`, yalıñız doğrudan irişimge izin bermegen menbalar içün CORS proksisini kirsetseñiz/qullansañız; proksi o soravnı köre (ilova açıq ihtar bere).
- Geolokatsiya ("📍 Tap") yalıñız basqanıñızda soralır; ISS ihtarı içün bildirimler yalıñız ihtarnı açsañız.

- 1.1.0: yerli efemeridler şebeke soravı yapmay ve hiç bir şey saqlamay; olar evelden belgilengen "Meniñ yerim"ni qullana (geolokatsiya "📍 Tap" evelki kibi soravğa köre qala). `fff-kit` kiti (`core`, `label`, `bundle`, `ephem`) şeffaflıq töğmesini ekley; başlanğanda `localStorage`'ge hiç bir şey yazmay. Yuqarıda sanalğan onlayn akımlar deñişmedi.
## UFO/UAP vaqialari haqqında not

Vaqialar cedveli rivayetlerni belgeley ve yerdenfaş menşeni tasdıqlamay. Aqiqiy şahıslarğa (şaatlar, tedqiqatçılar, araştırıcılar) isnat etilgen sözler kösterilgen edebiyattan alına ve **müstaqil olaraq tekşerilmegen**; not saifede de bar ("Bildirilgen UFO'lar" paneli ve "Aqqında" bölümi, RO/EN). Cedvelde şimdilik 94 vaqia bar (saifedeki "70'ten çoq" metni doğru qala).

## Çeklemeler (yañı imkânlar)

- **Yerli efemeridler — doğrulıq.** JPL DE421/DE423 ile qıyaslanğanda: Küneşniñ ve sayyarelerniñ körüngen ornları ≤ 3″ (Neptun ≤ 5″, Pluton ≤ 7″), Ay ≤ 1.5″; Küneşniñ doğuvı/batuvı ≤ 6 san., Ay ≤ 25 san.; fazalar ≤ 30 san. pyephem 4.2.1 ile qıyaslanğanda (`tests/`'deki test): doğuv/batuv ≤ 0.5 san., fazalar ≤ 6 san., yüks/az ≤ 0.003°. Vaqıtlar daqiqağa qadar yuvarlaqlana. Aqiqatta Küneşniñ doğuvı/batuvı daqiqalar ile ayrıla (aqiqiy refraktsiya, relyef, yükseklik — modellenmegen); ΔT 2027'de ≈ ±1 san. belgisizdir. Navigatsiya içün yaramay. Evelden bar harita/globus/kök esapları (terminator, Ay, körüşdeki sayyareler) deñiştirilmedi ve tüzetilmedi; peyklerniñ ornı TLE elementleriniñ yaşına bağlı qala.

## Testler

`node tests/fff-r8.test.mjs` (`/opt/node-tools`'dan Playwright, yerli Chromium, şebeke bloklanğan; `tests/_lib.mjs`'de umumiy yardımcılar bar). Etalon qıymetler `tests/ref-c3a.json`'da: doğuv/batuv/tranzit anları (Küneş, Ay; 5 yer × 4 tarih), 56 faza ani ve 54 yüks/az ornı, **pyephem 4.2.1** ile müstaqil esaplanğan (yalıñız oflayn sanlarnı yaratuv içün qullanılğan; ilovanıñ qısmı degil). Er testniñ eşigi kodta yazılğan; erişilebilirlik testi (axe-core, `bypassCSP`) açıq dialoglarda/panellerde de, 1280×800 ve 360×740'ta çalışa.

## Yerli / oflayn çalıştıruv

`index.html`ni yükleñiz ve brauzerde açıñız. Küneşniñ, Aynıñ, sayyarelerniñ, terminatorınıñ, tutulmalarnıñ ve yerleştirilgen kesitteki peyklerniñ ornı internetsiz çalışa; TLE yañartması ve canlı akımlar internet talap ete.

## Lisenziya

MIT — LICENSE dosyasına qarañız

## Audit

2026-10-10: brauzerde yüklengende ve tınıçlıqta hiç bir şebeke sorav çıqmağanı tekşerildi; soravlar yalıñız yuqarıda tarif etilgen areketlerde körüne. Saifede CSP siyasatı yoq edi; 2026-10-11'de bir tane eklendi, `connect-src`/`img-src` `https:` ile çeklengen (qatı host cedveli ile degil), çünki CORS proksisi, GTFS-RT adresi ve BirdCast suretini qullanıcı kirsete ve olar er hangi HTTPS domeninde ola bile. Erişilebilirlik tüzetildi (töğmeler içün adlar, yaqınlaştıruvğa izin) fonksional deñişiklikler olmadan.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Alaqa: alexio@trom.tf

## Derin kosmos içün SDP4 (2.2.0)

- Devir ≥ 225 daq. olğan peykler (geostatsionar, GPS, Molniya, 12 saatlik orbitalar) endi sadeleştirilgen Keplerian-J2 modeli yerine **SDP4** (Ay-Küneş bozuntıları + geosinkron ve 12 saatlik rezonanslar) ile propagatsiya etile; Keplerian-J2 modeli yalıñız SDP4 hata bildirgende yedek olaraq qala.
- **Python `sgp4` 2.27 kitaphanesine (WGS-72) qarşı tasdıqlandı:** yerleştirilgen toplamdan 6,080 derin kosmos noktası (608 peyk × 10 epoha, −7'den +30 künge qadar), maksimal fark **2.7·10⁻⁸ km** (sürat 3.7·10⁻¹² km/san.), irez 0/1/2 rezonans vaqialarını qaplay; Vallado tasdıq toplamı (33 TLE, 225 derin nokta): 2.4·10⁻⁹ km. `tests/sdp4-ref.json`'daki etalon (56 peyk, 455 derin nokta) `tests/gen-sdp4-ref.py` ile qaytadan yaratıla; `tests/sdp4.test.mjs`: 531/531.
- Çekleme: tasdıqlav TLE'lerde etalon SGP4/SDP4 realizatsiyasına qarşı yapıla, ölçülgen ornlarğa qarşı degil; yerleştirilgen TLE'lerniñ epohaları 2026 yılınıñ iyun ayında, yani taqriben 4 ay eskidir ("Malümat menbası (TLE)"ge qarañız).

## Tarih / Deñişiklikler jurnalı

### 2.2.0 — 2026-10-27
- Derin kosmos içün SDP4, `sgp4`'ke (Python) qarşı tasdıqlanğan.

- **2.0.0 — 2026-10-26:** saylanğan anda Küneşniñ yüksekligi ile WGS-84 elipsoidinde (Vincenty) mesafe ölçüvi.
- **1.7.8 — 2026-10-22:** Metin ve maqsatlar: saylav kartoçkalarında (telemetriya qıymetleri, etiketler), tur sayğıçında, klaviatura ipuçlarında ve alt bilgi notlarında en az 12 px; efemeridler konsolindeki bağlantılar (↗ 📡 👁) en az 24 px (qaba işaretleyicilerde 44 px). 360 ve 1366 px'te qaytadan audit: 24 px'ten kiçik maqsat ve 12 px'ten kiçik metin yoq.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: dokunuv maqsatları ve en az metin ölçüsi; dokunuv maqsatları ve metin ölçüsi tüzetildi.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600,000 iteratsiya, clickjacking'ge qarşı qorçalav

### 1.7.5 — 2026-10-22
- Mobil: metin en az 12 px ve töğmeler ile sahalar dar ekranlarda daha büyük dokunuv maqsatlarına saip.
- Erişilebilirlik: TLE yapıştıruv qutusı, canlı akım sahaları (GTFS-RT, Movebank, BirdCast, CORS proksisi) ve en/boylam sahaları endi ekran oqıycıları tarafından ayttırılğan adlarğa saip (8 tilde).
- Dar ekranlarda aylanıp yürgen “Buy Me a Coffee” töğmesi idare paneli açıq olğanda gizlene, şuña köre panel metnini kapamay.

- 1.7.4 — 2026-10-22: **tüzetme**: sayyare adları, Hubble yazısı, “Tez atlav” ve “Anıq an (yerli)” etiketleri ve UFO kartoçkası etiketi endi interfeys tiline uya; sayyareler, ahamiyetli cisimler ve Lagranj noktaları cedvelleri til deñişkende qaytadan qurula.
### 22 oktyabr 2026 (v1.7.3)
- Kün/tün vidjeti ("Cisimdeki vaqıt") tüzetildi: Yer satırı endi "Küneşten açı NaN°" yaki ögleğe/yarım tünge qadar mantıqsız daqiqa sanını köstermey (Yerniñ Küneş künü devirler cedvelinde yoq edi ve Küneşke açı Yer içün Yerniñ özüne köre esaplana edi).
- İnterfeys: rehber abzaslar, "Öz TLE'ñizni yükleñ" bölümi, suv kötermesi etiketleri, vaqia yazıları ("raportlar", "1981'den"), peyk kategoriyaları añlatması, "İleri/Keri" töğmeleri ve saife başlığı/tarifi endi 8 tilniñ barısında interfeys tiline uya.

### 21 oktyabr 2026 (v1.7.2)
- Valea Plopului kartoçkası ve tur ademi qaytadan yazıldı ve isnat etildi: "rivayetlere köre … kösterilgen menbalarda ilk tasdıqlanğan ve ekspertiza etilgen vaqia olaraq sunıla … müstaqil olaraq tekşerilmegen; vaqia talaşlı qala" (artıq aqiqat olaraq beyan etilmey); tarih "1972 sentyabri", yer "Poșești", ölçüv "rivayetlere köre" Justin Capră'ğa isnat etile. Tur yazısı endi fr/it/es/pt/de/hu'da tercime etilgen (evelki vaqıtta inglizceğe qaytqan edi). Valea Plopului metni ValeaPlopului1972 ile uyğunlaştırıldı; `tests/vp-case.test.mjs` testi.

### 19 oktyabr 2026 (v1.6.0)
- Yañı: "Kök" rejiminde (yerden) "↗ Bolta": oflayn Bolta planetariisinde aynı an ve aynı Yer; vaqıt "şimdi" olğanda t= yoq, 1900–2100 haricinde gizli.
- Mahremiyet: GPS'ten alınğan Yer ORARIUM ve Bolta bağlantılarında ~1 km'ge qadar yuvarlaqlana.
- ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons menbaları içün "← keri".
- "← keri" töğmesi endi Buy Me a Coffee vidjeti (aşağı solda) tarafından kapanmay: onıñ üstünde yerleşe.
- Mulayim ihtar "2100'den soñra azalğan doğrulıq: ΔT ekstrapolatsiya etilgen, Pluton mevcut degil." (ro/en, hu/de en vastasıyla) yalıñız simulyatsiya etilgen tarih yaki t= tarihi 2100'den keçkende.

### 18 oktyabr 2026 (v1.5.0)
- Yañı: `ufo=<vaqia>` parametri (meselâ `#v=2d&ufo=valea-plopului`) 2D haritanı UFO cedvelindeki vaqiağa merkezleştire ve kartoçkanı aça, "Meniñ yerim"ni deñiştirmey; belgisiz qıymetler közge alınmay. `from=valeaplopului` ValeaPlopului1972'ge "← keri" töğmesini köstere. Vaqianıñ metni deñiştirilmedi.

### 18 oktyabr 2026 (v1.4.0)
- Yañı: ORARIUM'nıñ 45 cisminiñ barısı, 15 cisim (Phobos, Deimos, Hyperion, Charon, Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) közetüvçi ve maqsat olaraq eklendi; ORARIUM paneli barça cisimlerni eki yönde bağlantılar ile cedvelleştire.

### 18 oktyabr 2026 (v1.3.0)
- Yañı: ORARIUM ile bağlantı ("Başqa dünyalarda vaqıt" paneli, "Kök" rejimindeki bayraq, turlardaki bağlantılar, "🔗 + ORARIUM" qoşma bağlantısı).

### 18 oktyabr 2026 (v1.2.0)
- Yañı: rejim, közetüvçi, an ve yer içün tek bağlantı (URL parçası), ayrıca "🔗 Tek bağlantı" töğmesi; ORARIUM ile bağlantı.

### 14 oktyabr 2026 (v1.1.0)
- Yañı: "Yerli efemeridler" (paneldeki hulâsa satırı + modal pencere: Küneş, Ay, fazalar, sayyareler, alacaqaranlıqlar, tüzetilip olğan saat quşağı, beyan etilgen doğrulıq); yañı imkânlar içün RO/EN/HU/DE til aylanışı; `fff-kit` kiti (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (51 tekşerüv, yaruq ve qaranğı temalarda axe da dail, 1280×800 ve 360×740'ta, pencere açıq). 1280×800'de evel/soñ qıyaslav: pikseller 0.05%'ten az fark (animatsiya/WebGL gürültüsi), ekran körünişi deñişmedi; yañı bölüm idare panelinde.

### 12 oktyabr 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi ilovada köstere

### 11 oktyabr 2026
- Tüzetildi (eski HTML yapı kemligi): artıq bir `</div>` idare panelini erte yapa edi, şuña köre doquz bölüm (Ay fazası, Sayyareler, Meniñ yerim, Üzdeki muhit, Suv kötermeleri ve ilâh.) panelden çıqıp qala ve olarğa dokunıp olmay edi; endi 19 bölümniñ barısı panelde, ve vaqıt idaresiniñ "Vaqıt — keçmiş / kelecek" başlığı bar.
- "Meniñ yerim": ondalıq vergül qabul etile (`44,43`), ve aralıqtan çıqqan koordinatlar tınıç kesilmek yerine hata haberi bere.
- Başlıqta "⟳ Haritanı çevir" töğmesi (yalıñız 2D, tar tik ekranda) tik ve yatay harita arasında tez deñişmek içün; yatay yönelişte etiketler oqulıp qala.
- Klaviatura qısqa yolları (1/2/3, Space, N), "Aqqında" penceresinde EN tercimesi ile.
- 2D haritadaki etiketler (istansiyalar, sayyareler, Lagranj noktaları, zondlar, Küneş, Ay, ahamiyetli cisimler) artıq üst-üste kelmey: tik yürsetile yaki taşlana.
- CSP: eki skript içün SHA-256 heş ile `script-src`, `'unsafe-inline'` olmadan (bağlantılar `https:` olaraq qala).
- Tik vaziyettegi telefonlarda 2D harita endi "Tik harita" rejiminde başlana (ekranı toldura, etiketlerni oqumaq añsatraq); üst çizgi yarım şeffaf fonğa saip.
- "Malümat menbası (TLE)" paneli yerleştirilgen orbital elementler eski olğanda (>7 kün; 11.10.2026'da kesit ~107 kün eski, median epoha 2026-06-26) ihtar bere: peyk ornları "Yañart (onlayn)"ğa qadar yaqınlaştırılğandır.
- Mazmun `<main>` içine alındı (axe: 0 ihlâl); CSP eklendi (`default-src 'none'`, tış skriptler yoq, bağlantılar içün yalıñız `https:`).
- Çezilmegen: 2.1 MB ölçü (JPEG teksturalar + yerleştirilgen Natural Earth malümatı); suretlerniñ qaytadan sıqıştırılması körünüvli zarar ile yalıñız ~5% qazandıra.
