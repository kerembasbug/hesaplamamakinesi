/**
 * Binek otomobil (87.03) ÖTV oranları ve engelli istisnası.
 *
 * Oranlar: 10115 sayılı Cumhurbaşkanı Kararı (RG 24/07/2025, sayı 32965).
 *   https://www.resmigazete.gov.tr/eskiler/2025/07/20250724-5.pdf
 * 2027 tutarları: ÖTV (II) Sayılı Liste Uygulama Genel Tebliği Seri No 18 (RG 31/12/2026, 5. Mükerrer).
 *   https://www.resmigazete.gov.tr/eskiler/2026/12/20261231M5-11.pdf
 * Oran matrahın TAMAMINA uygulanır, dilim dilim değil.
 * Dilimler yılbaşında kendiliğinden artmaz; yeni karar çıkınca burası değişir.
 * İstisna limiti ve asgari ÖTV ise her yıl yeniden değerleme oranıyla artar.
 */

export type Yakit = "benzin" | "dizel" | "hibrit" | "elektrik"
/** Motor silindir hacmi grubu: adındaki değer üst sınırdır. */
export type Motor = "1400" | "1600" | "1800" | "2000" | "2500" | "2500ustu"

export type Arac = {
    yakit: Yakit
    motor: Motor
    /** Hibrit: dışarıdan şarj edilir, CO2 < 25 g/km ve elektrikli menzil ≥ 70 km. */
    sarjli: boolean
    /** Hibrit: elektrik motoru 1601–1800 cm³'te 50 kW'ı, 2001–2500 cm³'te 100 kW'ı geçer. Elektrikli: motor 160 kW'ı geçer. */
    guclu: boolean
}

export type Dilim = { ustSinir: number; oran: number }

const INF = Number.POSITIVE_INFINITY
const d = (...c: [number, number][]): Dilim[] => c.map(([ustSinir, oran]) => ({ ustSinir, oran }))

export const OTV_TARIFESI = {
    m1400: d([650_000, 70], [900_000, 75], [1_100_000, 80], [INF, 90]),
    m1600: d([850_000, 75], [1_100_000, 80], [1_650_000, 90], [INF, 100]),
    m2000: d([1_650_000, 150], [INF, 170]),
    m2000ustu: d([INF, 220]),
    hibrit1800: d([1_250_000, 70], [INF, 80]),
    hibrit2500: d([1_650_000, 150], [INF, 170]),
    sarjli1600: d([1_350_000, 45], [INF, 75]),
    /** 1.350.000 TL üstü için özel satır yok; araç genel satırlara döner. */
    sarjli1800: d([1_350_000, 85]),
    elektrik160: d([1_650_000, 25], [INF, 55]),
    elektrik160ustu: d([1_650_000, 65], [INF, 75]),
} as const

export const OTV_YILI = 2027
/** Hesaplanan ÖTV bu tutarın altına inemez (87.03, L ve T sınıfı hariç). */
export const ASGARI_OTV = 127_800
/** Engelli istisnasında 87.03 için vergiler dahil bedel üst sınırı. */
export const ENGELLI_OTV_LIMITI = 3_673_700
export const ARAC_KDV = 0.2

const bul = (dilimler: readonly Dilim[], matrah: number) => dilimler.find((x) => matrah <= x.ustSinir)?.oran

function genelTarife({ yakit, motor, guclu }: Arac): readonly Dilim[] {
    const hibrit = yakit === "hibrit"
    switch (motor) {
        case "1400": return OTV_TARIFESI.m1400
        case "1600": return OTV_TARIFESI.m1600
        case "1800": return hibrit && guclu ? OTV_TARIFESI.hibrit1800 : OTV_TARIFESI.m2000
        case "2000": return OTV_TARIFESI.m2000
        case "2500": return hibrit && guclu ? OTV_TARIFESI.hibrit2500 : OTV_TARIFESI.m2000ustu
        case "2500ustu": return OTV_TARIFESI.m2000ustu
    }
}

/** Yüzde olarak ÖTV oranı (70 = %70). */
export function otvOrani(matrah: number, arac: Arac): number {
    if (arac.yakit === "elektrik") {
        return bul(arac.guclu ? OTV_TARIFESI.elektrik160ustu : OTV_TARIFESI.elektrik160, matrah)!
    }
    if (arac.yakit === "hibrit" && arac.sarjli) {
        const ozel = arac.motor === "1400" || arac.motor === "1600"
            ? bul(OTV_TARIFESI.sarjli1600, matrah)
            : arac.motor === "1800" ? bul(OTV_TARIFESI.sarjli1800, matrah) : undefined
        if (ozel !== undefined) return ozel
    }
    return bul(genelTarife(arac), matrah)!
}

const kurus = (n: number) => Math.round(n * 100) / 100

export function otvHesapla(matrah: number, arac: Arac) {
    const oran = otvOrani(matrah, arac)
    const nispi = kurus((matrah * oran) / 100)
    const otv = Math.max(nispi, ASGARI_OTV)
    const otvDahil = kurus(matrah + otv)
    const kdv = kurus(otvDahil * ARAC_KDV)
    return { matrah, oran, otv, asgariUygulandi: otv > nispi, otvDahil, kdv, toplam: kurus(otvDahil + kdv) }
}

/** İstisnada ÖTV alınmaz, KDV vergisiz bedel üzerinden ödenir. */
export function engelliHesapla(matrah: number, arac: Arac) {
    const normal = otvHesapla(matrah, arac)
    const limitIcinde = normal.toplam <= ENGELLI_OTV_LIMITI
    const odenecek = limitIcinde ? kurus(matrah * (1 + ARAC_KDV)) : normal.toplam
    return { normal, limitIcinde, odenecek, tasarruf: kurus(normal.toplam - odenecek) }
}
