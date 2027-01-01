/**
 * Doğum haritası hesabı: görünür ekliptik boylamlar (tropikal zodyak) ve yükselen burç.
 *
 *  - Güneş ve Ay: Meeus, Astronomical Algorithms, böl. 25 ve 47 (ana terimler)
 *  - Merkür, Venüs: JPL "Approximate Positions of the Planets", 1800–2050 elemanları
 *  - Juno: JPL Horizons'tan alınan burç geçiş tablosu (lib/juno-gecis.ts)
 *  - Lilith: ortalama Kara Ay = Ay'ın ortalama yeröte noktası
 *
 * tests/gokyuzu.test.mjs sonuçları JPL Horizons değerleriyle karşılaştırır.
 */
import { JUNO_BASLANGIC_JD, JUNO_BITIS_JD, JUNO_GECISLERI } from "./juno-gecis.ts"

const RAD = Math.PI / 180
const sin = (d: number) => Math.sin(d * RAD)
const cos = (d: number) => Math.cos(d * RAD)
const mod360 = (d: number) => ((d % 360) + 360) % 360

/** Dünya zamanı ile evrensel zaman farkı 1930–2035 arasında 24–75 sn; 60 sn almak Ay'da bile 0,01°'nin altında kalır. */
const DELTA_T_GUN = 60 / 86400

export const julianGun = (utcMs: number) => utcMs / 86400000 + 2440587.5
const yuzyil = (jd: number) => (jd + DELTA_T_GUN - 2451545) / 36525
const aydugumu = (T: number) => 125.04 - 1934.136 * T
const egiklik = (T: number) => 23.439291 - 0.0130042 * T + 0.00256 * cos(aydugumu(T))

export function gunesBoylami(jd: number): number {
    const T = yuzyil(jd)
    const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T
    const merkez =
        (1.914602 - 0.004817 * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M)
    return mod360(280.46646 + 36000.76983 * T + 0.0003032 * T * T + merkez - 0.00569 - 0.00478 * sin(aydugumu(T)))
}

// D, M, M', F, katsayı (10⁻⁶ derece)
const AY_TERIMLERI = [
    [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618],
    [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066],
    [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720],
    [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528], [0, 0, 1, -2, 10980],
    [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
    [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036],
    [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689],
    [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390], [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236],
    [0, 1, 2, 0, -2120],
] as const

export function ayBoylami(jd: number): number {
    const T = yuzyil(jd)
    const L = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T
    const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T
    const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T
    const Mu = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T
    const F = 93.272095 + 483202.0175233 * T - 0.0036539 * T * T
    const E = 1 - 0.002516 * T
    let toplam = 3958 * sin(119.75 + 131.849 * T) + 1962 * sin(L - F)
    for (const [d, m, mu, f, k] of AY_TERIMLERI) {
        toplam += k * E ** Math.abs(m) * sin(d * D + m * M + mu * Mu + f * F)
    }
    return mod360(L + toplam / 1e6 - 0.00478 * sin(aydugumu(T)))
}

/** Ortalama Kara Ay (Lilith): ortalama yerberi + 180°. */
export function lilithBoylami(jd: number): number {
    const T = yuzyil(jd)
    return mod360(83.3532465 + 4069.0137287 * T - 0.01032 * T * T + 180)
}

type Eleman = readonly [number, number]
type Yorunge = { a: Eleman; e: Eleman; I: Eleman; L: Eleman; w: Eleman; N: Eleman }

const MERKUR: Yorunge = {
    a: [0.38709927, 0.00000037], e: [0.20563593, 0.00001906], I: [7.00497902, -0.00594749],
    L: [252.2503235, 149472.67411175], w: [77.45779628, 0.16047689], N: [48.33076593, -0.12534081],
}
const VENUS: Yorunge = {
    a: [0.72333566, 0.0000039], e: [0.00677672, -0.00004107], I: [3.39467605, -0.0007889],
    L: [181.9790995, 58517.81538729], w: [131.60246718, 0.00268329], N: [76.67984255, -0.27769418],
}
const DUNYA: Yorunge = {
    a: [1.00000261, 0.00000562], e: [0.01671123, -0.00004392], I: [-0.00001531, -0.01294668],
    L: [100.46457166, 35999.37244981], w: [102.93768193, 0.32327364], N: [0, 0],
}

function gunMerkezli(y: Yorunge, T: number): [number, number, number] {
    const [a, e, I, L, w, N] = [y.a, y.e, y.I, y.L, y.w, y.N].map(([x, hiz]) => x + hiz * T)
    const M = mod360(L - w) * RAD
    let E = M
    for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E))
    const x = a * (Math.cos(E) - e)
    const z = a * Math.sqrt(1 - e * e) * Math.sin(E)
    const o = w - N
    return [
        (cos(o) * cos(N) - sin(o) * sin(N) * cos(I)) * x + (-sin(o) * cos(N) - cos(o) * sin(N) * cos(I)) * z,
        (cos(o) * sin(N) + sin(o) * cos(N) * cos(I)) * x + (-sin(o) * sin(N) + cos(o) * cos(N) * cos(I)) * z,
        sin(o) * sin(I) * x + cos(o) * sin(I) * z,
    ]
}

function gezegenBoylami(y: Yorunge, jd: number): number {
    const T = yuzyil(jd)
    const d = gunMerkezli(DUNYA, T)
    let p = gunMerkezli(y, T)
    const uzaklik = Math.hypot(p[0] - d[0], p[1] - d[1], p[2] - d[2])
    p = gunMerkezli(y, T - (uzaklik * 0.0057755) / 36525) // ışık süresi
    // Elemanlar J2000 ekinoksuna göre; 1,397°/yüzyıl presesyonla tarihin ekinoksuna taşınır.
    return mod360(Math.atan2(p[1] - d[1], p[0] - d[0]) / RAD + 1.396971 * T - 0.00478 * sin(aydugumu(T)))
}

export const merkurBoylami = (jd: number) => gezegenBoylami(MERKUR, jd)
export const venusBoylami = (jd: number) => gezegenBoylami(VENUS, jd)

/** Yükselen: doğu ufkunu kesen ekliptik derecesi. */
export function yukselenBoylami(jd: number, enlem: number, boylam: number): number {
    const eps = egiklik(yuzyil(jd))
    const yildizZamani = 280.46061837 + 360.98564736629 * (jd - 2451545) + boylam
    const y = cos(yildizZamani)
    const x = -(sin(yildizZamani) * cos(eps) + Math.tan(enlem * RAD) * sin(eps))
    return mod360(Math.atan2(y, x) / RAD)
}

/** Juno'nun burcu; tablo dışındaki tarihlerde null. */
export function junoBurcu(jd: number): number | null {
    if (jd < JUNO_BASLANGIC_JD || jd >= JUNO_BITIS_JD) return null
    let burc = JUNO_GECISLERI[0][1]
    for (const [an, b] of JUNO_GECISLERI) {
        if (an > jd) break
        burc = b
    }
    return burc
}

/** 0 = Koç … 11 = Balık */
export const burcSirasi = (boylamDerece: number) => Math.floor(mod360(boylamDerece) / 30)
/** Burç içindeki derece, 0–29 */
export const burcDerecesi = (boylamDerece: number) => Math.floor(mod360(boylamDerece) % 30)

/**
 * Türkiye saatiyle yazılan "YYYY-AA-GG" + "SS:DD" anını UTC'ye çevirir. Geçmişteki yaz saati
 * uygulamalarını tarayıcının saat dilimi veritabanı bilir; elle +3 eklemek 2016 öncesinde yanlıştır.
 */
export function turkiyeSaatiUtc(tarih: string, saat: string): number | null {
    const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(tarih)
    const s = /^(\d{1,2}):(\d{2})/.exec(saat)
    if (!t || !s) return null
    const yerel = Date.UTC(+t[1], +t[2] - 1, +t[3], +s[1], +s[2])
    const bicim = new Intl.DateTimeFormat("en-US", {
        timeZone: "Europe/Istanbul", hourCycle: "h23",
        year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
    })
    const fark = (ms: number) => {
        const p = Object.fromEntries(bicim.formatToParts(new Date(ms)).map((x) => [x.type, +x.value]))
        return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - ms
    }
    const ilk = yerel - fark(yerel)
    return yerel - fark(ilk)
}

export type DogumHaritasi = {
    gunes: number
    /** Saat bilinmiyorsa Ay gün içinde burç değiştirebilir; o zaman iki burç döner. */
    ay: number[]
    merkur: number
    venus: number
    lilith: number
    juno: number | null
    /** Saat verilmediyse null */
    yukselen: { burc: number; derece: number; sinirda: number | null } | null
}

/** Doğum haritasının burçları (0 = Koç). Saat boşsa öğlen esas alınır ve yükselen hesaplanmaz. */
export function dogumHaritasi(tarih: string, saat: string, enlem: number, boylam: number): DogumHaritasi | null {
    const an = turkiyeSaatiUtc(tarih, saat || "12:00")
    if (an === null) return null
    const jd = julianGun(an)
    const ay = saat
        ? [burcSirasi(ayBoylami(jd))]
        : [...new Set([burcSirasi(ayBoylami(jd - 0.5)), burcSirasi(ayBoylami(jd + 0.5))])]
    let yukselen: DogumHaritasi["yukselen"] = null
    if (saat) {
        const L = yukselenBoylami(jd, enlem, boylam)
        const burc = burcSirasi(L)
        // Doğum saati çoğu zaman yuvarlanır: 10 dakika oynayınca burç değişiyorsa söyle.
        const komsu = [-10, 10].map((dk) => burcSirasi(yukselenBoylami(jd + dk / 1440, enlem, boylam)))
        yukselen = { burc, derece: burcDerecesi(L), sinirda: komsu.find((b) => b !== burc) ?? null }
    }
    return {
        gunes: burcSirasi(gunesBoylami(jd)), ay,
        merkur: burcSirasi(merkurBoylami(jd)), venus: burcSirasi(venusBoylami(jd)),
        lilith: burcSirasi(lilithBoylami(jd)), juno: junoBurcu(jd), yukselen,
    }
}
