/**
 * Güncel rakamları getirir ve uygular.
 *
 * Açılışta (ekran çizilmeden önce): telefonda saklı son rakam uygulanır.
 * Arka planda: siteden yenisi istenir; geçerliyse saklanır. Kullanıcı o sırada
 * bir hesaplayıcıdaysa yazdıkları silinmesin diye yeni rakam ana ekrana
 * dönüldüğünde uygulanır.
 * İnternet yoksa ya da veri süzgeçten geçmezse hiçbir şey değişmez.
 */
import { parametreleriUygula } from "./parametreler"
import { dogrula } from "./uzak-veri"

const ADRES = "https://hesaplamamakinesi.com/veri/parametreler.json"
const ANAHTAR = "hm-parametreler-v1"

let surum = 0
let bekleyen: unknown = null
const dinleyiciler = new Set<() => void>()

export const veriSurumu = () => surum
export function veriyeAboneOl(d: () => void) {
    dinleyiciler.add(d)
    return () => dinleyiciler.delete(d)
}

function sakliOku(): unknown {
    try {
        const s = localStorage.getItem(ANAHTAR)
        return s ? JSON.parse(s) : null
    } catch {
        return null
    }
}

/** Ekran çizilmeden önce çağrılır. */
export function sakliVeriyiUygula() {
    const v = sakliOku()
    if (v) parametreleriUygula(v)
}

/** Ana ekrana dönüldüğünde çağrılır; bekleyen yeni rakam varsa uygular. */
export function bekleyeniUygula() {
    if (bekleyen === null) return
    const v = bekleyen
    bekleyen = null
    if (parametreleriUygula(v)) {
        surum++
        dinleyiciler.forEach((d) => d())
    }
}

export async function guncelVeriyiGetir(anaEkranda: () => boolean) {
    try {
        const yanit = await fetch(ADRES, { cache: "no-cache" })
        if (!yanit.ok) return
        const metin = await yanit.text()
        if (metin === localStorage.getItem(ANAHTAR)) return
        const v: unknown = JSON.parse(metin)
        // Geçersiz veri ne uygulanır ne saklanır.
        if (!dogrula(v)) return
        bekleyen = v
        if (anaEkranda()) bekleyeniUygula()
        try {
            localStorage.setItem(ANAHTAR, metin)
        } catch {
            /* depolama dolu: bir sonraki açılışta yeniden indirilir */
        }
    } catch {
        /* internet yok: paketteki ya da saklı rakamla devam */
    }
}
