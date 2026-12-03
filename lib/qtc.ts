/**
 * QTc (düzeltilmiş QT) hesapları — saf fonksiyonlar, birim testi tests/qtc.test.mjs.
 *
 * Birimler: QT milisaniye (ms), kalp hızı atım/dk, RR saniye (RR = 60 ÷ nabız).
 * Formüller (kaynak: LITFL "QT Interval" ECG Library; Waddell-Smith, Gow, Skinner,
 * "How to measure a QT interval", Med J Aust 2017;207(3):107-110):
 *   Bazett      QTc = QT ÷ √RR
 *   Fridericia  QTc = QT ÷ ∛RR
 *   Framingham  QTc = QT + 154 × (1 − RR)       (Sagie 1992; saniyede 0,154)
 *   Hodges      QTc = QT + 1,75 × (nabız − 60)
 * Bazett ve Fridericia'da QT ms, RR saniye girildiğinde sonuç doğrudan ms çıkar.
 *
 * Eşikler (MJA 2017, Box 5): erkek <430 normal, 430–450 sınırda, >450 uzun;
 * kadın <450 / 450–470 / >470; çocuk <440 / 440–460 / >460. 500 ms üstü ayrı uyarı.
 * Kısa QT: LITFL "<350 ms anormal kısa".
 */

export type QtcFormul = "bazett" | "fridericia" | "framingham" | "hodges"
export type QtcGrup = "erkek" | "kadin" | "cocuk"
export type QtcDurum = "kisa" | "normal" | "sinirda" | "uzun" | "cok-uzun"

export const QTC_FORMULLER: { id: QtcFormul; ad: string; denklem: string }[] = [
    { id: "bazett", ad: "Bazett", denklem: "QT ÷ √RR" },
    { id: "fridericia", ad: "Fridericia", denklem: "QT ÷ ∛RR" },
    { id: "framingham", ad: "Framingham", denklem: "QT + 154 × (1 − RR)" },
    { id: "hodges", ad: "Hodges", denklem: "QT + 1,75 × (nabız − 60)" },
]

/** Grup başına [normal üst sınırı (hariç), uzun alt sınırı (hariç)] — ms. */
export const QTC_ESIKLER: Record<QtcGrup, { normalAlti: number; uzunUstu: number; etiket: string }> = {
    erkek: { normalAlti: 430, uzunUstu: 450, etiket: "Yetişkin erkek" },
    kadin: { normalAlti: 450, uzunUstu: 470, etiket: "Yetişkin kadın" },
    cocuk: { normalAlti: 440, uzunUstu: 460, etiket: "Çocuk (1–15 yaş)" },
}

export const QTC_KISA_ESIK = 350
export const QTC_COK_UZUN_ESIK = 500

/** RR aralığı (saniye) = 60 ÷ nabız. */
export function rrSaniye(nabiz: number): number {
    if (!(nabiz > 0)) throw new RangeError("Nabız sıfırdan büyük olmalı")
    return 60 / nabiz
}

export function qtcHesapla(qtMs: number, nabiz: number, formul: QtcFormul): number {
    if (!(qtMs > 0)) throw new RangeError("QT sıfırdan büyük olmalı")
    const rr = rrSaniye(nabiz)
    switch (formul) {
        case "bazett":
            return qtMs / Math.sqrt(rr)
        case "fridericia":
            return qtMs / Math.cbrt(rr)
        case "framingham":
            return qtMs + 154 * (1 - rr)
        case "hodges":
            return qtMs + 1.75 * (nabiz - 60)
    }
}

export function tumFormuller(qtMs: number, nabiz: number): Record<QtcFormul, number> {
    return {
        bazett: qtcHesapla(qtMs, nabiz, "bazett"),
        fridericia: qtcHesapla(qtMs, nabiz, "fridericia"),
        framingham: qtcHesapla(qtMs, nabiz, "framingham"),
        hodges: qtcHesapla(qtMs, nabiz, "hodges"),
    }
}

/** Yuvarlanmış QTc değerini gruba göre sınıflar (tanı değil, tablodaki aralık). */
export function qtcSiniflandir(qtcMs: number, grup: QtcGrup): QtcDurum {
    const e = QTC_ESIKLER[grup]
    if (qtcMs >= QTC_COK_UZUN_ESIK) return "cok-uzun"
    if (qtcMs > e.uzunUstu) return "uzun"
    if (qtcMs >= e.normalAlti) return "sinirda"
    if (qtcMs < QTC_KISA_ESIK) return "kisa"
    return "normal"
}

export const QTC_DURUM_METNI: Record<QtcDurum, string> = {
    kisa: "Kısa aralıkta (350 ms altı)",
    normal: "Normal aralıkta",
    sinirda: "Sınırda",
    uzun: "Uzun aralıkta",
    "cok-uzun": "500 ms ve üzeri",
}

/** Bazett'in nabız 60–100 dışında güvenilirliği azalır (LITFL). */
export function bazettUyarisi(nabiz: number): boolean {
    return nabiz < 60 || nabiz > 100
}
