// 2026 MTV tarifesi — 58 Seri No.lu MTV Genel Tebliği (RG 31/12/2025, 5. Mükerrer) tablosuyla elle karşılaştırma.
// https://www.resmigazete.gov.tr/eskiler/2025/12/20251231M5-23.pdf
import { test } from "node:test"
import assert from "node:assert/strict"

import { MTV_TARIFESI_2026, mtvHesapla, degerDilimiEtiketi } from "../lib/mtv.ts"

test("1300 cc altı, 1–3 yaş, 2018 sonrası tescil, en düşük değer dilimi (satır 1) = 5.750 TL", () => {
    assert.deepEqual(
        mtvHesapla({ motorId: "0-1300", yas: "1-3", tescil2018veSonrasi: true, satir: 1 }),
        { yillik: 5750, ocak: 2875, temmuz: 2875 },
    )
})

test("tablodan örnek hücreler", () => {
    const y = (motorId, yas, satir) => mtvHesapla({ motorId, yas, tescil2018veSonrasi: true, satir }).yillik
    assert.equal(y("1301-1600", "4-6", 6), 9012)       // satır 6, 4–6 yaş
    assert.equal(y("1601-1800", "1-3", 8), 21251)      // satır 8
    assert.equal(y("4001+", "12-15", 19), 50206)       // satır 19
    assert.equal(y("4001+", "16+", 20), 21251)         // satır 20
})

test("31/12/2017 ve öncesi tescil (I/A) tarifesi", () => {
    const y = (motorId, yas) => mtvHesapla({ motorId, yas, tescil2018veSonrasi: false }).yillik
    assert.equal(y("0-1300", "7-11"), 2238)
    assert.equal(y("1301-1600", "12-15"), 3077)
    assert.equal(y("1601-1800", "16+"), 1917)
    assert.equal(y("4001+", "1-3"), 228681)
})

test("tarife yapısı: 20 satır, sıralı numaralar, artan değer sınırları", () => {
    const satirlar = MTV_TARIFESI_2026.flatMap((m) => m.degerDilimleri.map((d) => d.satir))
    assert.deepEqual(satirlar, Array.from({ length: 20 }, (_, i) => i + 1))
    for (const m of MTV_TARIFESI_2026) {
        const s = m.degerDilimleri.map((d) => d.ustSinir)
        for (let i = 1; i < s.length; i++) assert.ok(s[i] > s[i - 1], m.id)
        assert.equal(s.at(-1), Number.POSITIVE_INFINITY)
        // İlk satır (en düşük değer) 1300 ve 1600 cc'de (I/A) ile aynı tutarlarda
        if (m.id === "0-1300" || m.id === "1301-1600") assert.deepEqual([...m.degerDilimleri[0].vergi], [...m.eskiTescil])
        // Her satırda yaş büyüdükçe vergi azalır
        for (const d of m.degerDilimleri) for (let i = 1; i < 5; i++) assert.ok(d.vergi[i] < d.vergi[i - 1])
    }
})

test("değer dilimi etiketleri", () => {
    const m = MTV_TARIFESI_2026[0]
    assert.equal(degerDilimiEtiketi(m, 1), "309.100 TL'ye kadar")
    assert.equal(degerDilimiEtiketi(m, 2), "309.100 – 541.500 TL")
    assert.equal(degerDilimiEtiketi(m, 3), "541.500 TL üzeri")
})

test("hatalı girdi reddedilir", () => {
    assert.throws(() => mtvHesapla({ motorId: "yok", yas: "1-3", tescil2018veSonrasi: true }), RangeError)
    assert.throws(() => mtvHesapla({ motorId: "0-1300", yas: "1-3", tescil2018veSonrasi: true, satir: 7 }), RangeError)
})
