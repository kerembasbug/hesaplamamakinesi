import { DisabledVehicleCalculator } from "@/components/calculators/tax/disabled-vehicle-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"
import { GuncellemeNotu } from "@/components/content/vergi-tablolari"
import { ENGELLI_OTV_LIMITI } from "@/lib/otv"

export const metadata = buildMetadata({
    title: "Engelli Araç İndirimi 2027 - ÖTV Muafiyeti",
    description: "Engelli araç ÖTV istisnası hesaplama. 2027 üst sınırı 3.673.700 TL; %90 ve %40 rapor şartlarını öğrenin, ÖTV ödemeden alacağınız fiyatı hesaplayın.",
    keywords: ["engelli araç indirimi hesaplama", "40 engelli araç indirimi", "90 engelli araç indirimi", "engelli ötv muafiyeti", "engelli araç fiyatı"],
    path: "/vergi-muhasebe/engelli-arac-indirimi",
})

export default function EngelliAracPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: "Engelli Araç İndirimi Hesaplama 2027",
                    description: "%40 ve %90 engelli araç indirimi hesaplama. 2027 ÖTV istisnası sınırı ve oranlarıyla araç fiyatını hesaplayın.",
                    path: "/vergi-muhasebe/engelli-arac-indirimi",
                    applicationCategory: "FinanceApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Vergi & Muhasebe", path: "/vergi-muhasebe" },
                { name: "Engelli Araç İndirimi" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Engelli Araç İndirimi Hesaplama 2027</h1>
                <p className="text-slate-600 dark:text-slate-400">Engelli ÖTV istisnasıyla araca ne kadar ödeyeceğinizi 2027 sınırıyla hesaplayın.</p>
            </div>

            <DisabledVehicleCalculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <h2>Engelli Araç İndirimi Nedir?</h2>
                <p>
                    Şartları taşıyan engellilerin sıfır araç alırken ÖTV (Özel Tüketim Vergisi) ödememesidir. KDV bu
                    istisnaya girmez: aracın vergisiz fiyatı üzerinden %20 KDV ödenir.
                </p>

                <h2>2027 Üst Sınırı: {ENGELLI_OTV_LIMITI.toLocaleString("tr-TR")} TL</h2>
                <p>
                    Otomobilde sınır, aracın ÖTV, KDV ve diğer vergiler dahil fiyatına bakılarak uygulanır. 2026&apos;da
                    2.873.900 TL olan tutar 1 Ocak 2027&apos;de {ENGELLI_OTV_LIMITI.toLocaleString("tr-TR")} TL oldu. Fiyat
                    sınırı aşarsa istisnadan hiç yararlanılamaz; yalnız aşan kısmın vergisini ödemek yetmez.
                </p>

                <h2>Kimler Yararlanabilir?</h2>
                <ul>
                    <li><strong>%90 ve üzeri engelliler:</strong> Engelli sağlık kurulu raporu yeterlidir. Özel tertibat ya da sürücü belgesi aranmaz.</li>
                    <li><strong>%90&apos;ın altında, aracı kendisi kullananlar:</strong> Araca engeline uygun hareket ettirici özel tertibat yaptırması gerekir.</li>
                    <li>
                        <strong>Ortopedik engeli %40 ve üzeri olup sürücü belgesi alamayanlar:</strong> Nisan 2026&apos;dan beri
                        özel tertibat şartı olmadan yararlanır. Sürücü belgesi alınamadığının raporda yazması gerekir.
                    </li>
                </ul>
                <p>
                    Toplam engel oranının %40 olması tek başına yetmez; üçüncü grupta oranın ortopedik engele ait olması aranır.
                </p>

                <h2>Araçta Aranan Şartlar</h2>
                <ul>
                    <li>Yerli katkı oranı en az %40 olmalıdır; aracın bu oranı sağladığını bayiden teyit edin</li>
                    <li>Otomobilde motor hacmi sınırı yoktur; kamyonet ve panelvan gibi eşya taşıyan araçlarda sınır 2800 cc&apos;dir</li>
                    <li>Sıfır araç olmalıdır; ikinci el alımda ÖTV zaten ödenmez</li>
                </ul>

                <h2>Kaç Yılda Bir Kullanılır?</h2>
                <p>
                    İstisna 10 yılda bir kez kullanılabilir. Araç deprem, heyelan, sel, yangın veya kaza sonucu
                    kullanılamaz hâle gelip hurdaya çıkarsa süre dolmadan yeni araç alınabilir. Araç, ilk alımdan sonraki
                    5 yıl içinde istisnası olmayan birine satılırsa ÖTV sonradan istenir.
                </p>
                <GuncellemeNotu kaynakAdi="Resmî Gazete, ÖTV (II) Sayılı Liste Tebliği Seri No 18" kaynakUrl="https://www.resmigazete.gov.tr/eskiler/2026/12/20261231M5-11.pdf" />
            </article>
        </div>
    )
}
