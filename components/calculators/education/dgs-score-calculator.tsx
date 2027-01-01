"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { dgsNet, dgsTahmin } from "@/lib/sinav"

export function DgsScoreCalculator() {
    const [turkceCorrect, setTurkceCorrect] = useState<string>("")
    const [turkceWrong, setTurkceWrong] = useState<string>("")
    const [matCorrect, setMatCorrect] = useState<string>("")
    const [matWrong, setMatWrong] = useState<string>("")
    const [gpa, setGpa] = useState<string>("")
    const [error, setError] = useState<string>("")
    const [result, setResult] = useState<{
        turkceNet: number
        matNet: number
        totalNet: number
        puan: ReturnType<typeof dgsTahmin>
    } | null>(null)

    const calculate = () => {
        const tc = parseInt(turkceCorrect) || 0
        const tw = parseInt(turkceWrong) || 0
        const mc = parseInt(matCorrect) || 0
        const mw = parseInt(matWrong) || 0

        if ([tc, tw, mc, mw].some((n) => n < 0) || tc + tw > 50 || mc + mw > 50) {
            setError("Bir testteki doğru ve yanlış toplamı 50'yi geçemez.")
            setResult(null)
            return
        }
        setError("")

        const turkceNet = dgsNet(tc, tw)
        const matNet = dgsNet(mc, mw)
        const not = parseFloat(gpa.replace(",", "."))

        setResult({
            turkceNet,
            matNet,
            totalNet: turkceNet + matNet,
            puan: dgsTahmin(matNet, turkceNet, Number.isFinite(not) ? not : 50)
        })
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>DGS Puan Hesaplama</CardTitle>
                    <CardDescription>
                        Dikey Geçiş Sınavı netlerinize göre tahmini puanınızı hesaplayın
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-4">
                        <div className="p-4 bg-indigo-50 dark:bg-indigo-950 rounded-lg">
                            <h3 className="font-semibold mb-3 text-indigo-800 dark:text-indigo-200">Sözel Test (50 Soru)</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="turkceCorrect">Doğru</Label>
                                    <Input
                                        id="turkceCorrect"
                                        type="number"
                                        min="0"
                                        max="50"
                                        placeholder="40"
                                        value={turkceCorrect}
                                        onChange={(e) => setTurkceCorrect(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="turkceWrong">Yanlış</Label>
                                    <Input
                                        id="turkceWrong"
                                        type="number"
                                        min="0"
                                        max="50"
                                        placeholder="5"
                                        value={turkceWrong}
                                        onChange={(e) => setTurkceWrong(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-emerald-50 dark:bg-emerald-950 rounded-lg">
                            <h3 className="font-semibold mb-3 text-emerald-800 dark:text-emerald-200">Sayısal Test (50 Soru)</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="matCorrect">Doğru</Label>
                                    <Input
                                        id="matCorrect"
                                        type="number"
                                        min="0"
                                        max="50"
                                        placeholder="35"
                                        value={matCorrect}
                                        onChange={(e) => setMatCorrect(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="matWrong">Yanlış</Label>
                                    <Input
                                        id="matWrong"
                                        type="number"
                                        min="0"
                                        max="50"
                                        placeholder="10"
                                        value={matWrong}
                                        onChange={(e) => setMatWrong(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="dgsGpa">Ön lisans not ortalaması (100&apos;lük)</Label>
                        <Input
                            id="dgsGpa"
                            type="text"
                            inputMode="decimal"
                            placeholder="75"
                            value={gpa}
                            onChange={(e) => setGpa(e.target.value.replace(/[^0-9.,]/g, ""))}
                        />
                        <p className="text-xs text-slate-500 dark:text-slate-400">Boş bırakırsanız en düşük değer olan 50 sayılır.</p>
                    </div>

                    {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}

                    <Button onClick={calculate} className="w-full">
                        Puan Hesapla
                    </Button>
                </CardContent>
            </Card>

            {result && (
                <Card className="border-purple-200 bg-purple-50 dark:border-purple-900 dark:bg-purple-950">
                    <CardHeader>
                        <CardTitle className="text-purple-800 dark:text-purple-200">
                            DGS Puan Sonuçları
                        </CardTitle>
                        <CardDescription>
                            Tahmini puan hesaplaması - Kesin sonuçlar ÖSYM tarafından açıklanır
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-3 mb-4">
                            <div className="rounded-lg bg-white dark:bg-slate-800 p-4 text-center">
                                <p className="text-sm text-slate-500 dark:text-slate-400">Sözel Net</p>
                                <p className="text-2xl font-bold text-indigo-600">{result.turkceNet.toFixed(2)}</p>
                            </div>
                            <div className="rounded-lg bg-white dark:bg-slate-800 p-4 text-center">
                                <p className="text-sm text-slate-500 dark:text-slate-400">Sayısal Net</p>
                                <p className="text-2xl font-bold text-emerald-600">{result.matNet.toFixed(2)}</p>
                            </div>
                            <div className="rounded-lg bg-white dark:bg-slate-800 p-4 text-center">
                                <p className="text-sm text-slate-500 dark:text-slate-400">Toplam Net</p>
                                <p className="text-2xl font-bold text-purple-600">{result.totalNet.toFixed(2)}</p>
                            </div>
                        </div>

                        {!result.puan && (
                            <p className="text-sm text-purple-800 dark:text-purple-200">
                                DGS puanının hesaplanması için her iki testten de en az 1 net gerekir.
                            </p>
                        )}
                        {result.puan && (<>
                        <h4 className="font-semibold mb-3 text-purple-800 dark:text-purple-200">Tahmini Puanlar</h4>
                        <div className="grid gap-3">
                            <div className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                                <span className="font-medium">Sayısal Puan (SAY)</span>
                                <span className="text-xl font-bold text-blue-600">{result.puan.sayisal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                                <span className="font-medium">Sözel Puan (SÖZ)</span>
                                <span className="text-xl font-bold text-orange-600">{result.puan.sozel.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                                <span className="font-medium">Eşit Ağırlık Puan (EA)</span>
                                <span className="text-xl font-bold text-green-600">{result.puan.esitAgirlik.toFixed(2)}</span>
                            </div>
                        </div>
                        <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                            Not ortalamanızın katkısı: {result.puan.obpKatkisi.toFixed(2)} puan. Önceki yıl DGS ile
                            yerleştiyseniz bu katkı dörtte bir azalır.
                        </p>
                        </>)}
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
