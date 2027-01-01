// Hesap makinesi, tarih, sağlık, altın ve Çin takvimi kuralları.
import { test } from "node:test"
import assert from "node:assert/strict"
import { ifadeCoz, sonucBicimle } from "../lib/hesap-makinesi.ts"
import { tarihEkle, tarihFarki, saatCevir, cinBurcu, bugun } from "../lib/tarih.ts"
import { parasetamolDozu, promilTahmini, promilDurumu, belKalcaRiskli, birTekrarMaks } from "../lib/saglik.ts"
import { hasGram, hamDeger } from "../lib/altin.ts"
import { YKS_ALANLARI, yksNet } from "../lib/sinav.ts"
import { cinTakvimiTahmini, CIN_TAKVIMI } from "../lib/cin-takvimi.ts"

const c = (s, rad = false) => sonucBicimle(ifadeCoz(s, rad))

test("hesap makinesi: öncelik, üs, fonksiyonlar", () => {
    for (const [ifade, sonuc] of [
        ["2+3×4", "14"], ["(2+3)^2", "25"], ["2^3^2", "512"], ["-2^2", "-4"], ["2^-1", "0.5"], ["10÷4", "2.5"],
        ["5!", "120"], ["50%", "0.5"], ["200×10%", "20"], ["2π", "6.28318530718"], ["3(4)", "12"],
        ["ln(e)", "1"], ["log(1000)", "3"], ["√(9+16)", "5"], ["√(√(16))", "2"], ["sin(30)", "0.5"],
        ["sin(180)", "0"], ["cos(60", "0.5"], ["tan(45)", "1"], ["asin(0.5)", "30"], ["sin(30)^2", "0.25"],
        ["2E3", "2000"], ["0.1+0.2", "0.3"], ["5-−3", "8"],
    ]) assert.equal(c(ifade), sonuc, ifade)
    assert.equal(c("sin(π÷2)", true), "1")
    for (const s of ["", "1÷0", "√(-1)", "tan(90)", "2+", "(-1)!", ")"]) assert.throws(() => ifadeCoz(s, false), undefined, s)
})

test("tarih ekleme ayın son gününe sabitler", () => {
    assert.equal(tarihEkle("2026-01-31", { ay: 1 }), "2026-02-28")
    assert.equal(tarihEkle("2028-01-31", { ay: 1 }), "2028-02-29")
    assert.equal(tarihEkle("2028-02-29", { yil: 1 }), "2029-02-28")
    assert.equal(tarihEkle("2026-01-01", { gun: 90 }), "2026-04-01")
    assert.equal(tarihEkle("2026-03-31", { ay: -1 }), "2026-02-28")
})

test("tarih farkı: sayfadaki örnek, tam yıl, ters sıra", () => {
    const f = tarihFarki("2026-01-01", "2026-08-05")
    assert.deepEqual([f.toplamGun, f.yil, f.ay, f.gun], [216, 0, 7, 4])
    assert.deepEqual(tarihFarki("2026-08-05", "2026-01-01"), f)
    const y = tarihFarki("2026-01-01", "2027-01-01")
    assert.deepEqual([y.toplamGun, y.yil, y.toplamAy, y.gun], [365, 1, 12, 0])
    assert.equal(tarihFarki("2026-01-01", "2026-03-01").toplamAy, 2)
    assert.equal(tarihFarki("2027-01-04", "2027-01-11").haftaIci, 5)
    assert.equal(tarihFarki("2027-01-01", "2027-01-04").haftaIci, 1)
    assert.equal(bugun(new Date(2027, 0, 1, 1, 30)), "2027-01-01")
})

test("saat çevirme yaz saatini bilir", () => {
    const kis = new Date("2027-01-15T12:00Z"), yaz = new Date("2027-07-15T12:00Z")
    assert.deepEqual(saatCevir("12:00", "Europe/Istanbul", "Europe/London", kis), { saat: "09:00", gunFarki: 0 })
    assert.deepEqual(saatCevir("12:00", "Europe/Istanbul", "Europe/London", yaz), { saat: "10:00", gunFarki: 0 })
    assert.deepEqual(saatCevir("03:00", "Europe/Istanbul", "America/New_York", kis), { saat: "19:00", gunFarki: -1 })
    assert.deepEqual(saatCevir("20:00", "Europe/Istanbul", "Asia/Tokyo", yaz), { saat: "02:00", gunFarki: 1 })
})

test("Çin burcu Çin yılbaşına göre", () => {
    assert.equal(cinBurcu("2000-01-15"), "Tavşan") // yeni yıl 5 Şubat 2000
    assert.equal(cinBurcu("2000-06-01"), "Ejderha")
})

test("parasetamol dozu ve üst sınırlar", () => {
    assert.deepEqual(parasetamolDozu(15, 24), { altMg: 150, ustMg: 225, altMl: 6.2, ustMl: 9.3, gunlukMg: 900, sinirli: false })
    const b = parasetamolDozu(50, 50)
    assert.deepEqual([b.ustMg, b.ustMl, b.gunlukMg, b.sinirli], [500, 10, 2000, true])
    assert.equal(parasetamolDozu(3.5, 24), null)
})

test("promil örnekleri ve sınırlar", () => {
    assert.equal(promilTahmini(330, 0.05, 80, true, 0).toFixed(2), "0.24")
    assert.equal(promilTahmini(330, 0.05, 60, false, 0).toFixed(2), "0.39")
    assert.deepEqual([0, 0.2, 0.3, 0.5, 0.51].map(promilDurumu),
        ["sifir", "sinirlarin-altinda", "yalniz-hususi-alti", "yalniz-hususi-alti", "ustunde"])
})

test("bel/kalça eşikleri, 1RM", () => {
    assert.deepEqual([belKalcaRiskli(0.89, true), belKalcaRiskli(0.9, true), belKalcaRiskli(0.84, false), belKalcaRiskli(0.85, false)], [false, true, false, true])
    assert.equal(birTekrarMaks(80, 8).toFixed(1), "99.3")
    assert.equal(birTekrarMaks(100, 1).toFixed(0), "100")
    assert.equal(birTekrarMaks(50, 37), null)
})

test("altın: çeyrekte yaklaşık 1,608 g has", () => {
    assert.equal(hasGram("ceyrek").toFixed(3), "1.608")
    assert.equal(Math.round(hamDeger("tam", 6000)), 38588)
})

test("Çin takvimi tablosu tam", () => {
    assert.equal(Object.keys(CIN_TAKVIMI).length, 28)
    assert.equal(cinTakvimiTahmini(18, 1), "kiz")
    assert.equal(cinTakvimiTahmini(20, 2), "erkek")
    assert.equal(cinTakvimiTahmini(17, 1), null)
})

test("YKS alanları 80 (TYT 120) soru, dört yanlış bir doğru", () => {
    for (const [k, a] of Object.entries(YKS_ALANLARI)) {
        assert.equal(a.testler.reduce((t, x) => t + x[1], 0), k === "tyt" ? 120 : 80, k)
    }
    assert.equal(yksNet(30, 8), 28)
})
