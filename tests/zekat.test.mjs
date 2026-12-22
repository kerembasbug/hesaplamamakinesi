// Zekat nisabı: Diyanet — 80,18 gram altın (20 miskal). Gram fiyatı kullanıcıdan gelir.
import { test } from "node:test"
import assert from "node:assert/strict"

import { ALTIN_NISAB_GRAM, altinNisabTutari, sayiOku, zekatHesapla } from "../lib/zekat.ts"

const kurus = (n) => Math.round(n * 100) / 100

test("nisab gramı 80,18", () => {
    assert.equal(ALTIN_NISAB_GRAM, 80.18)
})

test("fiyat verilince nisab tutarı = 80,18 × fiyat", () => {
    assert.equal(kurus(altinNisabTutari(6000)), kurus(80.18 * 6000))
    assert.equal(kurus(altinNisabTutari(5432.1)), kurus(80.18 * 5432.1))
})

test("fiyat girilmezse nisab ve karar yok, toplamlar çalışır", () => {
    const s = zekatHesapla([150000, 80000], 30000, 0)
    assert.equal(s.nisabTutari, null)
    assert.equal(s.zekatGerekli, null)
    assert.equal(s.netServet, 200000)
    assert.equal(s.zekatTutari, 0)
})

test("nisab aşılınca %2,5 zekat", () => {
    const s = zekatHesapla([600000], 0, 6000) // nisab 481.080 TL
    assert.equal(s.zekatGerekli, true)
    assert.equal(s.zekatTutari, 15000)
    assert.equal(zekatHesapla([400000], 0, 6000).zekatGerekli, false)
})

test("Türkçe sayı yazımı", () => {
    assert.equal(sayiOku("6.123,45"), 6123.45)
    assert.equal(sayiOku("1.250.000"), 1250000)
    assert.equal(sayiOku(""), 0)
})
