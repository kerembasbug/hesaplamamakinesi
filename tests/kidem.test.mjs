import { test } from "node:test"
import assert from "node:assert/strict"
import { tazminatHesapla } from "../lib/kidem.ts"
import { DAMGA_VERGISI, KIDEM_TAZMINATI } from "../lib/constants/tr-2026.ts"

const T = KIDEM_TAZMINATI.tavanIkinciYariyil, D = DAMGA_VERGISI.ucret

test("kıdem: 50.000 TL, 5 yıl 6 ay → 275.000 brüt, yalnız damga vergisi kesilir", () => {
    const r = tazminatHesapla(50000, 5, 6, T, D)
    assert.equal(r.kidemBrut, 275000)
    assert.equal(r.kidemDamga, 2087.25)
    assert.equal(r.kidemNet, 272912.75)
    assert.equal(r.tavanUygulandi, false)
    assert.equal(r.ihbarGun, 56)
    assert.equal(r.ihbarBrut, 93333.33)
})

test("kıdem: tavanı aşan ücret tavandan, ihbar tam ücretten", () => {
    const r = tazminatHesapla(100000, 10, 0, T, D)
    assert.equal(r.kidemBrut, 737298.7)
    assert.equal(r.tavanUygulandi, true)
    assert.equal(r.ihbarBrut, 186666.67)
})

test("kıdem: 1 yıl dolmadan hak yok, ihbar var; 12. ayda hak doğar", () => {
    const r = tazminatHesapla(40000, 0, 11, T, D)
    assert.equal(r.kidemHakki, false)
    assert.equal(r.kidemNet, 0)
    assert.equal(r.ihbarGun, 28)
    assert.equal(tazminatHesapla(40000, 1, 0, T, D).kidemBrut, 40000)
})

test("ihbar süreleri sınırlarda doğru", () => {
    for (const [ay, gun] of [[5, 14], [6, 28], [17, 28], [18, 42], [35, 42], [36, 56]]) {
        assert.equal(tazminatHesapla(30000, 0, ay, T, D).ihbarGun, gun, `${ay} ay`)
    }
})
