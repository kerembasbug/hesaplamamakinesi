"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ALTIN_TURLERI, hamDeger, hasGram, type AltinTuru } from "@/lib/altin"
import { sayiOku } from "@/lib/sayi"

const tl = (v: number) => v.toLocaleString("tr-TR", { style: "currency", currency: "TRY" })
const sayi = (v: number, basamak: number) => v.toLocaleString("tr-TR", { maximumFractionDigits: basamak })

export function GoldCalculator() {
    const [tur, setTur] = useState<AltinTuru>("gram")
    const [yon, setYon] = useState<"altindan" | "tlden">("altindan")
    const [miktar, setMiktar] = useState("1")
    // Kullanıcı yazmadıysa boş: o zaman günün has altın fiyatından hesaplanan değer kullanılır.
    const [elleFiyat, setElleFiyat] = useState("")
    const [gunluk, setGunluk] = useState<{ hasGram: number; tarih: string } | null>(null)

    useEffect(() => {
        fetch("/api/altin-fiyati")
            .then((r) => (r.ok ? r.json() : null))
            .then((v) => v?.hasGram && setGunluk(v))
            .catch(() => {})
    }, [])

    const birim = elleFiyat ? sayiOku(elleFiyat) : gunluk ? hamDeger(tur, gunluk.hasGram) : NaN
    const m = sayiOku(miktar)
    const hazir = birim > 0 && m > 0
    const adet = yon === "altindan" ? m : m / birim

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Altın Hesaplama</CardTitle>
                    <CardDescription>Gram, çeyrek, yarım ve tam altını TL&apos;ye, TL&apos;yi altına çevirin</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="direction">Hesaplama Yönü</Label>
                            <Select value={yon} onValueChange={(v) => setYon(v as typeof yon)}>
                                <SelectTrigger id="direction"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="altindan">Altın → TL</SelectItem>
                                    <SelectItem value="tlden">TL → Altın</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="goldType">Altın Türü</Label>
                            <Select value={tur} onValueChange={(v) => { setTur(v as AltinTuru); setElleFiyat("") }}>
                                <SelectTrigger id="goldType"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {(Object.keys(ALTIN_TURLERI) as AltinTuru[]).map((k) => (
                                        <SelectItem key={k} value={k}>{ALTIN_TURLERI[k].ad}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="amount">{yon === "altindan" ? (tur === "gram" ? "Gram" : "Adet") : "TL Tutarı"}</Label>
                            <Input id="amount" type="text" inputMode="decimal" value={miktar}
                                onChange={(e) => setMiktar(e.target.value.replace(/[^0-9.,]/g, ""))} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="unitPrice">{tur === "gram" ? "1 Gram" : "1 Adet"} Fiyatı (₺)</Label>
                            <Input id="unitPrice" type="text" inputMode="decimal" value={elleFiyat}
                                placeholder={gunluk ? sayi(hamDeger(tur, gunluk.hasGram), 2) : "Kuyumcudaki fiyatı yazın"}
                                onChange={(e) => setElleFiyat(e.target.value.replace(/[^0-9.,]/g, ""))} />
                        </div>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        {gunluk
                            ? `Boş bırakırsanız ${gunluk.tarih.split("-").reverse().join(".")} tarihli uluslararası altın fiyatından hesaplanan ham değer kullanılır. İşçilik ve kuyumcu farkı dahil değildir; kesin sonuç için kuyumcunuzdaki fiyatı yazın.`
                            : "Kuyumcunuzda ya da bankanızda gördüğünüz güncel fiyatı yazın."}
                    </p>
                </CardContent>
            </Card>

            {hazir && (
                <Card className="border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950">
                    <CardHeader>
                        <CardTitle className="text-amber-800 dark:text-amber-200">Hesaplama Sonucu</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-lg bg-white dark:bg-slate-800 p-4">
                            <p className="text-sm text-slate-500 dark:text-slate-400">{yon === "altindan" ? "TL Karşılığı" : "Alınabilecek Altın"}</p>
                            <p className="text-2xl font-bold text-amber-600">
                                {yon === "altindan" ? tl(adet * birim) : `${sayi(adet, 3)} ${tur === "gram" ? "gram" : "adet"}`}
                            </p>
                        </div>
                        <div className="rounded-lg bg-white dark:bg-slate-800 p-4">
                            <p className="text-sm text-slate-500 dark:text-slate-400">İçindeki Has (Saf) Altın</p>
                            <p className="text-2xl font-bold text-amber-600">{sayi(adet * hasGram(tur), 3)} gram</p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
