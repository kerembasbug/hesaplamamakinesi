/**
 * Kullanıcının yazdığı tutarı sayıya çevirir. Tüm tutar alanları bunu kullanmalı:
 * düz parseFloat "100.000" yazısını 100 okur.
 *
 *  - Virgül varsa ondalıktır, noktalar binlik ayırıcıdır:  "1.250,50" → 1250.5
 *  - Yalnız nokta varsa ve gruplar üç haneliyse binliktir: "100.000"  → 100000
 *  - Aksi hâlde nokta ondalıktır:                          "33030.50" → 33030.5, "0.125" → 0.125
 *  - Boş ya da sayı değilse NaN döner.
 *
 * Yüzde ve faiz ORANI alanlarında kullanma (binlik beklenmez): oranOku.
 */
export function sayiOku(yazi: string): number {
    const s = yazi.replace(/[\s₺]/g, "")
    if (s.includes(",")) {
        const noktasiz = s.replace(/\./g, "")
        // "1,000,000" gibi birden çok virgül ondalık olamaz.
        return parseFloat(noktasiz.split(",").length > 2 ? noktasiz.replace(/,/g, "") : noktasiz.replace(",", "."))
    }
    if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(s)) return parseFloat(s.replace(/\./g, ""))
    return parseFloat(s)
}

/** Oran alanı: "2,49" ya da "2.49". */
export function oranOku(yazi: string): number {
    return parseFloat(yazi.replace(",", "."))
}

/**
 * Çevirici sonucunu Türkçe yazar: 10763.915051 → "10.763,915051". Noktalı
 * ondalık yazılmaz; "1.234" Türkçede bin iki yüz otuz dört okunur.
 */
export function sonucYaz(deger: number, ondalik = 6): string {
    const kucuk = deger !== 0 && Math.abs(deger) < 0.001
    return deger.toLocaleString("tr-TR", kucuk ? { maximumSignificantDigits: 6 } : { maximumFractionDigits: ondalik })
}
