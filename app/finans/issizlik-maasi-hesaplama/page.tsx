import { UnemploymentCalculator } from "@/components/calculators/finance/unemployment-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"
import { TarifeUyarisi } from "@/components/content/tarife-uyarisi"
import { ASGARI_UCRET, DAMGA_VERGISI, ISSIZLIK_MAASI, VERGI_YILI, issizlikOdenegiHesapla } from "@/lib/constants/tr-2026"

const tl = (n: number) => n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const enYuksek = issizlikOdenegiHesapla(Number.MAX_SAFE_INTEGER)
const asgariUcretli = issizlikOdenegiHesapla(ASGARI_UCRET.brutAylik)

export const metadata = buildMetadata({
    title: "İşsizlik Maaşı Hesaplama 2026",
    description: "2026 işsizlik maaşı hesaplama aracı. Brüt maaşınıza ve çalışma sürenize göre işsizlik ödeneği tutarınızı, süresini ve tavan sınırını hesaplayın.",
    keywords: ["işsizlik maaşı hesaplama 2026", "işsizlik ödeneği", "işsizlik maaşı", "işkur işsizlik maaşı", "2026 işsizlik maaşı"],
    path: "/finans/issizlik-maasi-hesaplama",
})

export default function IssizlikMaasiPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: "İşsizlik Maaşı Hesaplama 2026",
                    description: "2026 işsizlik maaşı hesaplama aracı. Brüt maaşınıza ve çalışma sürenize göre işsizlik ödeneği tutarınızı, süresini ve tavan sınırını hesaplayın.",
                    path: "/finans/issizlik-maasi-hesaplama",
                    applicationCategory: "FinanceApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Finans", path: "/finans" },
                { name: "İşsizlik Maaşı Hesaplama" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">İşsizlik Maaşı Hesaplama {VERGI_YILI}</h1>
                <p className="text-slate-600 dark:text-slate-400">Brüt maaşınıza ve prim gününüze göre işsizlik ödeneği tutarınızı hesaplayın.</p>
            </div>

            <UnemploymentCalculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <TarifeUyarisi yil={VERGI_YILI} konu="işsizlik ödeneği tutarları" kaynakAdi="İŞKUR" kaynakUrl={ISSIZLIK_MAASI.kaynak.url} />

                <h2>İşsizlik Maaşı Nedir?</h2>
                <p>İşsizlik maaşı, işini kaybeden sigortalı çalışanlara İŞKUR tarafından ödenen maddi destektir. 4447 sayılı İşsizlik Sigortası Kanunu kapsamında, belirli koşulları sağlayan işsizlere ödeme yapılır.</p>

                <h2>{VERGI_YILI} İşsizlik Maaşı Şartları</h2>
                <ul>
                    <li>Son 120 gün hizmet akdine tabi çalışmış olmak</li>
                    <li>Son 3 yılda en az 600 gün işsizlik sigortası primi ödemiş olmak</li>
                    <li>Kendi istek ve kusuru dışında işsiz kalmak</li>
                    <li>30 gün içinde İŞKUR&apos;a başvurmak</li>
                </ul>

                <h2>İşsizlik Maaşı Nasıl Hesaplanır?</h2>
                <p>
                    İşsizlik ödeneği, son 4 aylık brüt maaş ortalamasının %{ISSIZLIK_MAASI.oran * 100}&apos;ı olarak hesaplanır.
                    Ancak brüt asgari ücretin %{ISSIZLIK_MAASI.ustSinirCarpani * 100}&apos;ini, yani {VERGI_YILI} yılında{" "}
                    <strong>{tl(enYuksek.tavan)} TL</strong>&apos;yi geçemez. Ödenekten damga vergisi (binde{" "}
                    {(DAMGA_VERGISI.ucret * 1000).toLocaleString("tr-TR")}) dışında kesinti yapılmaz.
                </p>
                <table>
                    <thead><tr><th>{VERGI_YILI}</th><th>Brüt</th><th>Damga vergisi</th><th>Net (ele geçen)</th></tr></thead>
                    <tbody>
                        <tr><td>En yüksek ödenek</td><td>{tl(enYuksek.brut)} TL</td><td>{tl(enYuksek.damgaVergisi)} TL</td><td>{tl(enYuksek.net)} TL</td></tr>
                        <tr><td>Asgari ücretle çalışmış olan</td><td>{tl(asgariUcretli.brut)} TL</td><td>{tl(asgariUcretli.damgaVergisi)} TL</td><td>{tl(asgariUcretli.net)} TL</td></tr>
                    </tbody>
                </table>

                <h2>Ödeme Süreleri</h2>
                <table>
                    <thead><tr><th>Prim Günü</th><th>Ödeme Süresi</th></tr></thead>
                    <tbody>
                        <tr><td>600-899 gün</td><td>180 gün (6 ay)</td></tr>
                        <tr><td>900-1079 gün</td><td>240 gün (8 ay)</td></tr>
                        <tr><td>1080+ gün</td><td>300 gün (10 ay)</td></tr>
                    </tbody>
                </table>
            </article>
        </div>
    )
}
