/**
 * Uygulamadaki rakam kaynağı. Sitenin lib/constants/tr-2026.ts dosyasını aynen
 * dışa aktarır; vite.config.ts o dosyayı isteyen her modüle bunu verir.
 *
 * Farkı: `parametreleriUygula` ile siteden gelen güncel rakamlar (asgari ücret,
 * vergi dilimleri, kıdem tavanı, kira oranı) paketteki rakamların üstüne yazılır.
 * Geçersiz ya da akla yatmayan veri hiç uygulanmaz; paketteki rakam kalır.
 */
export * from "../../lib/constants/tr-2026"
import * as P from "../../lib/constants/tr-2026"
import { KIRA_TUFE_VERISI, type KiraTufeKaydi } from "../../lib/kira-artis"
import { dogrula, type UzakVeri } from "./uzak-veri"

export let VERGI_YILI: number = P.VERGI_YILI
export let SON_GUNCELLEME: string = P.SON_GUNCELLEME

type Degisir = Record<string, unknown>

/** Bugünün tarihine göre geçerli kıdem tavanı (uzaktan gelen yıl dikkate alınır). */
export function guncelKidemTavani(tarih: Date = new Date()): number {
    const yil = tarih.getFullYear()
    if (yil > VERGI_YILI) return P.KIDEM_TAZMINATI.tavanIkinciYariyil
    return tarih.getMonth() >= 6 ? P.KIDEM_TAZMINATI.tavanIkinciYariyil : P.KIDEM_TAZMINATI.tavanIlkYariyil
}

export function guncellemeEtiketi(): string {
    const tarih = new Date(SON_GUNCELLEME)
    return `${VERGI_YILI} verileri · Son güncelleme: ${tarih.toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })}`
}

function dilimleriYaz(hedef: P.VergiDilimi[], kaynak: { ustSinir: number | null; oran: number }[]) {
    hedef.length = 0
    for (const d of kaynak) hedef.push({ ustSinir: d.ustSinir === null ? Number.POSITIVE_INFINITY : d.ustSinir, oran: d.oran })
}

/** Veri geçerli mi ve şu an kullanılan rakamlardan eski değil mi? */
export function dahaYeniMi(ham: unknown): boolean {
    const v = dogrula(ham)
    return v !== null && (v.vergiYili > VERGI_YILI || (v.vergiYili === VERGI_YILI && v.sonGuncelleme >= SON_GUNCELLEME))
}

/**
 * Uzaktan gelen veriyi uygular. Veri geçersizse ya da paketteki rakamdan eskiyse
 * dokunmaz ve false döner.
 */
export function parametreleriUygula(ham: unknown): boolean {
    const v: UzakVeri | null = dogrula(ham)
    if (!v) return false
    // Paketle gelen rakamdan eski bir veri (ör. bayat önbellek) yeniyi ezmesin.
    if (v.vergiYili < P.VERGI_YILI) return false
    if (v.vergiYili === P.VERGI_YILI && v.sonGuncelleme < P.SON_GUNCELLEME) return false

    VERGI_YILI = v.vergiYili
    SON_GUNCELLEME = v.sonGuncelleme
    Object.assign(P.ASGARI_UCRET as Degisir, v.asgariUcret)
    Object.assign(P.SGK as Degisir, v.sgk)
    dilimleriYaz(P.GELIR_VERGISI_UCRET, v.gelirVergisiUcret)
    dilimleriYaz(P.GELIR_VERGISI_UCRET_DISI, v.gelirVergisiUcretDisi)
    Object.assign(P.DAMGA_VERGISI as Degisir, v.damgaVergisi)
    Object.assign(P.ASGARI_UCRET_ISTISNASI as Degisir, { brutMatrah: v.asgariUcret.brutAylik })
    Object.assign(P.KIDEM_TAZMINATI as Degisir, v.kidemTazminati)
    if (v.mevduatStopaji) Object.assign(P.MEVDUAT_STOPAJI as Degisir, v.mevduatStopaji)
    if (v.kiraTufe.length > 0) {
        const liste = KIRA_TUFE_VERISI as KiraTufeKaydi[]
        liste.length = 0
        liste.push(...v.kiraTufe)
    }
    return true
}
