/**
 * Siteden gelen rakam dosyasının biçimi ve akıl süzgeci.
 * Site tarafı: app/veri/parametreler.json/route.ts (aynı alanları üretir).
 *
 * Süzgeçten geçmeyen veri TAMAMEN reddedilir: yanlış rakam göstermektense
 * paketteki son doğru rakamla çalışmak daha güvenlidir.
 * Bu dosya yalnız saf fonksiyon içerir; testi tests/uzak-veri.test.mjs.
 */

export type UzakDilim = { ustSinir: number | null; oran: number }

export type UzakVeri = {
    surum: 1
    vergiYili: number
    /** YYYY-AA-GG */
    sonGuncelleme: string
    asgariUcret: { brutAylik: number; netAylik: number; brutGunluk: number; netGunluk: number; brutSaatlik: number }
    sgk: {
        pekAltSinirAylik: number
        pekUstSinirAylik: number
        pekAltSinirGunluk: number
        pekUstSinirGunluk: number
        calisanSigortaPrimi: number
        calisanIssizlikPrimi: number
        isverenSigortaPrimi: number
        isverenIssizlikPrimi: number
        isverenSigortaPrimiTesvikli: number
    }
    gelirVergisiUcret: UzakDilim[]
    gelirVergisiUcretDisi: UzakDilim[]
    damgaVergisi: { ucret: number; sozlesme: number; kira: number }
    kidemTazminati: { tavanIlkYariyil: number; tavanIkinciYariyil: number }
    kiraTufe: { veriAyi: string; oran: number; yayim: string; yenilemeAyi: string; kaynak: string }[]
    /** İsteğe bağlı: yoksa paketteki oranlar kalır. */
    mevduatStopaji?: { altiAyaKadar: number; birYilaKadar: number; birYildanUzun: number; gecerlilikSonu: string }
}

const sayi = (x: unknown): x is number => typeof x === "number" && Number.isFinite(x)
const aralik = (x: unknown, alt: number, ust: number) => sayi(x) && x >= alt && x <= ust
const nesne = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x)

function dilimlerGecerli(x: unknown): x is UzakDilim[] {
    if (!Array.isArray(x) || x.length < 3 || x.length > 10) return false
    let onceki = 0
    for (let i = 0; i < x.length; i++) {
        const d = x[i]
        if (!nesne(d) || !aralik(d.oran, 0.01, 0.6)) return false
        const son = i === x.length - 1
        if (son) {
            if (d.ustSinir !== null) return false
        } else {
            if (!sayi(d.ustSinir) || d.ustSinir <= onceki) return false
            onceki = d.ustSinir
        }
    }
    return true
}

/** Veri geçerliyse kendisini, değilse null döner. Yalnız bilinen alanlar alınır. */
export function dogrula(ham: unknown): UzakVeri | null {
    if (!nesne(ham) || ham.surum !== 1) return null
    if (!aralik(ham.vergiYili, 2026, 2100) || !Number.isInteger(ham.vergiYili)) return null
    if (typeof ham.sonGuncelleme !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(ham.sonGuncelleme)) return null

    const au = ham.asgariUcret
    if (!nesne(au)) return null
    if (!aralik(au.brutAylik, 20000, 500000) || !aralik(au.netAylik, 15000, 500000)) return null
    if ((au.netAylik as number) >= (au.brutAylik as number)) return null
    if (!aralik(au.brutGunluk, 600, 20000) || !aralik(au.netGunluk, 500, 20000) || !aralik(au.brutSaatlik, 80, 3000)) return null

    const sgk = ham.sgk
    if (!nesne(sgk)) return null
    if (!aralik(sgk.pekAltSinirAylik, 20000, 500000) || !aralik(sgk.pekUstSinirAylik, 100000, 5000000)) return null
    if ((sgk.pekUstSinirAylik as number) <= (sgk.pekAltSinirAylik as number)) return null
    if (!aralik(sgk.pekAltSinirGunluk, 600, 20000) || !aralik(sgk.pekUstSinirGunluk, 3000, 200000)) return null
    for (const a of ["calisanSigortaPrimi", "calisanIssizlikPrimi", "isverenSigortaPrimi", "isverenIssizlikPrimi", "isverenSigortaPrimiTesvikli"]) {
        if (!aralik(sgk[a], 0.001, 0.4)) return null
    }

    if (!dilimlerGecerli(ham.gelirVergisiUcret) || !dilimlerGecerli(ham.gelirVergisiUcretDisi)) return null

    const dv = ham.damgaVergisi
    if (!nesne(dv) || !aralik(dv.ucret, 0.001, 0.05) || !aralik(dv.sozlesme, 0.001, 0.05) || !aralik(dv.kira, 0.0005, 0.05)) return null

    const kt = ham.kidemTazminati
    if (!nesne(kt) || !aralik(kt.tavanIlkYariyil, 30000, 2000000) || !aralik(kt.tavanIkinciYariyil, 30000, 2000000)) return null

    const kira: UzakVeri["kiraTufe"] = []
    if (ham.kiraTufe !== undefined) {
        if (!Array.isArray(ham.kiraTufe) || ham.kiraTufe.length > 60) return null
        for (const k of ham.kiraTufe) {
            if (!nesne(k)) return null
            const ay = /^\d{4}-\d{2}$/
            if (typeof k.veriAyi !== "string" || !ay.test(k.veriAyi)) return null
            if (typeof k.yenilemeAyi !== "string" || !ay.test(k.yenilemeAyi)) return null
            if (typeof k.yayim !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(k.yayim)) return null
            if (!aralik(k.oran, 0, 200)) return null
            if (typeof k.kaynak !== "string" || !k.kaynak.startsWith("https://")) return null
            kira.push({ veriAyi: k.veriAyi, oran: k.oran as number, yayim: k.yayim, yenilemeAyi: k.yenilemeAyi, kaynak: k.kaynak })
        }
    }

    let mevduatStopaji: UzakVeri["mevduatStopaji"]
    if (ham.mevduatStopaji !== undefined) {
        const ms = ham.mevduatStopaji
        if (!nesne(ms)) return null
        if (!aralik(ms.altiAyaKadar, 0, 0.5) || !aralik(ms.birYilaKadar, 0, 0.5) || !aralik(ms.birYildanUzun, 0, 0.5)) return null
        if (typeof ms.gecerlilikSonu !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(ms.gecerlilikSonu)) return null
        mevduatStopaji = {
            altiAyaKadar: ms.altiAyaKadar as number,
            birYilaKadar: ms.birYilaKadar as number,
            birYildanUzun: ms.birYildanUzun as number,
            gecerlilikSonu: ms.gecerlilikSonu,
        }
    }

    const sec = <T extends string>(o: Record<string, unknown>, alanlar: readonly T[]) =>
        Object.fromEntries(alanlar.map((a) => [a, o[a]])) as Record<T, number>

    return {
        surum: 1,
        vergiYili: ham.vergiYili as number,
        sonGuncelleme: ham.sonGuncelleme,
        asgariUcret: sec(au, ["brutAylik", "netAylik", "brutGunluk", "netGunluk", "brutSaatlik"] as const),
        sgk: sec(sgk, [
            "pekAltSinirAylik",
            "pekUstSinirAylik",
            "pekAltSinirGunluk",
            "pekUstSinirGunluk",
            "calisanSigortaPrimi",
            "calisanIssizlikPrimi",
            "isverenSigortaPrimi",
            "isverenIssizlikPrimi",
            "isverenSigortaPrimiTesvikli",
        ] as const),
        gelirVergisiUcret: ham.gelirVergisiUcret,
        gelirVergisiUcretDisi: ham.gelirVergisiUcretDisi,
        damgaVergisi: sec(dv, ["ucret", "sozlesme", "kira"] as const),
        kidemTazminati: sec(kt, ["tavanIlkYariyil", "tavanIkinciYariyil"] as const),
        kiraTufe: kira,
        ...(mevduatStopaji ? { mevduatStopaji } : {}),
    }
}
