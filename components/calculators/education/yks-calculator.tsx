"use client"

import { useState } from "react"
import { GraduationCap, Copy, Check, Calculator, BookOpen } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import { YKS_ALANLARI, yksNet, type YksAlani } from "@/lib/sinav"

const netYaz = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 })

const RENKLER = [
    "from-red-500 to-rose-500", "from-blue-500 to-indigo-500", "from-amber-500 to-orange-500", "from-green-500 to-emerald-500",
    "from-purple-500 to-violet-500", "from-teal-500 to-cyan-500", "from-pink-500 to-rose-500",
]

export function YksCalculator({ baslangic = "tyt" }: { baslangic?: YksAlani }) {
    const [alan, setAlan] = useState<YksAlani>(baslangic)
    // Anahtar ders adı: Matematik, Edebiyat gibi ortak testler alan değişince silinmez.
    const [cevaplar, setCevaplar] = useState<Record<string, { dogru: string; yanlis: string }>>({})
    const [copied, setCopied] = useState(false)

    const testler: ReadonlyArray<readonly [string, number]> = YKS_ALANLARI[alan].testler
    const detaylar = testler.map(([ders]) => ({
        ders,
        net: yksNet(parseInt(cevaplar[ders]?.dogru) || 0, parseInt(cevaplar[ders]?.yanlis) || 0),
    }))
    const result = { detaylar, toplamNet: detaylar.reduce((t, d) => t + d.net, 0) }

    const degistir = (ders: string, soru: number, alanAdi: "dogru" | "yanlis", yazi: string) => {
        const onceki = cevaplar[ders] ?? { dogru: "", yanlis: "" }
        const diger = parseInt(alanAdi === "dogru" ? onceki.yanlis : onceki.dogru) || 0
        const rakam = yazi.replace(/\D/g, "")
        // Doğru + yanlış, testteki soru sayısını geçemez.
        const deger = rakam && String(Math.min(parseInt(rakam), soru - diger))
        setCevaplar({ ...cevaplar, [ders]: { ...onceki, [alanAdi]: deger } })
    }

    const copyToClipboard = async () => {
        await navigator.clipboard.writeText(`Toplam Net: ${netYaz(result.toplamNet)}`)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6">
            <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl">
                            <GraduationCap className="h-7 w-7" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl">YKS Net Hesaplama</CardTitle>
                            <CardDescription className="text-orange-100">
                                TYT ve AYT net hesaplayıcı
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    {/* Exam Type Selector */}
                    <div className="flex flex-wrap gap-2">
                        {(Object.keys(YKS_ALANLARI) as YksAlani[]).map((k) => (
                            <Button
                                key={k}
                                variant={alan === k ? "default" : "outline"}
                                onClick={() => setAlan(k)}
                                className={alan === k ? "bg-orange-600 hover:bg-orange-700" : ""}
                            >
                                <BookOpen className="h-4 w-4 mr-2" />
                                {YKS_ALANLARI[k].ad}
                            </Button>
                        ))}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {testler.map(([ders, soru], i) => (
                            <div key={ders} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border">
                                <div className={`text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r ${RENKLER[i]} mb-3`}>
                                    {ders} ({soru} Soru)
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <Label className="text-xs text-slate-500">Doğru</Label>
                                        <Input
                                            type="text"
                                            inputMode="numeric"
                                            placeholder="0"
                                            aria-label={`${ders} doğru sayısı`}
                                            value={cevaplar[ders]?.dogru ?? ""}
                                            onChange={(e) => degistir(ders, soru, "dogru", e.target.value)}
                                            className="h-12 text-lg font-bold text-center bg-green-50 border-green-200"
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs text-slate-500">Yanlış</Label>
                                        <Input
                                            type="text"
                                            inputMode="numeric"
                                            placeholder="0"
                                            aria-label={`${ders} yanlış sayısı`}
                                            value={cevaplar[ders]?.yanlis ?? ""}
                                            onChange={(e) => degistir(ders, soru, "yanlis", e.target.value)}
                                            className="h-12 text-lg font-bold text-center bg-red-50 border-red-200"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {result && (
                <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl flex items-center gap-2">
                                <Calculator className="h-6 w-6" />
                                Net Sonuçları
                            </CardTitle>
                            <Button variant="secondary" size="sm" onClick={copyToClipboard} className="bg-white/20 hover:bg-white/30 text-white border-0">
                                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                        <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white">
                            <p className="text-sm text-orange-100 mb-1">Toplam Net</p>
                            <p className="text-5xl font-bold">{netYaz(result.toplamNet)}</p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {result.detaylar.map((d) => (
                                <div key={d.ders} className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                                    <p className="text-xs text-slate-500 mb-1">{d.ders}</p>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white">{netYaz(d.net)}</p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
