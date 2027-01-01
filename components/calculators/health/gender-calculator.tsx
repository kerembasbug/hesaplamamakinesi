"use client"

import { useState, useCallback, useEffect } from "react"
import { Baby, Heart, Calendar } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

import { cinTakvimiTahmini } from "@/lib/cin-takvimi"

const months = Array.from({ length: 12 }, (_, i) => `${i + 1}. ay`)

export function GenderCalculator() {
    const [anneYasi, setAnneYasi] = useState<string>("28")
    const [gebelikAyi, setGebelikAyi] = useState<string>("6")
    const [result, setResult] = useState<{ cinsiyet: "erkek" | "kiz"; guvenilirlik: number } | null>(null)

    const calculate = useCallback(() => {
        const yas = parseInt(anneYasi)
        const ay = parseInt(gebelikAyi)

        const cinsiyet = cinTakvimiTahmini(yas, ay)
        setResult(cinsiyet && { cinsiyet, guvenilirlik: 50 })
    }, [anneYasi, gebelikAyi])

    useEffect(() => {
        calculate()
    }, [calculate])

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-pink-500 to-rose-500 text-white">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl">
                            <Baby className="h-7 w-7" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl">Cinsiyet Hesaplama</CardTitle>
                            <CardDescription className="text-pink-100">
                                Çin Takvimi ile bebek cinsiyeti tahmini
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label className="text-sm font-medium flex items-center gap-2">
                                <Heart className="h-4 w-4 text-pink-500" />
                                Annenin Ay Yaşı (Gebe Kalma Anında)
                            </Label>
                            <select
                                value={anneYasi}
                                onChange={(e) => setAnneYasi(e.target.value)}
                                className="w-full h-12 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800"
                            >
                                {Array.from({ length: 28 }, (_, i) => i + 18).map(yas => (
                                    <option key={yas} value={yas}>{yas} yaş</option>
                                ))}
                            </select>
                            <p className="text-xs text-slate-500">Çin takvimine göre yaşınıza 1 yıl ekleyin</p>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-sm font-medium flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-pink-500" />
                                Gebe Kalma Ayı (Ay Takvimi)
                            </Label>
                            <select
                                value={gebelikAyi}
                                onChange={(e) => setGebelikAyi(e.target.value)}
                                className="w-full h-12 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800"
                            >
                                {months.map((ay, i) => (
                                    <option key={i} value={i + 1}>{ay}</option>
                                ))}
                            </select>
                            <p className="text-xs text-slate-500">Çin takviminin 1. ayı ocak sonu ile şubat ortası arasında başlar</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {result && (
                <Card className={`shadow-xl border-2 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 ${result.cinsiyet === "erkek" ? "border-blue-300" : "border-pink-300"}`}>
                    <CardContent className="p-8">
                        <div className={`text-center p-8 rounded-3xl ${result.cinsiyet === "erkek" ? "bg-gradient-to-br from-blue-400 to-blue-600" : "bg-gradient-to-br from-pink-400 to-rose-500"} text-white`}>
                            <div className="text-6xl mb-4">{result.cinsiyet === "erkek" ? "👶🏻💙" : "👶🏻💗"}</div>
                            <p className="text-xl text-white/80 mb-2">Çin Takvimi Tahmini</p>
                            <p className="text-5xl font-bold mb-2">
                                {result.cinsiyet === "erkek" ? "ERKEK" : "KIZ"}
                            </p>
                            <p className="text-white/70 text-sm mt-4">
                                ⚠️ Bu hesaplama bilimsel değildir, eğlence amaçlıdır.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
