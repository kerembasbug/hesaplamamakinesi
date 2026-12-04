import { RentIncreaseCalculator } from "@/components/calculators/finance/rent-increase-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"
import Link from "next/link"
import { SSS } from "@/components/content/sss"
import {
    KIRA_TUFE_VERISI,
    SONRAKI_BULTEN,
    BASLIK_AYI,
    ayAdi,
    tarihAdi,
    oranYaz,
    sonKayit,
    yenilemeAyiKaydi,
    kiraArtisHesapla,
} from "@/lib/kira-artis"

const PATH = "/finans/kira-artis-hesaplama"
const TBK_URL = "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6098&MevzuatTur=1&MevzuatTertip=5"

// Sayfadaki bütün rakamlar lib/kira-artis.ts içindeki TÜİK verisinden türetilir.
const son = sonKayit()
const baslikAyi = ayAdi(BASLIK_AYI)
const baslikKaydi = yenilemeAyiKaydi(BASLIK_AYI)
const sonOran = oranYaz(son.oran)
const sonYenileme = ayAdi(son.yenilemeAyi)
const sonVeri = ayAdi(son.veriAyi)
const sonrakiBulten = tarihAdi(SONRAKI_BULTEN)

const tl = (n: number) =>
    new Intl.NumberFormat("tr-TR", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n) + " TL"

const ORNEK_KIRALAR = [10000, 15000, 20000, 25000, 30000, 40000]
const ornek = kiraArtisHesapla(20000, son.oran)

const baslikDurumu = baslikKaydi
    ? `${baslikAyi} kira artış oranı %${oranYaz(baslikKaydi.oran)} (TÜİK, ${ayAdi(baslikKaydi.veriAyi)} verisi).`
    : `${baslikAyi} kira artış oranı ${sonrakiBulten} tarihinde açıklanacak. Son açıklanan oran: ${sonYenileme} için %${sonOran} (TÜİK).`

export const metadata = buildMetadata({
    title: `Kira Artış Hesaplama (TÜFE 12 Aylık Ortalama) — ${baslikAyi}`,
    description: `${baslikDurumu} Kiranızı girin, TÜFE on iki aylık ortalamaya göre yeni kirayı hesaplayın.`,
    keywords: [
        "kira artış hesaplama",
        `kira artış oranı ${baslikAyi.toLocaleLowerCase("tr")}`,
        "kira artış oranı",
        "kira zammı hesaplama",
        "tüfe 12 aylık ortalama",
        "kira artış hesaplama nasıl yapılır",
    ],
    path: PATH,
})

export default function KiraArtisPage() {
    const sorular = [
        {
            question: `${baslikAyi} kira artış oranı yüzde kaç?`,
            answer: baslikKaydi
                ? `TÜİK'in ${tarihAdi(baslikKaydi.yayim)} tarihli bültenine göre TÜFE on iki aylık ortalama değişim oranı %${oranYaz(baslikKaydi.oran)}. ${baslikAyi} ayında yenilenen konut ve çatılı işyeri kiralarında artış bu oranı geçemez.`
                : `Henüz açıklanmadı. ${baslikAyi} yenilemelerinde kullanılacak oran, TÜİK'in ${sonrakiBulten} tarihinde yayımlayacağı bültendeki TÜFE on iki aylık ortalama değişim oranıdır. Son açıklanan oran ${sonYenileme} yenilemeleri için %${sonOran} oldu.`,
        },
        {
            question: "Kira artış hesaplama nasıl yapılır?",
            answer: `Mevcut kirayı (1 + oran ÷ 100) ile çarpın. %${sonOran} oranıyla 20.000 TL kira en fazla ${tl(ornek.yeniKira)} olur; aylık artış ${tl(ornek.artis)} eder.`,
        },
        {
            question: "Kira artışında yıllık TÜFE mi, on iki aylık ortalama mı kullanılır?",
            answer: "On iki aylık ortalamalara göre değişim oranı kullanılır. Türk Borçlar Kanunu'nun 344. maddesi sınırı bu oranla tanımlar; haberlerde öne çıkan yıllık enflasyon (bir önceki yılın aynı ayına göre değişim) kira artışında esas alınmaz.",
        },
        {
            question: "Ev sahibi TÜFE oranından fazla zam yapabilir mi?",
            answer: "Konut ve çatılı işyeri kiralarında yenilenen dönem için yapılan artış anlaşması, TÜFE on iki aylık ortalama değişim oranını geçmediği ölçüde geçerlidir. Beş yıldan uzun süreli ya da beş yıldan sonra yenilenen sözleşmelerde kira bedelini, talep hâlinde hâkim emsal kiraları da gözeterek belirler.",
        },
        {
            question: "İşyeri kirasında da aynı oran mı uygulanır?",
            answer: "Çatılı işyeri kiraları da aynı maddeye tabidir; üst sınır yine TÜFE on iki aylık ortalama değişim oranıdır.",
        },
        {
            question: "Yüzde 25 kira artış sınırı hâlâ geçerli mi?",
            answer: "Hayır. Konut kiralarındaki yüzde 25 sınırı geçici bir düzenlemeydi ve 1 Temmuz 2024'e kadar yenilenen dönemleri kapsıyordu. Sonraki yenilemelerde üst sınır TÜFE on iki aylık ortalama değişim oranıdır.",
        },
    ]

    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: "Kira Artış Hesaplama",
                    description: "TÜFE on iki aylık ortalama değişim oranına göre yeni kira, aylık artış ve yıllık fark hesaplama. Oranlar TÜİK bültenlerinden alınır.",
                    path: PATH,
                    applicationCategory: "FinanceApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Finans", path: "/finans" },
                { name: "Kira Artış Hesaplama" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    Kira Artış Hesaplama — {baslikAyi}
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                    Kira artışı, mevcut kiranın TÜFE on iki aylık ortalama değişim oranı kadar artırılmasıyla
                    hesaplanır: yeni kira = mevcut kira × (1 + oran ÷ 100). {baslikDurumu} Kiranızı girin;
                    yeni kirayı, aylık artışı ve yıllık farkı görün.
                </p>
            </div>

            <RentIncreaseCalculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <h2>{baslikAyi} Kira Artış Oranı Ne Kadar?</h2>
                {baslikKaydi ? (
                    <p>
                        TÜİK&apos;in {tarihAdi(baslikKaydi.yayim)} tarihli Tüketici Fiyat Endeksi bültenine göre TÜFE
                        on iki aylık ortalamalara göre <strong>%{oranYaz(baslikKaydi.oran)}</strong> arttı. {baslikAyi} ayında
                        yenilenen konut ve çatılı işyeri kiralarında artış bu oranı geçemez.
                    </p>
                ) : (
                    <>
                        <p>
                            <strong>{baslikAyi} kira artış oranı henüz açıklanmadı.</strong> Bu oran, TÜİK&apos;in{" "}
                            {sonrakiBulten} tarihinde yayımlayacağı bültendeki TÜFE on iki aylık ortalama değişim
                            oranı olacak. Bu sayfada tahmin ya da beklenti rakamı yer almaz; oran açıklandığında
                            hesaplayıcı ve tablo güncellenir.
                        </p>
                        <p>
                            O güne kadar elimizdeki son resmî oran, {sonVeri} verisine dayanan ve {sonYenileme}{" "}
                            yenilemelerinde uygulanan <strong>%{sonOran}</strong>. Hesaplayıcı bu oranla açılır;
                            oran alanına istediğiniz değeri yazarak farklı senaryoları deneyebilirsiniz.
                        </p>
                    </>
                )}

                <h2>Kira Artış Hesaplama Nasıl Yapılır?</h2>
                <p>
                    Hesap tek adımdır: <strong>yeni kira = mevcut kira × (1 + oran ÷ 100)</strong>. Oran, kiranın
                    yenilendiği ayda yürürlükte olan TÜFE on iki aylık ortalama değişim oranıdır.
                </p>
                <ol>
                    <li>Mevcut aylık kira: <strong>20.000 TL</strong></li>
                    <li>Oran ({sonYenileme}): <strong>%{sonOran}</strong></li>
                    <li>Artış tutarı = 20.000 × {sonOran} ÷ 100 = <strong>{tl(ornek.artis)}</strong></li>
                    <li>Yeni kira = 20.000 + {tl(ornek.artis).replace(" TL", "")} = <strong>{tl(ornek.yeniKira)}</strong></li>
                </ol>
                <p>
                    Bu tutar üst sınırdır. Kiracı ve ev sahibi daha düşük bir artışta anlaşabilir; sözleşmede
                    daha düşük bir oran yazıyorsa o oran uygulanır.
                </p>

                <h2>Kira Tutarına Göre Yeni Kira Tablosu (%{sonOran})</h2>
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr><th>Mevcut kira</th><th>Aylık artış</th><th>Yeni kira (en fazla)</th></tr>
                        </thead>
                        <tbody>
                            {ORNEK_KIRALAR.map((k) => {
                                const r = kiraArtisHesapla(k, son.oran)
                                return (
                                    <tr key={k}><td>{tl(k)}</td><td>{tl(r.artis)}</td><td>{tl(r.yeniKira)}</td></tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
                <p>
                    Tablo {sonYenileme} yenilemeleri için geçerli olan %{sonOran} oranıyla hesaplandı.
                </p>

                <h2>Aylara Göre Kira Artış Oranları</h2>
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr><th>Kira yenileme ayı</th><th>Üst sınır</th><th>Dayandığı veri</th><th>Kaynak</th></tr>
                        </thead>
                        <tbody>
                            {!baslikKaydi && (
                                <tr>
                                    <td>{baslikAyi}</td>
                                    <td>{sonrakiBulten} tarihinde açıklanacak</td>
                                    <td>—</td>
                                    <td>—</td>
                                </tr>
                            )}
                            {KIRA_TUFE_VERISI.map((k) => (
                                <tr key={k.veriAyi}>
                                    <td>{ayAdi(k.yenilemeAyi)}</td>
                                    <td>%{oranYaz(k.oran)}</td>
                                    <td>{ayAdi(k.veriAyi)} TÜFE, {tarihAdi(k.yayim)} bülteni</td>
                                    <td><a href={k.kaynak} target="_blank" rel="noopener">TÜİK</a></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2>Hangi Ayın Oranı Uygulanır?</h2>
                <p>
                    TÜİK her ayın TÜFE verisini bir sonraki ayın başında, çoğunlukla ayın 3&apos;ünde açıklar.
                    Bu yüzden bir ayda yenilenen kiralarda bir önceki ayın verisi kullanılır: {sonYenileme}{" "}
                    yenilemeleri için {sonVeri} verisi, {baslikAyi} yenilemeleri için bir önceki ayın verisi.
                </p>
                <p>
                    Sözleşmeniz ayın ilk günlerinde yenileniyorsa yeni veri henüz yayımlanmamış olabilir.
                    Yaygın uygulama, yenileme tarihinde açıklanmış olan en son oranı esas almaktır; tereddüt
                    hâlinde sözleşmenizdeki artış maddesine bakın ve gerekirse bir hukukçuya danışın.
                </p>

                <h2>Yasal Sınır: Türk Borçlar Kanunu Madde 344</h2>
                <ul>
                    <li>
                        Yenilenen kira dönemi için yapılan artış anlaşması, bir önceki kira yılında TÜFE&apos;deki
                        on iki aylık ortalamalara göre değişim oranını geçmediği ölçüde geçerlidir. Kural konut
                        ve çatılı işyeri kiralarını kapsar.
                    </li>
                    <li>
                        Sözleşmede artış konusunda anlaşma yoksa kira bedelini, aynı oranı geçmemek üzere hâkim
                        belirler.
                    </li>
                    <li>
                        Beş yıldan uzun süreli ya da beş yıldan sonra yenilenen sözleşmelerde yeni kira; TÜFE
                        oranı, kiralananın durumu ve emsal kira bedelleri gözetilerek hâkim tarafından
                        belirlenebilir.
                    </li>
                    <li>
                        Kira yabancı para olarak kararlaştırılmışsa, beş yıl geçmedikçe kira bedelinde değişiklik
                        yapılamaz.
                    </li>
                </ul>
                <p>
                    Paranızın genel fiyat artışı karşısındaki durumunu görmek için{" "}
                    <Link href="/finans/enflasyon-hesaplama">enflasyon hesaplama</Link>, kira gelirinin vergisi
                    için <Link href="/vergi-muhasebe/gelir-vergisi-hesaplama">gelir vergisi hesaplama</Link>,
                    konutun değerine bakmak için <Link href="/finans/rayic-bedel-hesaplama">rayiç bedel
                    hesaplama</Link> araçlarını kullanabilirsiniz.
                </p>

                <SSS sorular={sorular} />

                <h2>Kaynaklar</h2>
                <ul>
                    <li>
                        <a href={son.kaynak} target="_blank" rel="noopener">
                            TÜİK, Tüketici Fiyat Endeksi, {sonVeri}
                        </a>{" "}
                        ({tarihAdi(son.yayim)}): on iki aylık ortalamalara göre değişim oranı ve bir sonraki
                        bültenin tarihi.
                    </li>
                    <li>
                        <a href={TBK_URL} target="_blank" rel="noopener">
                            6098 sayılı Türk Borçlar Kanunu
                        </a>
                        , madde 344 ve geçici madde 2 (Mevzuat Bilgi Sistemi).
                    </li>
                </ul>
                <p>
                    Bu sayfa genel bilgilendirme amaçlıdır, hukuki görüş değildir. Oranlar TÜİK bültenlerinden
                    alınır; resmî işlemlerinizde bültenin kendisini esas alın.
                </p>
            </article>
        </div>
    )
}
