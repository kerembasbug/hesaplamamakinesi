/**
 * Darphane ağırlıkları (gram) ve ayarları. Kaynak: Hazine ve Maliye Bakanlığı,
 * "Sorularla Cumhuriyet Altını": ziynet çeyrek 1,754 / yarım 3,508 / birlik 7,016; sikke birlik 7,216; tümü 22 ayar.
 */
export const ALTIN_TURLERI = {
    gram: { ad: "Gram Altın (24 ayar)", agirlik: 1, saflik: 0.995 },
    ceyrek: { ad: "Çeyrek Altın", agirlik: 1.754, saflik: 22 / 24 },
    yarim: { ad: "Yarım Altın", agirlik: 3.508, saflik: 22 / 24 },
    tam: { ad: "Tam Altın (ziynet)", agirlik: 7.016, saflik: 22 / 24 },
    cumhuriyet: { ad: "Cumhuriyet / Ata Altını", agirlik: 7.216, saflik: 22 / 24 },
} as const
export type AltinTuru = keyof typeof ALTIN_TURLERI

export const ONS_GRAM = 31.1034768

/** Bir adedin içindeki saf (has) altın, gram. */
export const hasGram = (tur: AltinTuru) => ALTIN_TURLERI[tur].agirlik * ALTIN_TURLERI[tur].saflik

/** İşçilik ve kuyumcu kârı hariç, yalnız altın değeri. */
export const hamDeger = (tur: AltinTuru, hasGramFiyati: number) => hasGram(tur) * hasGramFiyati
