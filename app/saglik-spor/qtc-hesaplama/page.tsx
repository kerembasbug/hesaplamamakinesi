import { QtcCalculator } from "@/components/calculators/health/qtc-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"
import Link from "next/link"
import { FormulGorseli } from "@/components/content/formul-gorseli"
import { SSS } from "@/components/content/sss"

export const metadata = buildMetadata({
    title: "QTc Hesaplama: Bazett, Fridericia ve Çocuk (Pediatrik) Formülü",
    description: "QTc hesaplama: QT ve nabızla Bazett, Fridericia, Framingham ve Hodges sonucu; erkek, kadın ve çocuk (pediatrik) normal aralıkları kaynaklı. Tanı aracı değildir.",
    keywords: ["qtc hesaplama", "qtc hesapla", "qtc hesaplama formülü", "qtc hesaplama bazett", "qtc hesaplama pediatrik", "qtc hesaplama ekg", "fridericia formülü qtc"],
    path: "/saglik-spor/qtc-hesaplama",
})

export default function QtcPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: "QTc Hesaplama",
                    description: "Bazett, Fridericia, Framingham ve Hodges formülleriyle QTc (düzeltilmiş QT) hesaplama; erkek, kadın ve çocuk (1–15 yaş) eşikleri. Tanı aracı değildir.",
                    path: "/saglik-spor/qtc-hesaplama",
                    applicationCategory: "HealthApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Sağlık & Spor", path: "/saglik-spor" },
                { name: "QTc Hesaplama" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">QTc (Düzeltilmiş QT) Hesaplama</h1>
                <p className="text-slate-600 dark:text-slate-400">
                    QTc, QT aralığının kalp hızına göre düzeltilmiş hâlidir. En yaygın yöntem Bazett formülüdür:
                    QTc = QT ÷ √RR, burada RR = 60 ÷ nabız (saniye). QT&apos;yi milisaniye ve nabzı girin; araç dört
                    formülün sonucunu ve yetişkin erkek, kadın ya da çocuk için kaynaklı normal aralığı gösterir.
                    Tanı aracı değildir.
                </p>
            </div>

            <QtcCalculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <h2>QTc Hesaplama Nedir?</h2>
                <p>
                    <strong>QTc hesaplama</strong>, EKG&apos;de ölçülen QT aralığının kalp hızına göre
                    düzeltilmesidir. QT aralığı, kalp kaslarının kasılıp yeniden gevşemesi için geçen süreyi
                    gösterir ve kalp hızı arttıkça doğal olarak kısalır. Bu yüzden ham QT değeri tek başına
                    karşılaştırılamaz; önce hıza göre düzeltilmesi gerekir.
                </p>
                <p>
                    Düzeltilmiş değer <strong>QTc</strong> olarak yazılır ve milisaniye (ms) cinsinden ifade
                    edilir. Bu araç bir hesaplama yardımcısıdır; EKG yorumu ve tanı yalnızca hekime aittir.
                </p>

                <h2>QTc Hesaplama Formülü</h2>
                <FormulGorseli
                    slug="qtc"
                    alt="QTc hesaplama formülü: Bazett ve Fridericia denklemleriyle düzeltilmiş QT aralığı"
                />

                <h2>Bazett, Fridericia ve Diğer Formüller</h2>
                <p>
                    Dört formülde de RR aralığı saniye cinsindendir (RR = 60 ÷ nabız). QT milisaniye girildiğinde
                    sonuç doğrudan milisaniye çıkar. Nabız tam 60 olduğunda RR 1 saniyedir ve dört formül de
                    QT&apos;yi değiştirmez.
                </p>
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr><th>Formül</th><th>Denklem (QT ve QTc ms, RR saniye)</th><th>Ne zaman bakılır?</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>Bazett (1920)</td><td>QT ÷ √RR</td><td>En yaygın; nabız 60–100 aralığında yeterli kabul edilir</td></tr>
                            <tr><td>Fridericia (1920)</td><td>QT ÷ ∛RR</td><td>Nabız 60&apos;ın altında ya da 100&apos;ün üstündeyse</td></tr>
                            <tr><td>Framingham (Sagie, 1992)</td><td>QT + 154 × (1 − RR)</td><td>Nabız 60–100 dışında; doğrusal düzeltme</td></tr>
                            <tr><td>Hodges</td><td>QT + 1,75 × (nabız − 60)</td><td>Doğrusal düzeltme; karşılaştırma için</td></tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    Bazett formülü 100 atım/dk üstünde QTc&apos;yi olduğundan uzun, 60 atım/dk altında olduğundan
                    kısa gösterir (LITFL). Bu yüzden araç, nabız bu aralığın dışındaysa Fridericia ve Framingham
                    sonucuna da bakmanızı hatırlatır. Framingham formülü kaynaklarda saniye ile
                    &quot;QT + 0,154 × (1 − RR)&quot; olarak yazılır; milisaniyede katsayı 154 olur.
                </p>

                <h2>Çocuklarda (Pediatrik) QTc Nasıl Hesaplanır?</h2>
                <p>
                    Çocuklar için ayrı, standart bir &quot;pediatrik QTc formülü&quot; yoktur. Hesap yetişkindeki gibi
                    yapılır; en sık Bazett kullanılır. Değişen, sonucun karşılaştırıldığı aralıktır: 1–15 yaş
                    için 440 ms altı normal, 440–460 ms sınırda, 460 ms üstü uzun kabul edilir (Med J Aust 2017).
                </p>
                <p>
                    Çocuklarda nabız çoğu zaman 100&apos;ün üzerindedir. Bu hızlarda Bazett QTc&apos;yi uzun gösterme
                    eğiliminde olduğu için Fridericia sonucunu yan yana görmek yararlıdır. Yenidoğan ve bebeklerde
                    QT değerleri günlere göre değiştiğinden bu aracın çocuk aralığı 1–15 yaşı kapsar; daha küçük
                    yaşlar için çocuk kardiyoloğunun değerlendirmesi gerekir.
                </p>

                <h2>Adım Adım Örnek QTc Hesabı</h2>
                <ol>
                    <li>EKG&apos;de ölçülen QT: <strong>0,40 saniye (400 ms)</strong></li>
                    <li>Kalp hızı: <strong>75 atım/dakika</strong></li>
                    <li>RR aralığı = 60 ÷ 75 = <strong>0,80 saniye</strong></li>
                    <li>√0,80 = <strong>0,894</strong></li>
                    <li>QTc (Bazett) = 0,40 ÷ 0,894 = <strong>0,447 s = 447 ms</strong></li>
                    <li>QTc (Fridericia) = 0,40 ÷ ∛0,80 = <strong>431 ms</strong></li>
                </ol>

                <h2>Normal QTc Değerleri (Erkek, Kadın, Çocuk)</h2>
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr><th>Grup</th><th>Normal</th><th>Sınırda</th><th>Uzun</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>Yetişkin erkek</td><td>&lt; 430 ms</td><td>430 – 450 ms</td><td>&gt; 450 ms</td></tr>
                            <tr><td>Yetişkin kadın</td><td>&lt; 450 ms</td><td>450 – 470 ms</td><td>&gt; 470 ms</td></tr>
                            <tr><td>Çocuk (1–15 yaş)</td><td>&lt; 440 ms</td><td>440 – 460 ms</td><td>&gt; 460 ms</td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="text-sm">
                    Kaynak: Waddell-Smith KE, Gow RM, Skinner JR. How to measure a QT interval. Med J Aust
                    2017;207(3):107-110 (Box 5). Aynı kaynak, uzun QT sendromu tanısı için QTc&apos;nin iki ayrı
                    EKG&apos;de 500 ms&apos;yi aşmasını ya da belirti varlığında 480 ms&apos;yi aşmasını ölçüt olarak verir;
                    tanı yalnızca hekim tarafından konur.
                </p>
                <p>
                    500 ms üzerindeki QTc, torsades de pointes denen ritim bozukluğu riskinin arttığı değer olarak
                    bilinir ve hekime hemen danışılmalıdır. 350 ms altı değerler anormal kısa kabul edilir (LITFL).
                    Sınırda bir sonuç tek başına bir şey söylemez; kaynaklar sınırda durumlarda birkaç gün ya da
                    hafta arayla tekrar EKG çekilmesini önerir.
                </p>

                <h2>QT Uzamasına Yol Açan Nedenler</h2>
                <ul>
                    <li><strong>İlaçlar:</strong> Bazı antiaritmikler, antipsikotikler, antidepresanlar, makrolid ve kinolon grubu antibiyotikler.</li>
                    <li><strong>Elektrolit bozuklukları:</strong> Düşük potasyum, magnezyum veya kalsiyum.</li>
                    <li><strong>Konjenital uzun QT sendromu:</strong> Genetik iyon kanalı bozuklukları.</li>
                    <li><strong>Bradikardi</strong> ve ileri derecede AV blok.</li>
                    <li><strong>Hipotermi</strong>, hipotiroidi ve bazı nörolojik olaylar.</li>
                </ul>
                <p>
                    Birden fazla QT uzatıcı ilacın birlikte kullanımı riski katlar. Yeni bir ilaca başlarken
                    hekiminize mevcut ilaç listenizi eksiksiz bildirin.
                </p>

                <h2>QT Aralığı EKG&apos;de Nasıl Ölçülür?</h2>
                <p>
                    QT aralığı, QRS kompleksinin başlangıcından T dalgasının sonuna kadar ölçülür. En uzun QT
                    genellikle DII veya V5-V6 derivasyonlarında görülür. T dalgasının bitiş noktası, dalganın
                    inen kolunun izoelektrik hatla kesiştiği yerdir; U dalgası varsa ona dâhil edilmemelidir.
                    Ölçüm hatasını azaltmak için üç ardışık siklusun ortalaması alınır.
                </p>

                <SSS
                    baslik="QTc Hesaplama Hakkında Sıkça Sorulan Sorular"
                    sorular={[
                        {
                            question: "QTc nasıl hesaplanır?",
                            answer:
                                "Bazett formülüyle: QTc = QT ÷ √RR. RR aralığı 60 ÷ kalp hızı ile bulunur. QT 0,40 s ve nabız 75 ise RR 0,80 s, QTc ise 447 ms olur.",
                        },
                        {
                            question: "Normal QTc değeri kaçtır?",
                            answer:
                                "Erkeklerde 430 ms, kadınlarda 450 ms, 1–15 yaş çocuklarda 440 ms altı normal kabul edilir. Erkeklerde 450 ms, kadınlarda 470 ms, çocuklarda 460 ms üzeri uzun QT olarak değerlendirilir (Med J Aust 2017).",
                        },
                        {
                            question: "Çocuklarda QTc hangi formülle hesaplanır?",
                            answer:
                                "Ayrı bir pediatrik formül yoktur; çoğunlukla Bazett kullanılır ve sonuç çocuk aralığıyla (440 ms altı normal, 460 ms üstü uzun) karşılaştırılır. Nabız yüksekse Fridericia sonucuna da bakılır.",
                        },
                        {
                            question: "QTc hesaplama formülünde QT saniye mi milisaniye mi girilir?",
                            answer:
                                "Bazett ve Fridericia'da QT'yi milisaniye, RR'yi saniye girerseniz sonuç milisaniye çıkar. RR'yi milisaniye girmek sonucu yanlış yapar. Bu araç QT'yi ms, nabzı atım/dk olarak alır ve RR'yi kendisi hesaplar.",
                        },
                        {
                            question: "Bazett mi Fridericia mı kullanmalıyım?",
                            answer:
                                "Kalp hızı 60-100 arasındaysa Bazett yeterli kabul edilir. Nabız 60'ın altında ya da 100'ün üstündeyse Bazett sapar; Fridericia veya Framingham sonucuna da bakılır. Hangi sonucun esas alınacağına hekim karar verir.",
                        },
                        {
                            question: "QTc 500 ms ne anlama gelir?",
                            answer:
                                "500 ms üzeri QTc, torsades de pointes riskinin arttığı değer olarak bilinir ve hekime hemen danışılmalıdır. Bu bir tanı değil, uyarı sinyalidir.",
                        },
                        {
                            question: "RR aralığı nedir?",
                            answer:
                                "Ardışık iki R dalgası arasındaki süredir ve saniye cinsinden ölçülür. Kalp hızından hesaplanabilir: RR = 60 ÷ nabız.",
                        },
                    ]}
                />

                <h2>İlgili Hesaplama Araçları</h2>
                <ul>
                    <li><Link href="/saglik-spor/vki-hesaplama">VKİ hesaplama</Link></li>
                    <li><Link href="/saglik-spor/calpol-doz-hesaplama">Kiloya göre doz hesaplama</Link></li>
                    <li><Link href="/saglik-spor/vucut-olcumu-hesaplama">Bel kalça oranı hesaplama</Link></li>
                    <li><Link href="/saglik-spor">Tüm sağlık ve spor hesaplayıcıları</Link></li>
                </ul>

                <h2>Kaynaklar</h2>
                <ul className="text-sm">
                    <li>
                        Waddell-Smith KE, Gow RM, Skinner JR. How to measure a QT interval. <em>Med J Aust</em>
                        2017;207(3):107-110.{" "}
                        <a href="https://www.mja.com.au/journal/2017/207/3/how-measure-qt-interval" target="_blank" rel="noopener">mja.com.au</a>
                        {" "}(erkek, kadın, çocuk aralıkları; Bazett&apos;in nabızla sapması)
                    </li>
                    <li>
                        LITFL ECG Library: QT Interval.{" "}
                        <a href="https://litfl.com/qt-interval-ecg-library/" target="_blank" rel="noopener">litfl.com</a>
                        {" "}(Bazett, Fridericia, Framingham, Hodges denklemleri; 350 ve 500 ms eşikleri)
                    </li>
                    <li>
                        Sagie A, Larson MG, Goldberg RJ ve ark. An improved method for adjusting the QT interval for
                        heart rate (the Framingham Heart Study). <em>Am J Cardiol</em> 1992;70(7):797-801.
                    </li>
                </ul>

                <p className="text-sm">
                    <strong>Önemli:</strong> Bu araç tanı aracı değildir ve bilgilendirme amaçlıdır. QT ölçümü ve
                    EKG yorumu yalnızca hekim tarafından yapılır; ilaç başlamak, bırakmak ya da dozunu değiştirmek
                    için sonuca göre karar vermeyin, hekiminize danışın.
                </p>
            </article>
        </div>
    )
}
