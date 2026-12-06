/**
 * 2026 Motorlu Taşıtlar Vergisi (MTV) tarifesi — otomobil, kaptıkaçtı, arazi taşıtı ve benzerleri.
 *
 * Kaynak: Motorlu Taşıtlar Vergisi Genel Tebliği (Seri No: 58), Resmî Gazete 31/12/2025,
 * Sayı 33124 (5. Mükerrer), (I) ve (I/A) sayılı tarifeler.
 * https://www.resmigazete.gov.tr/eskiler/2025/12/20251231M5-23.pdf
 * Çapraz kontrol: https://kpmgvergi.com/yayinlar/mali-bultenler/vergi/2026-yili-motorlu-tasitlar-vergisi-tutarlari/3352
 *
 * Kurallar (197 sayılı Kanun md. 4/18 ve md. 5; güncel metin: https://www.alomaliye.com/wp-content/uploads/2000/01/197-sk-19-12-2025.pdf):
 *  - 1/1/2018 ve sonrası tescilli taşıtlar (I) sayılı tarifeye, motor hacmi + taşıt değeri + yaşa göre;
 *    31/12/2017 ve öncesi tescilliler (I/A) sayılı tarifeye, motor hacmi + yaşa göre vergilendirilir.
 *  - (I) sayılı tarifede ilk tescil tarihindeki taşıt değerine isabet eden satır, sonraki yıllarda da esas alınır.
 *  - Yaş, model yılına göre geçen süredir; takvim yılı itibarıyla tespit edilir.
 *  - Yıllık vergi Ocak ve Temmuz'da iki eşit taksitte ödenir.
 */

export const MTV_YILI = 2026

/** Yaş dilimleri (tarifedeki sütunlar). */
export const MTV_YAS_DILIMLERI = ["1-3", "4-6", "7-11", "12-15", "16+"] as const
export type MtvYasDilimi = (typeof MTV_YAS_DILIMLERI)[number]

/** Sütun sırası: 1-3, 4-6, 7-11, 12-15, 16+ yaş. */
type BesSutun = readonly [number, number, number, number, number]

export type MtvDegerDilimi = {
    /** Tarifedeki satır numarası. */
    satir: number
    /** Taşıt değerinin bu satırdaki üst sınırı (TL, dahil). Son satırda Infinity. */
    ustSinir: number
    vergi: BesSutun
}

export type MtvMotorDilimi = {
    id: string
    etiket: string
    /** (I) sayılı tarife: 1/1/2018 ve sonrası tescil, taşıt değerine göre satırlar. */
    degerDilimleri: readonly MtvDegerDilimi[]
    /** (I/A) sayılı tarife: 31/12/2017 ve öncesi tescil. */
    eskiTescil: BesSutun
}

const INF = Number.POSITIVE_INFINITY

export const MTV_TARIFESI_2026: readonly MtvMotorDilimi[] = [
    {
        id: "0-1300", etiket: "1300 cm³ ve aşağısı",
        degerDilimleri: [
            { satir: 1, ustSinir: 309100, vergi: [5750, 4010, 2238, 1689, 593] },
            { satir: 2, ustSinir: 541500, vergi: [6319, 4409, 2459, 1861, 655] },
            { satir: 3, ustSinir: INF, vergi: [6902, 4807, 2693, 2032, 706] },
        ],
        eskiTescil: [5750, 4010, 2238, 1689, 593],
    },
    {
        id: "1301-1600", etiket: "1301 – 1600 cm³",
        degerDilimleri: [
            { satir: 4, ustSinir: 309100, vergi: [10016, 7510, 4354, 3077, 1181] },
            { satir: 5, ustSinir: 541500, vergi: [11023, 8264, 4794, 3375, 1290] },
            { satir: 6, ustSinir: INF, vergi: [12028, 9012, 5220, 3685, 1408] },
        ],
        eskiTescil: [10016, 7510, 4354, 3077, 1181],
    },
    {
        id: "1601-1800", etiket: "1601 – 1800 cm³",
        degerDilimleri: [
            { satir: 7, ustSinir: 775100, vergi: [19472, 15226, 8948, 5458, 2113] },
            { satir: 8, ustSinir: INF, vergi: [21251, 16600, 9775, 5964, 2307] },
        ],
        eskiTescil: [17705, 13829, 8145, 4957, 1917],
    },
    {
        id: "1801-2000", etiket: "1801 – 2000 cm³",
        degerDilimleri: [
            { satir: 9, ustSinir: 775100, vergi: [30679, 23625, 13886, 8264, 3248] },
            { satir: 10, ustSinir: INF, vergi: [33474, 25784, 15147, 9012, 3547] },
        ],
        eskiTescil: [27898, 21478, 12624, 7510, 2958],
    },
    {
        id: "2001-2500", etiket: "2001 – 2500 cm³",
        degerDilimleri: [
            { satir: 11, ustSinir: 968100, vergi: [46027, 33413, 20874, 12465, 4930] },
            { satir: 12, ustSinir: INF, vergi: [50217, 36448, 22768, 13606, 5378] },
        ],
        eskiTescil: [41840, 30372, 18977, 11333, 4479],
    },
    {
        id: "2501-3000", etiket: "2501 – 3000 cm³",
        degerDilimleri: [
            { satir: 13, ustSinir: 1937500, vergi: [64175, 55837, 34878, 18758, 6875] },
            { satir: 14, ustSinir: INF, vergi: [70018, 60905, 38053, 20466, 7503] },
        ],
        eskiTescil: [58347, 50754, 31704, 17044, 6255],
    },
    {
        id: "3001-3500", etiket: "3001 – 3500 cm³",
        degerDilimleri: [
            { satir: 15, ustSinir: 1937500, vergi: [97744, 87954, 52976, 26443, 9684] },
            { satir: 16, ustSinir: INF, vergi: [106641, 95940, 57791, 28839, 10578] },
        ],
        eskiTescil: [88859, 79955, 48158, 24031, 8813],
    },
    {
        id: "3501-4000", etiket: "3501 – 4000 cm³",
        degerDilimleri: [
            { satir: 17, ustSinir: 3101800, vergi: [153684, 132712, 78152, 34878, 13886] },
            { satir: 18, ustSinir: INF, vergi: [167671, 144770, 85271, 38053, 15147] },
        ],
        eskiTescil: [139721, 120647, 71048, 31704, 12624],
    },
    {
        id: "4001+", etiket: "4001 cm³ ve yukarısı",
        degerDilimleri: [
            { satir: 19, ustSinir: 3683200, vergi: [251554, 188627, 111714, 50206, 19472] },
            { satir: 20, ustSinir: INF, vergi: [274415, 205781, 121873, 54769, 21251] },
        ],
        eskiTescil: [228681, 171485, 101555, 45632, 17705],
    },
]

export type MtvGirdi = {
    motorId: string
    yas: MtvYasDilimi
    /** true: 1/1/2018 ve sonrası tescil ((I) sayılı tarife). */
    tescil2018veSonrasi: boolean
    /** (I) sayılı tarifede satır numarası (taşıt değeri dilimi). Eski tescilde yok sayılır. */
    satir?: number
}

export type MtvSonuc = { yillik: number; ocak: number; temmuz: number }

/** Yıllık MTV ve iki taksiti hesaplar. Geçersiz girdide RangeError fırlatır. */
export function mtvHesapla(g: MtvGirdi): MtvSonuc {
    const motor = MTV_TARIFESI_2026.find((m) => m.id === g.motorId)
    if (!motor) throw new RangeError(`Bilinmeyen motor dilimi: ${g.motorId}`)
    const sutun = MTV_YAS_DILIMLERI.indexOf(g.yas)
    if (sutun < 0) throw new RangeError(`Bilinmeyen yaş dilimi: ${g.yas}`)

    let yillik: number
    if (g.tescil2018veSonrasi) {
        const dilim = g.satir === undefined
            ? motor.degerDilimleri[0]
            : motor.degerDilimleri.find((d) => d.satir === g.satir)
        if (!dilim) throw new RangeError(`Bu motor dilimi için geçersiz satır: ${g.satir}`)
        yillik = dilim.vergi[sutun]
    } else {
        yillik = motor.eskiTescil[sutun]
    }

    // Vergi Ocak ve Temmuz'da iki eşit taksitte ödenir (tutarlar tam TL olduğundan yarısı en fazla 0,50 TL kesirlidir).
    const taksit = yillik / 2
    return { yillik, ocak: taksit, temmuz: taksit }
}

/** Değer dilimi seçeneği için okunur etiket (2026 tablosundaki sınırlar). */
export function degerDilimiEtiketi(motor: MtvMotorDilimi, satir: number): string {
    const i = motor.degerDilimleri.findIndex((d) => d.satir === satir)
    if (i < 0) return ""
    const tl = (n: number) => n.toLocaleString("tr-TR")
    const d = motor.degerDilimleri[i]
    if (i === 0) return `${tl(d.ustSinir)} TL'ye kadar`
    const onceki = motor.degerDilimleri[i - 1].ustSinir
    if (d.ustSinir === INF) return `${tl(onceki)} TL üzeri`
    return `${tl(onceki)} – ${tl(d.ustSinir)} TL`
}
