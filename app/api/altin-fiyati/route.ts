import { NextResponse } from "next/server"
import { ONS_GRAM } from "@/lib/altin"

// Günlük has altın fiyatı (XAU/TRY). Veri gelmezse eski ya da uydurma fiyat gösterilmez; kullanıcı kendi yazar.
const KAYNAKLAR = [
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/xau.min.json",
    "https://latest.currency-api.pages.dev/v1/currencies/xau.min.json",
]

export const dynamic = "force-dynamic"

export async function GET() {
    for (const url of KAYNAKLAR) {
        try {
            const r = await fetch(url, { signal: AbortSignal.timeout(5000), next: { revalidate: 3600 } })
            if (!r.ok) continue
            const v = (await r.json()) as { date?: string; xau?: { try?: number } }
            const ons = v.xau?.try
            const yas = v.date ? Date.now() - Date.parse(v.date) : Infinity
            if (ons && ons > 0 && yas < 4 * 86400000) {
                return NextResponse.json({ hasGram: ons / ONS_GRAM, tarih: v.date })
            }
        } catch {
            // sıradaki kaynak
        }
    }
    return NextResponse.json({ hasGram: null, tarih: null }, { status: 503 })
}
