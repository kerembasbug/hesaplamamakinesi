// Birim dönüşüm sayılarının doğruluğu (Türkçe ondalık virgülle).
// Çalıştırma: node --test tests/   (Node 22.6+ .ts dosyalarını tip ayıklayarak yükler)
import { test } from "node:test"
import assert from "node:assert/strict"

import { cmToFeetInch, feetInchShort, feetInchText, formatShort, trNumber } from "../lib/units/format.ts"
import { convert, getUnit, getUnitCategory } from "../lib/units/registry.ts"

const uzunluk = getUnitCategory("uzunluk")
const u = (slug) => getUnit("uzunluk", slug)
const cevir = (from, to, v) => convert(uzunluk, u(from), u(to), v)

test("cm → feet + inç: GSC'de aranan boylar", () => {
    const beklenen = {
        150: "4 ft 11 in",
        155: "5 ft 1 in",
        160: "5 ft 3 in",
        165: "5 ft 5 in",
        170: "5 ft 7 in",
        175: "5 ft 9 in",
        180: "5 ft 11 in",
        185: "6 ft 1 in",
        190: "6 ft 3 in",
        195: "6 ft 5 in",
        200: "6 ft 7 in",
    }
    for (const [cm, metin] of Object.entries(beklenen)) assert.equal(feetInchShort(Number(cm)), metin, `${cm} cm`)
    assert.equal(feetInchText(170), "5 feet 7 inç")
})

test("cm → feet + inç: 12 inç asla görünmez (yuvarlama feet'e taşar)", () => {
    // 152 cm = 59,84 in → 60 in → 5 ft 0 in (eski kod "4 feet 12 inç" verirdi)
    assert.deepEqual(cmToFeetInch(152), { feet: 5, inches: 0 })
    assert.deepEqual(cmToFeetInch(183), { feet: 6, inches: 0 })
    for (let cm = 100; cm <= 250; cm++) {
        const { feet, inches } = cmToFeetInch(cm)
        assert.ok(inches >= 0 && inches < 12, `${cm} cm → ${inches} in`)
        // geri dönüş en fazla yarım inç (1,27 cm) sapmalı
        assert.ok(Math.abs((feet * 12 + inches) * 2.54 - cm) <= 1.27 + 1e-9, `${cm} cm sapma`)
    }
})

test("cm → ondalık feet (Türkçe virgül)", () => {
    assert.equal(formatShort(cevir("cm", "feet", 170)), "5,58")
    assert.equal(formatShort(cevir("cm", "feet", 185)), "6,07")
})

test("mil → km", () => {
    assert.equal(formatShort(cevir("mil", "km", 10)), "16,09")
    assert.equal(formatShort(cevir("mil", "km", 1)), "1,61")
    assert.equal(formatShort(cevir("mil", "km", 26)), "41,84")
    assert.ok(Math.abs(cevir("mil", "km", 1) - 1.609344) < 1e-12)
})

test("mm → cm, metre → cm, inç → cm", () => {
    assert.equal(formatShort(cevir("mm", "cm", 25)), "2,5")
    assert.equal(formatShort(cevir("mm", "cm", 500)), "50")
    assert.equal(trNumber(cevir("metre", "cm", 2), 0), "200")
    assert.equal(formatShort(cevir("inc", "cm", 27)), "68,58")
})

test("Türkçe biçim: binlik nokta, ondalık virgül", () => {
    assert.equal(trNumber(1609.344), "1.609,34")
})
