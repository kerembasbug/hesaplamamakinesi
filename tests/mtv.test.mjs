// 2026 MTV tarifesi — 58 Seri No.lu MTV Genel Tebliği (RG 31/12/2025, 5. Mükerrer) tablosuyla elle karşılaştırma.
// https://www.resmigazete.gov.tr/eskiler/2025/12/20251231M5-23.pdf
import { test } from "node:test"
import assert from "node:assert/strict"

import {
    MTV_TARIFESI_2026, MTV_TARIFESI, MTV_TARIFELERI, MTV_YILI, MTV_GUNCEL, MTV_SIRADAKI_YIL,
    mtvHesapla, degerDilimiEtiketi, mtvTarifeKaydi, mtvTaksitSonGunleri, mtvArtisAraligi, mtvSayfaMetni,
} from "../lib/mtv.ts"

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

// ── Yıl yapısı: yayımlanmamış yılın tarifesi kullanılmaz, tahmin üretilmez ──────────────────────────

test("yürürlükteki yıl 2026: MTV_TARIFESI, 58 Seri No.lu tebliğin tablosudur", () => {
    // 2027 tarifesi eklenip MTV_YILI değiştirildiğinde bu test bilerek kırılır: yeni tebliğin
    // seri numarası ve Resmî Gazete adresiyle birlikte güncelleyin.
    assert.equal(MTV_YILI, 2026)
    assert.equal(MTV_TARIFESI, MTV_TARIFESI_2026)
    assert.equal(MTV_GUNCEL.yil, 2026)
    assert.match(MTV_GUNCEL.teblig, /58 Seri No/)
    assert.match(MTV_GUNCEL.kaynakUrl, /^https:\/\/www\.resmigazete\.gov\.tr\//)
})

test("her tarife kaydı kendi yılını, tebliğini ve Resmî Gazete kaynağını taşır", () => {
    for (const [yil, kayit] of Object.entries(MTV_TARIFELERI)) {
        assert.equal(kayit.yil, Number(yil))
        assert.ok(kayit.teblig.length > 0 && kayit.resmiGazete.length > 0, yil)
        assert.match(kayit.kaynakUrl, /^https:\/\/www\.resmigazete\.gov\.tr\//, yil)
        assert.equal(kayit.tarife.length, 9, `${yil}: 9 motor dilimi`)
    }
    assert.ok(MTV_TARIFELERI[MTV_YILI], "MTV_YILI için tarife kaydı olmalı")
})

test("yıl verilmezse yürürlükteki tarife; yıl verilirse o yılın tarifesi", () => {
    const g = { motorId: "1301-1600", yas: "1-3", tescil2018veSonrasi: true, satir: 4 }
    assert.deepEqual(mtvHesapla(g), mtvHesapla(g, 2026))
    assert.equal(mtvHesapla(g, 2026).yillik, 10016)
})

test("tarifesi yayımlanmamış yıl için hesap yapılmaz (tahmin yok)", () => {
    const g = { motorId: "0-1300", yas: "1-3", tescil2018veSonrasi: true, satir: 1 }
    const yayimlanmamis = Math.max(...Object.keys(MTV_TARIFELERI).map(Number)) + 1
    assert.throws(() => mtvHesapla(g, yayimlanmamis), RangeError)
    assert.throws(() => mtvTarifeKaydi(yayimlanmamis), RangeError)
    assert.throws(() => mtvTarifeKaydi(2019), RangeError)
})

test("sıradaki yıl kaydı yalnız resmî oranı taşır, tarifesi yokken tablo eklenmemiştir", () => {
    if (MTV_SIRADAKI_YIL === null) return
    assert.ok(MTV_SIRADAKI_YIL.yil > MTV_YILI, "tarife yayımlanınca MTV_SIRADAKI_YIL null yapılmalı")
    assert.equal(MTV_TARIFELERI[MTV_SIRADAKI_YIL.yil], undefined)
    assert.match(MTV_SIRADAKI_YIL.oranKaynagi, /Resmî Gazete/)
    assert.match(MTV_SIRADAKI_YIL.sonKontrol, /^\d{4}-\d{2}-\d{2}$/)
    // 2026 yılı yeniden değerleme oranı: VUK Genel Tebliği Sıra No 599, RG 24/11/2026 Sayı 33440
    if (MTV_SIRADAKI_YIL.yil === 2027) assert.equal(MTV_SIRADAKI_YIL.yenidenDegerlemeOrani, 27.83)
})

test("Cumhurbaşkanı yetkisi aralığı: oranın %20'si ile %150'si", () => {
    assert.deepEqual(mtvArtisAraligi(27.83), { alt: 5.57, ust: 41.75 })
    // Geçen yılın sağlaması: oran %25,49 iken uygulanan %18,95 aralığın içinde
    const a = mtvArtisAraligi(25.49)
    assert.ok(a.alt <= 18.95 && 18.95 <= a.ust)
})

test("taksit son günleri: ay sonu, hafta sonuna rastlarsa izleyen ilk iş günü", () => {
    // 31 Ocak 2026 cumartesi → 2 Şubat pazartesi; 31 Temmuz 2026 cuma
    assert.deepEqual(mtvTaksitSonGunleri(2026), { ocak: "2026-02-02", temmuz: "2026-07-31" })
    // 31 Ocak 2027 pazar → 1 Şubat pazartesi; 31 Temmuz 2027 cumartesi → 2 Ağustos pazartesi
    assert.deepEqual(mtvTaksitSonGunleri(2027), { ocak: "2027-02-01", temmuz: "2027-08-02" })
    // 31 Ocak 2025 cuma, 31 Temmuz 2025 perşembe: uzama yok
    assert.deepEqual(mtvTaksitSonGunleri(2025), { ocak: "2025-01-31", temmuz: "2025-07-31" })
})

test("sayfa başlığı yıla göre: yayımlanmamış yıl başlığa yazılmaz", () => {
    assert.equal(mtvSayfaMetni().baslik, "MTV Hesaplama 2026 - Taşıt Vergisi")
    assert.doesNotMatch(mtvSayfaMetni().baslik + mtvSayfaMetni().aciklama, /2027/)
    assert.equal(mtvSayfaMetni(2027).baslik, "MTV Hesaplama 2027: Yeni Tarife ve Taksit Tarihleri")
    assert.match(mtvSayfaMetni(2030).baslik, /^MTV Hesaplama 2030/)
    for (const yil of [2026, 2027, 2030]) {
        const { baslik, aciklama } = mtvSayfaMetni(yil)
        assert.ok(baslik.length >= 15 && baslik.length <= 70, `${yil} başlık uzunluğu`)
        assert.ok(aciklama.length >= 120 && aciklama.length <= 160, `${yil} açıklama uzunluğu: ${aciklama.length}`)
    }
})
