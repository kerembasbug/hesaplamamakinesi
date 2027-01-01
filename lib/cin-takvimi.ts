/**
 * Çin cinsiyet takvimi: anne ay yaşı (18–45) × gebe kalınan ay (1–12). E = erkek, K = kız.
 * Yaygın dolaşan tablonun kendisidir (prokerala.com/kids/baby-gender/chinese-birth-chart.php);
 * bilimsel bir dayanağı yoktur, isabeti yazı-tura kadardır.
 */
export const CIN_TAKVIMI: Record<number, string> = {
    18: "KEKEEEEEEEEE",
    19: "EKEKKEEEEEKK",
    20: "KEKEEEEEEKEE",
    21: "EKKKKKKKKKKK",
    22: "KEEKEKKEKKKK",
    23: "EEKEEKEKEEEK",
    24: "EKEEKEEKKKKK",
    25: "KEEKKEKEEEEE",
    26: "EKEKKEKEKKKK",
    27: "KEKEKKEEEEKE",
    28: "EKEKKKEEEEKK",
    29: "KEKKEEEEEKKK",
    30: "EKKKKKKKKKEE",
    31: "EKEKKKKKKKKE",
    32: "EKEKKKKKKKKE",
    33: "KEKEKKKEKKKE",
    34: "EKEKKKKKKKEE",
    35: "EEKEKKKEKKEE",
    36: "KEEKEKKKEEEE",
    37: "EKEEKEKEKEKE",
    38: "KEKEEKEKEKEK",
    39: "EKEEEKKEKEKK",
    40: "KEKEKEEKEKEK",
    41: "EKEKEKEEKEKE",
    42: "KEKEKEKEEKEK",
    43: "EKEKEKEKEEEE",
    44: "EEKEEEKEKEKK",
    45: "KEEKKKEKEKEE",
}

export function cinTakvimiTahmini(ayYasi: number, ay: number): "erkek" | "kiz" | null {
    const h = CIN_TAKVIMI[ayYasi]?.[ay - 1]
    return h ? (h === "E" ? "erkek" : "kiz") : null
}
