/**
 * Bilimsel hesap makinesinin ifade çözücüsü. eval kullanmaz; işlem önceliği:
 * parantez ve fonksiyon → ! ve % → üs (sağdan sola) → eksi işareti → çarpma/bölme → toplama/çıkarma.
 * Yazılmamış çarpma (2π, 3(4)) desteklenir, açık kalan parantez kendiliğinden kapanır.
 * Geçersiz ifadede ya da tanımsız sonuçta (1÷0, √-1) hata fırlatır.
 */
const FONKSIYONLAR = ["asin", "acos", "atan", "sin", "cos", "tan", "log", "ln", "√"] as const
type Fonksiyon = (typeof FONKSIYONLAR)[number]

export function ifadeCoz(ifade: string, radyan: boolean): number {
    const s = ifade.replace(/\s/g, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")
    if (!s) throw new Error("boş ifade")
    let i = 0
    const gecti = (c: string) => (s[i] === c ? (i++, true) : false)

    const toplam = (): number => {
        let v = carpim()
        for (;;) {
            if (gecti("+")) v += carpim()
            else if (gecti("-")) v -= carpim()
            else return v
        }
    }
    const carpim = (): number => {
        let v = isaretli()
        for (;;) {
            if (gecti("*")) v *= isaretli()
            else if (gecti("/")) v /= isaretli()
            else if (i < s.length && !"+-)^!%".includes(s[i])) v *= us()
            else return v
        }
    }
    const isaretli = (): number => (gecti("-") ? -isaretli() : gecti("+") ? isaretli() : us())
    const us = (): number => {
        const taban = sonek()
        return gecti("^") ? Math.pow(taban, isaretli()) : taban
    }
    const sonek = (): number => {
        let v = temel()
        for (;;) {
            if (gecti("!")) v = faktoriyel(v)
            else if (gecti("%")) v /= 100
            else return v
        }
    }
    const temel = (): number => {
        if (gecti("(")) {
            const v = toplam()
            if (!gecti(")") && i < s.length) throw new Error("parantez")
            return v
        }
        const f = FONKSIYONLAR.find((ad) => s.startsWith(ad, i))
        if (f) {
            i += f.length
            return uygula(f, s[i] === "(" ? temel() : us(), radyan)
        }
        if (gecti("π")) return Math.PI
        const sayi = /^(\d+\.?\d*|\.\d+)(E[+-]?\d+)?/.exec(s.slice(i))
        if (sayi) {
            i += sayi[0].length
            return parseFloat(sayi[0])
        }
        if (gecti("e")) return Math.E
        throw new Error("beklenmeyen karakter")
    }

    const sonuc = toplam()
    if (i < s.length || !Number.isFinite(sonuc)) throw new Error("geçersiz ifade")
    return sonuc
}

function faktoriyel(n: number): number {
    if (n < 0 || !Number.isInteger(n) || n > 170) throw new Error("faktöriyel")
    let v = 1
    for (let k = 2; k <= n; k++) v *= k
    return v
}

function uygula(f: Fonksiyon, x: number, radyan: boolean): number {
    const aci = radyan ? x : (x * Math.PI) / 180
    const geri = (r: number) => (radyan ? r : (r * 180) / Math.PI)
    switch (f) {
        case "sin": return Math.sin(aci)
        case "cos": return Math.cos(aci)
        case "tan":
            if (Math.abs(Math.cos(aci)) < 1e-15) throw new Error("tanımsız")
            return Math.tan(aci)
        case "asin": return geri(Math.asin(x))
        case "acos": return geri(Math.acos(x))
        case "atan": return geri(Math.atan(x))
        case "ln": return Math.log(x)
        case "log": return Math.log10(x)
        case "√": return Math.sqrt(x)
    }
}

/** Ekrana yazılacak biçim: 12 anlamlı basamak; sin 180° gibi yuvarlama artıkları sıfıra iner. */
export function sonucBicimle(v: number): string {
    if (Math.abs(v) < 1e-14) return "0"
    return parseFloat(v.toPrecision(12)).toString().replace("e+", "E").replace("e-", "E-")
}
