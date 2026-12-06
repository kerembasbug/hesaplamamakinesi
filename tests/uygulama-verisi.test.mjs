// Sitenin ürettiği rakam dosyası, mobil uygulamadaki süzgeçten geçiyor mu?
// Biri değişip öbürü unutulursa uygulama güncel rakamı sessizce reddeder; bu test onu yakalar.
import { test } from "node:test"
import assert from "node:assert/strict"

import * as P from "../lib/constants/tr-2026.ts"
import { KIRA_TUFE_VERISI } from "../lib/kira-artis.ts"
import { uygulamaVerisi } from "../lib/uygulama-verisi.ts"
import { dogrula } from "../mobil/src/uzak-veri.ts"

const uret = () =>
    JSON.parse(
        JSON.stringify(
            uygulamaVerisi({
                vergiYili: P.VERGI_YILI,
                sonGuncelleme: P.SON_GUNCELLEME,
                asgariUcret: P.ASGARI_UCRET,
                sgk: P.SGK,
                gelirVergisiUcret: P.GELIR_VERGISI_UCRET,
                gelirVergisiUcretDisi: P.GELIR_VERGISI_UCRET_DISI,
                damgaVergisi: P.DAMGA_VERGISI,
                kidemTazminati: P.KIDEM_TAZMINATI,
                kiraTufe: KIRA_TUFE_VERISI,
                mevduatStopaji: P.MEVDUAT_STOPAJI,
            })
        )
    )

test("sitenin ürettiği dosya süzgeçten geçer ve rakamlar aynen taşınır", () => {
    const v = dogrula(uret())
    assert.ok(v, "süzgeç sitenin kendi verisini reddetti")
    assert.equal(v.vergiYili, P.VERGI_YILI)
    assert.equal(v.asgariUcret.brutAylik, P.ASGARI_UCRET.brutAylik)
    assert.equal(v.asgariUcret.netAylik, P.ASGARI_UCRET.netAylik)
    assert.equal(v.sgk.pekUstSinirAylik, P.SGK.pekUstSinirAylik)
    assert.equal(v.kidemTazminati.tavanIkinciYariyil, P.KIDEM_TAZMINATI.tavanIkinciYariyil)
    assert.equal(v.damgaVergisi.ucret, P.DAMGA_VERGISI.ucret)
    assert.equal(v.gelirVergisiUcret.length, P.GELIR_VERGISI_UCRET.length)
    assert.equal(v.gelirVergisiUcret.at(-1).ustSinir, null, "son dilim sınırsız (null) olmalı")
    assert.equal(v.gelirVergisiUcret[0].ustSinir, P.GELIR_VERGISI_UCRET[0].ustSinir)
    assert.deepEqual(v.kiraTufe, KIRA_TUFE_VERISI)
    assert.ok(!("kaynak" in v.asgariUcret), "kaynak etiketi rakam dosyasına sızmamalı")
    assert.equal(v.mevduatStopaji.altiAyaKadar, P.MEVDUAT_STOPAJI.altiAyaKadar)
    assert.equal(v.mevduatStopaji.gecerlilikSonu, P.MEVDUAT_STOPAJI.gecerlilikSonu)
})

test("akla yatmayan rakam tamamen reddedilir", () => {
    const boz = (degistir) => {
        const v = uret()
        degistir(v)
        return dogrula(v)
    }
    assert.equal(boz((v) => (v.asgariUcret.brutAylik = 330)), null, "asgari ücret 330 TL")
    assert.equal(boz((v) => (v.asgariUcret.netAylik = v.asgariUcret.brutAylik + 1)), null, "net brütten büyük")
    assert.equal(boz((v) => (v.sgk.calisanSigortaPrimi = 14)), null, "oran yüzde olarak yazılmış")
    assert.equal(boz((v) => (v.gelirVergisiUcret[1].ustSinir = 100)), null, "dilimler artan sırada değil")
    assert.equal(boz((v) => (v.gelirVergisiUcret.at(-1).ustSinir = 9e9)), null, "son dilim sınırlı")
    assert.equal(boz((v) => v.gelirVergisiUcret.splice(1)), null, "tek dilim")
    assert.equal(boz((v) => (v.kidemTazminati.tavanIlkYariyil = "64948")), null, "metin olarak rakam")
    assert.equal(boz((v) => (v.kiraTufe[0].oran = -3)), null, "negatif kira oranı")
    assert.equal(boz((v) => (v.kiraTufe[0].kaynak = "javascript:alert(1)")), null, "https olmayan kaynak")
    assert.equal(boz((v) => (v.surum = 2)), null, "bilinmeyen biçim sürümü")
    assert.equal(boz((v) => delete v.damgaVergisi), null, "eksik bölüm")
    assert.equal(boz((v) => (v.mevduatStopaji.altiAyaKadar = 17.5)), null, "stopaj yüzde olarak yazılmış")
    assert.equal(boz((v) => (v.mevduatStopaji.gecerlilikSonu = "31.12.2026")), null, "tarih biçimi yanlış")
    assert.equal(dogrula(null), null)
    assert.equal(dogrula("<html>404</html>"), null)
})

test("bilinmeyen fazladan alan içeri alınmaz", () => {
    const ham = uret()
    ham.asgariUcret.__proto_kirlet = 1
    ham.yeniAlan = { x: 1 }
    const v = dogrula(ham)
    assert.ok(v)
    assert.ok(!("__proto_kirlet" in v.asgariUcret))
    assert.ok(!("yeniAlan" in v))
})

test("stopaj alanı olmayan eski biçim de kabul edilir (paketteki oran kalır)", () => {
    const ham = uret()
    delete ham.mevduatStopaji
    const v = dogrula(ham)
    assert.ok(v)
    assert.equal(v.mevduatStopaji, undefined)
})
