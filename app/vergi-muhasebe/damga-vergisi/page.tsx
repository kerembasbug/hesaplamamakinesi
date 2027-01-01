import { StampTaxCalculator } from "@/components/calculators/tax/stamp-tax-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"
import { GuncellemeNotu } from "@/components/content/vergi-tablolari"

export const metadata = buildMetadata({
    title: "Damga Vergisi Hesaplama 2027",
    description: "Damga vergisi hesaplama aracı. Sözleşme, kira kontratı ve ihale kararı için 2027 oranlarıyla damga vergisini hesaplayın; üst sınır ve maktu tutarlar tabloda.",
    keywords: ["damga vergisi hesaplama", "sözleşme damga vergisi", "kira damga vergisi", "damga vergisi oranları", "belge vergisi"],
    path: "/vergi-muhasebe/damga-vergisi",
})

export default function DamgaVergisiPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: "Damga Vergisi Hesaplama",
                    description: "Online damga vergisi hesaplama aracı. Sözleşme, kira kontratı, ihale kararı ve diğer belgeler için damga vergisi hesaplayın. Güncel damga vergisi oranları.",
                    path: "/vergi-muhasebe/damga-vergisi",
                    applicationCategory: "FinanceApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Vergi & Muhasebe", path: "/vergi-muhasebe" },
                { name: "Damga Vergisi" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    Damga Vergisi Hesaplama
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                    Sözleşme, makbuz ve diğer belgeler için damga vergisini hesaplayın.
                </p>
            </div>

            <StampTaxCalculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <GuncellemeNotu kaynakAdi="Damga Vergisi Kanunu Genel Tebliği Seri No: 72 (Resmî Gazete, 31.12.2026)" kaynakUrl="https://www.resmigazete.gov.tr/eskiler/2026/12/20261231M5-16-1.pdf" />

                <h2>Damga Vergisi Nedir?</h2>
                <p>
                    Damga vergisi, kağıt üzerine düzenlenen çeşitli belge, sözleşme ve evraklar
                    üzerinden alınan bir vergidir. 488 sayılı Damga Vergisi Kanunu&apos;na göre,
                    yazılıp imzalanan veya imza yerine geçen bir işaret konmak suretiyle
                    düzenlenen ve herhangi bir hususu ispat veya belli etmek için ibraz edilecek
                    kağıtlar damga vergisine tabidir.
                </p>
                <p>
                    Damga vergisi, belgenin niteliğine göre nispi (oransal) veya maktu (sabit tutar)
                    olarak alınabilir. Ticari hayatta en sık karşılaşılan damga vergisi türü,
                    sözleşmeler üzerinden alınan nispi damga vergisidir.
                </p>

                <h2>2027 Damga Vergisi Oranları</h2>
                <h3>Nispi (Oransal) Damga Vergisi</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Belge Türü</th>
                            <th>Oran (Binde)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Sözleşmeler, taahhütnameler</td>
                            <td>9.48</td>
                        </tr>
                        <tr>
                            <td>Maaş, ücret, ikramiye ödemeleri</td>
                            <td>7.59</td>
                        </tr>
                        <tr>
                            <td>İhale kararları</td>
                            <td>5.69</td>
                        </tr>
                        <tr>
                            <td>Kira sözleşmeleri (süreye göre toplam kira üzerinden)</td>
                            <td>1.89</td>
                        </tr>
                        <tr>
                            <td>Kefalet, teminat ve rehin senetleri</td>
                            <td>9.48</td>
                        </tr>
                        <tr>
                            <td>Resmî dairelerin mal ve hizmet alımı ödemelerinde verilen makbuzlar</td>
                            <td>9.48</td>
                        </tr>
                        <tr>
                            <td>İkinci el araç satış sözleşmeleri</td>
                            <td>1.89</td>
                        </tr>
                    </tbody>
                </table>

                <p>
                    <strong>Üst sınır:</strong> 2027&apos;de tek bir kâğıttan alınacak damga vergisi en fazla
                    37.218.933 TL olabilir. Oranlar 2026&apos;dakiyle aynıdır; üst sınır ve sabit tutarlar
                    %27,83 oranında arttı.
                </p>

                <h3>Maktu (Sabit) Damga Vergisi 2027</h3>
                <div className="table-scroll">
                    <table>
                        <thead><tr><th>Belge</th><th>2027 tutarı</th></tr></thead>
                        <tbody>
                            <tr><td>Yıllık gelir vergisi beyannamesi</td><td>1.520,50 TL</td></tr>
                            <tr><td>Kurumlar vergisi beyannamesi</td><td>2.052,60 TL</td></tr>
                            <tr><td>KDV beyannamesi</td><td>1.011,10 TL</td></tr>
                            <tr><td>Muhtasar beyanname</td><td>1.011,10 TL</td></tr>
                            <tr><td>Muhtasar ve prim hizmet beyannamesi</td><td>1.201,20 TL</td></tr>
                            <tr><td>Diğer vergi beyannameleri (damga vergisi beyannamesi hariç)</td><td>1.011,10 TL</td></tr>
                            <tr><td>Gümrük idarelerine verilen beyanname</td><td>2.052,60 TL</td></tr>
                            <tr><td>Belediye ve il özel idaresine verilen beyanname</td><td>752,60 TL</td></tr>
                            <tr><td>SGK&apos;ya verilen sigorta prim bildirgesi</td><td>752,60 TL</td></tr>
                            <tr><td>Resmî dairelere ve bankalara ibraz edilen bilanço</td><td>787,80 TL</td></tr>
                            <tr><td>Gelir tablosu, işletme hesabı özeti</td><td>376,00 TL</td></tr>
                        </tbody>
                    </table>
                </div>

                <h2>Damga Vergisi Nasıl Ödenir?</h2>
                <p>
                    Damga vergisi ödeme yöntemleri şunlardır:
                </p>
                <ul>
                    <li>
                        <strong>Makine Basım:</strong> Noter ve kamu kurumlarında matbu olarak
                        basılan belgelerde otomatik tahsil edilir.
                    </li>
                    <li>
                        <strong>Vergi Dairesi Ödeme:</strong> Bildirge ile damga vergisi beyan
                        edilir ve ödenir.
                    </li>
                    <li>
                        <strong>e-Beyanname:</strong> Muhtasar ve prim hizmet beyannamesiyle
                        birlikte elektronik ortamda beyan edilir.
                    </li>
                </ul>

                <h2>Damga Vergisinde Sorumluluk</h2>
                <p>
                    Damga vergisinin ödenmesinden, belgeyi imzalayan tüm taraflar müteselsil
                    (zincirleme) olarak sorumludur. Ancak uygulamada genellikle:
                </p>
                <ul>
                    <li>İş sözleşmelerinde: İşveren</li>
                    <li>Ticari sözleşmelerde: Her iki taraf veya anlaşılan taraf</li>
                    <li>Kira sözleşmelerinde: Kiracı ve kiraya veren müştereken</li>
                </ul>

                <h2>Damga Vergisi Muafiyetleri</h2>
                <ul>
                    <li>Resmi daireler arasındaki yazışmalar</li>
                    <li>İlköğretim ve ortaöğretim öğrencilerine verilen belgeler</li>
                    <li>Çiftçilerin tarımsal faaliyetleriyle ilgili belgeler</li>
                    <li>Esnaf ve sanatkarların belirli belgeleri</li>
                    <li>Yatırım teşvik belgesi kapsamındaki yatırımlar</li>
                    <li>Gerçek kişilerin mesken olarak kullanmak üzere kiraladığı, iktisadi işletmelere ait olmayan taşınmazların kira sözleşmeleri</li>
                    <li>Konut finansmanı (mortgage) sözleşmeleri</li>
                </ul>

                <h2>Sıkça Sorulan Sorular</h2>

                <h3>Kira sözleşmesinde damga vergisi kim öder?</h3>
                <p>
                    Kira sözleşmelerinde damga vergisi, sözleşme tutarı üzerinden binde 1.89
                    oranında hesaplanır ve sözleşmeyi imzalayanlar birlikte sorumludur.
                    Ev kiralarında ise bu vergi çıkmaz: gerçek kişilerin mesken olarak kiraladığı ve
                    iktisadi işletmeye ait olmayan taşınmazların kira sözleşmeleri istisnadır.
                </p>

                <h3>Damga vergisi beyannamesi ne zaman verilir?</h3>
                <p>
                    Sürekli damga vergisi mükellefleri bir ay içinde düzenledikleri kâğıtları ertesi ay beyan
                    eder ve vergiyi en geç ayın 26&apos;sında öder. Kanundaki beyan günü 20&apos;sidir;
                    o ay uygulanan son gün için Gelir İdaresi&apos;nin vergi takvimine bakın. Diğerleri,
                    kâğıdın düzenlendiği tarihi izleyen 15 gün içinde beyan edip öder.
                </p>

                <h3>E-sözleşmelerde damga vergisi var mı?</h3>
                <p>
                    Evet, elektronik ortamda düzenlenen sözleşmeler de damga vergisine tabidir.
                    Elektronik imza veya güvenli elektronik imza taşıyan belgeler vergi
                    kapsamındadır.
                </p>

                <h3>Damga vergisi sözleşmede ayrıca belirtilmeli mi?</h3>
                <p>
                    Belirtilmesi zorunlu değildir, ancak ödeme sorumluluğunun kime ait olduğu
                    sözleşmede açıkça yazılması faydalıdır.
                </p>

                <h2>Damga Vergisi Hesaplama Örneği</h2>
                <p>
                    1.000.000 TL bedelli bir ticari sözleşme için damga vergisi:
                </p>
                <ul>
                    <li>Sözleşme Bedeli: 1.000.000 TL</li>
                    <li>Damga Vergisi Oranı: Binde 9.48</li>
                    <li>Damga Vergisi = 1.000.000 × 0.00948 = 9.480 TL</li>
                </ul>
            </article>
        </div>
    )
}
