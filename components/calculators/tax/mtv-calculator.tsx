"use client"

import { useState } from "react"
import { Car, Copy, Check, Calculator, Info } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import { MTV_TARIFESI_2026, MTV_YILI, mtvHesapla, degerDilimiEtiketi, type MtvYasDilimi } from "@/lib/mtv"

// Tarife: 58 Seri No.lu MTV Genel Tebliği, Resmî Gazete 31/12/2025 (5. Mükerrer)
// https://www.resmigazete.gov.tr/eskiler/2025/12/20251231M5-23.pdf — tutarlar lib/mtv.ts içinde.

export function MtvCalculator() {
    const [motorId, setMotorId] = useState<string>("1301-1600")
    const [aracYasi, setAracYasi] = useState<MtvYasDilimi>("1-3")
    const [tescil, setTescil] = useState<"yeni" | "eski">("yeni")
    const [satir, setSatir] = useState<string>("")
    const [copied, setCopied] = useState(false)

    const motor = MTV_TARIFESI_2026.find(m => m.id === motorId) ?? MTV_TARIFESI_2026[0]
    // Motor dilimi değişince geçersiz kalan değer dilimi yerine ilk satır kullanılır.
    const gecerliSatir = motor.degerDilimleri.some(d => String(d.satir) === satir)
        ? Number(satir)
        : motor.degerDilimleri[0].satir

    // Sonuç girdilerden doğrudan türetilir (ayrı state gerekmez).
    let result: { yillikVergi: number; birincilTaksit: number; ikinciTaksit: number } | null = null
    try {
        const r = mtvHesapla({
            motorId,
            yas: aracYasi,
            tescil2018veSonrasi: tescil === "yeni",
            satir: gecerliSatir,
        })
        result = { yillikVergi: r.yillik, birincilTaksit: r.ocak, ikinciTaksit: r.temmuz }
    } catch {
        result = null
    }

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(value)
    }

    const copyToClipboard = async () => {
        if (result) {
            await navigator.clipboard.writeText(`MTV ${MTV_YILI}: ${formatCurrency(result.yillikVergi)}`)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-rose-500 to-pink-600 text-white">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl">
                            <Car className="h-7 w-7" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl">MTV Hesaplama {MTV_YILI}</CardTitle>
                            <CardDescription className="text-rose-100">
                                Motorlu Taşıtlar Vergisi hesaplayıcı
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">İlk Tescil Tarihi</Label>
                            <select
                                value={tescil}
                                onChange={(e) => setTescil(e.target.value as "yeni" | "eski")}
                                className="w-full h-12 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800"
                            >
                                <option value="yeni">1 Ocak 2018 ve sonrası</option>
                                <option value="eski">31 Aralık 2017 ve öncesi</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">Motor Hacmi (cm³)</Label>
                            <select
                                value={motorId}
                                onChange={(e) => setMotorId(e.target.value)}
                                className="w-full h-12 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800"
                            >
                                {MTV_TARIFESI_2026.map(m => (
                                    <option key={m.id} value={m.id}>{m.etiket}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">Araç Yaşı (Model Yılına Göre)</Label>
                            <select
                                value={aracYasi}
                                onChange={(e) => setAracYasi(e.target.value as MtvYasDilimi)}
                                className="w-full h-12 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800"
                            >
                                <option value="1-3">1–3 yaş</option>
                                <option value="4-6">4–6 yaş</option>
                                <option value="7-11">7–11 yaş</option>
                                <option value="12-15">12–15 yaş</option>
                                <option value="16+">16 yaş ve üzeri</option>
                            </select>
                        </div>
                        {tescil === "yeni" && (
                            <div className="space-y-2">
                                <Label className="text-sm font-medium">Taşıt Değeri (İlk Tescildeki)</Label>
                                <select
                                    value={String(gecerliSatir)}
                                    onChange={(e) => setSatir(e.target.value)}
                                    className="w-full h-12 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800"
                                >
                                    {motor.degerDilimleri.map(d => (
                                        <option key={d.satir} value={d.satir}>{degerDilimiEtiketi(motor, d.satir)}</option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>

                    <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-900/20 border border-rose-200">
                        <div className="flex items-start gap-3">
                            <Info className="h-5 w-5 text-rose-600 mt-0.5" />
                            <div className="text-sm text-rose-700 dark:text-rose-300">
                                <strong>Ödeme Tarihleri:</strong>
                                <ul className="mt-1 space-y-1">
                                    <li>• 1. Taksit: Ocak ayı sonuna kadar</li>
                                    <li>• 2. Taksit: Temmuz ayı sonuna kadar</li>
                                </ul>
                                {tescil === "yeni" && (
                                    <p className="mt-2">
                                        Taşıt değeri, aracın ilk tescilindeki KDV hariç (ÖTV dahil) bedelidir. Dilim sınırları {MTV_YILI} tarifesine
                                        göredir; daha önce tescil edilen araçta ilk tescil yılındaki satır geçerli kalır.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {result && (
                <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl flex items-center gap-2">
                                <Calculator className="h-6 w-6" />
                                MTV Tutarı
                            </CardTitle>
                            <Button variant="secondary" size="sm" onClick={copyToClipboard} className="bg-white/20 hover:bg-white/30 text-white border-0">
                                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                        <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white">
                            <p className="text-sm text-rose-100 mb-1">{MTV_YILI} Yıllık MTV</p>
                            <p className="text-4xl font-bold">{formatCurrency(result.yillikVergi)}</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="text-center p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20">
                                <p className="text-sm text-blue-600 dark:text-blue-400">1. Taksit (Ocak)</p>
                                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{formatCurrency(result.birincilTaksit)}</p>
                            </div>
                            <div className="text-center p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20">
                                <p className="text-sm text-purple-600 dark:text-purple-400">2. Taksit (Temmuz)</p>
                                <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{formatCurrency(result.ikinciTaksit)}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
