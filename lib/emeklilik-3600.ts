/**
 * 15 yıl + 3600 gün ile yaştan (kısmi) emeklilik.
 * Dayanak: 506 sayılı Kanun geçici madde 81/C (4759 sayılı Kanunla düzenlenen hâli).
 * EYT düzenlemesi (5510 geçici 95) yalnız 81/B bendini kapsar; burada yaş şartı sürer.
 */
export type Cinsiyet = "kadin" | "erkek"

export const SON_GIRIS = "1999-09-08"
export const GEREKLI_GUN = 3600

/** Şartların birlikte tamamlandığı son gün → yaş. */
export const YAS_KADEMELERI = [
    { son: "2002-05-23", kadin: 50, erkek: 55 },
    { son: "2005-05-23", kadin: 52, erkek: 56 },
    { son: "2008-05-23", kadin: 54, erkek: 57 },
    { son: "2011-05-23", kadin: 56, erkek: 58 },
    { son: "2014-05-23", kadin: 58, erkek: 59 },
    { son: "9999-12-31", kadin: 58, erkek: 60 },
] as const

export const yasSarti = (sartTarihi: string, c: Cinsiyet) =>
    YAS_KADEMELERI.find((k) => sartTarihi <= k.son)![c]

const yilEkle = (gun: string, yil: number) => {
    const d = new Date(`${gun}T00:00:00Z`)
    d.setUTCFullYear(d.getUTCFullYear() + yil)
    return d.toISOString().slice(0, 10)
}
const gunEkle = (gun: string, n: number) =>
    new Date(Date.parse(`${gun}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10)
const enSon = (...g: string[]) => g.reduce((a, b) => (a > b ? a : b))

/** Tarihler YYYY-AA-GG. Giriş 08.09.1999'dan sonraysa bu yol kapalıdır → null. */
export function emeklilik3600(g: { giris: string; dogum: string; gun: number; cinsiyet: Cinsiyet; bugun: string }) {
    if (g.giris > SON_GIRIS) return null
    const kalanGun = Math.max(0, GEREKLI_GUN - g.gun)
    const sartTarihi = enSon(
        yilEkle(g.giris, 15),
        yilEkle(g.dogum, g.cinsiyet === "kadin" ? 50 : 55),
        kalanGun > 0 ? gunEkle(g.bugun, kalanGun) : "0000-01-01",
    )
    const yas = yasSarti(sartTarihi, g.cinsiyet)
    const tarih = enSon(sartTarihi, yilEkle(g.dogum, yas))
    return { kalanGun, yas, tarih, uygun: tarih <= g.bugun }
}
