"use client"

import { useState, useCallback, useEffect } from "react"
import { Activity, Copy, Check, Calculator, Info, HeartPulse, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
    QTC_DURUM_METNI,
    QTC_ESIKLER,
    QTC_FORMULLER,
    bazettUyarisi,
    qtcSiniflandir,
    tumFormuller,
    type QtcFormul,
    type QtcGrup,
} from "@/lib/qtc"

export function QtcCalculator() {
    const [qtInterval, setQtInterval] = useState<string>("400")
    const [heartRate, setHeartRate] = useState<string>("60")
    const [formula, setFormula] = useState<QtcFormul>("bazett")
    const [grup, setGrup] = useState<QtcGrup>("erkek")

    const [result, setResult] = useState<{
        qtc: number
        status: string
        color: string
        hepsi: Record<QtcFormul, number>
        uyar: boolean
    } | null>(null)
    const [copied, setCopied] = useState(false)

    const calculate = useCallback(() => {
        const qt = parseFloat(qtInterval.replace(",", "."))
        const hr = parseFloat(heartRate.replace(",", "."))

        if (isNaN(qt) || isNaN(hr) || qt <= 0 || hr <= 0) {
            setResult(null)
            return
        }

        const hepsi = tumFormuller(qt, hr)
        const qtc = Math.round(hepsi[formula])
        const durum = qtcSiniflandir(qtc, grup)
        const color =
            durum === "normal" ? "text-green-600"
                : durum === "sinirda" ? "text-amber-600"
                    : durum === "kisa" ? "text-blue-600"
                        : "text-red-600"

        setResult({
            qtc,
            status: QTC_DURUM_METNI[durum],
            color,
            hepsi,
            uyar: formula === "bazett" && bazettUyarisi(hr),
        })
    }, [qtInterval, heartRate, formula, grup])

    useEffect(() => {
        calculate()
    }, [calculate])

    const formulAdi = QTC_FORMULLER.find((f) => f.id === formula)?.ad ?? formula

    const copyToClipboard = async () => {
        if (result) {
            await navigator.clipboard.writeText(`QTc (${formulAdi}): ${result.qtc} ms - ${QTC_ESIKLER[grup].etiket}: ${result.status}`)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-red-600 to-rose-700 text-white">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl">
                            <HeartPulse className="h-7 w-7" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl">QTc (Düzeltilmiş QT) Hesaplama</CardTitle>
                            <CardDescription className="text-red-100">
                                EKG parametrelerine göre QTc analizi
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">QT Aralığı (ms)</Label>
                            <Input
                                type="text"
                                value={qtInterval}
                                onChange={(e) => setQtInterval(e.target.value.replace(/[^0-9.,]/g, ""))}
                                placeholder="Örn: 400"
                                className="h-11"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">Kalp Hızı (Nabız - BPM)</Label>
                            <Input
                                type="text"
                                value={heartRate}
                                onChange={(e) => setHeartRate(e.target.value.replace(/[^0-9.,]/g, ""))}
                                placeholder="Örn: 60"
                                className="h-11"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-sm font-medium">Kim için?</Label>
                        <div className="grid grid-cols-3 gap-2">
                            {(Object.keys(QTC_ESIKLER) as QtcGrup[]).map((g) => (
                                <Button key={g} variant={grup === g ? "default" : "outline"} onClick={() => setGrup(g)} className="h-auto py-2 whitespace-normal">
                                    {QTC_ESIKLER[g].etiket}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-sm font-medium">Hesaplama Yöntemi</Label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {QTC_FORMULLER.map((f) => (
                                <Button key={f.id} variant={formula === f.id ? "default" : "outline"} onClick={() => setFormula(f.id)}>
                                    {f.ad}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-xs text-red-800 dark:text-red-400 italic">
                        <AlertCircle className="h-4 w-4 inline mr-2" />
                        Tıbbi uyarı: Bu araç tanı aracı değildir. QT ölçümü ve QTc yorumu hekime aittir; sonuç yalnızca yardımcı hesaplamadır.
                    </div>
                </CardContent>
            </Card>

            {result && (
                <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <CardContent className="p-8 text-center space-y-4">
                        <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Düzeltilmiş QT (QTc)</p>
                        <p className="text-7xl font-black">{result.qtc} <span className="text-xl">ms</span></p>
                        <p className={`text-2xl font-bold ${result.color}`}>{result.status}</p>
                        <p className="text-sm text-slate-500">
                            {formulAdi} formülü · {QTC_ESIKLER[grup].etiket} eşikleri
                        </p>
                        {result.uyar && (
                            <p className="text-sm text-amber-700 dark:text-amber-400">
                                <Info className="h-4 w-4 inline mr-1" />
                                Nabız 60–100 dışında: Bazett bu aralıkta sapabilir, Fridericia ve Framingham sonucuna da bakın.
                            </p>
                        )}

                        <div className="table-scroll mx-auto max-w-sm text-left">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr><th className="py-1">Formül</th><th className="py-1 text-right">QTc</th></tr>
                                </thead>
                                <tbody>
                                    {QTC_FORMULLER.map((f) => (
                                        <tr key={f.id} className={f.id === formula ? "font-bold" : ""}>
                                            <td className="py-1">{f.ad}</td>
                                            <td className="py-1 text-right">{Math.round(result.hepsi[f.id])} ms</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex justify-center mt-6">
                            <Button variant="outline" size="sm" onClick={copyToClipboard}>
                                {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                                Sonucu Kopyala
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
