"use client"

import { useState } from "react"
import { Receipt, Copy, Check, Calculator, Car } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { AracSecimi, VARSAYILAN_ARAC } from "@/components/calculators/tax/arac-secimi"
import { otvHesapla, type Arac } from "@/lib/otv"
import { sayiOku } from "@/lib/sayi"

export function OtvCalculator() {
    const [basePrice, setBasePrice] = useState<string>("")
    const [arac, setArac] = useState<Arac>(VARSAYILAN_ARAC)
    const [copied, setCopied] = useState<string | null>(null)

    const price = sayiOku(basePrice)
    const result = price > 0 ? otvHesapla(price, arac) : null

    const formatCurrency = (value: number): string => {
        return new Intl.NumberFormat("tr-TR", {
            style: "currency",
            currency: "TRY",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value)
    }

    const copyToClipboard = async (value: string, type: string) => {
        try {
            await navigator.clipboard.writeText(value)
            setCopied(type)
            setTimeout(() => setCopied(null), 2000)
        } catch (err) {
            console.error("Kopyalama başarısız:", err)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="shadow-lg border-slate-200 dark:border-slate-800">
                <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-t-lg">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-lg">
                            <Car className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-xl">ÖTV Hesaplama</CardTitle>
                            <CardDescription className="text-orange-100">
                                Araç ÖTV ve toplam satış fiyatını hesaplayın
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="basePrice" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            Araç Matrah Fiyatı (ÖTV-KDV Hariç) (₺)
                        </Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₺</span>
                            <Input
                                id="basePrice"
                                type="text"
                                inputMode="decimal"
                                placeholder="500.000"
                                value={basePrice}
                                onChange={(e) => setBasePrice(e.target.value.replace(/[^0-9.,]/g, ""))}
                                className="pl-8 h-12 text-lg border-slate-300 focus:border-orange-500"
                            />
                        </div>
                    </div>

                    <AracSecimi arac={arac} onDegis={setArac} />
                </CardContent>
            </Card>

            {result && (
                <Card className="shadow-lg border-slate-200 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Calculator className="h-5 w-5 text-orange-500" />
                            Hesaplama Sonucu
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-slate-600 dark:text-slate-400">Matrah (Vergisiz) Fiyat</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(result.matrah)}</span>
                            </div>
                            <Separator className="my-2" />
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between text-orange-600">
                                    <span>{result.asgariUygulandi ? "ÖTV (asgari tutar)" : `ÖTV (%${result.oran})`}</span>
                                    <span>+{formatCurrency(result.otv)}</span>
                                </div>
                                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                    <span>ÖTV Dahil Fiyat</span>
                                    <span>{formatCurrency(result.otvDahil)}</span>
                                </div>
                                <div className="flex justify-between text-blue-600">
                                    <span>KDV (%20)</span>
                                    <span>+{formatCurrency(result.kdv)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white">
                            <div>
                                <p className="text-sm text-orange-100">Toplam Satış Fiyatı</p>
                                <p className="text-3xl font-bold">{formatCurrency(result.toplam)}</p>
                            </div>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => copyToClipboard(result.toplam.toFixed(0), "total")}
                                className="bg-white/20 hover:bg-white/30 text-white border-0"
                            >
                                {copied === "total" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>

                        <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-sm">
                            <p className="text-orange-700 dark:text-orange-300">
                                <strong>Vergi Yükü:</strong> Toplam fiyatın %{((result.otv + result.kdv) / result.toplam * 100).toFixed(1)}&apos;i vergidir.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
