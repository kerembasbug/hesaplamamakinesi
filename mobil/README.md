# Hesaplama Makinesi — Android uygulaması

Sitenin hesaplayıcılarını internetsiz çalışan bir uygulama kutusuna (Capacitor) koyar.
Plan ve kararlar: `docs/play-uygulama-plani.md` (ana depo klasöründe).

**Durum (22 Aralık 2026):** 22 hesaplayıcı Android 16 sanal telefonda denendi, imzalı mağaza paketi hazır.
Mağazaya hiçbir şey gönderilmedi. Gerçek telefonda henüz denenmedi.

## Nasıl çalışır

- Hesaplayıcılar kopya değil: `../components/calculators` ve `../lib` içindeki site kodu
  aynen kullanılır. Sitede bir hesaplayıcı düzelince uygulamanın bir sonraki sürümü de düzelir.
- Liste `src/katalog.tsx` içinde. Neyin neden dışarıda kaldığı dosyanın başında yazıyor.
- React ve arayüz kitaplıkları ana deponun `node_modules` klasöründen gelir; burada yalnız
  derleme araçları ve Capacitor kurulur. **Önce depo kökünde `npm ci`, sonra burada `npm install`.**
- Bu klasör site derlemesine girmez (`tsconfig.json` exclude, `eslint.config.mjs`, `.dockerignore`).

## Güncel rakamlar (mağazaya sürüm göndermeden)

1. Sitede `lib/constants/tr-2026.ts` (ve kira için `lib/kira-artis.ts`) güncellenir, site yayınlanır.
2. Site `/veri/parametreler.json` adresinde rakam dosyasını kendisi üretir (`app/veri/…/route.ts`).
3. Uygulama açılışta o dosyaya bakar; `src/uzak-veri.ts` içindeki süzgeçten geçerse kullanır,
   geçmezse paketteki son rakamla çalışır.

Süzgeç ile sitenin ürettiği dosyanın uyumu `tests/uygulama-verisi.test.mjs` ile sınanır (kökte `npm test`).
Dosya biçiminden alan silme; eski uygulama sürümleri onu bekler.

## Komutlar

```bash
npm run dev        # tarayıcıda dene (telefon boyutunda aç)
npm run build      # dist/ üretir
npm run android    # dist/ + Android projesine kopyala
```

Deneme paketi (imzasız, mağazaya gitmez):

```bash
cd android && JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home" ./gradlew assembleDebug
```

Mağaza paketi (imzalı): `npm run android`, sonra `cd android && ./gradlew bundleRelease`
→ `android/app/build/outputs/bundle/release/app-release.aab`. Her yeni sürümde `versionCode` artırılır.

## İmza anahtarı

`android/release.keystore` + `android/keystore.properties` (git'e girmez). Yedekler:
`~/hesaplama-app-anahtar/` ve `/Volumes/MAINBACKUP/claude/genel/hesaplama-app-anahtar/`.

## Mağaza malzemesi (`magaza/`)

`metinler.md` (ad, açıklama, form cevapları), `simge-512.png`, `gorsel/` (6 ekran + kapak).
Yeniden üretim: `python3 magaza/simge.py`, `python3 magaza/gorseller.py`.

## Yayından önce kalanlar

- [ ] Gerçek telefonda deneme
- [ ] 2027 rakamları açıklanınca site güncellemesi (`lib/constants/tr-2026.ts`, `lib/kira-artis.ts`), sonra
      paketi ve `magaza/ham/` ekran görüntülerini yenileme
- [ ] Play Console kaydı ve formlar; incelemeye gönderme (kullanıcı onayıyla)

## Bilinen eksikler

- Kira artışı ekranındaki TÜİK bülten tarihi pakete gömülüdür; uzaktan güncellenmez.
- Tarayıcı bileşeni (WebView) 111'den eskiyse uygulama yerine `public/eski-telefon.html` açılır.
- Çalışma günü hesaplayıcısı tatil listesi doğrulanmadığı için uygulamaya alınmadı
  (ayrıntı `src/katalog.tsx`). İşsizlik maaşı ve mevduat faizi 6 Aralık'ta sitede
  düzeltilip eklendi (22 hesaplayıcı).
- Mevduat stopaj oranları 31.12.2026'da sona eriyor; yeni Karar çıkınca `tr-2026.ts`
  güncellenip site yayınlanırsa uygulama da alır.
