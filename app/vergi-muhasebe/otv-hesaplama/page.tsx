import Link from "next/link"
import { OtvCalculator } from "@/components/calculators/tax/otv-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"
import { GuncellemeNotu } from "@/components/content/vergi-tablolari"
import { ASGARI_OTV, OTV_TARIFESI, otvHesapla, type Dilim } from "@/lib/otv"

const tl = (n: number) => `${n.toLocaleString("tr-TR")} TL`

/** Dilimleri "x – y arası: %oran" satırlarına çevirir. */
function DilimListesi({ dilimler }: { dilimler: readonly Dilim[] }) {
    return (
        <ul>
            {dilimler.map(({ ustSinir, oran }, i) => {
                const alt = i > 0 ? dilimler[i - 1].ustSinir : 0
                const aralik = dilimler.length === 1 && ustSinir === Infinity
                    ? "Bütün matrahlarda"
                    : ustSinir === Infinity ? `${tl(alt)} üzeri` : alt ? `${tl(alt)} – ${tl(ustSinir)} arası` : `${tl(ustSinir)}'ye kadar matrah`
                return <li key={ustSinir}>{aralik}: %{oran}</li>
            })}
        </ul>
    )
}

const ORNEK = otvHesapla(700000, { yakit: "benzin", motor: "1400", sarjli: false, guclu: false })

export const metadata = buildMetadata({
    title: "ÖTV Hesaplama 2027 - Araç ÖTV Oranları",
    description: "Online ÖTV hesaplama aracı. Araç alırken ödeyeceğiniz ÖTV ve toplam satış fiyatını hesaplayın. Motor hacmi ve yakıt tipine göre güncel ÖTV oranları.",
    keywords: ["ötv hesaplama", "araç ötv", "özel tüketim vergisi", "araba vergisi hesaplama", "ötv oranları", "araç vergi hesaplama"],
    path: "/vergi-muhasebe/otv-hesaplama",
})

export default function OtvHesaplamaPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: "ÖTV Hesaplama",
                    description: "Online ÖTV hesaplama aracı. Araç alırken ödeyeceğiniz ÖTV ve toplam satış fiyatını hesaplayın. Motor hacmi ve yakıt tipine göre güncel ÖTV oranları.",
                    path: "/vergi-muhasebe/otv-hesaplama",
                    applicationCategory: "FinanceApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Vergi & Muhasebe", path: "/vergi-muhasebe" },
                { name: "ÖTV Hesaplama" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    ÖTV Hesaplama
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                    Araç satın alırken ödeyeceğiniz ÖTV tutarını ve toplam fiyatı hesaplayın.
                </p>
            </div>

            <OtvCalculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <h2>ÖTV Nedir?</h2>
                <p>
                    ÖTV (Özel Tüketim Vergisi), belirli mal grupları üzerinden bir defaya mahsus olarak
                    alınan dolaylı bir vergidir. Türkiye&apos;de ÖTV, özellikle motorlu taşıtlar, alkol,
                    tütün, petrol ürünleri ve lüks tüketim malları üzerine uygulanmaktadır.
                </p>
                <p>
                    Araçlarda ÖTV, motor hacmi ve matrah (vergisiz fiyat) üzerinden hesaplanır.
                    ÖTV oranları oldukça yüksek olduğundan, araç fiyatlarında verginin payı önemli
                    bir yer tutmaktadır.
                </p>

                <h2>Araçlarda ÖTV Oranları (2027)</h2>
                <p>
                    Oran; yakıt tipine, motor hacmine ve aracın vergisiz fiyatına (matrah) göre belirlenir ve matrahın
                    tamamına uygulanır. Aşağıdaki oranlar 10115 sayılı Cumhurbaşkanı Kararı ile 24 Temmuz 2025&apos;ten
                    beri geçerlidir. Dilimler yılbaşında kendiliğinden artmaz; yeni bir karar çıkana kadar aynı kalır.
                </p>

                <h3>Benzinli, LPG&apos;li ve dizel: 1400 cc ve altı</h3>
                <DilimListesi dilimler={OTV_TARIFESI.m1400} />

                <h3>Benzinli, LPG&apos;li ve dizel: 1401–1600 cc</h3>
                <DilimListesi dilimler={OTV_TARIFESI.m1600} />

                <h3>Benzinli, LPG&apos;li ve dizel: 1601–2000 cc</h3>
                <DilimListesi dilimler={OTV_TARIFESI.m2000} />

                <h3>Benzinli, LPG&apos;li ve dizel: 2000 cc üstü</h3>
                <DilimListesi dilimler={OTV_TARIFESI.m2000ustu} />

                <h3>Elektrikli: motor gücü 160 kW ve altı</h3>
                <DilimListesi dilimler={OTV_TARIFESI.elektrik160} />

                <h3>Elektrikli: motor gücü 160 kW üstü</h3>
                <DilimListesi dilimler={OTV_TARIFESI.elektrik160ustu} />

                <h3>Hibrit: 1601–1800 cc, elektrik motoru 50 kW üstü</h3>
                <DilimListesi dilimler={OTV_TARIFESI.hibrit1800} />

                <h3>Hibrit: 2001–2500 cc, elektrik motoru 100 kW üstü</h3>
                <DilimListesi dilimler={OTV_TARIFESI.hibrit2500} />

                <h3>Şarj edilebilir hibrit: 1600 cc ve altı</h3>
                <DilimListesi dilimler={OTV_TARIFESI.sarjli1600} />

                <h3>Şarj edilebilir hibrit: 1601–1800 cc</h3>
                <DilimListesi dilimler={OTV_TARIFESI.sarjli1800} />
                <p>
                    Şarj edilebilir hibrit oranları, emisyonu 25 g/km&apos;nin altında ve elektrikli menzili en az 70 km
                    olan araçlar içindir. Bu grupların dışında kalan hibritler, aynı motor hacmindeki benzinli araç gibi
                    vergilendirilir.
                </p>

                <h3>2027 asgari ÖTV tutarı</h3>
                <p>
                    Otomobilde hesaplanan ÖTV {tl(ASGARI_OTV)}&apos;den az olamaz. Bu tutar 1 Ocak 2027&apos;de yürürlüğe
                    girdi ve her yıl yeniden değerleme oranında artar.
                </p>

                <h2>Araç Fiyatı Nasıl Hesaplanır?</h2>
                <p>
                    Bir aracın satış fiyatı şu şekilde hesaplanır:
                </p>
                <ol>
                    <li><strong>Matrah Fiyatı:</strong> Aracın vergisiz fabrika çıkış fiyatı</li>
                    <li><strong>ÖTV:</strong> Matrah × ÖTV Oranı</li>
                    <li><strong>ÖTV Dahil Fiyat:</strong> Matrah + ÖTV</li>
                    <li><strong>KDV:</strong> ÖTV Dahil Fiyat × %20</li>
                    <li><strong>Toplam Satış Fiyatı:</strong> ÖTV Dahil Fiyat + KDV</li>
                </ol>
                <p>
                    Örneğin, 1.4 benzinli motorlu, {tl(ORNEK.matrah)} matrahlı bir araç için:
                </p>
                <ul>
                    <li>ÖTV = {tl(ORNEK.matrah)} × %{ORNEK.oran} = {tl(ORNEK.otv)}</li>
                    <li>ÖTV dahil = {tl(ORNEK.otvDahil)}</li>
                    <li>KDV = {tl(ORNEK.otvDahil)} × %20 = {tl(ORNEK.kdv)}</li>
                    <li>Toplam = {tl(ORNEK.toplam)}</li>
                </ul>

                <h2>ÖTV İndirimi ve Muafiyetler</h2>
                <ul>
                    <li>
                        <strong>Engelli araç istisnası:</strong> Şartları taşıyan engelliler 10 yılda bir kez ÖTV
                        ödemeden araç alabilir. Ayrıntı ve hesap için{" "}
                        <Link href="/vergi-muhasebe/engelli-arac-indirimi">engelli araç indirimi</Link> sayfasına bakın.
                    </li>
                    <li>
                        <strong>Diplomatik Muafiyet:</strong> Yabancı diplomatik misyonlar için ÖTV
                        muafiyeti uygulanır.
                    </li>
                </ul>

                <h2>Sıkça Sorulan Sorular</h2>

                <h3>ÖTV matrahı nedir?</h3>
                <p>
                    ÖTV matrahı, aracın vergiler hariç fabrika çıkış fiyatıdır. İthal araçlarda
                    gümrük vergisi dahil fiyat matrah olarak kabul edilir.
                </p>

                <h3>Hibrit araçlarda ÖTV oranı nedir?</h3>
                <p>
                    Motor hacmine ve elektrik motorunun gücüne bağlıdır. 1601–1800 cc ve elektrik motoru 50 kW&apos;ı geçen
                    hibritlerde %70 veya %80, şartları sağlayan 1600 cc&apos;ye kadar şarj edilebilir hibritlerde %45 veya
                    %75 uygulanır. Diğerleri benzinli araçlarla aynı orandan vergilendirilir.
                </p>

                <h3>İkinci el araçta ÖTV ödenir mi?</h3>
                <p>
                    Hayır, ÖTV sadece sıfır araç satışlarında bir defaya mahsus ödenir. İkinci el
                    araç alımlarında ÖTV ödenmez, ancak noterde yapılan satış için masraf ödenir.
                </p>

                <h3>ÖTV oranları ne zaman değişir?</h3>
                <p>
                    ÖTV oranları ve matrah dilimleri Cumhurbaşkanı kararıyla, yılın herhangi bir gününde
                    değişebilir. Karar Resmî Gazete&apos;de yayımlanır.
                </p>

                <h2>Araç Alırken Dikkat Edilecekler</h2>
                <ul>
                    <li>Motor hacmine göre ÖTV oranı önemli ölçüde değişir</li>
                    <li>Elektrikli araçlar önemli ÖTV avantajı sağlar</li>
                    <li>Matrah sınırlarını aşmamak ciddi tasarruf sağlayabilir</li>
                    <li>İkinci el piyasasında düşük ÖTV&apos;li araçlar daha değerli olabilir</li>
                    <li>Engelli indirimi şartlarını araştırın</li>
                </ul>
                <GuncellemeNotu kaynakAdi="Resmî Gazete, 10115 sayılı Karar" kaynakUrl="https://www.resmigazete.gov.tr/eskiler/2025/07/20250724-5.pdf" />
            </article>
        </div>
    )
}
