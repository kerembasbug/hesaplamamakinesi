/**
 * Kıdem ve ihbar tazminatı — saf hesap (bileşen ve test ortak kullanır).
 *
 * Kıdem (1475 s. Kanun md. 14): en az 1 yıl çalışma şartı; her yıl için 30
 * günlük giydirilmiş brüt ücret, tavanla sınırlı. Gelir vergisinden istisna
 * (GVK md. 25/7); yalnız damga vergisi kesilir.
 * İhbar (4857 s. Kanun md. 17): tavan yok; gelir vergisi ve damga vergisi
 * kesilir. Gelir vergisi yıl içindeki toplam kazanca bağlı olduğundan net
 * tutar hesaplanmaz, brüt gösterilir.
 */
export type TazminatSonucu = {
    kidemHakki: boolean
    kidemBrut: number
    kidemDamga: number
    kidemNet: number
    tavanUygulandi: boolean
    ihbarGun: number
    ihbarBrut: number
}

const kurus = (n: number) => Math.round(n * 100) / 100

export function ihbarGunu(toplamAy: number): number {
    if (toplamAy < 6) return 14
    if (toplamAy < 18) return 28
    if (toplamAy < 36) return 42
    return 56
}

export function tazminatHesapla(brutUcret: number, yil: number, ay: number, tavan: number, damgaOrani: number): TazminatSonucu {
    const toplamAy = yil * 12 + ay
    const kidemHakki = toplamAy >= 12
    const kidemBrut = kidemHakki ? kurus((Math.min(brutUcret, tavan) / 12) * toplamAy) : 0
    const kidemDamga = kurus(kidemBrut * damgaOrani)
    const ihbarGun = ihbarGunu(toplamAy)
    return {
        kidemHakki,
        kidemBrut,
        kidemDamga,
        kidemNet: kurus(kidemBrut - kidemDamga),
        tavanUygulandi: kidemHakki && brutUcret > tavan,
        ihbarGun,
        ihbarBrut: kurus((brutUcret / 30) * ihbarGun),
    }
}
