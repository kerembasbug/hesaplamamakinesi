/**
 * Güncel rakamları getirir ve uygular.
 *
 * Açılışta: telefonda saklı son rakam, hesaplayıcı modülleri YÜKLENMEDEN önce
 * uygulanır (main.tsx, App'i bu yüzden sonradan yükler). Bazı hesaplayıcılar
 * rakamı modül yüklenirken bir kez okuyup sabitliyor; sıra bozulursa eski
 * rakamla kalırlar.
 * Arka planda: siteden yenisi istenir; geçerliyse saklanır ve sayfa baştan
 * yüklenir. Kullanıcı o sırada bir hesaplayıcıdaysa yazdıkları silinmesin diye
 * bu, ana ekrana dönüldüğünde yapılır.
 * İnternet yoksa ya da veri süzgeçten geçmezse hiçbir şey değişmez.
 */
import { dahaYeniMi, parametreleriUygula } from "./parametreler"

const ADRES = "https://hesaplamamakinesi.com/veri/parametreler.json"
const ANAHTAR = "hm-parametreler-v1"

let yenilemeBekliyor = false

function sakliOku(): unknown {
    try {
        const s = localStorage.getItem(ANAHTAR)
        return s ? JSON.parse(s) : null
    } catch {
        return null
    }
}

/** Hesaplayıcılar yüklenmeden önce çağrılır. */
export function sakliVeriyiUygula() {
    const v = sakliOku()
    if (v) parametreleriUygula(v)
}

/** Ana ekrana dönüldüğünde çağrılır; saklanmış yeni rakam varsa sayfayı baştan yükler. */
export function bekleyeniUygula() {
    if (!yenilemeBekliyor) return
    yenilemeBekliyor = false
    window.location.reload()
}

export async function guncelVeriyiGetir(anaEkranda: () => boolean) {
    try {
        const yanit = await fetch(ADRES, { cache: "no-cache" })
        if (!yanit.ok) return
        const metin = await yanit.text()
        if (metin === localStorage.getItem(ANAHTAR)) return
        // Geçersiz ya da şu ankinden eski veri ne uygulanır ne saklanır.
        if (!dahaYeniMi(JSON.parse(metin))) return
        // Saklanamazsa yenileme de yapılmaz; yoksa her açılışta sonsuz döngü olur.
        localStorage.setItem(ANAHTAR, metin)
        yenilemeBekliyor = true
        if (anaEkranda()) bekleyeniUygula()
    } catch {
        /* internet yok ya da depolama dolu: eldeki rakamla devam */
    }
}
