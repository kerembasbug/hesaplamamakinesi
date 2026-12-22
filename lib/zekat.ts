/**
 * Zekat hesabı — saf fonksiyonlar (bileşen ve test ortak kullanır).
 *
 * Nisab (Diyanet İşleri Başkanlığı): 20 miskal = 80,18 gram altın; 200 dirhem = 561 gram gümüş.
 * Altın fiyatı sitede sabit tutulmaz: kullanıcı bugünkü gram fiyatını girer.
 */

export const ALTIN_NISAB_GRAM = 80.18
export const GUMUS_NISAB_GRAM = 561
export const ZEKAT_ORANI = 0.025

/** "3.250", "3250,50", "1.250.000" gibi Türkçe yazımları sayıya çevirir; boş/geçersizse 0. */
export function sayiOku(deger: string): number {
    const temiz = deger.replace(/\s/g, "").replace(/\./g, "").replace(",", ".")
    const n = parseFloat(temiz)
    return Number.isFinite(n) && n > 0 ? n : 0
}

/** Altın nisabının TL karşılığı; fiyat yoksa null. */
export function altinNisabTutari(gramFiyati: number): number | null {
    return gramFiyati > 0 ? ALTIN_NISAB_GRAM * gramFiyati : null
}

export type ZekatSonucu = {
    toplamVarlik: number
    toplamBorc: number
    netServet: number
    /** Gram fiyatı girilmediyse null. */
    nisabTutari: number | null
    /** Gram fiyatı girilmediyse null (karar verilemez). */
    zekatGerekli: boolean | null
    zekatTutari: number
}

export function zekatHesapla(varliklar: number[], borc: number, gramFiyati: number): ZekatSonucu {
    const toplamVarlik = varliklar.reduce((t, v) => t + v, 0)
    const netServet = toplamVarlik - borc
    const nisabTutari = altinNisabTutari(gramFiyati)
    const zekatGerekli = nisabTutari === null ? null : netServet >= nisabTutari
    return {
        toplamVarlik,
        toplamBorc: borc,
        netServet,
        nisabTutari,
        zekatGerekli,
        zekatTutari: zekatGerekli ? netServet * ZEKAT_ORANI : 0,
    }
}
