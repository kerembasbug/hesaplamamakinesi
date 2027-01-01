"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DogumGirdisi, BOS_DOGUM, ilKonumu, type Dogum } from "./dogum-girdisi"
import { dogumHaritasi } from "@/lib/gokyuzu"
import { Button } from "@/components/ui/button"

type ZodiacSign = {
    name: string
    symbol: string
    element: string
    dates: string
}

const zodiacSigns: ZodiacSign[] = [
    { name: "Koç", symbol: "♈", element: "Ateş", dates: "21 Mart - 19 Nisan" },
    { name: "Boğa", symbol: "♉", element: "Toprak", dates: "20 Nisan - 20 Mayıs" },
    { name: "İkizler", symbol: "♊", element: "Hava", dates: "21 Mayıs - 20 Haziran" },
    { name: "Yengeç", symbol: "♋", element: "Su", dates: "21 Haziran - 22 Temmuz" },
    { name: "Aslan", symbol: "♌", element: "Ateş", dates: "23 Temmuz - 22 Ağustos" },
    { name: "Başak", symbol: "♍", element: "Toprak", dates: "23 Ağustos - 22 Eylül" },
    { name: "Terazi", symbol: "♎", element: "Hava", dates: "23 Eylül - 22 Ekim" },
    { name: "Akrep", symbol: "♏", element: "Su", dates: "23 Ekim - 21 Kasım" },
    { name: "Yay", symbol: "♐", element: "Ateş", dates: "22 Kasım - 21 Aralık" },
    { name: "Oğlak", symbol: "♑", element: "Toprak", dates: "22 Aralık - 19 Ocak" },
    { name: "Kova", symbol: "♒", element: "Hava", dates: "20 Ocak - 18 Şubat" },
    { name: "Balık", symbol: "♓", element: "Su", dates: "19 Şubat - 20 Mart" },
]

export function BirthChartCalculator() {
    const [dogum, setDogum] = useState<Dogum>(BOS_DOGUM)
    const [result, setResult] = useState<{
        sunSign: ZodiacSign
        moonSigns: ZodiacSign[]
        ascendant: ZodiacSign | null
        mercurySign: ZodiacSign
        venusSign: ZodiacSign
    } | null>(null)

    const calculate = () => {
        const harita = dogumHaritasi(dogum.tarih, dogum.saat, ...ilKonumu(dogum.il))
        if (!harita) {
            setResult(null)
            return
        }
        setResult({
            sunSign: zodiacSigns[harita.gunes],
            moonSigns: harita.ay.map((b) => zodiacSigns[b]),
            ascendant: harita.yukselen && zodiacSigns[harita.yukselen.burc],
            mercurySign: zodiacSigns[harita.merkur],
            venusSign: zodiacSigns[harita.venus],
        })
    }

    const getElementColor = (element: string) => {
        switch (element) {
            case "Ateş": return "text-red-600 bg-red-50 dark:bg-red-950"
            case "Toprak": return "text-amber-700 bg-amber-50 dark:bg-amber-950"
            case "Hava": return "text-sky-600 bg-sky-50 dark:bg-sky-950"
            case "Su": return "text-blue-600 bg-blue-50 dark:bg-blue-950"
            default: return ""
        }
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Doğum Haritası Hesaplama</CardTitle>
                    <CardDescription>
                        Güneş, Ay, yükselen burç ve gezegen yerleşimlerinizi öğrenin
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <DogumGirdisi deger={dogum} degistir={setDogum} saatZorunlu={false} />

                    <Button onClick={calculate} disabled={!dogum.tarih} className="w-full">
                        Haritayı Hesapla
                    </Button>
                </CardContent>
            </Card>

            {result && (
                <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950 dark:to-indigo-950">
                    <CardHeader>
                        <CardTitle className="text-purple-800 dark:text-purple-200">
                            🌟 Doğum Haritanız
                        </CardTitle>
                        <CardDescription>
                            Temel gezegen yerleşimleriniz
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            <div className={`rounded-lg p-4 ${getElementColor(result.sunSign.element)}`}>
                                <div className="text-3xl mb-2">{result.sunSign.symbol}</div>
                                <p className="text-sm opacity-80">☀️ Güneş Burcu</p>
                                <p className="text-xl font-bold">{result.sunSign.name}</p>
                                <p className="text-xs mt-1">{result.sunSign.element} elementi</p>
                            </div>

                            <div className={`rounded-lg p-4 ${getElementColor(result.moonSigns[0].element)}`}>
                                <div className="text-3xl mb-2">{result.moonSigns[0].symbol}</div>
                                <p className="text-sm opacity-80">🌙 Ay Burcu</p>
                                <p className="text-xl font-bold">{result.moonSigns.map((b) => b.name).join(" ya da ")}</p>
                                <p className="text-xs mt-1">{result.moonSigns.length > 1 ? "O gün burç değiştirmiş; saat girin" : `${result.moonSigns[0].element} elementi`}</p>
                            </div>

                            {result.ascendant && (
                                <div className={`rounded-lg p-4 ${getElementColor(result.ascendant.element)}`}>
                                    <div className="text-3xl mb-2">{result.ascendant.symbol}</div>
                                    <p className="text-sm opacity-80">⬆️ Yükselen Burç</p>
                                    <p className="text-xl font-bold">{result.ascendant.name}</p>
                                    <p className="text-xs mt-1">{result.ascendant.element} elementi</p>
                                </div>
                            )}

                            <div className={`rounded-lg p-4 ${getElementColor(result.mercurySign.element)}`}>
                                <div className="text-3xl mb-2">{result.mercurySign.symbol}</div>
                                <p className="text-sm opacity-80">☿ Merkür</p>
                                <p className="text-xl font-bold">{result.mercurySign.name}</p>
                                <p className="text-xs mt-1">İletişim & Düşünce</p>
                            </div>

                            <div className={`rounded-lg p-4 ${getElementColor(result.venusSign.element)}`}>
                                <div className="text-3xl mb-2">{result.venusSign.symbol}</div>
                                <p className="text-sm opacity-80">♀ Venüs</p>
                                <p className="text-xl font-bold">{result.venusSign.name}</p>
                                <p className="text-xs mt-1">Aşk & Güzellik</p>
                            </div>
                        </div>

                        <div className="mt-6 p-4 bg-white/50 dark:bg-slate-800/50 rounded-lg">
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                <strong>Not:</strong> Yerleşimler tropikal zodyaka göre, doğum anındaki gök konumlarından
                                hesaplanır. Yükselen burç için doğum saati gerekir; saat girmezseniz gösterilmez.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
