// İşsizlik ödeneği ve mevduat stopajı — 2026 resmî rakamlarıyla.
import { test } from "node:test"
import assert from "node:assert/strict"

import {
    issizlikOdenegiHesapla, mevduatStopajOrani, mevduatStopajiSuresiDoldu, MEVDUAT_STOPAJI,
} from "../lib/constants/tr-2026.ts"

test("işsizlik: tavan 26.424,00 brüt → 26.223,44 net (İŞKUR 2026)", () => {
    const r = issizlikOdenegiHesapla(100000)
    assert.equal(r.tavan, 26424)
    assert.equal(r.tavanUygulandi, true)
    assert.equal(r.brut, 26424)
    assert.equal(r.damgaVergisi, 200.56)
    assert.equal(r.net, 26223.44)
})

test("işsizlik: asgari ücretli 13.212,00 brüt → 13.111,72 net", () => {
    const r = issizlikOdenegiHesapla(33030)
    assert.equal(r.tavanUygulandi, false)
    assert.equal(r.brut, 13212)
    assert.equal(r.damgaVergisi, 100.28)
    assert.equal(r.net, 13111.72)
})

test("işsizlik: tavanın tam sınırı ve negatif giriş", () => {
    assert.equal(issizlikOdenegiHesapla(66060).tavanUygulandi, false) // 66060 × 0,4 = 26424 = tavan
    assert.equal(issizlikOdenegiHesapla(66061).tavanUygulandi, true)
    assert.equal(issizlikOdenegiHesapla(-5).net, 0)
})

test("stopaj: 6 aya kadar %17,5, 1 yıla kadar %15, üstü %10", () => {
    for (const g of [1, 30, 32, 90, 180, 181, 184]) assert.equal(mevduatStopajOrani(g), 0.175, `${g} gün`)
    for (const g of [185, 270, 365, 366]) assert.equal(mevduatStopajOrani(g), 0.15, `${g} gün`)
    for (const g of [367, 730]) assert.equal(mevduatStopajOrani(g), 0.1, `${g} gün`)
})

test("stopaj: geçerlilik sonu 31.12.2026 dahil, ertesi gün dolmuş sayılır", () => {
    assert.equal(MEVDUAT_STOPAJI.gecerlilikSonu, "2026-12-31")
    assert.equal(mevduatStopajiSuresiDoldu(new Date(2026, 11, 31, 23, 59)), false)
    assert.equal(mevduatStopajiSuresiDoldu(new Date(2027, 0, 1, 0, 1)), true)
})
