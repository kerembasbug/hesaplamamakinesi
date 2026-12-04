"use client"

import { useMemo, useState } from "react"
import { Calculator, Home, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
    KIRA_TUFE_VERISI,
    SONRAKI_BULTEN,
    ayAdi,
    tarihAdi,
    oranYaz,
    sonKayit,
    kiraArtisHesapla,
} from "@/lib/kira-artis"

/** Oran: "31,13" ya da "31.13" — binlik ayırıcı beklenmez. */
const oranSayi = (s: string) => parseFloat(s.replace(",", "."))

/**
 * Tutar: "20.000", "20000", "20.000,50" ya da "20000.5".
 * Virgül varsa noktalar binliktir; yoksa yalnızca üç haneli gruplar binlik sayılır.
 */
const tutarSayi = (s: string) => {
    if (s.includes(",")) return parseFloat(s.replace(/\./g, "").replace(",", "."))
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) return parseFloat(s.replace(/\./g, ""))
    return parseFloat(s)
}

const tl = (n: number) =>
    new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", minimumFractionDigits: 2 }).format(n)

/**
 * Kira artış hesaplayıcı. Oran alanı serbesttir: başlangıçta TÜİK'in son
 * açıkladığı on iki aylık ortalama gelir (lib/kira-artis.ts), kullanıcı
 * sözleşmesindeki ya da yeni açıklanan oranı elle yazabilir. Bileşende
 * sabit rakam yoktur.
 */
export function RentIncreaseCalculator() {
    const son = sonKayit()
    const [kira, setKira] = useState("")
    const [oran, setOran] = useState(oranYaz(son.oran))
    const [seciliAy, setSeciliAy] = useState<string | null>(son.yenilemeAyi)

    const sonuc = useMemo(() => {
        const k = tutarSayi(kira)
        const o = oranSayi(oran)
        if (!Number.isFinite(k) || !Number.isFinite(o) || k <= 0 || o < 0) return null
        return kiraArtisHesapla(k, o)
    }, [kira, oran])

    const yasalSinir = KIRA_TUFE_VERISI.find((k) => k.yenilemeAyi === seciliAy)
    const sinirUstu = yasalSinir !== undefined && oranSayi(oran) > yasalSinir.oran

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="shadow-lg border-slate-200 dark:border-slate-800">
                <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-t-lg">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-lg">
                            <Home className="h-6 w-6" />
                        </div>
                        <div>
                            <CardTitle className="text-xl">Kira Artış Hesaplama</CardTitle>
                            <CardDescription className="text-emerald-100">
                                TÜFE on iki aylık ortalamaya göre yeni kira
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="space-y-2">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Kira yenileme ayı</p>
                        <div className="flex flex-wrap gap-2">
                            {KIRA_TUFE_VERISI.map((k) => (
                                <Button
                                    key={k.yenilemeAyi}
                                    type="button"
                                    size="sm"
                                    variant={seciliAy === k.yenilemeAyi ? "default" : "outline"}
                                    aria-pressed={seciliAy === k.yenilemeAyi}
                                    className="min-h-11"
                                    onClick={() => {
                                        setSeciliAy(k.yenilemeAyi)
                                        setOran(oranYaz(k.oran))
                                    }}
                                >
                                    {ayAdi(k.yenilemeAyi)}
                                </Button>
                            ))}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            Sonraki ayın oranı TÜİK tarafından {tarihAdi(SONRAKI_BULTEN)} tarihinde açıklanacak.
                            Açıklandığında oranı aşağıdaki alana kendiniz de yazabilirsiniz.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="mevcut-kira" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Mevcut aylık kira (₺)
                            </Label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">₺</span>
                                <Input
                                    id="mevcut-kira"
                                    type="text"
                                    inputMode="decimal"
                                    placeholder="20.000"
                                    value={kira}
                                    onChange={(e) => setKira(e.target.value.replace(/[^0-9.,]/g, ""))}
                                    className="pl-8 h-12 border-slate-300 focus:border-emerald-500"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="artis-orani" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Artış oranı (%)
                            </Label>
                            <div className="relative">
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span>
                                <Input
                                    id="artis-orani"
                                    type="text"
                                    inputMode="decimal"
                                    value={oran}
                                    onChange={(e) => {
                                        setOran(e.target.value.replace(/[^0-9.,]/g, ""))
                                    }}
                                    className="pr-8 h-12 border-slate-300 focus:border-emerald-500"
                                />
                            </div>
                            {yasalSinir && (
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {ayAdi(yasalSinir.yenilemeAyi)} için üst sınır: %{oranYaz(yasalSinir.oran)} (TÜİK,{" "}
                                    {ayAdi(yasalSinir.veriAyi)} verisi)
                                </p>
                            )}
                        </div>
                    </div>

                    {sinirUstu && yasalSinir && (
                        <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                            Yazdığınız oran, {ayAdi(yasalSinir.yenilemeAyi)} yenilemeleri için yasal üst sınır olan %
                            {oranYaz(yasalSinir.oran)} değerinin üzerinde. Konut ve çatılı işyeri kiralarında sınırı
                            aşan kısım geçerli değildir.
                        </p>
                    )}
                </CardContent>
            </Card>

            {sonuc && (
                <Card className="shadow-lg border-slate-200 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Calculator className="h-5 w-5 text-emerald-600" />
                            Hesaplama Sonucu
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-3 p-4 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
                            <TrendingUp className="h-8 w-8" />
                            <div>
                                <p className="text-sm text-emerald-100">Yeni aylık kira (en fazla)</p>
                                <p className="text-3xl font-bold">{tl(sonuc.yeniKira)}</p>
                            </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                <p className="text-sm text-slate-500 dark:text-slate-400">Aylık artış</p>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{tl(sonuc.artis)}</p>
                            </div>
                            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                                <p className="text-sm text-slate-500 dark:text-slate-400">12 aylık toplam fark</p>
                                <p className="text-2xl font-bold text-slate-900 dark:text-white">{tl(sonuc.yillikFark)}</p>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            Sonuç, girdiğiniz oranla hesaplanan üst sınırdır; taraflar daha düşük bir artışta
                            anlaşabilir. Hukuki görüş değildir.
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
