/** Takvim hesapları. Tarihler "YYYY-AA-GG" yazısıdır; saat dilimi sonucu kaydırmasın diye hep UTC'de işlenir. */
const GUN_MS = 86400000

const oku = (s: string): Date | null => {
    const m = /^(\d{4,6})-(\d{2})-(\d{2})$/.exec(s)
    if (!m) return null
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]))
    return d.getUTCDate() === +m[3] ? d : null
}
const yaz = (d: Date) => d.toISOString().slice(0, 10)

/** Kullanıcının bugünü. toISOString tek başına UTC günü verir: Türkiye'de 03.00'e kadar dünü gösterir. */
export function bugun(simdi = new Date()): string {
    const iki = (n: number) => String(n).padStart(2, "0")
    return `${simdi.getFullYear()}-${iki(simdi.getMonth() + 1)}-${iki(simdi.getDate())}`
}

const ayKaydir = (d: Date, ay: number): Date => {
    const ilk = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + ay, 1))
    const sonGun = new Date(Date.UTC(ilk.getUTCFullYear(), ilk.getUTCMonth() + 1, 0)).getUTCDate()
    ilk.setUTCDate(Math.min(d.getUTCDate(), sonGun))
    return ilk
}

/** Yıl ve ay, ardından gün ekler. Hedef ayda o gün yoksa ayın son günü alınır: 31 Ocak + 1 ay = 28 Şubat. */
export function tarihEkle(tarih: string, fark: { yil?: number; ay?: number; gun?: number }): string | null {
    const d = oku(tarih)
    if (!d) return null
    const s = ayKaydir(d, (fark.yil ?? 0) * 12 + (fark.ay ?? 0))
    s.setUTCDate(s.getUTCDate() + (fark.gun ?? 0))
    return Number.isNaN(s.getTime()) ? null : yaz(s)
}

export type TarihFarki = {
    toplamGun: number
    toplamAy: number
    yil: number
    ay: number
    gun: number
    haftaIci: number
}

/** İki tarih arası; sıra önemsizdir, ilk gün sayılmaz. haftaIci [ilk, son) aralığındaki pazartesi–cuma sayısıdır. */
export function tarihFarki(a: string, b: string): TarihFarki | null {
    let x = oku(a)
    let y = oku(b)
    if (!x || !y) return null
    if (x > y) [x, y] = [y, x]
    const toplamGun = Math.round((y.getTime() - x.getTime()) / GUN_MS)
    let toplamAy = (y.getUTCFullYear() - x.getUTCFullYear()) * 12 + y.getUTCMonth() - x.getUTCMonth()
    if (ayKaydir(x, toplamAy) > y) toplamAy--
    const gun = Math.round((y.getTime() - ayKaydir(x, toplamAy).getTime()) / GUN_MS)
    let haftaIci = Math.floor(toplamGun / 7) * 5
    for (let i = 0; i < toplamGun % 7; i++) {
        const g = (x.getUTCDay() + i) % 7
        if (g !== 0 && g !== 6) haftaIci++
    }
    return { toplamGun, toplamAy, yil: Math.floor(toplamAy / 12), ay: toplamAy % 12, gun, haftaIci }
}

/** Saat diliminin verilen andaki UTC farkı, dakika. Yaz saati kendiliğinden hesaba girer. */
export function dilimFarki(dilim: string, an: Date): number {
    const p = Object.fromEntries(
        new Intl.DateTimeFormat("en-US", {
            timeZone: dilim, hourCycle: "h23",
            year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
        }).formatToParts(an).map((x) => [x.type, +x.value]),
    )
    const yerel = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute)
    return Math.round((yerel - Math.floor(an.getTime() / 60000) * 60000) / 60000)
}

/** Kaynak dilimdeki "SS:DD"yi hedef dilime çevirir; gunFarki hedefte ertesi/önceki gün olduğunu söyler. */
export function saatCevir(saat: string, kaynak: string, hedef: string, an: Date): { saat: string; gunFarki: number } | null {
    const m = /^(\d{1,2}):(\d{2})/.exec(saat)
    if (!m) return null
    const t = +m[1] * 60 + +m[2] - dilimFarki(kaynak, an) + dilimFarki(hedef, an)
    const g = ((t % 1440) + 1440) % 1440
    const iki = (n: number) => String(n).padStart(2, "0")
    return { saat: `${iki(Math.floor(g / 60))}:${iki(g % 60)}`, gunFarki: Math.floor(t / 1440) }
}

const CIN_BURCLARI = ["Maymun", "Horoz", "Köpek", "Domuz", "Fare", "Öküz", "Kaplan", "Tavşan", "Ejderha", "Yılan", "At", "Koyun"]

/** Çin burcu. Çin yılı ocak sonu–şubat ortasında başladığı için yalnız doğum yılına bakmak yetmez. */
export function cinBurcu(tarih: string): string | null {
    const d = oku(tarih)
    if (!d) return null
    const p = new Intl.DateTimeFormat("en-u-ca-chinese", { timeZone: "UTC", year: "numeric" }).formatToParts(d)
    const yil = Number(p.find((x) => (x.type as string) === "relatedYear")?.value) || d.getUTCFullYear()
    return CIN_BURCLARI[yil % 12]
}
