/**
 * Sayfa bazlı içerik güncelleme tarihleri.
 *
 * Sitemap `lastModified` ve schema `dateModified` buradan okunur. Bir sayfanın
 * içeriğini gerçekten güncellediğinde buradaki tarihi de güncelle — sitemap'te
 * her sayfaya aynı sahte tarihi vermek Google'ın lastModified sinyaline
 * güvenmeyi bırakmasına yol açar.
 */

/** Bu tarihten sonra dokunulmamış sayfalar için varsayılan. */
export const DEFAULT_UPDATED_AT = "2026-01-27"

/** Rota → ISO tarih (YYYY-MM-DD). Sadece gerçekten güncellenen sayfalar. */
export const CONTENT_UPDATED_AT: Record<string, string> = {
    "/": "2026-08-05",

    // 2027 vergi/ücret verileriyle güncellenen sayfalar
    "/vergi-muhasebe": "2027-01-01",
    "/vergi-muhasebe/gelir-vergisi-hesaplama": "2027-01-01",
    "/vergi-muhasebe/kdv-hesaplama": "2027-01-01",
    "/vergi-muhasebe/kurumlar-vergisi": "2027-01-01",
    "/finans": "2027-01-01",
    "/finans/maas-hesaplama": "2027-01-01",
    "/finans/tazminat-hesaplama": "2027-01-01",
    "/finans/issizlik-maasi-hesaplama": "2027-01-01",
    "/vergi-muhasebe/mtv-hesaplama": "2027-01-01",
    "/vergi-muhasebe/otv-hesaplama": "2027-01-01",
    "/vergi-muhasebe/damga-vergisi": "2027-01-01",
    "/seyahat/taksi-ucreti-hesaplama": "2027-01-01",
    "/zaman-takvim/calisma-gunleri-hesaplama": "2027-01-01",
    "/finans/3600-gunle-emeklilik-hesaplama": "2027-01-01",
    "/saglik-spor/calpol-doz-hesaplama": "2027-01-01",
    "/saglik-spor/alkol-promil-hesaplama": "2027-01-01",
    "/saglik-spor/vucut-olcumu-hesaplama": "2027-01-01",
    "/finans/altin-hesaplama": "2027-01-01",
    "/astroloji": "2027-01-01",
    "/astroloji/yukselen-burc-hesaplama": "2027-01-01",
    "/astroloji/7-ev-hesaplama": "2027-01-01",
    "/astroloji/dogum-haritasi-hesaplama": "2027-01-01",
    "/astroloji/juno-hesaplama": "2027-01-01",
    "/astroloji/lilith-hesaplama": "2027-01-01",
    "/matematik-egitim/tyt-net-hesaplama": "2027-01-01",
    "/matematik-egitim/ayt-net-hesaplama": "2027-01-01",
    "/matematik-egitim/dgs-puan-hesaplama": "2027-01-01",
    "/matematik-egitim/lgs-puan-hesaplama": "2027-01-01",
    "/vergi-muhasebe/engelli-arac-indirimi": "2027-01-01",
    // TÜİK her ay yeni oran açıkladığında lib/kira-artis.ts ile birlikte güncellenir
    "/finans/kira-artis-hesaplama": "2026-12-04",

    // TL stopajı vadeye göre (10041 s. Karar, bitiş tarihi yok)
    "/finans/mevduat-faizi-hesaplama": "2027-01-01",

    // Yeni programatik birim dönüşüm bölümü
    "/birim": "2026-08-05",
    "/donusturuculer": "2026-08-05",
}

export function updatedAtFor(path: string): string {
    return CONTENT_UPDATED_AT[path] ?? DEFAULT_UPDATED_AT
}

/** Yasal sayfalar nadiren değişir; ayrı tutuluyor. */
export const LEGAL_UPDATED_AT = "2026-01-13"
