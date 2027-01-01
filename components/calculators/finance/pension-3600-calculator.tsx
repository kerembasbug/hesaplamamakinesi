"use client"

import { useState, useCallback, useEffect } from "react"
import { Calendar, Copy, Check, Calculator, Info, ShieldCheck } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { emeklilik3600, type Cinsiyet } from "@/lib/emeklilik-3600"

export function Pension3600Calculator() {
    const [entryDate, setEntryDate] = useState<string>("1995-01-01")
    const [currentDays, setCurrentDays] = useState<string>("3000")
    const [birthDate, setBirthDate] = useState<string>("1975-01-01")
    const [cinsiyet, setCinsiyet] = useState<Cinsiyet>("kadin")
    const [result, setResult] = useState<{
        canRetire: boolean
        kapali: boolean
        remainingDays: number
        minAge: number
        tarih: string
        message: string
    } | null>(null)
    const [copied, setCopied] = useState(false)

    const calculate = useCallback(() => {
        const gun = parseInt(currentDays)
        if (!entryDate || !birthDate || isNaN(gun)) {
            setResult(null)
            return
        }

        const s = emeklilik3600({
            giris: entryDate,
            dogum: birthDate,
            gun,
            cinsiyet,
            bugun: new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" })
        })
        if (!s) {
            setResult({
                canRetire: false, kapali: true, remainingDays: 0, minAge: 0, tarih: "",
                message: "15 yıl ve 3600 günle emeklilik yalnızca 08.09.1999 ve öncesinde sigortalı olanlar içindir."
            })
            return
        }

        const tarih = s.tarih.split("-").reverse().join(".")
        setResult({
            canRetire: s.uygun,
            kapali: false,
            remainingDays: s.kalanGun,
            minAge: s.yas,
            tarih,
            message: s.uygun
                ? `Prim, süre ve yaş (${s.yas}) şartlarını tamamlamış görünüyorsunuz.`
                : s.kalanGun > 0
                    ? `${s.kalanGun} gün daha prim gerekiyor. Yaş şartınız ${s.yas}; en erken tarih ${tarih}.`
                    : `Prim şartı tamam. Yaş şartınız ${s.yas}; en erken tarih ${tarih}.`
        })
    }, [entryDate, currentDays, birthDate, cinsiyet])

    useEffect(() => {
        calculate()
    }, [calculate])

    const copyToClipboard = async () => {
        if (result) {
            await navigator.clipboard.writeText(result.message)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-indigo-700 to-blue-800 text-white">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl">
                            <ShieldCheck className="h-7 w-7" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl">3600 Günle Emeklilik Hesaplama</CardTitle>
                            <CardDescription className="text-indigo-100">
                                Kısmi emeklilik şartlarınızı kontrol edin
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">İlk Sigorta Giriş Tarihi</Label>
                            <Input
                                type="date"
                                value={entryDate}
                                onChange={(e) => setEntryDate(e.target.value)}
                                className="h-11"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-sm font-medium">Toplam Prim Günü</Label>
                            <Input
                                type="text"
                                value={currentDays}
                                onChange={(e) => setCurrentDays(e.target.value.replace(/[^0-9]/g, ""))}
                                placeholder="Örn: 3000"
                                className="h-11"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-sm font-medium">Cinsiyet</Label>
                        <div className="flex gap-2">
                            {([["kadin", "Kadın"], ["erkek", "Erkek"]] as const).map(([k, ad]) => (
                                <Button
                                    key={k}
                                    type="button"
                                    variant={cinsiyet === k ? "default" : "outline"}
                                    aria-pressed={cinsiyet === k}
                                    className="h-11 flex-1"
                                    onClick={() => setCinsiyet(k)}
                                >
                                    {ad}
                                </Button>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-sm font-medium">Doğum Tarihi</Label>
                        <Input
                            type="date"
                            value={birthDate}
                            onChange={(e) => setBirthDate(e.target.value)}
                            className="h-11"
                        />
                    </div>

                    <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 text-sm">
                        <Info className="h-4 w-4 inline mr-2 text-indigo-600" />
                        Yalnızca 8 Eylül 1999 ve öncesinde SSK (4/a) sigortalısı olanlar içindir. Sonuç bilgilendirme amaçlıdır; kesin tarihi SGK verir.
                    </div>
                </CardContent>
            </Card>

            {result && (
                <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <CardHeader className={`${result.canRetire ? "bg-green-600" : "bg-amber-600"} text-white`}>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-xl flex items-center gap-2">
                                <Calculator className="h-6 w-6" />
                                Emeklilik Durumu
                            </CardTitle>
                            <Button variant="secondary" size="sm" onClick={copyToClipboard} className="bg-white/20 hover:bg-white/30 text-white border-0">
                                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                        <div className={`p-6 rounded-2xl border-2 text-center ${result.canRetire ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200 dark:bg-slate-800 dark:border-slate-700"}`}>
                            <p className={`text-xl font-bold mb-2 ${result.canRetire ? "text-green-700" : "text-amber-700 dark:text-amber-400"}`}>
                                {result.canRetire ? "Şartlar Tamam" : result.kapali ? "Bu Yol Kapalı" : result.remainingDays > 0 ? "Prim Eksik" : "Yaş Bekleniyor"}
                            </p>
                            <p className="text-slate-600 dark:text-slate-300">{result.message}</p>
                        </div>

                        {!result.canRetire && !result.kapali && (
                            <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                    <p className="text-xs text-slate-500">Kalan Prim</p>
                                    <p className="text-2xl font-bold text-red-500">{result.remainingDays} Gün</p>
                                </div>
                                <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                    <p className="text-xs text-slate-500">Yaş Şartı</p>
                                    <p className="text-2xl font-bold text-slate-700 dark:text-slate-200">{result.minAge}</p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
