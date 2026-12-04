/**
 * Kira artış hesabı — veri ve saf fonksiyonlar. Birim testi: tests/kira-artis.test.mjs.
 *
 * Yasal dayanak: 6098 sayılı Türk Borçlar Kanunu md. 344 — yenilenen kira
 * döneminde artış, "bir önceki kira yılında tüketici fiyat endeksindeki oniki
 * aylık ortalamalara göre değişim oranını" geçemez (konut ve çatılı işyeri).
 *
 * VERİ KURALI: Bu dosyaya yalnızca TÜİK'in "Tüketici Fiyat Endeksi" haber
 * bülteninde yazan "on iki aylık ortalamalara göre değişim oranı" girilir.
 * Tahmin, beklenti ya da haber sitesinden alınmış rakam GİRİLMEZ. Yeni ay
 * açıklandığında (her ayın 3'ü civarı, saat 10.00):
 *   1. Bülteni veriportali.tuik.gov.tr üzerinden açıp oranı oku
 *   2. KIRA_TUFE_VERISI dizisinin BAŞINA yeni kaydı ekle (bülten adresiyle)
 *   3. SONRAKI_BULTEN tarihini bültenin altındaki tarihle güncelle
 *   4. lib/content-meta.ts içinde sayfanın tarihini güncelle
 * Sayfa ve hesaplayıcı bu diziden okur; başka yerde rakam yoktur.
 */

export type KiraTufeKaydi = {
    /** TÜFE verisinin ait olduğu ay (YYYY-AA). */
    veriAyi: string
    /** On iki aylık ortalamalara göre değişim oranı (%). */
    oran: number
    /** TÜİK bülteninin yayım tarihi (YYYY-AA-GG). */
    yayim: string
    /** Bu oranın üst sınır olduğu kira yenileme ayı (YYYY-AA) = veri ayından sonraki ay. */
    yenilemeAyi: string
    /** TÜİK haber bülteni adresi. */
    kaynak: string
}

/** En yeni kayıt başta. Kaynak: TÜİK Tüketici Fiyat Endeksi haber bültenleri. */
export const KIRA_TUFE_VERISI: KiraTufeKaydi[] = [
    { veriAyi: "2026-11", oran: 31.13, yayim: "2026-12-03", yenilemeAyi: "2026-12", kaynak: "https://veriportali.tuik.gov.tr/tr/press/58299" },
    { veriAyi: "2026-10", oran: 31.23, yayim: "2026-11-03", yenilemeAyi: "2026-11", kaynak: "https://veriportali.tuik.gov.tr/tr/press/58291" },
    { veriAyi: "2026-09", oran: 31.49, yayim: "2026-10-05", yenilemeAyi: "2026-10", kaynak: "https://veriportali.tuik.gov.tr/tr/press/58298" },
    { veriAyi: "2026-08", oran: 31.79, yayim: "2026-09-03", yenilemeAyi: "2026-09", kaynak: "https://veriportali.tuik.gov.tr/tr/press/58290" },
    { veriAyi: "2026-07", oran: 31.9, yayim: "2026-08-03", yenilemeAyi: "2026-08", kaynak: "https://veriportali.tuik.gov.tr/tr/press/58297" },
    { veriAyi: "2026-06", oran: 32.03, yayim: "2026-07-03", yenilemeAyi: "2026-07", kaynak: "https://veriportali.tuik.gov.tr/tr/press/58289" },
]

/** TÜİK'in duyurduğu bir sonraki TÜFE bülteni tarihi (son bültenin altında yazar). */
export const SONRAKI_BULTEN = "2027-01-04"

/** Sayfa başlığında hedeflenen yenileme ayı. Oranı açıklanınca veri dizisinden okunur. */
export const BASLIK_AYI = "2027-01"

const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]

/** "2027-01" → "Ocak 2027" */
export function ayAdi(yilAy: string): string {
    const [yil, ay] = yilAy.split("-").map(Number)
    if (!yil || !ay || ay < 1 || ay > 12) throw new RangeError(`Geçersiz ay: ${yilAy}`)
    return `${AYLAR[ay - 1]} ${yil}`
}

/** "2027-01-04" → "4 Ocak 2027" */
export function tarihAdi(iso: string): string {
    const [yil, ay, gun] = iso.split("-").map(Number)
    if (!yil || !ay || !gun || ay < 1 || ay > 12) throw new RangeError(`Geçersiz tarih: ${iso}`)
    return `${gun} ${AYLAR[ay - 1]} ${yil}`
}

/** Oranı Türkçe biçimde yazar: 31.9 → "31,90" */
export function oranYaz(oran: number): string {
    return oran.toFixed(2).replace(".", ",")
}

/** Açıklanmış en yeni kayıt. */
export function sonKayit(veri: KiraTufeKaydi[] = KIRA_TUFE_VERISI): KiraTufeKaydi {
    if (veri.length === 0) throw new RangeError("Kira TÜFE verisi boş")
    return veri[0]
}

/** Verilen yenileme ayının kaydı; oran henüz açıklanmadıysa undefined. */
export function yenilemeAyiKaydi(yilAy: string, veri: KiraTufeKaydi[] = KIRA_TUFE_VERISI): KiraTufeKaydi | undefined {
    return veri.find((k) => k.yenilemeAyi === yilAy)
}

export type KiraArtisSonucu = {
    /** Yeni aylık kira (kuruşa yuvarlı). */
    yeniKira: number
    /** Aylık artış tutarı. */
    artis: number
    /** Bir yıllık toplam fark (12 × aylık artış). */
    yillikFark: number
}

/**
 * Yeni kira = mevcut kira × (1 + oran ÷ 100). Sonuç kuruşa yuvarlanır.
 * Oran negatif olamaz (kira TÜFE gerekçesiyle düşürülmez); 0 kabul edilir.
 */
export function kiraArtisHesapla(mevcutKira: number, oranYuzde: number): KiraArtisSonucu {
    if (!Number.isFinite(mevcutKira) || mevcutKira <= 0) throw new RangeError("Mevcut kira sıfırdan büyük olmalı")
    if (!Number.isFinite(oranYuzde) || oranYuzde < 0) throw new RangeError("Oran negatif olamaz")
    const kurus = (n: number) => Math.round(n * 100) / 100
    const yeniKira = kurus(mevcutKira * (1 + oranYuzde / 100))
    const artis = kurus(yeniKira - mevcutKira)
    return { yeniKira, artis, yillikFark: kurus(artis * 12) }
}
