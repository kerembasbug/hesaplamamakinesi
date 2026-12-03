/** Türkçe sayı biçimlendirme yardımcıları (binlik ayracı nokta, ondalık virgül). */

export function trNumber(value: number, maximumFractionDigits = 2): string {
    return value.toLocaleString("tr-TR", { maximumFractionDigits, minimumFractionDigits: 0 })
}

/**
 * Dönüşüm sonucunu okunabilir hassasiyette biçimlendirir.
 * Büyük sayılarda ondalık gereksizdir, 1'in altındaki sonuçlarda ise anlamlı
 * basamakları korumak gerekir (0,0254 gibi).
 */
export function formatResult(value: number): string {
    const abs = Math.abs(value)
    if (abs === 0) return "0"
    if (abs >= 10000) return trNumber(value, 0)
    if (abs >= 100) return trNumber(value, 2)
    if (abs >= 1) return trNumber(value, 4)
    if (abs >= 0.001) return trNumber(value, 6)
    return trNumber(value, 9)
}

/** Meta description gibi yerlerde kullanılan kısa sonuç (en fazla 2 ondalık). */
export function formatShort(value: number): string {
    const abs = Math.abs(value)
    if (abs >= 100) return trNumber(value, 1)
    if (abs >= 1) return trNumber(value, 2)
    return trNumber(value, 4)
}

/**
 * Boy ölçüsü (cm) → feet + inç. İngilizce kaynaklar boyu "5 ft 7 in" biçiminde
 * yazar; ondalık feet (5,58 ft) bu biçimle karıştırılıyor ("5,58" ≠ 5'58").
 *
 * Toplam inç önce en yakın tama yuvarlanır, sonra feet'e bölünür. Böylece
 * 182,5 cm gibi değerler "5 ft 12 in" yerine doğru şekilde "6 ft 0 in" olur.
 */
export function cmToFeetInch(cm: number): { feet: number; inches: number } {
    const totalInches = Math.round(cm / 2.54)
    return { feet: Math.floor(totalInches / 12), inches: totalInches % 12 }
}

/** "5 ft 7 in" */
export function feetInchShort(cm: number): string {
    const { feet, inches } = cmToFeetInch(cm)
    return `${feet} ft ${inches} in`
}

/** "5 feet 7 inç" — Türkçe metin içinde. */
export function feetInchText(cm: number): string {
    const { feet, inches } = cmToFeetInch(cm)
    return `${feet} feet ${inches} inç`
}
