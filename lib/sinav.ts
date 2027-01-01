/**
 * LGS ve DGS puan kuralları.
 *
 * LGS: MEB Merkezî Sınav Başvuru ve Uygulama Kılavuzu 2026, bölüm 11 ve Tablo-2.
 * DGS: ÖSYM 2026-DGS Başvuru Kılavuzu, madde 4.1-4.3 ve Tablo-A.
 */

/* ------------------------------------------------------------------- LGS */

export const LGS_TESTLERI = {
    turkce: { soru: 20, katsayi: 4 },
    matematik: { soru: 20, katsayi: 4 },
    fen: { soru: 20, katsayi: 4 },
    sosyal: { soru: 10, katsayi: 1 },
    din: { soru: 10, katsayi: 1 },
    yabanci: { soru: 10, katsayi: 1 },
} as const

export type LgsTesti = keyof typeof LGS_TESTLERI

/** Bütün sorular doğruyken ulaşılan ağırlıklı net: 3×20×4 + 3×10×1. */
export const LGS_EN_YUKSEK_AGIRLIKLI_NET = 270

/** LGS'de üç yanlış bir doğruyu götürür. */
export const lgsNet = (dogru: number, yanlis: number) => Math.max(0, dogru - yanlis / 3)

/**
 * Gerçek puan, o yılın ortalama ve standart sapmasından hesaplanıp 100-500 arasına
 * yayılır. Bu değerler sınavdan önce bilinemez; burada ağırlıklı net aynı aralığa
 * doğrusal yayılır. Sonuç bu yüzden tahmindir.
 */
export function lgsTahmin(netler: Record<LgsTesti, number>) {
    const agirlikliNet = (Object.keys(LGS_TESTLERI) as LgsTesti[])
        .reduce((t, k) => t + netler[k] * LGS_TESTLERI[k].katsayi, 0)
    return { agirlikliNet, puan: 100 + (400 * agirlikliNet) / LGS_EN_YUKSEK_AGIRLIKLI_NET }
}

/* ------------------------------------------------------------------- DGS */

/** DGS'de dört yanlış bir doğruyu götürür. */
export const dgsNet = (dogru: number, yanlis: number) => Math.max(0, dogru - yanlis / 4)

/**
 * ÖSYM testlerin ortalama ve standart sapmasını yayımlamaz. Bunlar, üçüncü taraf bir
 * kaynağın 2026 sonuç belgelerinden çıkardığı net-puan doğrularından geri hesaplanmış
 * yaklaşık değerlerdir (rehberpanda.com/puan-hesaplama/dgs).
 */
export const DGS_VARSAYIM = {
    sayisal: { ortalama: 10.3, sapma: 10.15 },
    sozel: { ortalama: 15.9, sapma: 9.7 },
} as const

/** Önlisans başarı puanı: 100'lük not ortalaması × 0,8; 50'nin altı 50 sayılır. */
export const onlisansBasariPuani = (not: number) => Math.min(100, Math.max(50, not)) * 0.8

const standart = (net: number, v: { ortalama: number; sapma: number }) =>
    50 + (10 * (net - v.ortalama)) / v.sapma

/** Her iki testten en az 1 ham puan alınmadıysa puan hesaplanmaz → null. */
export function dgsTahmin(sayisalNet: number, sozelNet: number, not: number) {
    if (sayisalNet < 1 || sozelNet < 1) return null
    const say = standart(sayisalNet, DGS_VARSAYIM.sayisal)
    const soz = standart(sozelNet, DGS_VARSAYIM.sozel)
    const obp = 0.6 * onlisansBasariPuani(not)
    return {
        sayisal: 3 * say + 0.6 * soz + obp,
        sozel: 0.6 * say + 3 * soz + obp,
        esitAgirlik: 1.8 * say + 1.8 * soz + obp,
        obpKatkisi: obp,
    }
}

/* ------------------------------------------------------------------- YKS */

/** Alanlara göre testler ve soru sayıları (ÖSYM 2026-YKS Kılavuzu). */
export const YKS_ALANLARI = {
    tyt: { ad: "TYT", testler: [["Türkçe", 40], ["Sosyal Bilimler", 20], ["Temel Matematik", 40], ["Fen Bilimleri", 20]] },
    sayisal: { ad: "AYT Sayısal", testler: [["Matematik", 40], ["Fizik", 14], ["Kimya", 13], ["Biyoloji", 13]] },
    ea: { ad: "AYT Eşit Ağırlık", testler: [["Matematik", 40], ["Edebiyat", 24], ["Tarih-1", 10], ["Coğrafya-1", 6]] },
    sozel: {
        ad: "AYT Sözel",
        testler: [["Edebiyat", 24], ["Tarih-1", 10], ["Coğrafya-1", 6], ["Tarih-2", 11], ["Coğrafya-2", 11], ["Felsefe Grubu", 12], ["Din Kültürü", 6]],
    },
    dil: { ad: "YDT (Dil)", testler: [["Yabancı Dil", 80]] },
} as const satisfies Record<string, { ad: string; testler: ReadonlyArray<readonly [string, number]> }>
export type YksAlani = keyof typeof YKS_ALANLARI

/** YKS'de dört yanlış bir doğruyu götürür. */
export const yksNet = (dogru: number, yanlis: number) => Math.max(0, dogru - yanlis / 4)
