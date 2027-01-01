// 10115 sayılı Karar tablosu (RG 24/07/2025) ve ÖTV II Tebliği Seri 18 (RG 31/12/2026) ile elle karşılaştırma.
import { test } from "node:test"
import assert from "node:assert/strict"
import { otvOrani, otvHesapla, engelliHesapla, ENGELLI_OTV_LIMITI, ASGARI_OTV } from "../lib/otv.ts"

const a = (yakit, motor, x = {}) => ({ yakit, motor, sarjli: false, guclu: false, ...x })
const o = (arac, ...m) => m.map((x) => otvOrani(x, arac))

test("benzin/dizel dilimleri ve sınırları", () => {
    assert.deepEqual(o(a("benzin", "1400"), 650000, 650001, 900000, 900001, 1100000, 1100001), [70, 75, 75, 80, 80, 90])
    assert.deepEqual(o(a("dizel", "1600"), 850000, 850001, 1100001, 1650000, 1650001), [75, 80, 90, 90, 100])
    for (const m of ["1800", "2000"]) assert.deepEqual(o(a("benzin", m), 1650000, 1650001), [150, 170])
    for (const m of ["2500", "2500ustu"]) assert.deepEqual(o(a("benzin", m), 1, 9e6), [220, 220])
})

test("hibrit: güç sınırı, şarj edilebilir satırlar ve genel tarifeye dönüş", () => {
    assert.deepEqual(o(a("hibrit", "1800", { guclu: true }), 1250000, 1250001), [70, 80])
    assert.deepEqual(o(a("hibrit", "1800"), 1250000), [150])
    assert.deepEqual(o(a("hibrit", "2500", { guclu: true }), 1650000, 1650001), [150, 170])
    assert.deepEqual(o(a("hibrit", "2500"), 1), [220])
    assert.deepEqual(o(a("hibrit", "1600", { sarjli: true }), 1350000, 1350001), [45, 75])
    assert.deepEqual(o(a("hibrit", "1800", { sarjli: true, guclu: true }), 1350000, 1350001), [85, 80])
    assert.deepEqual(o(a("hibrit", "1800", { sarjli: true }), 1350001), [150])
    assert.deepEqual(o(a("hibrit", "1400"), 650000), [70])
    // benzinli araçta güç/şarj seçimi sonucu etkilemez
    assert.deepEqual(o(a("benzin", "1800", { sarjli: true, guclu: true }), 1), [150])
})

test("elektrikli", () => {
    assert.deepEqual(o(a("elektrik", "1400"), 1650000, 1650001), [25, 55])
    assert.deepEqual(o(a("elektrik", "1400", { guclu: true }), 1650000, 1650001), [65, 75])
})

test("toplam fiyat ve asgari ÖTV", () => {
    const r = otvHesapla(700000, a("benzin", "1400"))
    assert.deepEqual([r.oran, r.otv, r.otvDahil, r.kdv, r.toplam, r.asgariUygulandi], [75, 525000, 1225000, 245000, 1470000, false])
    const e = otvHesapla(400000, a("elektrik", "1400"))
    assert.deepEqual([e.otv, e.asgariUygulandi], [ASGARI_OTV, true])
})

test("engelli istisnası: KDV ödenir, limit vergiler dahil bedele bakar", () => {
    const r = engelliHesapla(700000, a("benzin", "1400"))
    assert.deepEqual([r.limitIcinde, r.odenecek, r.tasarruf], [true, 840000, 630000])
    const ust = engelliHesapla(1700000, a("benzin", "1600"))
    assert.ok(ust.normal.toplam > ENGELLI_OTV_LIMITI)
    assert.deepEqual([ust.limitIcinde, ust.tasarruf], [false, 0])
})
