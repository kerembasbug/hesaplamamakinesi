/**
 * Türkiye vergi, ücret ve SGK parametreleri — TEK KAYNAK. Yürürlükteki yıl: VERGI_YILI.
 * (Dosya adı 2026'dan kaldı; mobil uygulama da bu yoldan okuduğu için değiştirilmedi.)
 *
 * Tüm hesaplayıcılar bu dosyadan okur. Bir değeri güncellerken:
 *   1. Resmî kaynağı (Resmî Gazete / GİB / SGK genelgesi / ÇSGB) doğrula
 *   2. `kaynak` alanını güncelle
 *   3. SON_GUNCELLEME tarihini güncelle
 *   4. lib/content-meta.ts içinde etkilenen sayfaların tarihini güncelle
 *
 * Yanlış rakam, hesaplama sitesinde en pahalı hatadır: kullanıcı bir kez
 * yanlış sonuç görürse geri gelmez.
 */

export const VERGI_YILI = 2027
export const SON_GUNCELLEME = "2027-01-01"

/** Sayfalarda gösterilen kaynak etiketi. */
export type Kaynak = { ad: string; url: string }

export const KAYNAKLAR = {
    resmiGazete: { ad: "Resmî Gazete", url: "https://www.resmigazete.gov.tr/" },
    gib: { ad: "Gelir İdaresi Başkanlığı", url: "https://www.gib.gov.tr/" },
    sgk: { ad: "Sosyal Güvenlik Kurumu", url: "https://www.sgk.gov.tr/" },
    csgb: { ad: "Çalışma ve Sosyal Güvenlik Bakanlığı", url: "https://www.csgb.gov.tr/" },
} as const satisfies Record<string, Kaynak>

/* ------------------------------------------------------------------ ASGARİ ÜCRET */

export const ASGARI_UCRET = {
    /**
     * 1 Ocak 2027'den itibaren: Asgari Ücret Tespit Komisyonu Kararı 2026/1, RG 25/12/2026 Sayı 33471,
     * günlük brüt 1.432,20 TL. Aylık = günlük × 30; net = brüt × 0,85; saatlik = aylık / 225.
     * https://www.resmigazete.gov.tr/eskiler/2026/12/20261225-6-1.pdf
     */
    brutAylik: 42966.0,
    /** Bekâr, çocuksuz çalışan için aylık net asgari ücret. */
    netAylik: 36521.1,
    brutGunluk: 1432.2,
    netGunluk: 1217.37,
    brutSaatlik: 190.96,
    kaynak: KAYNAKLAR.csgb,
} as const

/* ------------------------------------------------------------------------- SGK */

export const SGK = {
    /** Prime esas kazanç aylık alt sınırı (= brüt asgari ücret). */
    pekAltSinirAylik: 42966.0,
    /** Prime esas kazanç aylık üst sınırı. Alt sınırın 9 katı (5510 s.K. md. 82). */
    pekUstSinirAylik: 386694.0,
    pekAltSinirGunluk: 1432.2,
    pekUstSinirGunluk: 12889.8,

    /** Çalışan kesintileri. */
    calisanSigortaPrimi: 0.14,
    calisanIssizlikPrimi: 0.01,

    /** İşveren payı, prim indirimi uygulanmadan (malullük-yaşlılık-ölüm 12 + sağlık 7,5 + kısa vadeli 2,25). */
    isverenSigortaPrimi: 0.2175,
    isverenIssizlikPrimi: 0.02,
    /** 5510 s.K. md. 81/1-ı indirimiyle: genel 2 puan. */
    isverenSigortaPrimiTesvikli: 0.1975,
    /** Aynı indirim imalat sektöründe 5 puan. */
    isverenSigortaPrimiImalat: 0.1675,

    kaynak: KAYNAKLAR.sgk,
} as const

/* ------------------------------------------------------------- GELİR VERGİSİ */

export type VergiDilimi = {
    /** Bu dilimin üst sınırı (kümülatif matrah). Son dilimde Infinity. */
    ustSinir: number
    oran: number
}

/**
 * 2027 gelir vergisi tarifesi: Gelir Vergisi Genel Tebliği (Seri No: 337), RG 31/12/2026 Sayı 33477
 * (5. Mükerrer). https://www.resmigazete.gov.tr/eskiler/2026/12/20261231M5-20.pdf
 *
 * Ücret gelirleri ile ücret dışı gelirler 3. dilimden itibaren ayrışır:
 * ücrette 500.000–1.900.000 aralığı %27 iken, diğer gelirlerde bu aralık
 * 500.000–1.270.000'dur.
 */
export const GELIR_VERGISI_UCRET: VergiDilimi[] = [
    { ustSinir: 240000, oran: 0.15 },
    { ustSinir: 500000, oran: 0.2 },
    { ustSinir: 1900000, oran: 0.27 },
    { ustSinir: 6700000, oran: 0.35 },
    { ustSinir: Number.POSITIVE_INFINITY, oran: 0.4 },
]

export const GELIR_VERGISI_UCRET_DISI: VergiDilimi[] = [
    { ustSinir: 240000, oran: 0.15 },
    { ustSinir: 500000, oran: 0.2 },
    { ustSinir: 1270000, oran: 0.27 },
    { ustSinir: 6700000, oran: 0.35 },
    { ustSinir: Number.POSITIVE_INFINITY, oran: 0.4 },
]

export const GELIR_VERGISI_KAYNAK = KAYNAKLAR.gib

/**
 * Kümülatif matrah üzerinden gelir vergisini hesaplar.
 *
 * @param matrah      Yıllık kümülatif vergi matrahı
 * @param tarife      Kullanılacak dilim listesi
 * @returns           Toplam vergi ve son dilimin oranı
 */
export function gelirVergisiHesapla(
    matrah: number,
    tarife: VergiDilimi[] = GELIR_VERGISI_UCRET
): { vergi: number; marjinalOran: number } {
    if (matrah <= 0) return { vergi: 0, marjinalOran: tarife[0].oran }

    let kalan = matrah
    let oncekiSinir = 0
    let vergi = 0
    let marjinalOran = tarife[0].oran

    for (const dilim of tarife) {
        const dilimGenisligi = dilim.ustSinir - oncekiSinir
        const buDilimde = Math.min(kalan, dilimGenisligi)
        if (buDilimde <= 0) break
        vergi += buDilimde * dilim.oran
        marjinalOran = dilim.oran
        kalan -= buDilimde
        oncekiSinir = dilim.ustSinir
        if (kalan <= 0) break
    }

    return { vergi, marjinalOran }
}

/* ------------------------------------------------------------- DAMGA VERGİSİ */

export const DAMGA_VERGISI = {
    /** Ücret ödemelerinde uygulanan oran: binde 7,59. */
    ucret: 0.00759,
    /** Ticari sözleşmeler: binde 9,48. */
    sozlesme: 0.00948,
    /** Kira mukavelenameleri: binde 1,89. */
    kira: 0.00189,
    /** Her bir kâğıttan alınacak en yüksek vergi, 2027. Damga Vergisi Tebliği Seri 72 (RG 31.12.2026). */
    ustSinir2027: 37_218_933,
    kaynak: KAYNAKLAR.resmiGazete,
} as const

/* ------------------------------------------------------ ASGARİ ÜCRET İSTİSNASI */

/**
 * Tüm çalışanların ücretinin asgari ücrete denk gelen kısmı gelir vergisinden
 * ve damga vergisinden istisnadır. Bu yüzden asgari ücretin üzerindeki ücretlerde
 * de istisna tutarı kadar vergi düşülür.
 */
export const ASGARI_UCRET_ISTISNASI = {
    /** İstisnaya esas brüt tutar (= brüt asgari ücret). */
    brutMatrah: ASGARI_UCRET.brutAylik,
    aktif: true,
} as const

/* --------------------------------------------------------- KIDEM TAZMİNATI */

/**
 * Kıdem tazminatı tavanı yılda iki kez güncellenir. Aşağıdaki tutarlar
 * gelir vergisinden istisna tavanlardır.
 *
 * 2027 TAVANI HENÜZ AÇIKLANMADI (kontrol: 1 Ocak 2027). Genelge yayımlanana kadar iki yarıyıla da son
 * resmî tavan (1 Temmuz – 31 Aralık 2026) yazılıdır; site ve mobil uygulama eski yarıyıla düşmesin diye.
 * Genelge çıkınca: tavanIlkYariyil = yeni tutar, tavanDonemi ve tazminat sayfasındaki metin güncellenir.
 */
export const KIDEM_TAZMINATI = {
    tavanIlkYariyil: 73729.87,
    tavanIkinciYariyil: 73729.87,
    /** Hesaplayıcıda tavanın yanında gösterilir. */
    tavanDonemi: "1 Temmuz – 31 Aralık 2026; 2027 tavanı henüz açıklanmadı",
    kaynak: KAYNAKLAR.csgb,
} as const

/** Bugünün tarihine göre geçerli kıdem tavanı. */
export function guncelKidemTavani(tarih: Date = new Date()): number {
    const yil = tarih.getFullYear()
    if (yil > VERGI_YILI) return KIDEM_TAZMINATI.tavanIkinciYariyil
    return tarih.getMonth() >= 6
        ? KIDEM_TAZMINATI.tavanIkinciYariyil
        : KIDEM_TAZMINATI.tavanIlkYariyil
}

/* ------------------------------------------------------------ KURUMLAR VERGİSİ */

export const KURUMLAR_VERGISI = {
    genel: 0.25,
    /** Banka, sigorta ve finans kuruluşları. */
    finans: 0.3,
    /** İhracat kazançları — 5 puan indirimli. */
    ihracat: 0.2,
    /**
     * Sanayi sicil belgeli üretim ve zirai üretim kazançları. 2027 ve sonrasının kazançlarına %12,5 (7582 s. Kanun md. 8,
     * RG 04/06/2026). Rafineri, tütün ve alkol üreticileri hariç (7599 s. Kanun md. 11, RG 10/12/2026).
     */
    uretim: 0.125,
    /** 2026 kazançları (beyanı Nisan 2027) için 1 puan indirimli eski oran. */
    uretim2026: 0.24,
    /** İlk kez halka açılan kurumlarda 5 yıl boyunca 2 puan indirim. */
    halkaArzIndirimiPuan: 0.02,
    kaynak: KAYNAKLAR.gib,
} as const

/* ------------------------------------------------------------------------ KDV */

export const KDV_ORANLARI = [
    { oran: 0.01, etiket: "%1", alan: "Temel gıda (ekmek, un, pirinç, süt, yumurta), gazete, dergi" },
    { oran: 0.1, etiket: "%10", alan: "Lokanta ve kafe hizmetleri, tekstil, konaklama, sağlık hizmetleri, tarım ürünleri" },
    { oran: 0.2, etiket: "%20", alan: "Genel oran — elektronik, otomobil, mobilya, profesyonel hizmetler" },
] as const

export const KDV_KAYNAK = KAYNAKLAR.gib

/* --------------------------------------------------------------------- İŞSİZLİK */

export const ISSIZLIK_MAASI = {
    /** Son 4 aylık prime esas günlük kazanç ortalamasının yüzdesi. */
    oran: 0.4,
    /** Ödenek, brüt asgari ücretin %80'ini aşamaz. */
    ustSinirCarpani: 0.8,
    kaynak: KAYNAKLAR.csgb,
} as const

/* ------------------------------------------------------------ MEVDUAT STOPAJI */

/**
 * TL mevduat faizine uygulanan stopaj (GVK geçici 67, 2006/10731 sayılı Karar md. 1/d).
 * Oranlar 10041 sayılı Cumhurbaşkanı Kararı (RG 09.07.2025, sayı 32951) ile belirlendi ve BİTİŞ TARİHİ YOKTUR.
 * Dikkat: 11444 (RG 20.06.2026) ve 12187 (RG 31.12.2026) sayılı kararlardaki "31/12" tarihleri mevduata değil,
 * yalnız devlet tahvili, Hazine bonosu ve kamu kira sertifikalarına aittir. (Metinler 1 Oca 2027'de okundu.)
 * Döviz mevduatı farklı oranlara tabidir; bu tablo yalnız TL içindir.
 *
 * gecerlilikSonu yasal bir tarih DEĞİL, bizim yeniden kontrol günümüzdür: geçince sayfa "teyit edin" notu gösterir.
 * Alan adı mobil uygulamanın veri biçimi yüzünden korunuyor; ekranda tarih olarak yazılmaz.
 */
export const MEVDUAT_STOPAJI = {
    /** Vadesiz, ihbarlı ve 6 aya kadar (6 ay dahil) vadeli. */
    altiAyaKadar: 0.175,
    /** 1 yıla kadar (1 yıl dahil) vadeli. */
    birYilaKadar: 0.15,
    /** 1 yıldan uzun vadeli. */
    birYildanUzun: 0.1,
    gecerlilikSonu: "2027-12-31",
    kaynak: KAYNAKLAR.resmiGazete,
} as const

/**
 * Vade gününe göre stopaj oranı. "6 ay" bankada 181–184 gün sürebildiği için
 * sınırlar 184 ve 366 gün alındı.
 */
export function mevduatStopajOrani(vadeGun: number): number {
    if (vadeGun <= 184) return MEVDUAT_STOPAJI.altiAyaKadar
    if (vadeGun <= 366) return MEVDUAT_STOPAJI.birYilaKadar
    return MEVDUAT_STOPAJI.birYildanUzun
}

/** Stopaj tablosunun yeniden kontrol günü geçti mi? */
export function mevduatStopajiSuresiDoldu(bugun: Date = new Date()): boolean {
    const yerel = `${bugun.getFullYear()}-${String(bugun.getMonth() + 1).padStart(2, "0")}-${String(bugun.getDate()).padStart(2, "0")}`
    return yerel > MEVDUAT_STOPAJI.gecerlilikSonu
}

/** Gösterim için: "2026 verileri · Son güncelleme: 5 Ağustos 2026" */
export function guncellemeEtiketi(): string {
    const tarih = new Date(SON_GUNCELLEME)
    return `${VERGI_YILI} verileri · Son güncelleme: ${tarih.toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })}`
}
