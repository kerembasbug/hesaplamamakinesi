"use client"

import { useState, useEffect } from "react"
import { Clock, ArrowRightLeft } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

import { saatCevir } from "@/lib/tarih"

const timeZones = [
    { id: "Europe/Istanbul", label: "İstanbul (TR)" },
    { id: "Europe/London", label: "Londra (UK)" },
    { id: "Europe/Paris", label: "Paris (FR)" },
    { id: "Europe/Berlin", label: "Berlin (DE)" },
    { id: "Europe/Moscow", label: "Moskova (RU)" },
    { id: "America/New_York", label: "New York (US)" },
    { id: "America/Los_Angeles", label: "Los Angeles (US)" },
    { id: "America/Chicago", label: "Chicago (US)" },
    { id: "Asia/Tokyo", label: "Tokyo (JP)" },
    { id: "Asia/Shanghai", label: "Şanghay (CN)" },
    { id: "Asia/Dubai", label: "Dubai (AE)" },
    { id: "Asia/Singapore", label: "Singapur (SG)" },
    { id: "Australia/Sydney", label: "Sidney (AU)" },
    { id: "Pacific/Auckland", label: "Auckland (NZ)" }
]

export function TimezoneConverter() {
    const [fromZone, setFromZone] = useState("Europe/Istanbul")
    const [toZone, setToZone] = useState("America/New_York")
    const [fromTime, setFromTime] = useState("")
    const [currentTimes, setCurrentTimes] = useState<Record<string, string>>({})

    useEffect(() => {
        const updateCurrentTimes = () => {
            const times: Record<string, string> = {}
            timeZones.forEach(tz => {
                times[tz.id] = new Date().toLocaleTimeString('tr-TR', {
                    timeZone: tz.id,
                    hour: '2-digit',
                    minute: '2-digit'
                })
            })
            setCurrentTimes(times)
        }

        updateCurrentTimes()
        const interval = setInterval(updateCurrentTimes, 1000)
        return () => clearInterval(interval)
    }, [])

    // Bugünün kuralları geçerlidir: Avrupa ve Amerika'da yaz saati başlayınca fark kendiliğinden değişir.
    const cevrilen = fromTime ? saatCevir(fromTime, fromZone, toZone, new Date()) : null
    const toTime = cevrilen ? cevrilen.saat + (cevrilen.gunFarki > 0 ? " (ertesi gün)" : cevrilen.gunFarki < 0 ? " (önceki gün)" : "") : ""

    const swapZones = () => {
        setFromZone(toZone)
        setToZone(fromZone)
    }

    return (
        <div className="w-full max-w-2xl mx-auto space-y-6">
            <Card className="shadow-lg border-slate-200 dark:border-slate-800">
                <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-t-lg">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-lg"><Clock className="h-6 w-6" /></div>
                        <div>
                            <CardTitle className="text-xl">Zaman Dilimi Çevirici</CardTitle>
                            <CardDescription className="text-amber-100">Farklı zaman dilimleri arasında çeviri yapın</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label>Kaynak Zaman Dilimi</Label>
                            <select
                                value={fromZone}
                                onChange={(e) => setFromZone(e.target.value)}
                                className="w-full h-12 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700"
                            >
                                {timeZones.map((tz) => (
                                    <option key={tz.id} value={tz.id}>
                                        {tz.label} ({currentTimes[tz.id] || '--:--'})
                                    </option>
                                ))}
                            </select>
                            <input
                                type="time"
                                value={fromTime}
                                onChange={(e) => setFromTime(e.target.value)}
                                className="w-full h-12 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700"
                            />
                        </div>

                        <div className="flex items-center justify-center sm:hidden">
                            <Button variant="outline" size="icon" onClick={swapZones}>
                                <ArrowRightLeft className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="space-y-2 relative">
                            <div className="hidden sm:block absolute -left-6 top-1/2 -translate-y-1/2">
                                <Button variant="outline" size="icon" onClick={swapZones} className="rounded-full">
                                    <ArrowRightLeft className="h-4 w-4" />
                                </Button>
                            </div>
                            <Label>Hedef Zaman Dilimi</Label>
                            <select
                                value={toZone}
                                onChange={(e) => setToZone(e.target.value)}
                                className="w-full h-12 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700"
                            >
                                {timeZones.map((tz) => (
                                    <option key={tz.id} value={tz.id}>
                                        {tz.label} ({currentTimes[tz.id] || '--:--'})
                                    </option>
                                ))}
                            </select>
                            <div className="h-12 px-3 flex items-center rounded-md border border-slate-300 bg-slate-50 dark:bg-slate-800 dark:border-slate-700 font-mono text-lg">
                                {toTime || '--:--'}
                            </div>
                        </div>
                    </div>

                    {toTime && (
                        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg text-center">
                            <p className="text-lg font-semibold text-amber-800 dark:text-amber-200">
                                {timeZones.find(tz => tz.id === fromZone)?.label} {fromTime} = {timeZones.find(tz => tz.id === toZone)?.label} {toTime}
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
