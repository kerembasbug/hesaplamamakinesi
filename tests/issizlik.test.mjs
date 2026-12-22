// İşsizlik ödeneği tavanı (4447 s.K. md. 50): brüt asgari ücretin %80'i; yalnız damga vergisi kesilir.
// https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4447.pdf
import { test } from "node:test"
import assert from "node:assert/strict"

import { ASGARI_UCRET, DAMGA_VERGISI, ISSIZLIK_MAASI } from "../lib/constants/tr-2026.ts"

const kurus = (n) => Math.round(n * 100) / 100

test("2026 tavan: 33.030 × %80 = 26.424 TL brüt, damga sonrası 26.223,44 TL", () => {
    const tavan = ASGARI_UCRET.brutAylik * ISSIZLIK_MAASI.ustSinirCarpani
    assert.equal(kurus(tavan), 26424)
    assert.equal(kurus(tavan - tavan * DAMGA_VERGISI.ucret), 26223.44)
})

test("tavan altı örnek: 50.000 TL brüt ortalama → %40 = 20.000 TL", () => {
    const odenek = Math.min(50000 * ISSIZLIK_MAASI.oran, ASGARI_UCRET.brutAylik * ISSIZLIK_MAASI.ustSinirCarpani)
    assert.equal(odenek, 20000)
    assert.equal(kurus(odenek * (1 - DAMGA_VERGISI.ucret)), 19848.2)
})
