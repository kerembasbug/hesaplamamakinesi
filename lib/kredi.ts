/**
 * Bireysel kredi taksiti — eşit taksit (anüite), AYLIK faizle.
 *
 * Tüketici ve taşıt kredisinde faizin üzerine KKDF (%15, 2010/974 sayılı
 * Karar) ve BSMV (%15, 7345 sayılı Karar) eklenir; bankalar taksiti bu vergili
 * oranla hesaplar. Konut kredisinde KKDF yoktur; üzerine kayıtlı konutu olandan
 * BSMV alınabilir — bu durum hesaba katılmaz, ekranda not olarak yazılır.
 */
export const KREDI_VERGILERI = { kkdf: 0.15, bsmv: 0.15 } as const

export type KrediTuru = "ihtiyac" | "konut"

export type KrediSatiri = { ay: number; taksit: number; anapara: number; faiz: number; vergi: number; kalan: number }

export type KrediSonucu = {
    taksit: number
    toplamOdeme: number
    toplamFaiz: number
    toplamVergi: number
    plan: KrediSatiri[]
}

const kurus = (n: number) => Math.round(n * 100) / 100

export function krediHesapla(tutar: number, aylikFaizYuzde: number, vadeAy: number, tur: KrediTuru): KrediSonucu {
    const faizOrani = aylikFaizYuzde / 100
    const vergiKatsayisi = tur === "ihtiyac" ? KREDI_VERGILERI.kkdf + KREDI_VERGILERI.bsmv : 0
    const r = faizOrani * (1 + vergiKatsayisi)
    const taksit = r === 0 ? tutar / vadeAy : (tutar * r) / (1 - Math.pow(1 + r, -vadeAy))

    let kalan = tutar
    let toplamFaiz = 0
    const plan: KrediSatiri[] = []
    for (let ay = 1; ay <= vadeAy; ay++) {
        const faiz = kalan * faizOrani
        const vergi = faiz * vergiKatsayisi
        const anapara = taksit - faiz - vergi
        kalan -= anapara
        toplamFaiz += faiz
        plan.push({ ay, taksit: kurus(taksit), anapara: kurus(anapara), faiz: kurus(faiz), vergi: kurus(vergi), kalan: Math.max(0, kurus(kalan)) })
    }
    return {
        taksit: kurus(taksit),
        toplamOdeme: kurus(taksit * vadeAy),
        toplamFaiz: kurus(toplamFaiz),
        toplamVergi: kurus(toplamFaiz * vergiKatsayisi),
        plan,
    }
}
