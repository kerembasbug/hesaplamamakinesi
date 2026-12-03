/**
 * Başlık + meta açıklama A/B deneyi — 2026-12 (tek değişken: arama sonucu kalıbı).
 *
 * A (mevcut, 2026-10-07'den beri tüm değer sayfalarında): "10 Mil Kaç km? = 16,09 km"
 *    + "… Cevap: 16,09 km. Formül, adım adım hesap …"
 * B (yalnız aşağıdaki deney grubu): A başlığına sayfadaki tabloyu vaat eden ek,
 *    meta açıklamada cevap + Google'ın cevap kutusunda görünmeyen yakın değerler.
 *
 * Gruplar GSC 2026-11-03…30 gösterimine göre sıralanıp ardışık ikililere bölündü,
 * her ikilide deney/kontrol tohumlu (20261207) yazı-turayla atandı. Kontrol grubu
 * BURADA DEĞİL, değişmez; liste için deney/baslik-deneyi-2026-12.json.
 * H1, sayfa içeriği ve JSON-LD her iki grupta aynıdır.
 */
export const BASLIK_DENEYI_B: ReadonlySet<string> = new Set([
    "10-mil-kac-km",
    "2-metre-kac-cm",
    "3-km-kac-mil",
    "3-feet-kac-metre",
    "10-kg-kac-gram",
    "2-km-kac-mil",
    "100-ton-kac-kg",
    "10-metre-kac-cm",
    "5-km-kac-mil",
    "100-metre-kac-cm",
    "20-metre-kac-cm",
    "5-mil-kac-km",
    "50-mm-kac-cm",
    "80-cm-kac-inc",
    "500-gram-kac-kg",
    "100-gram-kac-kg",
    "30-cm-kac-inc",
    "10-pound-kac-kg",
    "100-km-kac-mil",
    "2-mil-kac-km",
])
