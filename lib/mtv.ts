/**
 * Motorlu Taşıtlar Vergisi (MTV) tarifeleri — otomobil, kaptıkaçtı, arazi taşıtı ve benzerleri.
 *
 * YENİ YIL GÜNCELLEMESİ (tebliğ Resmî Gazete'de yayımlanınca; ÖNCE DEĞİL):
 *  1. Yeni tabloyu `MTV_TARIFESI_<yıl>` olarak ekleyin, `MTV_TARIFELERI`ne kaydını (tebliğ, RG, PDF adresi) yazın.
 *  2. `MTV_YILI`nı yeni yıla çevirin. Sayfa başlığı, H1, açıklama, schema, hesaplayıcı, tarife tablosu,
 *     menü etiketi ve taksit tarihleri buradan okur; başka dosyada yıl aramaya gerek yok.
 *  3. `MTV_SIRADAKI_YIL`ı `null` yapın (ya da bir sonraki yılın yeniden değerleme oranı ilan edilince doldurun).
 *  4. tests/mtv.test.mjs içindeki "yürürlükteki yıl" testini ve örnek hücreleri yeni tabloya göre güncelleyin.
 *  Tahmini (yeniden değerleme oranıyla çarpılmış) tutar bu dosyaya YAZILMAZ: Cumhurbaşkanı farklı oran
 *  belirleyebiliyor.
 *
 * 2027 tarifesi: Seri No: 59, Resmî Gazete 31/12/2026, Sayı 33477 (5. Mükerrer).
 * https://www.resmigazete.gov.tr/eskiler/2026/12/20261231M5-15.pdf
 *
 * 2026 tarifesi:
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

/** Hesaplayıcının ve sayfanın kullandığı, Resmî Gazete'de yayımlanmış en güncel tarifenin yılı. */
export const MTV_YILI = 2027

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

/** (I) ve (I/A) sayılı tarifeler, resmî tebliğ tablosundan okundu; her hücre 2026 × 1,2783 ile sağlandı. */
export const MTV_TARIFESI_2027: readonly MtvMotorDilimi[] = [
    {
        id: "0-1300", etiket: "1300 cm³ ve aşağısı",
        degerDilimleri: [
            { satir: 1, ustSinir: 395100, vergi: [7350, 5125, 2860, 2159, 758] },
            { satir: 2, ustSinir: 692100, vergi: [8077, 5636, 3143, 2378, 837] },
            { satir: 3, ustSinir: INF, vergi: [8822, 6144, 3442, 2597, 902] },
        ],
        eskiTescil: [7350, 5125, 2860, 2159, 758],
    },
    {
        id: "1301-1600", etiket: "1301 – 1600 cm³",
        degerDilimleri: [
            { satir: 4, ustSinir: 395100, vergi: [12803, 9600, 5565, 3933, 1509] },
            { satir: 5, ustSinir: 692100, vergi: [14090, 10563, 6128, 4314, 1649] },
            { satir: 6, ustSinir: INF, vergi: [15375, 11520, 6672, 4710, 1799] },
        ],
        eskiTescil: [12803, 9600, 5565, 3933, 1509],
    },
    {
        id: "1601-1800", etiket: "1601 – 1800 cm³",
        degerDilimleri: [
            { satir: 7, ustSinir: 990800, vergi: [24891, 19463, 11438, 6976, 2701] },
            { satir: 8, ustSinir: INF, vergi: [27165, 21219, 12495, 7623, 2949] },
        ],
        eskiTescil: [22632, 17677, 10411, 6336, 2450],
    },
    {
        id: "1801-2000", etiket: "1801 – 2000 cm³",
        degerDilimleri: [
            { satir: 9, ustSinir: 990800, vergi: [39216, 30199, 17750, 10563, 4151] },
            { satir: 10, ustSinir: INF, vergi: [42789, 32959, 19362, 11520, 4534] },
        ],
        eskiTescil: [35662, 27455, 16137, 9600, 3781],
    },
    {
        id: "2001-2500", etiket: "2001 – 2500 cm³",
        degerDilimleri: [
            { satir: 11, ustSinir: 1237500, vergi: [58836, 42711, 26683, 15934, 6302] },
            { satir: 12, ustSinir: INF, vergi: [64192, 46591, 29104, 17392, 6874] },
        ],
        eskiTescil: [53484, 38824, 24258, 14486, 5725],
    },
    {
        id: "2501-3000", etiket: "2501 – 3000 cm³",
        degerDilimleri: [
            { satir: 13, ustSinir: 2476700, vergi: [82034, 71376, 44584, 23978, 8788] },
            { satir: 14, ustSinir: INF, vergi: [89504, 77854, 48643, 26161, 9591] },
        ],
        eskiTescil: [74584, 64878, 40527, 21787, 7995],
    },
    {
        id: "3001-3500", etiket: "3001 – 3500 cm³",
        degerDilimleri: [
            { satir: 15, ustSinir: 2476700, vergi: [124946, 112431, 67719, 33802, 12379] },
            { satir: 16, ustSinir: INF, vergi: [136319, 122640, 73874, 36864, 13521] },
        ],
        eskiTescil: [113588, 102206, 61560, 30718, 11265],
    },
    {
        id: "3501-4000", etiket: "3501 – 4000 cm³",
        degerDilimleri: [
            { satir: 17, ustSinir: 3965000, vergi: [196454, 169645, 99901, 44584, 17750] },
            { satir: 18, ustSinir: INF, vergi: [214333, 185059, 109001, 48643, 19362] },
        ],
        eskiTescil: [178605, 154223, 90820, 40527, 16137],
    },
    {
        id: "4001+", etiket: "4001 cm³ ve yukarısı",
        degerDilimleri: [
            { satir: 19, ustSinir: 4708200, vergi: [321561, 241121, 142804, 64178, 24891] },
            { satir: 20, ustSinir: INF, vergi: [350784, 263049, 155790, 70011, 27165] },
        ],
        eskiTescil: [292322, 219209, 129817, 58331, 22632],
    },
]

export type MtvTarifeKaydi = {
    yil: number
    tarife: readonly MtvMotorDilimi[]
    /** Tarifeyi yayımlayan tebliğ. */
    teblig: string
    /** Resmî Gazete tarihi ve sayısı. */
    resmiGazete: string
    kaynakUrl: string
}

/** Resmî Gazete'de yayımlanmış tarifeler, yıla göre. Yayımlanmamış yıl buraya girmez. */
export const MTV_TARIFELERI: Readonly<Record<number, MtvTarifeKaydi>> = {
    2027: {
        yil: 2027,
        tarife: MTV_TARIFESI_2027,
        teblig: "59 Seri No.lu MTV Genel Tebliği",
        resmiGazete: "31/12/2026, Sayı 33477 (5. Mükerrer)",
        kaynakUrl: "https://www.resmigazete.gov.tr/eskiler/2026/12/20261231M5-15.pdf",
    },
    2026: {
        yil: 2026,
        tarife: MTV_TARIFESI_2026,
        teblig: "58 Seri No.lu MTV Genel Tebliği",
        resmiGazete: "31/12/2025, Sayı 33124 (5. Mükerrer)",
        kaynakUrl: "https://www.resmigazete.gov.tr/eskiler/2025/12/20251231M5-23.pdf",
    },
}

/** Verilen yılın tarife kaydı. Yayımlanmamış yıl için RangeError fırlatır (tahmin üretmez). */
export function mtvTarifeKaydi(yil: number = MTV_YILI): MtvTarifeKaydi {
    const kayit = MTV_TARIFELERI[yil]
    if (!kayit) throw new RangeError(`${yil} MTV tarifesi yok (Resmî Gazete'de yayımlanmadı ya da eklenmedi)`)
    return kayit
}

/** Yürürlükteki (MTV_YILI) tarife kaydı ve tablosu. */
export const MTV_GUNCEL: MtvTarifeKaydi = mtvTarifeKaydi(MTV_YILI)
export const MTV_TARIFESI: readonly MtvMotorDilimi[] = MTV_GUNCEL.tarife

/**
 * Tarifesi henüz yayımlanmamış bir sonraki yıl hakkında bilinen RESMÎ veri. Tutar içermez.
 * Yeniden değerleme oranı: VUK Genel Tebliği (Sıra No: 599), Resmî Gazete 24/11/2026, Sayı 33440.
 * Tarife yayımlanınca `null` yapılır.
 */
export type MtvSiradakiYil = {
    yil: number
    /** Yüzde olarak yeniden değerleme oranı. */
    yenidenDegerlemeOrani: number
    oranKaynagi: string
    /** Tarifenin yayımlanıp yayımlanmadığına en son bakılan gün (ISO). */
    sonKontrol: string
}

export const MTV_SIRADAKI_YIL: MtvSiradakiYil | null = null

/**
 * 197 sayılı Kanun md. 10: Cumhurbaşkanı, yeniden değerleme oranının %50 fazlasını geçmemek ve
 * %20'sinden az olmamak üzere yeni oran belirleyebilir. Olası artışın alt ve üst sınırı (yüzde).
 */
export function mtvArtisAraligi(yenidenDegerlemeOrani: number): { alt: number; ust: number } {
    const yuvarla = (n: number) => Math.round(n * 100) / 100
    return { alt: yuvarla(yenidenDegerlemeOrani * 0.2), ust: yuvarla(yenidenDegerlemeOrani * 1.5) }
}

/**
 * Taksitlerin son ödeme günü (ISO, YYYY-AA-GG). Kanuni süre Ocak ve Temmuz aylarının sonudur;
 * son gün hafta sonuna rastlarsa süre izleyen ilk iş gününe uzar (213 sayılı VUK md. 18).
 * Yalnız hafta sonunu hesaba katar; resmî tatil ya da GİB'in süre uzatımı ayrıca kontrol edilir.
 */
export function mtvTaksitSonGunleri(yil: number): { ocak: string; temmuz: string } {
    const sonGun = (ayIndeksi: number) => {
        const gun = new Date(Date.UTC(yil, ayIndeksi, 31))
        while (gun.getUTCDay() === 0 || gun.getUTCDay() === 6) gun.setUTCDate(gun.getUTCDate() + 1)
        return gun.toISOString().slice(0, 10)
    }
    return { ocak: sonGun(0), temmuz: sonGun(6) }
}

/**
 * Sayfa başlığı ve açıklaması, yıla göre. `MTV_YILI` değişince sayfa kendi kaydını bulur;
 * kaydı olmayan yılda genel kalıba düşer.
 */
const MTV_SAYFA_METINLERI: Readonly<Record<number, { baslik: string; aciklama: string }>> = {
    2026: {
        baslik: "MTV Hesaplama 2026 - Taşıt Vergisi",
        aciklama: "2026 MTV hesaplama aracı. Araç yaşı, motor hacmi ve araç değerine göre motorlu taşıtlar vergisini hesaplayın; Ocak ve Temmuz taksitleri gösterilir.",
    },
    2027: {
        baslik: "MTV Hesaplama 2027: Yeni Tarife ve Taksit Tarihleri",
        aciklama: "2027 MTV hesaplama aracı. Motor hacmi, araç yaşı ve taşıt değerine göre yeni tarifedeki yıllık vergiyi, iki taksiti ve son ödeme günlerini görün.",
    },
}

export function mtvSayfaMetni(yil: number = MTV_YILI): { baslik: string; aciklama: string } {
    return MTV_SAYFA_METINLERI[yil] ?? {
        baslik: `MTV Hesaplama ${yil} - Taşıt Vergisi`,
        aciklama: `${yil} MTV hesaplama aracı. Araç yaşı, motor hacmi ve araç değerine göre motorlu taşıtlar vergisini hesaplayın; Ocak ve Temmuz taksitleri gösterilir.`,
    }
}

export type MtvGirdi = {
    motorId: string
    yas: MtvYasDilimi
    /** true: 1/1/2018 ve sonrası tescil ((I) sayılı tarife). */
    tescil2018veSonrasi: boolean
    /** (I) sayılı tarifede satır numarası (taşıt değeri dilimi). Eski tescilde yok sayılır. */
    satir?: number
}

export type MtvSonuc = { yillik: number; ocak: number; temmuz: number }

/**
 * Yıllık MTV ve iki taksiti hesaplar. Geçersiz girdide ya da tarifesi yayımlanmamış yılda
 * RangeError fırlatır. `yil` verilmezse yürürlükteki tarife (MTV_YILI) kullanılır.
 */
export function mtvHesapla(g: MtvGirdi, yil: number = MTV_YILI): MtvSonuc {
    const motor = mtvTarifeKaydi(yil).tarife.find((m) => m.id === g.motorId)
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

/** Değer dilimi seçeneği için okunur etiket (verilen motor diliminin kendi tablosundaki sınırlar). */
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
