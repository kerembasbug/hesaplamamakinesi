"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DogumGirdisi, BOS_DOGUM, ilKonumu, type Dogum } from "./dogum-girdisi"
import { dogumHaritasi } from "@/lib/gokyuzu"

type ZodiacSign = {
    name: string
    symbol: string
    element: string
    ruling: string
    traits: string[]
}

const zodiacSigns: ZodiacSign[] = [
    { name: "Koç", symbol: "♈", element: "Ateş", ruling: "Mars", traits: ["Enerjik", "Cesur", "Girişken", "Rekabetçi"] },
    { name: "Boğa", symbol: "♉", element: "Toprak", ruling: "Venüs", traits: ["Kararlı", "Sadık", "Sabırlı", "Güvenilir"] },
    { name: "İkizler", symbol: "♊", element: "Hava", ruling: "Merkür", traits: ["Meraklı", "Sosyal", "Çok yönlü", "Zeki"] },
    { name: "Yengeç", symbol: "♋", element: "Su", ruling: "Ay", traits: ["Duygusal", "Koruyucu", "Sezgisel", "Şefkatli"] },
    { name: "Aslan", symbol: "♌", element: "Ateş", ruling: "Güneş", traits: ["Lider", "Yaratıcı", "Cömert", "Karizmatik"] },
    { name: "Başak", symbol: "♍", element: "Toprak", ruling: "Merkür", traits: ["Analitik", "Pratik", "Titiz", "Yardımsever"] },
    { name: "Terazi", symbol: "♎", element: "Hava", ruling: "Venüs", traits: ["Diplomatik", "Zarif", "Adil", "Uyumlu"] },
    { name: "Akrep", symbol: "♏", element: "Su", ruling: "Plüton", traits: ["Tutkulu", "Kararlı", "Gizemli", "Sezgisel"] },
    { name: "Yay", symbol: "♐", element: "Ateş", ruling: "Jüpiter", traits: ["Maceracı", "İyimser", "Özgür", "Felsefi"] },
    { name: "Oğlak", symbol: "♑", element: "Toprak", ruling: "Satürn", traits: ["Disiplinli", "Sorumlu", "Hırslı", "Geleneksel"] },
    { name: "Kova", symbol: "♒", element: "Hava", ruling: "Uranüs", traits: ["Yenilikçi", "Bağımsız", "İnsancıl", "Orijinal"] },
    { name: "Balık", symbol: "♓", element: "Su", ruling: "Neptün", traits: ["Hayalperest", "Empatik", "Sanatsal", "Mistik"] },
]

export function RisingSignCalculator() {
    const [dogum, setDogum] = useState<Dogum>(BOS_DOGUM)
    const [result, setResult] = useState<{
        sunSign: ZodiacSign
        risingSign: ZodiacSign
        derece: number
        sinirda: ZodiacSign | null
    } | null>(null)

    const calculate = () => {
        const harita = dogum.saat ? dogumHaritasi(dogum.tarih, dogum.saat, ...ilKonumu(dogum.il)) : null
        if (!harita?.yukselen) {
            setResult(null)
            return
        }
        const { burc, derece, sinirda } = harita.yukselen
        setResult({
            sunSign: zodiacSigns[harita.gunes],
            risingSign: zodiacSigns[burc],
            derece,
            sinirda: sinirda === null ? null : zodiacSigns[sinirda],
        })
    }

    const getElementColor = (element: string) => {
        switch (element) {
            case "Ateş": return "from-red-500 to-orange-500"
            case "Toprak": return "from-amber-600 to-yellow-600"
            case "Hava": return "from-sky-500 to-cyan-500"
            case "Su": return "from-blue-600 to-indigo-600"
            default: return "from-purple-500 to-pink-500"
        }
    }

    const getElementBg = (element: string) => {
        switch (element) {
            case "Ateş": return "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800"
            case "Toprak": return "bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800"
            case "Hava": return "bg-sky-50 dark:bg-sky-950 border-sky-200 dark:border-sky-800"
            case "Su": return "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800"
            default: return ""
        }
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <span className="text-2xl">⬆️</span>
                        Yükselen Burç Hesaplama
                    </CardTitle>
                    <CardDescription>
                        Doğum tarihi, saati ve ilinizi girerek yükselen burcunuzu öğrenin
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <DogumGirdisi deger={dogum} degistir={setDogum} saatZorunlu />

                    <div className="p-3 bg-amber-50 dark:bg-amber-950 rounded-lg text-sm text-amber-800 dark:text-amber-200">
                        <strong>💡 İpucu:</strong> Yükselen burcunuz için doğum saatinizin bilinmesi zorunludur.
                        Doğum saatinizi nüfus müdürlüğünden veya hastane kayıtlarından öğrenebilirsiniz.
                    </div>

                    <Button onClick={calculate} disabled={!dogum.tarih || !dogum.saat} className="w-full" size="lg">
                        Yükselen Burcumu Hesapla
                    </Button>
                </CardContent>
            </Card>

            {result && (
                <div className="space-y-6">
                    {/* Yükselen Burç Sonucu */}
                    <Card className={`border-2 ${getElementBg(result.risingSign.element)}`}>
                        <CardHeader className="text-center pb-2">
                            <p className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                Yükselen Burcunuz
                            </p>
                            <div className="text-6xl my-2">{result.risingSign.symbol}</div>
                            <CardTitle className={`text-4xl bg-gradient-to-r ${getElementColor(result.risingSign.element)} bg-clip-text text-transparent`}>
                                {result.risingSign.name}
                            </CardTitle>
                            <CardDescription className="text-lg">
                                {result.risingSign.element} elementi • Yönetici: {result.risingSign.ruling} • {result.derece}°
                            </CardDescription>
                            {result.sinirda && (
                                <p className="text-sm text-amber-700 dark:text-amber-300">
                                    Sınıra çok yakın: doğum saatiniz 10 dakika oynarsa yükseleniniz {result.sinirda.name} çıkabilir.
                                </p>
                            )}
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap justify-center gap-2 mt-2">
                                {result.risingSign.traits.map((trait, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-white dark:bg-slate-800 rounded-full text-sm font-medium"
                                    >
                                        {trait}
                                    </span>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Güneş Burcu Karşılaştırma */}
                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader className="text-center pb-2">
                                <p className="text-sm text-slate-500">☀️ Güneş Burcu</p>
                                <div className="text-4xl my-1">{result.sunSign.symbol}</div>
                                <CardTitle className="text-2xl">{result.sunSign.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="text-center text-sm text-slate-600 dark:text-slate-400">
                                Temel kimliğiniz, egonuz ve yaşam enerjinizi temsil eder.
                            </CardContent>
                        </Card>

                        <Card className="border-2 border-indigo-200 dark:border-indigo-800">
                            <CardHeader className="text-center pb-2">
                                <p className="text-sm text-indigo-600 dark:text-indigo-400">⬆️ Yükselen Burç</p>
                                <div className="text-4xl my-1">{result.risingSign.symbol}</div>
                                <CardTitle className="text-2xl text-indigo-700 dark:text-indigo-300">
                                    {result.risingSign.name}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-center text-sm text-slate-600 dark:text-slate-400">
                                Dış görünüşünüz, ilk izleniminiz ve başkalarının sizi nasıl gördüğünü temsil eder.
                            </CardContent>
                        </Card>
                    </div>

                    {/* Yükselen Burç Yorumu */}
                    <Card>
                        <CardHeader>
                            <CardTitle>🔮 {result.risingSign.name} Yükseleni Yorumu</CardTitle>
                        </CardHeader>
                        <CardContent className="prose prose-slate dark:prose-invert max-w-none">
                            <p>
                                <strong>{result.risingSign.name}</strong> yükselenine sahip olmanız, insanların sizinle
                                ilk tanıştıklarında {result.risingSign.traits[0].toLowerCase()} ve {result.risingSign.traits[1].toLowerCase()} bir
                                kişilik algıladığı anlamına gelir.
                            </p>
                            <p>
                                {result.risingSign.element} elementi olarak, {result.risingSign.element === "Ateş"
                                    ? "enerjik ve dinamik bir hava yayarsınız"
                                    : result.risingSign.element === "Toprak"
                                        ? "güvenilir ve sağlam bir izlenim bırakırsınız"
                                        : result.risingSign.element === "Hava"
                                            ? "sosyal ve iletişime açık görünürsünüz"
                                            : "duygusal derinlik ve sezgisellik yansıtırsınız"}.
                            </p>
                            <p>
                                Yönetici gezegeniniz <strong>{result.risingSign.ruling}</strong> olduğu için, bu gezegenin
                                doğum haritanızdaki konumu da fiziksel görünüşünüzü ve dışa yansıttığınız enerjiyi etkiler.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    )
}
