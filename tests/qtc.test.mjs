// QTc formülleri ve eşik sınıflaması.
// Beklenen değerler elle hesaplandı (LITFL / MJA 2017 formülleri); sayfadaki örnekle aynı.
import { test } from "node:test"
import assert from "node:assert/strict"

import { qtcHesapla, qtcSiniflandir, rrSaniye, tumFormuller, bazettUyarisi } from "../lib/qtc.ts"

const yakin = (gercek, beklenen, tol, mesaj) =>
    assert.ok(Math.abs(gercek - beklenen) <= tol, `${mesaj}: ${gercek} ≠ ${beklenen}`)

test("RR = 60 ÷ nabız", () => {
    assert.equal(rrSaniye(60), 1)
    assert.equal(rrSaniye(75), 0.8)
    assert.throws(() => rrSaniye(0), RangeError)
})

test("nabız 60'ta (RR = 1 s) dört formül de QT'yi değiştirmez", () => {
    const r = tumFormuller(400, 60)
    for (const [ad, v] of Object.entries(r)) yakin(v, 400, 1e-9, ad)
})

test("sayfadaki örnek: QT 400 ms, nabız 75", () => {
    yakin(qtcHesapla(400, 75, "bazett"), 447.2, 0.05, "Bazett") // 400 / √0,8
    yakin(qtcHesapla(400, 75, "fridericia"), 430.9, 0.05, "Fridericia") // 400 / ∛0,8
    yakin(qtcHesapla(400, 75, "framingham"), 430.8, 0.05, "Framingham") // 400 + 154 × 0,2
    yakin(qtcHesapla(400, 75, "hodges"), 426.25, 1e-9, "Hodges") // 400 + 1,75 × 15
})

test("yüksek nabızda Bazett Fridericia'dan büyük, düşük nabızda küçük", () => {
    assert.ok(qtcHesapla(320, 120, "bazett") > qtcHesapla(320, 120, "fridericia"))
    assert.ok(qtcHesapla(460, 50, "bazett") < qtcHesapla(460, 50, "fridericia"))
    yakin(qtcHesapla(320, 120, "bazett"), 452.5, 0.05, "Bazett 120/dk") // 320 / √0,5
    yakin(qtcHesapla(320, 120, "fridericia"), 403.2, 0.05, "Fridericia 120/dk") // 320 / ∛0,5
})

test("geçersiz giriş hata verir", () => {
    assert.throws(() => qtcHesapla(0, 70, "bazett"), RangeError)
    assert.throws(() => qtcHesapla(400, -5, "bazett"), RangeError)
})

test("eşikler: MJA 2017 Box 5", () => {
    // Erkek: <430 normal, 430–450 sınırda, >450 uzun
    assert.equal(qtcSiniflandir(429, "erkek"), "normal")
    assert.equal(qtcSiniflandir(430, "erkek"), "sinirda")
    assert.equal(qtcSiniflandir(450, "erkek"), "sinirda")
    assert.equal(qtcSiniflandir(451, "erkek"), "uzun")
    // Kadın: <450 / 450–470 / >470
    assert.equal(qtcSiniflandir(449, "kadin"), "normal")
    assert.equal(qtcSiniflandir(470, "kadin"), "sinirda")
    assert.equal(qtcSiniflandir(471, "kadin"), "uzun")
    // Çocuk: <440 / 440–460 / >460
    assert.equal(qtcSiniflandir(439, "cocuk"), "normal")
    assert.equal(qtcSiniflandir(440, "cocuk"), "sinirda")
    assert.equal(qtcSiniflandir(461, "cocuk"), "uzun")
    // Ortak uçlar
    assert.equal(qtcSiniflandir(500, "kadin"), "cok-uzun")
    assert.equal(qtcSiniflandir(349, "erkek"), "kisa")
    assert.equal(qtcSiniflandir(350, "erkek"), "normal")
})

test("Bazett uyarısı yalnız 60–100 dışında", () => {
    assert.equal(bazettUyarisi(59), true)
    assert.equal(bazettUyarisi(60), false)
    assert.equal(bazettUyarisi(100), false)
    assert.equal(bazettUyarisi(101), true)
})
