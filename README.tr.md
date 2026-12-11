# Terra — Gerçek zamanlı Dünya

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** harita, Güneş, Ay, gezegenler ve gömülü uydu anlık görüntüsü için tam; TLE güncellemesi ve canlı akışlar internet gerektirir (son indirilen TLE kümesi https/localhost üzerinde çevrimdışı olarak yeniden yüklenebilir)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gece/gündüz sınırı (terminatör), Ay, gezegenler, uydular ve "Gökyüzü" modu (planetaryum) içeren, tek bir HTML dosyasında Dünya haritası ve küresi.

**Canlı:** https://chiuta.github.io/TerRa/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Terra · gerçek zamanlı (sayfa başlığı: "Gerçek zamanlı Dünya — Terminatör · Ay · Uydular"), Güneş'in, Ay'ın, gezegenlerin ve uyduların konumunu tarayıcıda hesaplar ve bunları 2B harita üzerinde, 3B küre üzerinde ya da planetaryum görünümünde ("Gökyüzü") gösterir. Yörünge verilerinin bir anlık görüntüsü dosyaya gömülüdür, bu yüzden internet olmadan da çalışır; canlı akışlar isteğe bağlıdır.

## Özellikler

- **Elipsoit üzerinde ölçüm (2.0.0):** zaman panelindeki "📏 Mesafe ölç (2B harita)" düğmesi. WGS-84 elipsoidi üzerindeki jeodezik mesafeyi (Vincenty formülü, Flinders Peak–Buninyong referans durumuyla doğrulanmıştır = 54.972,271 m), küresel mesafeyi, farkı, başlangıç ve bitiş azimutunu ve seçilen an için her noktadaki Güneş yüksekliğini (gündüz / sivil, denizcilik, astronomik alacakaranlık / gece) elde etmek için 2B haritada iki noktaya dokunun. Neredeyse karşıt (antipodal) noktalar için yöntem yakınsamaz ve yalnızca küresel mesafe gösterilir. Not: elipsoit üzerinde hesaplanır, EGM jeoidi üzerinde değil (uygulamada jeoid modeli yoktur).
- **Seçilen tarihte gece/gündüz:** zaten mevcut ("Tam an" alanı); v2.0.0 ölçülen noktalardaki Güneş yüksekliğini ekler. **Kıtaların kayması dahil değildir:** uygulamada paleocoğrafi veri yoktur ve hiçbiri uydurulmaz.
- Modlar: **2B**, **3B** ve **Gökyüzü**, ayrıca rehberli turlar: "▶ Rehberli tur", "🌓 Terminatörler", "🌒 Tutulmalar" ve "🛸 UAP/UFO vakaları".
- Gerçek zamanlı hesaplanan gece/gündüz terminatörü, gece tarafındaki şehir ışıkları, Güneş altı nokta, Ay altı nokta ve Ay'ın evresi.
- Zaman denetimi: duraklat/oynat, hızlar (1×, 60×, 600×, 3600×, 1 gün/sn), hızlı atlamalar (−7g … +7g, ±1sa) ve "Tam an (yerel)"; "⦿ Şimdiye dön (canlı)".
- SGP4 (alçak yörüngeler) ve SDP4 (derin uzay: yer sabit, GPS, Molniya; hata durumunda Kepler-J2 yedeği) ile yayılan uydular; kategoriler: uzay istasyonları, çıplak gözle görülebilenler, Starlink, OneWeb, GPS, Galileo, GLONASS, BeiDou, bilimsel, meteorolojik, Dünya gözlemi, yer sabit; kendi TLE'nizi yükleme (metin veya dosya).
- Gezegen altı noktalar olarak gezegenler ve Plüton/Charon; dikkat çeken nesneler (ISS, Tiangong, Hubble), Lagrange noktaları ve sondalar (JWST, Gaia, Euclid, SOHO, DSCOVR); bildirilen UFO'ların bir listesi (anlatımları belgeler, dünya dışı bir kökeni ileri sürmez).
- Katmanlar: sınırlar, karasuları, ayrıntılı kıyı çizgisi, nehirler ve göller (Natural Earth), şehirler / başkentler, enlem/boylam ızgarası, prosedürel fraktal kabartma, mobil için dikey harita.
- "Gökyüzü" modu: Samanyolu, Messier nesneleri, takımyıldızlar, meteor yağmurları, ekliptik, yerdeki veya diğer gök cisimlerindeki bir gözlemci; telefonun pusulası/jiroskopuyla "Gökyüzünü göster (AR)".
- 48 saat içindeki görülebilir ISS geçişleri, uyarıyla (titreşim + bildirim); seçilen konum için yüzey ortamı ve denge gelgitleri.
- İsteğe bağlı canlı akışlar: uçaklar (ADS-B), meteorolojik radyosonda balonları, hava durumu radarı, NOAA uzay havası (Kp, güneş rüzgârı, X-ışınları, kuzey ışıkları ovali), USGS depremleri (24 sa), Movebank, bir vekil sunucu üzerinden GTFS-RT akışı.
- Dikey konumdaki telefonda: bir "⟳ Haritayı döndür" düğmesi (dikey / yatay harita).
- 8 dilde arayüz: RO, EN, FR, IT, ES, PT, DE, HU (dil seçici).
- Klavye kısayolları: `1` / `2` / `3` (2B / 3B / Gökyüzü), `Space` (duraklat / sürdür), `N` ("şimdi"ye dön), `[` ve `]` (3B perspektif), `Esc`; bir alana yazarken etkin değildir. Ayrıca "Hakkında" penceresinde de açıklanmıştır.

## ORARIUM'un tüm cisimleri (1.4.0)

TerRa artık gözlemci ve hedef olarak [ORARIUM](https://chiuta.github.io/orarium/)'un 45 cisminin her birine sahiptir: Güneş, gezegenler, Ay, uydular (şimdi eklenen Phobos, Deimos, Hyperion ve Charon dahil), cüce gezegenler ve asteroitler (Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) ve 67P kuyruklu yıldızı. Venüs'ün 50 km'deki aerostatı ayrı bir cisim değildir: Venüs'ten bağlantı verilir.

- Asteroitlerin ve cüce gezegenlerin yörüngeleri gerçek JPL SBDB elemanlarını kullanır; Ceres, Eros ve Eris, JPL Horizons ile uyumludur (≤ 0,007 AU). Bennu için günberi anı, 2026-10-18 tarihli JPL efemerisine göre ayarlanmıştır (JPL elemanlarının dönemi 2010'dur). Yeni uydular, diğerleriyle aynı basitleştirilmiş dairesel modeli kullanır.
- "🕰 Diğer dünyalarda zaman" paneli, Güneş'ten açıyla ve "⚠ kavuşum" ile birlikte 45 cismin tümünü listeler ve her satırda üç bağlantı sunar: ↗ ORARIUM'daki sayfa, 📡 konumunuzdan iletim penceresi, 👁 TerRa'da o cisimden gökyüzü.
- Tersine, ORARIUM'da 44 cismin tümü için "↗ TerRa" vardır (bir iletişim çiftinin her iki ucu dahil).
- Yerel saat (meridyen 0) yalnızca Ay ve gezegenler için görünür; uydular ve asteroitler için saate ORARIUM'dan bakın.

## ORARIUM ile bağlantı (1.3.0)

TerRa ve [ORARIUM](https://chiuta.github.io/orarium/) (tüm dünyalarda zaman), ağ ve sunucu olmadan, benzersiz bağlantılar aracılığıyla iki yönde bağlıdır:

- **"🕰 Diğer dünyalarda zaman" paneli**: zaman çubuğundaki anda Ay'daki ve gezegenlerdeki yerel saat (meridyen 0), sonraki öğle ve sonraki gece yarısı, Güneş'ten açı ve "⚠ güneş kavuşumu" işareti. ↗ cismi ORARIUM'da açar; 📡 "Konumum"dan iletim penceresini açar.
- **Başka bir cisimden "Gökyüzü" modu**: gözlemci seçicisinin altında cisimdeki yerel saat görünür (Ay uyduları için: Ay'daki güneş saati), cismin sayfasına ve konumunuzdan iletim penceresine bağlantılarla.
- **"Terminatörler"** ve **"Tutulmalar"** turları: her durakta "↗ ORARIUM'da cisimdeki / Ay'daki zaman" bağlantısı.
- **"🔗 + ORARIUM"**: iki benzersiz bağlantıyı kopyalar (TerRa'daki görünüm + ORARIUM'daki ilgili zaman/iletim).
- Paneldeki hesaplamalar ORARIUM ile aynı formülleri kullanır (IAU yönelimleri, basitleştirilmiş Kepler efemerisleri; dakika mertebesinde doğruluk) ve aynı sonuçları verir.

## Benzersiz bağlantı (1.2.0)

**"🔗 Benzersiz bağlantı"** düğmesi, geçerli görünümün tam adresini kopyalar: mod (2B / 3B / Gökyüzü), Gökyüzü modundaki gözlemci (Mars'tan, Io'dan…), an (UTC) ve konum. Açıldığında bağlantı görünümü geri yükler; zaman, bağlantıdaki ana sabitlenir (duraklatılır). Biçim bir adres parçasıdır (fragment), sunucu ve ağ istekleri olmadan:

`#v=sky&o=mars&t=2026-10-18T15:00:00Z&ll=44.43,26.10`

- `v` = `2d` | `3d` | `sky`; `o` = "Gökyüzü"ndeki gözlemci (ör. `mars`, `jupiter`, `io`, `luna`, `sun`, `ground`); `t` = UTC cinsinden ISO anı; `ll` = enlem,boylam.
- Eksik veya geçersiz parametreler yok sayılır. [ORARIUM](https://chiuta.github.io/orarium/) tarafından "TerRa'da gör" düğmeleri için de kullanılır.

## Yeni özellikler (1.1.0)

Panelin **"Yerel efemerisler"** bölümü (özet satırı) ve **"Yerel efemerisleri aç"** penceresi, ağ olmadan yerel olarak, `FFF.ephem` ile, "Konumum" ve zaman denetimindeki an (benzetimli zaman dahil) için hesaplanır:

- Paneldeki **Özet**: Güneş'in doğuşu/batışı, Ay'ın evresi ve aydınlanması.
- **Pencere:** Güneş (doğuş, geçiş, batış, gün uzunluğu, alacakaranlıklar), Ay (evre, aydınlanma, yaş, uzaklık, doğuş/batış, sonraki evreler) ve Güneş, Ay ve gezegenlerin yer aldığı bir tablo (işaretli ekliptik boylam, yükseklik/azimut, doğuş/batış, parlaklık, uzanım).
- Saatler için saat dilimi: varsayılan olarak tarayıcınınki, düzenlenebilir (IANA adı).
- Bildirilen doğruluk pencerede yer alır; saatler dakikaya yuvarlanır.
- Arayüz 8 dillidir (RO, EN, FR, IT, ES, PT, DE, HU), dil seçicisinden seçilir. fr/it/es/pt/de/hu çevirileri **otomatiktir ve ana dili konuşanlarca doğrulanmamıştır**.
- Pencere açıkken uygulamanın klavye kısayolları (`1`/`2`/`3`/`Space`/`N`) etkin değildir; `Esc` pencereyi kapatır.

## Kullanım kılavuzu

1. Sayfayı açın; üst çubuktan **2B**, **3B** veya **Gökyüzü**'nü seçin.
2. ISS geçişleri, gelgitler ve yerden görünüm için konumu "Konumum" panelinde ayarlayın ("📍 Algıla" düğmesi veya elle koordinatlar).
3. "Katmanlar" ve diğer paneller için ☰'yi açın; görmek istediklerinizi işaretleyin.
4. Zamanı alt çubuktan denetleyin (duraklat, hız, atlamalar, "Tam an"); "⦿ Şimdiye dön (canlı)" geçerli zamana döndürür.
5. Döndürmek/kaydırmak için sürükleyin, yakınlaştırmak için kaydırın veya çimdikleyin; ayrıntılar ve yörünge izi için bir uyduya ya da işaretçiye dokunun. 3B modunda `[` ve `]` tuşları görüntüleme perspektiflerini sırayla değiştirir.
6. Güncel veriler için: uydular panelindeki "⟲ Güncelle (çevrimiçi)"; "↺ Çevrimdışı anlık görüntüye dön" gömülü verilere döndürür.
7. Canlı akışlar: ilgili panellerdeki "Getir …" düğmelerine basın (varsayılan olarak kapalıdırlar).
8. Dili "EN"/"RO" düğmesiyle değiştirin.

## TLE kaynağı ve veri yaşı (2.1.0)

- **Kaynak.** Uydu elemanları CelesTrak'ın (18. Uzay Savunma Filosu verileri) herkese açık TLE'leridir. Gömülü anlık görüntü, CelesTrak'ın `stations` (24), `science` (49), `weather` (74), `resource` (167), `oneweb` (120), `starlink` (520) ve `geo` (573) gruplarından 1.527 nesne ile "dikkat çeken" nesneler olarak ISS, Tiangong ve Hubble'ı içerir. "⟲ Güncelle (çevrimiçi)", seçtiğiniz grubu `celestrak.org` adresinden indirir (yedek: `raw.githubusercontent.com` üzerindeki bir yansı).
- **Gömülü anlık görüntünün yaşı.** Dönemler **2026-06-06 ile 2026-07-01** arasındadır, medyan **2026-06-28** (dosyadaki verilerden hesaplanmıştır; kesin indirme tarihi kaydedilmedi, dolayısıyla anlık görüntü 2026-07-01 tarihinde veya sonrasında alınmıştır). 2026-10-27 itibarıyla medyan ≈ 120 günlüktür. Bu kadar eski elemanlar için uyduların konumları yaklaşıktır; uygulama 7 günden eski olduklarında uyarır.
- **Uygulamada.** "Veri kaynağı (TLE)" paneli artık kaynağı ve dönemlerin aralığını/medyanını gösterir (indirilen bir küme için: indirme zamanı ve grup; yerel bir kopya için: ne zaman indirildiği).
- **Çevrimdışı kopya (yeni).** Başarılı bir güncellemeden sonra son indirilen küme bu tarayıcıda saklanır (Cache Storage; `localStorage`'da değil, `.fff.json` yedeklerinde değil). "💾 Son indirilen veriler (yerel kopya)" düğmesi onu internetsiz yeniden yükler ve "Yerel kopyayı sil" onu kaldırır. Yalnızca https veya localhost üzerinde çalışır (`file://` üzerinde değil); 6 MB'tan büyük kümeler kaydedilmez. Anlık görüntü varsayılan kaynak olarak kalır.
- **Düzeltme.** TLE döneminin Jülyen tarihine dönüştürülmesi 1–2 gün erkendi; bu yüzden SGP4 1–2 gün fazla yayıyor ve uydular yanlış konumlarda çiziliyordu. Düzeltmeden sonra anlık görüntüdeki 72 alçak yörünge uydusu, +0, +6 sa ve +24 sa anlarında referans `sgp4` kütüphanesiyle (Python) 0,001 km hassasiyetle eşleşir; `tests/tle-cache.test.mjs` ISS'yi denetler. Denetlenmeyenler: basitleştirilmiş Kepler-J2 modelini kullanan derin uzay nesneleri (periyot > 225 dk, yer sabit olanlar dahil).

## Gizlilik ve ağ

- Uygulama çerez kullanmaz ve analitiği yoktur. Tarayıcıda saklanan tek şey seçilen arayüz dilidir (`localStorage`, anahtar `terra.lang`); geri kalanı yerel olarak çalışır ve başka hiçbir şey saklanmaz. 2.1.0'da başarılı bir güncellemeden sonra son indirilen TLE kümesi de Cache Storage'da saklanır (herkese açık veri, hiçbir yere gönderilmez; panelden silinebilir).
- Siz bir şey yapmadıkça uygulama ağ isteği yapmaz. Çevrimiçi özellikleri etkinleştirdiğinizde tarayıcı doğrudan şunlarla iletişim kurar:
  - `celestrak.org` (uydu TLE'leri) ve yedek olarak `raw.githubusercontent.com` (bir CelesTrak yansısı);
  - `services.swpc.noaa.gov` (uzay havası, kuzey ışıkları ovali) ve `earthquake.usgs.gov` (depremler);
  - `api.open-meteo.com` (seçilen konumdaki güncel hava durumu);
  - `opendata.adsb.fi` ve `api.adsb.lol` (konumunuzun çevresindeki uçaklar, koordinatlar istekte gönderilir);
  - `api.v2.sondehub.org` (radyosonda balonları), `api.rainviewer.com` ve `tilecache.rainviewer.com` (hava durumu radarı), `www.movebank.org` (hayvan verileri, herkese açık çalışmalar);
  - `corsproxy.io`, yalnızca doğrudan erişime izin vermeyen kaynaklar için bir CORS vekil sunucusu girer/kullanırsanız; vekil sunucu o isteği görür (uygulama açıkça uyarır).
- Konum belirleme ("📍 Algıla") yalnızca basıldığında istenir; ISS uyarısı için bildirimler yalnızca uyarıyı etkinleştirirseniz.

- 1.1.0: yerel efemerisler ağ isteği yapmaz ve hiçbir şey saklamaz; zaten ayarlanmış olan "Konumum"u kullanırlar ("📍 Algıla" konum belirleme, eskisi gibi istek üzerine kalır). `fff-kit` seti (`core`, `label`, `bundle`, `ephem`) şeffaflık düğmesini ekler; başlangıçta `localStorage`'a hiçbir şey yazmaz. Yukarıda listelenen çevrimiçi akışlar değişmemiştir.
## UFO/UAP vakaları üzerine not

Vaka listesi anlatımları belgeler ve dünya dışı bir kökeni ileri sürmez. Gerçek kişilere (tanıklar, araştırmacılar, bilim insanları) atfedilen iddialar alıntılanan literatürden aktarılmıştır ve **bağımsız olarak doğrulanmamıştır**; not sayfada da yer alır ("Bildirilen UFO'lar" paneli ve "Hakkında" bölümü, RO/EN). Liste şu anda 94 vaka içerir (sayfadaki metin "70'ten fazla" der, bu hâlâ doğrudur).

## Sınırlar (yeni özellikler)

- **Yerel efemerisler — doğruluk.** JPL DE421/DE423 ile karşılaştırıldığında: Güneş ve gezegenlerin görünür konumları ≤ 3″ (Neptün ≤ 5″, Plüton ≤ 7″), Ay ≤ 1,5″; Güneş doğuşu/batışı ≤ 6 sn, Ay ≤ 25 sn; evreler ≤ 30 sn. pyephem 4.2.1 ile karşılaştırıldığında (`tests/` içindeki test): doğuş/batış ≤ 0,5 sn, evreler ≤ 6 sn, yükseklik/azimut ≤ 0,003°. Saatler dakikaya yuvarlanır. Gerçekte gün doğumu/batımı dakikalarca farklıdır (gerçek kırılma, arazi, yükseklik — modellenmemiştir); ΔT 2027'de yaklaşık ±1 sn belirsizdir. Seyrüsefer için uygun değildir. Mevcut harita/küre/gökyüzü hesapları (terminatör, Ay, görüştaki gezegenler) değiştirilmemiştir ve üzerlerinde değişiklik yapılmamıştır; uyduların konumu TLE elemanlarının yaşına bağlı kalır.

## Testler

`node tests/fff-r8.test.mjs` (`/opt/node-tools` içindeki Playwright, yerel Chromium, ağ engelli; `tests/_lib.mjs` ortak yardımcıları içerir). Referans değerler `tests/ref-c3a.json` içindedir: doğuş/batış/geçiş anları (Güneş, Ay; 5 yer × 4 tarih), 56 evre anı ve 54 yükseklik/azimut konumu, **pyephem 4.2.1** ile bağımsız olarak hesaplanmıştır (yalnızca sayıları üretmek için çevrimdışı kullanılmıştır; uygulamanın parçası değildir). Her testin eşiği kodda yazılıdır; erişilebilirlik testi (axe-core, `bypassCSP`) ayrıca açık iletişim kutularında/panellerde, 1280×800 ve 360×740 çözünürlüklerinde çalışır.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve tarayıcıda açın. Güneş'in, Ay'ın, gezegenlerin konumu, terminatör, tutulmalar ve gömülü anlık görüntüdeki uydular internet olmadan çalışır; TLE güncellemesi ve canlı akışlar internet gerektirir.

## Lisans

MIT — LICENSE dosyasına bakın

## Denetim

2026-10-10: tarayıcıda, yüklenirken ve boştayken hiçbir ağ isteğinin çıkmadığı doğrulandı; istekler yalnızca yukarıda açıklanan eylemlerde görünür. Sayfada CSP ilkesi yoktu; 2026-10-11'de, `connect-src`/`img-src` sabit bir ana makine listesiyle değil `https:` ile sınırlandırılarak bir tane eklendi, çünkü CORS vekil sunucusu, GTFS-RT adresi ve BirdCast görüntüsü kullanıcı tarafından girilir ve herhangi bir HTTPS alan adında olabilir. Erişilebilirlik işlevsel değişiklik olmadan düzeltildi (anahtarlar için adlar, yakınlaştırmaya izin verildi).

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## Derin uzay için SDP4 (2.2.0)

- Periyodu ≥ 225 dk olan uydular (yer sabit, GPS, Molniya, 12 saatlik yörüngeler) artık basitleştirilmiş Kepler-J2 modeli yerine **SDP4** (Ay-Güneş pertürbasyonları + yer eşzamanlı ve 12 saatlik rezonanslar) ile yayılır; Kepler-J2 modeli yalnızca SDP4 hata bildirirse yedek olarak kalır.
- **Python `sgp4` kütüphanesi 2.27 (WGS-72) ile doğrulandı:** gömülü kümeden 6.080 derin uzay noktası (608 uydu × 10 dönem, −7 ile +30 gün arası), en büyük sapma **2,7·10⁻⁸ km** (hız 3,7·10⁻¹² km/sn), irez 0/1/2 rezonans durumlarını kapsar; Vallado doğrulama kümesi (33 TLE, 225 derin nokta): 2,4·10⁻⁹ km. `tests/sdp4-ref.json` içindeki referans (56 uydu, 455 derin nokta) `tests/gen-sdp4-ref.py` ile yeniden üretilir; `tests/sdp4.test.mjs`: 531/531.
- Sınır: doğrulama, ölçülen konumlara karşı değil, TLE'ler üzerinde referans SGP4/SDP4 uygulamasına karşıdır; gömülü TLE'lerin dönemleri Haziran 2026'dır, yani yaklaşık 4 aylıktır ("Veri kaynağı (TLE)" bölümüne bakın).

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27
- Derin uzay için SDP4, `sgp4` (Python) ile doğrulandı.

- **2.0.0 — 2026-10-26:** WGS-84 elipsoidi (Vincenty) üzerinde, seçilen andaki Güneş yüksekliğiyle birlikte mesafe ölçümü.
- **1.7.8 — 2026-10-22:** Metin ve hedefler: seçim kartlarında (telemetri değerleri, etiketler), tur sayacında, klavye ipuçlarında ve alt bilgi notlarında en az 12 px; efemeris konsolu bağlantıları (↗ 📡 👁) en az 24 px'tir (kaba işaretçilerde 44 px). 360 ve 1366 px'te yeniden denetim: 24 px'ten küçük hedef ve 12 px'ten küçük metin yok.

### 1.7.7 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

### 1.7.6 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama kaçırma (clickjacking) koruması

### 1.7.5 — 2026-10-22
- Mobil: metin en az 12 px'tir ve düğmeler ile alanlar dar ekranlarda daha büyük dokunma hedeflerine sahiptir.
- Erişilebilirlik: TLE yapıştırma kutusu, canlı akış alanları (GTFS-RT, Movebank, BirdCast, CORS vekil sunucusu) ve enlem/boylam alanları artık ekran okuyucuların seslendirdiği adlara sahiptir (8 dil).
- Dar ekranlarda, kontrol paneli açıkken yüzen "Buy Me a Coffee" düğmesi gizlenir, böylece panel metnini artık kapatmaz.

- 1.7.4 — 2026-10-22: **düzeltme**: gezegen adları, Hubble girdisi, "Hızlı atlama" ve "Tam an (yerel)" etiketleri ve UFO kartı etiketi artık arayüz dilini izler; gezegen, dikkat çeken nesne ve Lagrange listeleri dil değişiminde yeniden oluşturulur.
### 22 Ekim 2026 (v1.7.3)
- Gece/gündüz bileşeni ("Cisimdeki zaman") düzeltildi: Dünya satırı artık "Güneş'ten açı NaN°" veya öğleye/geceyarısına kadar saçma bir dakika sayısı göstermiyor (Dünya'nın güneş günü periyotlar tablosunda eksikti ve Güneş'e olan açı Dünya için kendisine göre hesaplanıyordu).
- Arayüz: kılavuz paragrafları, "Kendi TLE'nizi yükleyin" bölümü, gelgit etiketleri, vaka alt yazıları ("bildirimler", "1981'den"), uydu kategorisi göstergesi, "İleri/Geri" düğmeleri ve sayfa başlığı/açıklaması artık 8 dilin tümünde arayüz dilini izler.

### 21 Ekim 2026 (v1.7.2)
- Valea Plopului kartı ve tur adımı yeniden ifade edildi ve atıf yapıldı: "anlatımlara göre … anılan kaynaklarda ilk onaylanmış ve uzmanlarca değerlendirilmiş vaka olarak sunulur … bağımsız olarak doğrulanmamıştır; vaka tartışmalı olmaya devam etmektedir" (artık olgu olarak belirtilmiyor); tarih "Eylül 1972", yerleşim "Poșești", ölçüm "anlatımlara göre" Justin Capră'ya atfedilmiştir. Tur alt yazısı artık fr/it/es/pt/de/hu dillerine çevrilmiştir (daha önce İngilizceye geri dönüyordu). Valea Plopului metni ValeaPlopului1972 ile hizalanmıştır; `tests/vp-case.test.mjs` testi.

### 19 Ekim 2026 (v1.6.0)
- Yeni: Gökyüzü modunda (yerden) "↗ Bolta": çevrimdışı planetaryum Bolta'da aynı an ve aynı konum; zaman "şimdi" olduğunda t= yok, 1900–2100 dışında gizli.
- Gizlilik: GPS'ten alınan bir konum, ORARIUM ve Bolta bağlantılarında ~1 km'ye yuvarlanır.
- ECLIPSA, Eclipsa 2027, Horoscop, Field Observer, Horizons kaynakları için "← geri".
- "← geri" düğmesi artık Buy Me a Coffee bileşeni (sol altta) tarafından kapatılmıyor: onun üstünde yer alır.
- "2100'den sonra azaltılmış doğruluk: ΔT dışdeğerlenmiştir, Plüton kullanılamaz." şeklinde sade bir uyarı (ro/en, hu/de en üzerinden) yalnızca benzetimli tarih veya `t=` içindeki tarih 2100'ü aştığında gösterilir.

### 18 Ekim 2026 (v1.5.0)
- Yeni: `ufo=<case>` parametresi (ör. `#v=2d&ufo=valea-plopului`), 2B haritayı UFO listesindeki vakaya ortalar ve "Konumum"u değiştirmeden kartı açar; bilinmeyen değerler yok sayılır. `from=valeaplopului`, ValeaPlopului1972'ye "← geri" düğmesini gösterir. Vakanın metni değiştirilmedi.

### 18 Ekim 2026 (v1.4.0)
- Yeni: ORARIUM'un 45 cisminin tümü, 15 cisim (Phobos, Deimos, Hyperion, Charon, Ceres, Vesta, Pallas, Hygiea, Psyche, Eros, Bennu, Ryugu, Haumea, Makemake, Eris) gözlemci ve hedef olarak eklenerek; ORARIUM paneli tüm cisimleri iki yönlü bağlantılarla listeler.

### 18 Ekim 2026 (v1.3.0)
- Yeni: ORARIUM ile bağlantı ("Diğer dünyalarda zaman" paneli, Gökyüzü modunda afiş, turlarda bağlantılar, birleşik "🔗 + ORARIUM" bağlantısı).

### 18 Ekim 2026 (v1.2.0)
- Yeni: mod, gözlemci, an ve konum için benzersiz bağlantı (URL parçası) ve "🔗 Benzersiz bağlantı" düğmesi; ORARIUM ile bağlantı.

### 14 Ekim 2026 (v1.1.0)
- Yeni: "Yerel efemerisler" (panelde özet satırı + kalıcı pencere: Güneş, Ay, evreler, gezegenler, alacakaranlıklar, düzenlenebilir saat dilimi, bildirilen doğruluk); yeni özellikler için RO/EN/HU/DE dil döngüsü; `fff-kit` seti (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (açık ve koyu temalarda axe dahil 51 denetim, 1280×800 ve 360×740'ta, pencere açıkken). 1280×800'de öncesi/sonrası karşılaştırması: piksellerin %0,05'inden az fark (animasyon/WebGL gürültüsü), ekran görüntüsü değişmedi; yeni bölüm kontrol panelindedir.

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026
- Düzeltildi (uzun süredir var olan bir HTML yapı kusuru): fazladan bir `</div>` kontrol panelini erken kapatıyordu, bu yüzden dokuz bölüm (Ay evresi, Gezegenler, Konumum, Yüzey ortamı, Gelgitler vb.) panelin dışına düşüyor ve dokunulamıyordu; artık 19 bölümün tümü panelin içindedir ve zaman denetiminin başlığı "Zaman — geçmiş / gelecek"tir.
- "Konumum": ondalık virgül kabul edilir (`44,43`) ve aralık dışı koordinatlar sessizce kırpılmak yerine hata iletisi verir.
- Başlıkta bir "⟳ Haritayı döndür" düğmesi (yalnızca 2B, dikey konumda dar ekranda), dikey ve yatay harita arasında hızlı geçiş için; etiketler yatay yönelimde okunabilir kalır.
- Klavye kısayolları (1/2/3, Space, N), "Hakkında" penceresinde EN çevirisiyle.
- 2B haritadaki etiketler (istasyonlar, gezegenler, Lagrange noktaları, sondalar, Güneş, Ay, dikkat çeken nesneler) artık üst üste binmiyor: dikey olarak kaydırılıyor veya atlanıyor.
- CSP: iki betik için SHA-256 özetiyle `script-src`, `'unsafe-inline'` olmadan (bağlantılar `https:` olarak kalır).
- Dikey konumdaki telefonlarda 2B harita artık "Dikey harita" modunda başlar (ekranı doldurur, etiketler daha kolay okunur); üst çubuğun yarı saydam bir arka planı vardır.
- "Veri kaynağı (TLE)" paneli, gömülü yörünge elemanları eski olduğunda uyarır (>7 gün; 11.10.2026'da anlık görüntü ~107 günlüktür, medyan dönem 2026-06-26): "Güncelle (çevrimiçi)"ye kadar uydu konumları yaklaşıktır.
- İçerik `<main>` içine alındı (axe: 0 ihlal); bir CSP eklendi (`default-src 'none'`, harici betik yok, bağlantılar için yalnızca `https:`).
- Çözülmemiş: 2,1 MB boyut (JPEG dokular + gömülü Natural Earth verileri); görüntüleri yeniden sıkıştırmak görünür kayıpla yalnızca ~%5 kazandırır.
