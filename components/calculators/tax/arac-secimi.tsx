"use client"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import type { Arac, Motor, Yakit } from "@/lib/otv"

export const VARSAYILAN_ARAC: Arac = { yakit: "benzin", motor: "1400", sarjli: false, guclu: false }

const YAKITLAR: [Yakit, string][] = [["benzin", "Benzin / LPG"], ["dizel", "Dizel"], ["hibrit", "Hibrit"], ["elektrik", "Elektrik"]]

const MOTORLAR: [Motor, string][] = [["1400", "1400 cc ve altı"], ["1600", "1401–1600 cc"], ["2000", "1601–2000 cc"], ["2500ustu", "2000 cc üstü"]]
const HIBRIT_MOTORLARI: [Motor, string][] = [
    ["1400", "1400 cc ve altı"], ["1600", "1401–1600 cc"], ["1800", "1601–1800 cc"],
    ["2000", "1801–2000 cc"], ["2500", "2001–2500 cc"], ["2500ustu", "2500 cc üstü"],
]

function Secenekler({ ad, baslik, deger, secenekler, onSec }: {
    ad: string
    baslik: string
    deger: string
    secenekler: [string, string][]
    onSec: (v: string) => void
}) {
    return (
        <div className="space-y-3">
            <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">{baslik}</Label>
            <RadioGroup value={deger} onValueChange={onSec} aria-label={baslik} className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {secenekler.map(([value, label]) => (
                    <Label
                        key={value}
                        htmlFor={`${ad}-${value}`}
                        className={`flex min-h-11 items-center justify-center p-3 text-center rounded-lg border-2 cursor-pointer transition-all text-sm ${deger === value
                            ? "border-orange-500 bg-orange-50 dark:bg-orange-900/30"
                            : "border-slate-200 hover:border-slate-300 dark:border-slate-700"}`}
                    >
                        <RadioGroupItem value={value} id={`${ad}-${value}`} className="sr-only" />
                        <span className={deger === value ? "text-orange-700 dark:text-orange-400 font-medium" : "text-slate-700 dark:text-slate-300"}>
                            {label}
                        </span>
                    </Label>
                ))}
            </RadioGroup>
        </div>
    )
}

/** ÖTV oranını belirleyen araç özellikleri; yalnız sonucu değiştiren sorular görünür. */
export function AracSecimi({ arac, onDegis }: { arac: Arac; onDegis: (a: Arac) => void }) {
    const hibrit = arac.yakit === "hibrit"
    const elektrik = arac.yakit === "elektrik"
    const gucSorusu = elektrik
        ? "Motor gücü"
        : hibrit && (arac.motor === "1800" || arac.motor === "2500") ? "Elektrik motorunun gücü" : null
    const gucSiniri = elektrik ? 160 : arac.motor === "2500" ? 100 : 50

    return (
        <>
            <Secenekler
                ad="yakit" baslik="Yakıt tipi" deger={arac.yakit} secenekler={YAKITLAR}
                onSec={(v) => onDegis({ ...VARSAYILAN_ARAC, yakit: v as Yakit })}
            />
            {!elektrik && (
                <Secenekler
                    ad="motor" baslik="Motor hacmi" deger={arac.motor} secenekler={hibrit ? HIBRIT_MOTORLARI : MOTORLAR}
                    onSec={(v) => onDegis({ ...arac, motor: v as Motor, guclu: false })}
                />
            )}
            {hibrit && (
                <div className="space-y-2">
                    <Secenekler
                        ad="sarj" baslik="Dışarıdan şarj edilebiliyor mu?" deger={arac.sarjli ? "evet" : "hayir"}
                        secenekler={[["hayir", "Hayır"], ["evet", "Evet"]]}
                        onSec={(v) => onDegis({ ...arac, sarjli: v === "evet" })}
                    />
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        Emisyonu 25 g/km ve üstündeyse ya da elektrikli menzili 70 km&apos;den kısaysa &quot;Hayır&quot; seçin.
                    </p>
                </div>
            )}
            {gucSorusu && (
                <Secenekler
                    ad="guc" baslik={gucSorusu} deger={arac.guclu ? "ust" : "alt"}
                    secenekler={[["alt", `${gucSiniri} kW ve altı`], ["ust", `${gucSiniri} kW üstü`]]}
                    onSec={(v) => onDegis({ ...arac, guclu: v === "ust" })}
                />
            )}
        </>
    )
}
