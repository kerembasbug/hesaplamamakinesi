// 2027 parametreleri: asgari ücret (RG 25/12/2026), gelir vergisi tarifesi (GVGT 337, RG 31/12/2026).
import { test } from "node:test"
import assert from "node:assert/strict"
import * as P from "../lib/constants/tr-2026.ts"

const kurus = (n) => Math.round(n * 100) / 100

test("asgari ücret: günlük 1.432,20 → aylık, net, saatlik ve prim tavanı", () => {
    const g = 1432.2
    assert.equal(P.VERGI_YILI, 2027)
    assert.equal(P.ASGARI_UCRET.brutAylik, kurus(g * 30))
    assert.equal(P.ASGARI_UCRET.netAylik, kurus(g * 30 * 0.85))
    assert.equal(P.ASGARI_UCRET.netGunluk, kurus(g * 0.85))
    assert.equal(P.ASGARI_UCRET.brutSaatlik, kurus((g * 30) / 225))
    assert.equal(P.SGK.pekUstSinirAylik, kurus(g * 30 * 9))
    assert.equal(P.SGK.pekUstSinirGunluk, kurus(g * 9))
})

test("gelir vergisi: dilim sınırlarındaki vergi tebliğdeki tutarlarla aynı", () => {
    const u = (m) => kurus(P.gelirVergisiHesapla(m, P.GELIR_VERGISI_UCRET).vergi)
    const d = (m) => kurus(P.gelirVergisiHesapla(m, P.GELIR_VERGISI_UCRET_DISI).vergi)
    assert.deepEqual([240000, 500000, 1900000, 6700000].map(u), [36000, 88000, 466000, 2146000])
    assert.deepEqual([240000, 500000, 1270000, 6700000].map(d), [36000, 88000, 295900, 2196400])
})

test("kıdem tavanı: 2027 açıklanana kadar ocak ayında da son resmî tavan kullanılır", () => {
    assert.equal(P.guncelKidemTavani(new Date(2027, 0, 1)), 73729.87)
})
