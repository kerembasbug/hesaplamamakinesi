// Beklenen değerler: NASA/JPL Horizons, yer merkezli görünür ekliptik boylam.
import { test } from "node:test"
import assert from "node:assert/strict"
import * as g from "../lib/gokyuzu.ts"
import { ILLER } from "../lib/iller.ts"

const HORIZONS = {
    gunes: [[2425977.5, 279.858], [2428712.5, 95.872], [2431447.5, 271.051], [2434182.5, 87.645], [2436917.5, 262.257], [2439652.5, 79.401], [2442387.5, 253.474], [2445122.5, 71.147], [2447857.5, 244.717], [2450592.5, 62.871], [2453327.5, 235.989], [2456062.5, 54.57], [2458797.5, 227.283], [2461532.5, 46.235], [2464267.5, 218.632]],
    ay: [[2425977.5, 290.862], [2428713.5, 335.095], [2431449.5, 33.9], [2434185.5, 86.404], [2436921.5, 128.128], [2439657.5, 181.196], [2442393.5, 239.69], [2445129.5, 283.171], [2447865.5, 329.557], [2450601.5, 29.624], [2453337.5, 78.943], [2456073.5, 120.947], [2458809.5, 177.398], [2461545.5, 233.418], [2464281.5, 275.593]],
    merkur: [[2425977.5, 298.09], [2428712.5, 83.64], [2431447.5, 271.338], [2434182.5, 99.319], [2436917.5, 241.518], [2439652.5, 103.553], [2442387.5, 245.839], [2445122.5, 70.875], [2447857.5, 253.785], [2450592.5, 37.756], [2453327.5, 257.783], [2456062.5, 40.544], [2458797.5, 231.1], [2461532.5, 55.717], [2464267.5, 200.98]],
    venus: [[2425977.5, 271.062], [2428712.5, 50.207], [2431447.5, 313.985], [2434182.5, 86.019], [2436917.5, 218.376], [2439652.5, 124.432], [2442387.5, 260.729], [2445122.5, 32.46], [2447857.5, 290.321], [2450592.5, 76.308], [2453327.5, 204.375], [2456062.5, 83.985], [2458797.5, 250.123], [2461532.5, 20.429], [2464267.5, 202.74]],
}
const islev = { gunes: g.gunesBoylami, ay: g.ayBoylami, merkur: g.merkurBoylami, venus: g.venusBoylami }

for (const [ad, satirlar] of Object.entries(HORIZONS)) {
    test(`${ad}: JPL Horizons ile en çok 0,05° fark`, () => {
        for (const [jd, beklenen] of satirlar) {
            const fark = Math.abs(((islev[ad](jd) - beklenen + 540) % 360) - 180)
            assert.ok(fark < 0.05, `JD ${jd}: fark ${fark}`)
        }
    })
}

test("Juno tablosu Horizons burcuyla aynı, aralık dışı null", () => {
    for (const [jd, burc] of [[2425977.5, 8], [2427508.5, 9], [2429039.5, 8], [2430570.5, 7], [2432101.5, 7], [2433632.5, 7], [2435163.5, 7], [2436694.5, 6], [2438225.5, 5], [2439756.5, 6], [2441287.5, 6], [2442818.5, 5], [2444349.5, 3], [2445880.5, 3], [2447411.5, 4], [2448942.5, 3], [2450473.5, 0], [2452004.5, 0], [2453535.5, 1], [2455066.5, 0], [2456597.5, 10], [2458128.5, 10], [2459659.5, 10], [2461190.5, 10], [2462721.5, 8], [2464252.5, 8]]) assert.equal(g.junoBurcu(jd), burc, `JD ${jd}`)
    assert.equal(g.junoBurcu(2400000), null)
    assert.equal(g.junoBurcu(2464400), null)
})

test("gün doğumunda yükselen derece Güneş'in derecesine yakındır, gün batımında karşısındadır", () => {
    const an = (s) => g.julianGun(g.turkiyeSaatiUtc("1990-06-15", s))
    const fark = (a, b) => Math.abs(((a - b + 540) % 360) - 180)
    assert.ok(fark(g.yukselenBoylami(an("05:32"), 41.01, 28.98), g.gunesBoylami(an("05:32"))) < 3)
    assert.ok(fark(g.yukselenBoylami(an("20:36"), 41.01, 28.98), g.gunesBoylami(an("20:36")) + 180) < 3)
})

test("Türkiye saatinin geçmiş kuralları: 1985 yazı +3, 1995 kışı +2, 2020 kışı +3", () => {
    const iso = (t) => new Date(g.turkiyeSaatiUtc(t, "12:00")).toISOString().slice(11, 16)
    assert.deepEqual(["1985-07-10", "1995-01-01", "2020-01-01"].map(iso), ["09:00", "10:00", "09:00"])
})

test("doğum haritası: saat yoksa yükselen yok, Ay iki burç olabilir", () => {
    const h = g.dogumHaritasi("1990-06-15", "", 41.01, 28.98)
    assert.equal(h.gunes, 2)
    assert.equal(h.yukselen, null)
    assert.ok(h.ay.length >= 1 && h.ay.length <= 2)
    assert.equal(g.dogumHaritasi("bozuk", "12:00", 41, 29), null)
})

test("81 il, Türkiye sınırları içinde", () => {
    assert.equal(new Set(ILLER.map((i) => i[0])).size, 81)
    for (const [ad, e, b] of ILLER) assert.ok(e > 35.8 && e < 42.2 && b > 25.6 && b < 44.9, ad)
})
