import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"
import { oranOku, sayiOku, sonucYaz } from "../lib/sayi.ts"

test("sayiOku: Türkçe ve düz yazımlar", () => {
    const beklenen = {
        "100000": 100000, "100.000": 100000, "1.250.000": 1250000, "1.250.000,75": 1250000.75,
        "33.030": 33030, "33030.50": 33030.5, "33030,50": 33030.5, "1.5": 1.5, "1,5": 1.5, "0.125": 0.125,
        "12.34": 12.34, "-40": -40, "1,000,000": 1000000, " 20 000 ₺": 20000, "5.": 5,
    }
    for (const [y, s] of Object.entries(beklenen)) assert.equal(sayiOku(y), s, y)
    for (const y of ["", "abc", ","]) assert.ok(Number.isNaN(sayiOku(y)), y)
})

test("oranOku: nokta da virgül de ondalıktır", () => {
    assert.equal(oranOku("2,49"), 2.49)
    assert.equal(oranOku("4.250"), 4.25)
})

test("para ve birim ekranlarında düz parseFloat kalmadı", () => {
    const kok = new URL("../components/calculators/", import.meta.url)
    for (const klasor of ["finance", "tax", "converter"]) {
        for (const d of readdirSync(new URL(`${klasor}/`, kok))) {
            const kod = readFileSync(new URL(`${klasor}/${d}`, kok), "utf8")
            assert.doesNotMatch(kod, /parseFloat\(\w+(\.\w+)?(\.replace|\))/, `${klasor}/${d}`)
        }
    }
})

test("sonucYaz: Türkçe biçim, küçük sonuç sıfıra düşmez, geri okunabilir", () => {
    assert.equal(sonucYaz(10763.9150511), "10.763,915051")
    assert.equal(sonucYaz(100000), "100.000")
    assert.equal(sonucYaz(1.234), "1,234")
    assert.equal(sonucYaz(0.0000005), "0,0000005")
    assert.equal(sonucYaz(-40), "-40")
    assert.equal(sayiOku(sonucYaz(10763.915051)), 10763.915051)
})
