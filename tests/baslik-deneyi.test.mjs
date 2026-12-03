// Başlık A/B deneyi: koddaki deney grubu, kayıtlı grup listesiyle birebir aynı ve kontrolden ayrık olmalı.
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, existsSync } from "node:fs"

import { BASLIK_DENEYI_B } from "../lib/units/deney.ts"

const liste = JSON.parse(readFileSync(new URL("../deney/baslik-deneyi-2026-12.json", import.meta.url), "utf8"))
const slug = (r) => r[0].replace("/birim/", "")
const deney = liste.deney_grubu.map(slug)
const kontrol = liste.kontrol_grubu.map(slug)

test("deney grubu = koddaki küme, 20 sayfa", () => {
    assert.equal(deney.length, 20)
    assert.deepEqual([...BASLIK_DENEYI_B].sort(), [...deney].sort())
})

test("kontrol grubu 20 sayfa ve deneyle kesişmiyor", () => {
    assert.equal(kontrol.length, 20)
    for (const s of kontrol) assert.ok(!BASLIK_DENEYI_B.has(s), s)
})

test("boy (cm→feet) sayfaları deneyde değil — Sorun 1 ile karışmasın", () => {
    for (const s of [...deney, ...kontrol]) assert.ok(!s.endsWith("-cm-kac-feet"), s)
})

test("derleme varsa: deney sayfası B, kontrol sayfası A başlığı taşır", { skip: !existsSync(".next/server/app/birim") }, () => {
    const baslik = (s) => readFileSync(`.next/server/app/birim/${s}.html`, "utf8").match(/<title>([^<]*)<\/title>/)[1]
    for (const s of deney) assert.match(baslik(s), / · (Yakın Değerler Tablosu|Tablo) \| /, s)
    for (const s of kontrol) assert.doesNotMatch(baslik(s), / · /, s)
})
