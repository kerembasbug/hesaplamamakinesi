// Mevduat stopajı — TL, 11444 s. Cumhurbaşkanı Kararı (RG 20.06.2026), 31.12.2026'ya kadar.
import { test } from "node:test"
import assert from "node:assert/strict"

import { mevduatStopajOrani, mevduatStopajiSuresiDoldu, MEVDUAT_STOPAJI } from "../lib/constants/tr-2026.ts"

test("stopaj: 6 aya kadar %17,5, 1 yıla kadar %15, üstü %10", () => {
    for (const g of [1, 30, 32, 90, 180, 181, 184]) assert.equal(mevduatStopajOrani(g), 0.175, `${g} gün`)
    for (const g of [185, 270, 365, 366]) assert.equal(mevduatStopajOrani(g), 0.15, `${g} gün`)
    for (const g of [367, 730]) assert.equal(mevduatStopajOrani(g), 0.1, `${g} gün`)
})

test("stopaj: geçerlilik sonu 31.12.2026 dahil, ertesi gün dolmuş sayılır", () => {
    assert.equal(MEVDUAT_STOPAJI.gecerlilikSonu, "2026-12-31")
    assert.equal(mevduatStopajiSuresiDoldu(new Date(2026, 11, 31, 23, 59)), false)
    assert.equal(mevduatStopajiSuresiDoldu(new Date(2027, 0, 1, 0, 1)), true)
})
