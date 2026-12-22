"use client"

import { useState, useEffect, useCallback } from "react"
import { CreditCard, Copy, Check, Calculator } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { oranOku, sayiOku } from "@/lib/sayi"
import { krediHesapla, type KrediSonucu, type KrediTuru } from "@/lib/kredi"

export function LoanCalculator() {
    const [principal, setPrincipal] = useState<string>("")
    const [rate, setRate] = useState<string>("")
    const [type, setType] = useState<KrediTuru>("ihtiyac")
    const [term, setTerm] = useState<string>("")
    const [result, setResult] = useState<KrediSonucu | null>(null)
    const [copied, setCopied] = useState<string | null>(null)
    const [showSchedule, setShowSchedule] = useState(false)

    const calculateLoan = useCallback(() => {
        const p = sayiOku(principal)
        const monthlyRate = oranOku(rate)
        const months = parseInt(term)

        if (isNaN(p) || isNaN(monthlyRate) || isNaN(months) || p <= 0 || monthlyRate < 0 || months <= 0 || months > 600) {
            setResult(null)
            return
        }

        setResult(krediHesapla(p, monthlyRate, months, type))
    }, [principal, rate, term, type])

    useEffect(() => {
        calculateLoan()
    }, [calculateLoan])

    const formatCurrency = (value: number): string => {
        return new Intl.NumberFormat("tr-TR", {
            style: "currency",
            currency: "TRY",
            minimumFractionDigits: 2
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
                <CardHeader className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-t-lg">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-lg">
                            <CreditCard className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-xl">Kredi Hesaplama</CardTitle>
                            <CardDescription className="text-indigo-100">
                                Aylık taksit ve toplam geri ödeme tutarını hesaplayın
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="grid grid-cols-2 gap-2" role="group" aria-label="Kredi türü">
                        <Button variant={type === "ihtiyac" ? "default" : "outline"} aria-pressed={type === "ihtiyac"} onClick={() => setType("ihtiyac")} className={`h-12 ${type === "ihtiyac" ? "bg-indigo-600 hover:bg-indigo-700 text-white" : ""}`}>
                            İhtiyaç / Taşıt
                        </Button>
                        <Button variant={type === "konut" ? "default" : "outline"} aria-pressed={type === "konut"} onClick={() => setType("konut")} className={`h-12 ${type === "konut" ? "bg-indigo-600 hover:bg-indigo-700 text-white" : ""}`}>
                            Konut
                        </Button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="space-y-2">
                            <Label htmlFor="principal" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Kredi Tutarı (₺)
                            </Label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₺</span>
                                <Input
                                    id="principal"
                                    type="text"
                                    inputMode="decimal"
                                    placeholder="100.000"
                                    value={principal}
                                    onChange={(e) => setPrincipal(e.target.value.replace(/[^0-9.,]/g, ""))}
                                    className="pl-8 h-12 border-slate-300 focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="rate" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Aylık Faiz (%)
                            </Label>
                            <div className="relative">
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span>
                                <Input
                                    id="rate"
                                    type="text"
                                    inputMode="decimal"
                                    placeholder="3,49"
                                    value={rate}
                                    onChange={(e) => setRate(e.target.value.replace(/[^0-9.,]/g, ""))}
                                    className="pr-8 h-12 border-slate-300 focus:border-indigo-500"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="term" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Vade (Ay)
                            </Label>
                            <Input
                                id="term"
                                type="number"
                                placeholder="36"
                                value={term}
                                onChange={(e) => setTerm(e.target.value)}
                                className="h-12 border-slate-300 focus:border-indigo-500"
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {result && (
                <Card className="shadow-lg border-slate-200 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Calculator className="h-5 w-5 text-indigo-500" />
                            Hesaplama Sonucu
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-indigo-500 to-indigo-600 text-white">
                            <div>
                                <p className="text-sm text-indigo-100">Aylık Taksit</p>
                                <p className="text-3xl font-bold">{formatCurrency(result.taksit)}</p>
                            </div>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => copyToClipboard(result.taksit.toFixed(2), "monthly")}
                                className="bg-white/20 hover:bg-white/30 text-white border-0"
                            >
                                {copied === "monthly" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                <div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Toplam Geri Ödeme</p>
                                    <p className="text-xl font-bold text-slate-900 dark:text-white">
                                        {formatCurrency(result.toplamOdeme)}
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => copyToClipboard(result.toplamOdeme.toFixed(2), "total")}
                                >
                                    {copied === "total" ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                                </Button>
                            </div>

                            <div className="flex items-center justify-between p-4 rounded-lg bg-red-50 dark:bg-red-900/20">
                                <div>
                                    <p className="text-sm text-red-600 dark:text-red-400">Toplam Faiz</p>
                                    <p className="text-xl font-bold text-red-700 dark:text-red-300">
                                        {formatCurrency(result.toplamFaiz)}
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => copyToClipboard(result.toplamFaiz.toFixed(2), "interest")}
                                    className="text-red-600 hover:bg-red-100"
                                >
                                    {copied === "interest" ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                                </Button>
                            </div>
                        </div>

                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            {type === "ihtiyac"
                                ? `Taksite, faiz üzerinden alınan KKDF (%15) ve BSMV (%15) dahildir. Toplam vergi: ${formatCurrency(result.toplamVergi)}`
                                : "Konut kredisinde KKDF alınmaz. Üzerinize kayıtlı başka konut varsa banka BSMV ekleyebilir; bu tutar hesaba dahil değildir."}
                        </p>

                        <Separator />

                        <div>
                            <Button
                                variant="outline"
                                onClick={() => setShowSchedule(!showSchedule)}
                                className="w-full"
                            >
                                {showSchedule ? "Ödeme Planını Gizle" : "Ödeme Planını Göster (İlk 12 Ay)"}
                            </Button>

                            {showSchedule && (
                                <div className="mt-4 overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-slate-200 dark:border-slate-700">
                                                <th className="py-2 px-3 text-left font-medium text-slate-600 dark:text-slate-400">Ay</th>
                                                <th className="py-2 px-3 text-right font-medium text-slate-600 dark:text-slate-400">Taksit</th>
                                                <th className="py-2 px-3 text-right font-medium text-slate-600 dark:text-slate-400">Anapara</th>
                                                <th className="py-2 px-3 text-right font-medium text-slate-600 dark:text-slate-400">{type === "ihtiyac" ? "Faiz + vergi" : "Faiz"}</th>
                                                <th className="py-2 px-3 text-right font-medium text-slate-600 dark:text-slate-400">Kalan</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {result.plan.slice(0, 12).map((row) => (
                                                <tr key={row.ay} className="border-b border-slate-100 dark:border-slate-800">
                                                    <td className="py-2 px-3 text-slate-900 dark:text-white">{row.ay}</td>
                                                    <td className="py-2 px-3 text-right text-slate-900 dark:text-white">{formatCurrency(row.taksit)}</td>
                                                    <td className="py-2 px-3 text-right text-green-600">{formatCurrency(row.anapara)}</td>
                                                    <td className="py-2 px-3 text-right text-red-600">{formatCurrency(row.faiz + row.vergi)}</td>
                                                    <td className="py-2 px-3 text-right text-slate-600 dark:text-slate-400">{formatCurrency(row.kalan)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
