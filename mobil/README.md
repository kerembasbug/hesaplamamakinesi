# Hesaplama Makinesi — Android uygulaması

Sitenin hesaplayıcılarını internetsiz çalışan bir uygulama kutusuna (Capacitor) koyar.
Plan ve kararlar: `docs/play-uygulama-plani.md` (ana depo klasöründe).

**Durum (6 Aralık 2026):** iskelet + 22 hesaplayıcı tarayıcıda denendi, deneme paketi (APK) derlendi; telefonda henüz açılmadı.
Mağazaya hiçbir şey gönderilmedi; imza anahtarı, simge ve mağaza görselleri henüz yok.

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

## Yayından önce kalanlar

- [ ] Sanal ve gerçek telefonda deneme (geri tuşu, klavye, kenardan kenara ekran, eski Android)
- [ ] Sitede `/veri/parametreler.json` yayını (onayla) ve uygulamanın onu okuduğunun doğrulanması
- [ ] Sitede `/uygulama-gizlilik` sayfası (uygulama içinden bağlantı veriliyor, sayfa henüz yok)
- [ ] Simge, açılış ekranı, mağaza görselleri ve metinleri
- [ ] İmza anahtarı (iki yere yedekle) ve mağaza paketi (AAB)
- [ ] 2027 rakamları açıklanınca site güncellemesi
- [ ] Play Console kaydı ve formlar (plan, bölüm 3)

## Bilinen eksikler

- Kira artışı ekranındaki "sonraki oran şu tarihte açıklanacak" cümlesi pakete gömülü tarihten
  gelir; uzaktan güncellenmez. Tarih geçtikten sonra bayat görünür.
- Çalışma günü hesaplayıcısı tatil listesi doğrulanmadığı için uygulamaya alınmadı
  (ayrıntı `src/katalog.tsx`). İşsizlik maaşı ve mevduat faizi 6 Aralık'ta sitede
  düzeltilip eklendi (22 hesaplayıcı).
- Mevduat stopaj oranları 31.12.2026'da sona eriyor; yeni Karar çıkınca `tr-2026.ts`
  güncellenip site yayınlanırsa uygulama da alır.
