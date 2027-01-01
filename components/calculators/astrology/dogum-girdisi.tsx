"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ILLER } from "@/lib/iller"

export type Dogum = { tarih: string; saat: string; il: string }
export const BOS_DOGUM: Dogum = { tarih: "", saat: "", il: "İstanbul" }
/** Burç sırası (0 = Koç) → ad */
export const BURC_ADLARI = ["Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak", "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"]
const SIRALI = ILLER.map(([ad]) => ad).sort((a, b) => a.localeCompare(b, "tr"))

export function ilKonumu(il: string): [number, number] {
    const k = ILLER.find(([ad]) => ad === il)
    return k ? [k[1], k[2]] : [41.01, 28.98]
}

/** Doğum tarihi, saati ve ili. saatZorunlu false ise saat boş bırakılabilir. */
export function DogumGirdisi({ deger, degistir, saatZorunlu, ilGoster = true }: {
    deger: Dogum
    degistir: (d: Dogum) => void
    saatZorunlu: boolean
    ilGoster?: boolean
}) {
    return (
        <div className={`grid gap-4 ${ilGoster ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            <div className="space-y-2">
                <Label htmlFor="dogumTarihi">Doğum Tarihi</Label>
                <Input id="dogumTarihi" type="date" min="1930-01-01" max="2034-12-31" value={deger.tarih} className="h-11"
                    onChange={(e) => degistir({ ...deger, tarih: e.target.value })} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="dogumSaati">Doğum Saati{saatZorunlu ? "" : " (opsiyonel)"}</Label>
                <Input id="dogumSaati" type="time" value={deger.saat} className="h-11"
                    onChange={(e) => degistir({ ...deger, saat: e.target.value })} />
            </div>
            {ilGoster && (
                <div className="space-y-2">
                    <Label htmlFor="dogumIli">Doğduğunuz İl</Label>
                    <select id="dogumIli" value={deger.il} onChange={(e) => degistir({ ...deger, il: e.target.value })}
                        className="w-full h-11 px-3 rounded-md border border-slate-300 bg-white dark:bg-slate-800 dark:border-slate-700">
                        {SIRALI.map((ad) => <option key={ad} value={ad}>{ad}</option>)}
                    </select>
                </div>
            )}
        </div>
    )
}
