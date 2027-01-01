/**
 * Parasetamol (çocuk): 10–15 mg/kg/doz, 6 saatte bir; bir defada en çok 500 mg, günde en çok
 * 60 mg/kg ve 2 g; doz arası en az 4 saat, günde en çok 4 doz; 4 kg altında hekimsiz verilmez.
 * Kaynak: TİTCK onaylı KÜB, parasetamol 120 mg/5 ml pediatrik süspansiyon (Tylol), 4.2 ve KT.
 */
export const PARASETAMOL = { altMgKg: 10, ustMgKg: 15, tekDozMaks: 500, gunlukMgKg: 60, gunlukMaks: 2000, enAzKg: 4 }

export function parasetamolDozu(kg: number, mgPerMl: number) {
    if (!(kg >= PARASETAMOL.enAzKg) || !(mgPerMl > 0)) return null
    const mg = (k: number) => Math.min(kg * k, PARASETAMOL.tekDozMaks)
    // ml aşağı yuvarlanır: gösterilen miktar üst sınırı hiçbir zaman geçmez.
    const ml = (m: number) => Math.floor((m / mgPerMl) * 10 + 1e-9) / 10
    const [alt, ust] = [mg(PARASETAMOL.altMgKg), mg(PARASETAMOL.ustMgKg)]
    return {
        altMg: Math.round(alt), ustMg: Math.round(ust), altMl: ml(alt), ustMl: ml(ust),
        gunlukMg: Math.round(Math.min(kg * PARASETAMOL.gunlukMgKg, PARASETAMOL.gunlukMaks)),
        sinirli: kg * PARASETAMOL.ustMgKg > PARASETAMOL.tekDozMaks,
    }
}

/** Widmark tahmini, promil (g/L). */
export function promilTahmini(ml: number, alkolOrani: number, kg: number, erkek: boolean, saat: number): number {
    const gram = ml * alkolOrani * 0.789
    return Math.max(0, gram / (kg * (erkek ? 0.68 : 0.55)) - saat * 0.15)
}

/** Karayolları Trafik Yönetmeliği md. 97: hususi otomobil 0,50; diğer araçlar 0,20 promil. */
export function promilDurumu(promil: number): "sifir" | "sinirlarin-altinda" | "yalniz-hususi-alti" | "ustunde" {
    if (promil > 0.5) return "ustunde"
    if (promil > 0.2) return "yalniz-hususi-alti"
    return promil > 0 ? "sinirlarin-altinda" : "sifir"
}

/** DSÖ (2008 uzman toplantısı): bel/kalça erkekte ≥0,90, kadında ≥0,85 ise risk belirgin artar. */
export function belKalcaRiskli(oran: number, erkek: boolean): boolean {
    return oran >= (erkek ? 0.9 : 0.85)
}

/** Brzycki. 12 tekrarın üzerinde tahmin güvenilmez, 37 tekrarda formül tanımsızdır. */
export const BRZYCKI_MAKS_TEKRAR = 12
export function birTekrarMaks(kg: number, tekrar: number): number | null {
    if (!(kg > 0) || !(tekrar >= 1) || tekrar > BRZYCKI_MAKS_TEKRAR) return null
    return kg / (1.0278 - 0.0278 * tekrar)
}
