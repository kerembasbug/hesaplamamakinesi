"use client"

import { useState } from "react"
import { Car, Copy, Check, Calculator, Info } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { AracSecimi, VARSAYILAN_ARAC } from "@/components/calculators/tax/arac-secimi"
import { ENGELLI_OTV_LIMITI, engelliHesapla, type Arac } from "@/lib/otv"
import { sayiOku } from "@/lib/sayi"

export function DisabledVehicleCalculator() {
    const [aracFiyati, setAracFiyati] = useState<string>("")
    const [arac, setArac] = useState<Arac>(VARSAYILAN_ARAC)
    const [copied, setCopied] = useState(false)

    const fiyat = sayiOku(aracFiyati)
    const result = fiyat > 0 ? engelliHesapla(fiyat, arac) : null

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(value)
    }

    const copyToClipboard = async () => {
        if (result) {
            await navigator.clipboard.writeText(`Tasarruf: ${formatCurrency(result.tasarruf)}`)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl">
                            <Car className="h-7 w-7" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl">Engelli Araç İndirimi Hesaplama</CardTitle>
                            <CardDescription className="text-purple-100">
                                ÖTV istisnasıyla ödeyeceğiniz fiyatı hesaplayın
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="grid gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="aracFiyati" className="text-sm font-medium">Aracın vergisiz fiyatı (ÖTV ve KDV hariç) (₺)</Label>
                            <Input
                                id="aracFiyati"
                                type="text"
                                inputMode="decimal"
                                placeholder="1.000.000"
                                value={aracFiyati}
                                onChange={(e) => setAracFiyati(e.target.value.replace(/[^0-9.,]/g, ""))}
                                className="h-12 text-lg"
                            />
                        </div>
                        <AracSecimi arac={arac} onDegis={setArac} />
                    </div>

                    <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200">
                        <div className="flex items-start gap-3">
                            <Info className="h-5 w-5 text-purple-600 mt-0.5" />
                            <div className="text-sm text-purple-700 dark:text-purple-300">
                                <strong>Kısaca şartlar (2027):</strong>
                                <ul className="mt-1 space-y-1">
                                    <li>• Vergiler dahil fiyat en fazla {formatCurrency(ENGELLI_OTV_LIMITI)}</li>
                                    <li>• Aracın yerli katkı oranı en az %40</li>
                                    <li>• Yalnız ÖTV alınmaz, KDV ödenir</li>
                                    <li>• 10 yılda bir kez kullanılabilir</li>
                                </ul>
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
                                Hesaplama Sonuçları
                            </CardTitle>
                            <Button variant="secondary" size="sm" onClick={copyToClipboard} className="bg-white/20 hover:bg-white/30 text-white border-0">
                                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                        {!result.limitIcinde && (
                            <p role="status" className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-sm text-red-700 dark:text-red-300">
                                Bu aracın vergiler dahil fiyatı {formatCurrency(result.normal.toplam)}. 2027 sınırı
                                olan {formatCurrency(ENGELLI_OTV_LIMITI)} aşıldığı için ÖTV istisnası uygulanmaz.
                            </p>
                        )}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20">
                                <p className="text-sm text-red-600 dark:text-red-400">Normal Fiyat (ÖTV+KDV Dahil)</p>
                                <p className="text-2xl font-bold text-red-700 dark:text-red-300">{formatCurrency(result.normal.toplam)}</p>
                                <p className="text-xs text-red-500 mt-1">ÖTV: {formatCurrency(result.normal.otv)} | KDV: {formatCurrency(result.normal.kdv)}</p>
                            </div>
                            {result.limitIcinde && (
                            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20">
                                <p className="text-sm text-green-600 dark:text-green-400">ÖTV istisnasıyla ödenecek</p>
                                <p className="text-2xl font-bold text-green-700 dark:text-green-300">{formatCurrency(result.odenecek)}</p>
                                <p className="text-xs text-green-500 mt-1">KDV dahil, ÖTV yok</p>
                            </div>
                            )}
                        </div>

                        {result.limitIcinde && (
                        <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
                            <p className="text-sm text-purple-100 mb-1">Toplam Tasarrufunuz</p>
                            <p className="text-4xl font-bold">{formatCurrency(result.tasarruf)}</p>
                        </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
