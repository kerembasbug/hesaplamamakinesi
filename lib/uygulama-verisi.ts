/**
 * Mobil uygulamanın okuduğu rakam dosyasının (/veri/parametreler.json) içeriğini
 * üretir. Saf fonksiyon: rakamları parametre olarak alır, kendisi rakam içermez.
 * Testi: tests/uygulama-verisi.test.mjs (uygulamadaki süzgeçten geçtiğini doğrular).
 *
 * Biçim değişirse mobil/src/uzak-veri.ts içindeki süzgeç de değişmeli. Eski
 * uygulama sürümleri bozulmasın diye alan SİLME, yalnız ekle.
 */

type Dilim = { ustSinir: number; oran: number }
type Kaynakli = { kaynak?: unknown }

export type UygulamaVerisiGirdisi = {
    vergiYili: number
    sonGuncelleme: string
    asgariUcret: Kaynakli & Record<string, unknown>
    sgk: Kaynakli & Record<string, unknown>
    gelirVergisiUcret: readonly Dilim[]
    gelirVergisiUcretDisi: readonly Dilim[]
    damgaVergisi: Kaynakli & Record<string, unknown>
    kidemTazminati: Kaynakli & Record<string, unknown>
    kiraTufe: readonly unknown[]
    /** Sonradan eklendi; eski uygulama sürümleri yok sayar. */
    mevduatStopaji: Kaynakli & Record<string, unknown>
}

/** JSON sonsuzu taşıyamaz; son dilimin üst sınırı null yazılır. */
const dilimler = (t: readonly Dilim[]) =>
    t.map((d) => ({ ustSinir: Number.isFinite(d.ustSinir) ? d.ustSinir : null, oran: d.oran }))

/** Kaynak etiketi uygulamaya gitmez; yalnız rakamlar. */
function kaynaksiz(o: Kaynakli & Record<string, unknown>): Record<string, unknown> {
    const kopya: Record<string, unknown> = { ...o }
    delete kopya.kaynak
    return kopya
}

export function uygulamaVerisi(g: UygulamaVerisiGirdisi) {
    return {
        surum: 1,
        vergiYili: g.vergiYili,
        sonGuncelleme: g.sonGuncelleme,
        asgariUcret: kaynaksiz(g.asgariUcret),
        sgk: kaynaksiz(g.sgk),
        gelirVergisiUcret: dilimler(g.gelirVergisiUcret),
        gelirVergisiUcretDisi: dilimler(g.gelirVergisiUcretDisi),
        damgaVergisi: kaynaksiz(g.damgaVergisi),
        kidemTazminati: kaynaksiz(g.kidemTazminati),
        kiraTufe: g.kiraTufe,
        mevduatStopaji: kaynaksiz(g.mevduatStopaji),
    }
}
