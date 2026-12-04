// Kira artış hesabı ve TÜİK veri dizisinin tutarlılığı.
import { test } from "node:test"
import assert from "node:assert/strict"

import {
    KIRA_TUFE_VERISI, SONRAKI_BULTEN, BASLIK_AYI,
    ayAdi, tarihAdi, oranYaz, sonKayit, yenilemeAyiKaydi, kiraArtisHesapla,
} from "../lib/kira-artis.ts"

test("yeni kira = kira × (1 + oran/100), kuruşa yuvarlı", () => {
    assert.deepEqual(kiraArtisHesapla(20000, 31.13), { yeniKira: 26226, artis: 6226, yillikFark: 74712 })
    assert.deepEqual(kiraArtisHesapla(10000, 31.13), { yeniKira: 13113, artis: 3113, yillikFark: 37356 })
    assert.deepEqual(kiraArtisHesapla(17500, 31.13), { yeniKira: 22947.75, artis: 5447.75, yillikFark: 65373 })
    assert.deepEqual(kiraArtisHesapla(15000, 0), { yeniKira: 15000, artis: 0, yillikFark: 0 })
})

test("hatalı giriş reddedilir", () => {
    assert.throws(() => kiraArtisHesapla(0, 30), RangeError)
    assert.throws(() => kiraArtisHesapla(-5, 30), RangeError)
    assert.throws(() => kiraArtisHesapla(10000, -1), RangeError)
    assert.throws(() => kiraArtisHesapla(NaN, 30), RangeError)
})

test("veri dizisi: en yeni başta, yenileme ayı veri ayından sonraki ay, kaynak TÜİK", () => {
    const sonraki = (ya) => {
        const [y, a] = ya.split("-").map(Number)
        return a === 12 ? `${y + 1}-01` : `${y}-${String(a + 1).padStart(2, "0")}`
    }
    for (let i = 0; i < KIRA_TUFE_VERISI.length; i++) {
        const k = KIRA_TUFE_VERISI[i]
        assert.equal(k.yenilemeAyi, sonraki(k.veriAyi), `${k.veriAyi} yenileme ayı`)
        assert.ok(k.yayim.startsWith(k.yenilemeAyi), `${k.veriAyi} bülteni yenileme ayında yayımlanır`)
        assert.match(k.kaynak, /^https:\/\/veriportali\.tuik\.gov\.tr\/tr\/press\/\d+$/)
        assert.ok(k.oran > 0 && k.oran < 200)
        if (i > 0) assert.ok(KIRA_TUFE_VERISI[i - 1].veriAyi > k.veriAyi, "sıra: yeni → eski")
    }
    assert.equal(sonKayit().veriAyi, KIRA_TUFE_VERISI[0].veriAyi)
})

test("sonraki bülten, son bültenden sonra", () => {
    assert.ok(SONRAKI_BULTEN > sonKayit().yayim)
})

test("başlık ayının oranı açıklanmadıysa kayıt yoktur (rakam uydurulmaz)", () => {
    const k = yenilemeAyiKaydi(BASLIK_AYI)
    if (k) assert.equal(k.yenilemeAyi, BASLIK_AYI)
    else assert.equal(yenilemeAyiKaydi(BASLIK_AYI), undefined)
    assert.equal(yenilemeAyiKaydi("2026-12").oran, 31.13)
})

test("biçimlendirme", () => {
    assert.equal(ayAdi("2027-01"), "Ocak 2027")
    assert.equal(tarihAdi("2027-01-04"), "4 Ocak 2027")
    assert.equal(oranYaz(31.9), "31,90")
    assert.equal(oranYaz(31.13), "31,13")
    assert.throws(() => ayAdi("2027-13"), RangeError)
})
