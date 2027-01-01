"use client"

import { useState } from "react"
import { Sun, Copy, Check, Calculator, Sparkles, Moon, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DogumGirdisi, BOS_DOGUM, BURC_ADLARI, type Dogum } from "./dogum-girdisi"
import { dogumHaritasi } from "@/lib/gokyuzu"
import { Button } from "@/components/ui/button"

export function AstrologyCalculator() {
    const [dogum, setDogum] = useState<Dogum>({ ...BOS_DOGUM, tarih: "1995-01-01", saat: "12:00" })
    const [result, setResult] = useState<{
        sunSign: string
        junoSign: string
        lilithSign: string
        summary: string
    } | null>(null)
    const [copied, setCopied] = useState(false)

    const calculate = () => {
        // Güneş, Juno ve Lilith doğum yerine bağlı değildir; il sorulmaz.
        const harita = dogumHaritasi(dogum.tarih, dogum.saat, 39, 35)
        if (!harita || harita.juno === null) {
            setResult(null)
            return
        }
        const [sunSign, junoSign, lilithSign] = [harita.gunes, harita.juno, harita.lilith].map((b) => BURC_ADLARI[b])
        setResult({
            sunSign,
            junoSign,
            lilithSign,
            summary: `Güneş burcunuz ${sunSign}, Juno burcunuz ${junoSign}, Lilith burcunuz ${lilithSign}.`,
        })
    }

    const copyToClipboard = async () => {
        if (result) {
            await navigator.clipboard.writeText(`Astroloji Analizi: Güneş: ${result.sunSign}, Juno: ${result.junoSign}, Lilith: ${result.lilithSign}`)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="shadow-xl border-slate-200 dark:border-slate-800 overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-purple-700 to-indigo-900 text-white">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white/20 rounded-xl">
                            <Sparkles className="h-7 w-7" />
                        </div>
                        <div>
                            <CardTitle className="text-2xl">Güneş, Juno ve Lilith Burcu Hesaplama</CardTitle>
                            <CardDescription className="text-purple-100">
                                Doğum haritanızdaki kritik noktaları öğrenin
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <DogumGirdisi deger={dogum} degistir={setDogum} saatZorunlu={false} ilGoster={false} />
                    <Button onClick={calculate} className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg transition-transform active:scale-95">
                        Haritayı Çıkar
                    </Button>
                </CardContent>
            </Card>

            {result && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Card className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-800 border-amber-200">
                            <CardContent className="p-4 text-center">
                                <Sun className="h-8 w-8 mx-auto text-amber-600 mb-2" />
                                <p className="text-xs text-slate-500 font-bold uppercase">Güneş Burcu</p>
                                <p className="text-2xl font-black text-amber-700 dark:text-amber-400">{result.sunSign}</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-800 border-indigo-200">
                            <CardContent className="p-4 text-center">
                                <Star className="h-8 w-8 mx-auto text-indigo-600 mb-2" />
                                <p className="text-xs text-slate-500 font-bold uppercase">Juno Burcu</p>
                                <p className="text-2xl font-black text-indigo-700 dark:text-indigo-400">{result.junoSign}</p>
                            </CardContent>
                        </Card>
                        <Card className="bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 border-slate-300">
                            <CardContent className="p-4 text-center">
                                <Moon className="h-8 w-8 mx-auto text-slate-700 dark:text-slate-300 mb-2" />
                                <p className="text-xs text-slate-500 font-bold uppercase">Lilith Burcu</p>
                                <p className="text-2xl font-black text-slate-800 dark:text-slate-200">{result.lilithSign}</p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="overflow-hidden border-purple-200">
                        <CardHeader className="bg-purple-600 text-white py-3">
                            <div className="flex justify-between items-center">
                                <CardTitle className="text-sm font-bold uppercase">Özet Yorum</CardTitle>
                                <Button variant="ghost" size="sm" onClick={copyToClipboard} className="text-white hover:bg-white/10 h-8 px-2">
                                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <p className="text-slate-700 dark:text-slate-300 italic leading-relaxed">
                                {result.summary} Juno aşkta sadakati ve evlilik tarzınızı temsil ederken, Lilith içsel gücünüzü ve bastırılmış arzularınızı temsil eder.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    )
}
