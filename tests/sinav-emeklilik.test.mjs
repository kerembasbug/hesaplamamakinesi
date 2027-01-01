import { test } from "node:test"
import assert from "node:assert/strict"
import { lgsNet, lgsTahmin, dgsNet, dgsTahmin, onlisansBasariPuani } from "../lib/sinav.ts"
import { emeklilik3600, yasSarti } from "../lib/emeklilik-3600.ts"

const tam = { turkce: 20, matematik: 20, fen: 20, sosyal: 10, din: 10, yabanci: 10 }
test("LGS: üç yanlış bir doğru, katsayı 4/1, 100-500", () => {
    assert.equal(lgsNet(15, 3), 14)
    assert.equal(lgsNet(1, 9), 0)
    assert.deepEqual(lgsTahmin(tam), { agirlikliNet: 270, puan: 500 })
    const sifir = Object.fromEntries(Object.keys(tam).map((k) => [k, 0]))
    assert.equal(lgsTahmin(sifir).puan, 100)
    assert.equal(lgsTahmin({ ...sifir, matematik: 1 }).agirlikliNet, 4)
    assert.equal(lgsTahmin({ ...sifir, din: 1 }).agirlikliNet, 1)
})
test("DGS: dört yanlış bir doğru, ÖBP ve Tablo-A katsayıları", () => {
    assert.equal(dgsNet(20, 4), 19)
    assert.deepEqual([40, 50, 75, 100].map(onlisansBasariPuani), [40, 40, 60, 80])
    assert.equal(dgsTahmin(0.75, 30, 75), null)
    const ort = dgsTahmin(10.3, 15.9, 75) // iki standart puan da 50
    for (const k of ["sayisal", "sozel", "esitAgirlik"]) assert.ok(Math.abs(ort[k] - 216) < 1e-9)
    const s = dgsTahmin(20.45, 15.9, 75) // sayısal bir sapma yukarıda
    assert.ok(Math.abs(s.sayisal - 246) < 1e-9 && Math.abs(s.sozel - 222) < 1e-9 && Math.abs(s.esitAgirlik - 234) < 1e-9)
})
test("3600 gün: kademeler ve sınır günleri", () => {
    const k = (d) => [yasSarti(d, "kadin"), yasSarti(d, "erkek")]
    assert.deepEqual(k("2002-05-23"), [50, 55])
    assert.deepEqual(k("2002-05-24"), [52, 56])
    assert.deepEqual(k("2005-05-24"), [54, 57])
    assert.deepEqual(k("2008-05-24"), [56, 58])
    assert.deepEqual(k("2011-05-24"), [58, 59])
    assert.deepEqual(k("2014-05-24"), [58, 60])
})
test("3600 gün: kişi örnekleri", () => {
    const t = { giris: "1995-01-01", dogum: "1970-06-15", gun: 4000, bugun: "2027-01-01" }
    assert.deepEqual(emeklilik3600({ ...t, cinsiyet: "erkek" }), { kalanGun: 0, yas: 60, tarih: "2030-06-15", uygun: false })
    assert.deepEqual(emeklilik3600({ ...t, cinsiyet: "kadin" }), { kalanGun: 0, yas: 58, tarih: "2028-06-15", uygun: false })
    assert.equal(emeklilik3600({ ...t, dogum: "1966-01-01", cinsiyet: "erkek" }).uygun, true)
    const eksik = emeklilik3600({ ...t, dogum: "1966-01-01", gun: 3500, cinsiyet: "erkek" })
    assert.deepEqual([eksik.kalanGun, eksik.uygun, eksik.tarih], [100, false, "2027-04-11"])
    assert.equal(emeklilik3600({ ...t, giris: "1999-09-09", cinsiyet: "erkek" }), null)
})
