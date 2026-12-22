import { test } from "node:test"
import assert from "node:assert/strict"
import { krediHesapla } from "../lib/kredi.ts"

test("kredi: 100.000 TL, aylık %2,49, 36 ay", () => {
    assert.equal(krediHesapla(100000, 2.49, 36, "konut").taksit, 4238.59)
    assert.equal(krediHesapla(100000, 2.49, 36, "ihtiyac").taksit, 4743.79)
})

test("kredi: anapara + faiz + vergi = toplam ödeme, plan sıfırlanır", () => {
    for (const tur of ["konut", "ihtiyac"]) {
        const r = krediHesapla(250000, 3.5, 24, tur)
        assert.ok(Math.abs(250000 + r.toplamFaiz + r.toplamVergi - r.toplamOdeme) < 0.03)
        assert.equal(r.plan.length, 24)
        assert.equal(r.plan.at(-1).kalan, 0)
    }
    assert.equal(krediHesapla(250000, 3.5, 24, "konut").toplamVergi, 0)
})
