import { Pension3600Calculator } from "@/components/calculators/finance/pension-3600-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"

export const metadata = buildMetadata({
    title: "3600 Günle Emeklilik Hesaplama 2027",
    description: "3600 gün prim ile emeklilik şartları ve hesaplama tablosu. 15 yıl sigortalılık ve 3600 gün primle ne zaman emekli olunur?",
    keywords: ["3600 günle emeklilik hesaplama tablosu", "3600 günden emeklilik", "15 yıl 3600 gün emeklilik", "kısmi emeklilik hesaplama", "eyt 3600 gün"],
    path: "/finans/3600-gunle-emeklilik-hesaplama",
})

export default function Emeklilik3600Page() {
    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: "3600 Günle Emeklilik Hesaplama 2027",
                    description: "3600 gün prim ile emeklilik şartları ve hesaplama tablosu. 15 yıl sigortalılık ve 3600 gün primle ne zaman emekli olunur?",
                    path: "/finans/3600-gunle-emeklilik-hesaplama",
                    applicationCategory: "FinanceApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Finans", path: "/finans" },
                { name: "3600 Günle Emeklilik" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">3600 Günle Emeklilik Hesaplama</h1>
                <p className="text-slate-600 dark:text-slate-400">15 yıl ve 3600 gün şartına göre kısmi emeklilik durumunuzu sorgulayın.</p>
            </div>

            <Pension3600Calculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <p className="text-sm">
                    <strong>Kaynak:</strong>{" "}
                    <a href="https://www.mevzuat.gov.tr/MevzuatMetin/1.5.506.pdf" target="_blank" rel="noopener">506 sayılı Kanun, geçici madde 81/C</a>.
                    Son güncelleme: 1 Ocak 2027.
                </p>

                <h2>3600 Günle Emeklilik Şartları Nelerdir?</h2>
                <p>
                    Yaştan ya da kısmi emeklilik olarak bilinen bu yol SSK (4/a) sigortalıları içindir ve
                    dört şart arar:
                </p>
                <ol>
                    <li><strong>08.09.1999 ve öncesinde</strong> ilk defa sigortalı olmak</li>
                    <li><strong>15 yıl</strong> sigortalılık süresini tamamlamak</li>
                    <li><strong>3600 gün</strong> prim ödemiş olmak</li>
                    <li>Aşağıdaki tabloda yer alan <strong>yaşı</strong> doldurmak</li>
                </ol>
                <p>
                    Yaş herkes için aynı değildir. 15 yıl, 3600 gün ve taban yaş (kadında 50, erkekte 55)
                    hangi tarihte birlikte tamamlandıysa, aranan yaş o tarihe göre belirlenir.
                </p>

                <h2>3600 Gün Neden Önemli?</h2>
                <p>
                    08.09.1999 ve öncesinde sigortalı olanlar normal emeklilikte giriş tarihine göre
                    5000 ile 5975 gün arasında prim öder. Bu güne ulaşamayanlar, daha ileri bir yaşı beklemek
                    koşuluyla 3600 günle (10 yıllık prim) emekli olabilir.
                </p>

                <h2>Yaş Şartı Tablosu</h2>
                <div className="table-scroll">
                    <table>
                        <thead><tr><th>15 yıl, 3600 gün ve 50/55 yaşın birlikte tamamlandığı tarih</th><th>Kadın</th><th>Erkek</th></tr></thead>
                        <tbody>
                            <tr><td>23.05.2002 ve öncesi</td><td>50</td><td>55</td></tr>
                            <tr><td>24.05.2002 - 23.05.2005</td><td>52</td><td>56</td></tr>
                            <tr><td>24.05.2005 - 23.05.2008</td><td>54</td><td>57</td></tr>
                            <tr><td>24.05.2008 - 23.05.2011</td><td>56</td><td>58</td></tr>
                            <tr><td>24.05.2011 - 23.05.2014</td><td>58</td><td>59</td></tr>
                            <tr><td>24.05.2014 ve sonrası</td><td>58</td><td>60</td></tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    Bugün bu yolu bekleyenlerin çoğu son satırdadır: kadınlar 58, erkekler 60 yaşında emekli olur.
                </p>

                <h2>3600 Gün Prim Nasıl Hesaplanır?</h2>
                <p>
                    SGK sisteminde 1 yıl = 360 gün olarak hesaplanır. Dolayısıyla 3600 gün = 10 yıl
                    prim ödeme süresine karşılık gelir. Askerlik, doğum borçlanması ve yurtdışı
                    borçlanması bu süreye dahil edilebilir.
                </p>

                <h3>EYT Kapsamında 3600 Gün</h3>
                <p>
                    2023&apos;te çıkan EYT düzenlemesi, yaş şartını yalnızca 5000-5975 günle normal emeklilikte
                    kaldırdı. 15 yıl ve 3600 günle emeklilik bu düzenlemenin dışındadır; burada yaş şartı sürer.
                </p>
                <ul>
                    <li><strong>EYT:</strong> Prim günü ve sigortalılık süresi tam, yaş aranmaz</li>
                    <li><strong>3600 günle emeklilik:</strong> Prim günü az, yaş beklenir</li>
                </ul>

                <h3>Sıkça Sorulan Sorular</h3>

                <h4>3600 günle emekli olunca maaş düşük mü olur?</h4>
                <p>
                    Evet, emekli maaşı prim gününe bağlı olarak hesaplandığından, 3600 günle emekli
                    olanların maaşı daha çok prim ödeyenlere göre daha düşük olur. Maaş artırmak
                    için ek prim günü ödenebilir.
                </p>

                <h4>Askerlik süresi 3600 güne dahil mi?</h4>
                <p>
                    Askerlik süresi SGK&apos;ya borçlanılarak prim gününe eklenebilir. Borçlanma
                    tutarı asgari ücret üzerinden hesaplanır ve toplu veya taksitli ödenebilir.
                </p>

                <h4>Doğum borçlanması yapabilir miyim?</h4>
                <p>
                    Kadınlar, çocuklarının doğumundan itibaren 2 yıla kadar olan süreyi (maksimum
                    3 çocuk için 6 yıl = 2160 gün) borçlanabilir ve prim gününe ekleyebilir.
                </p>

                <h4>3600 günümü nasıl sorgularım?</h4>
                <p>
                    e-Devlet üzerinden &quot;SGK Tescil ve Hizmet Dökümü&quot; sorgulayarak toplam prim
                    gün sayınızı, sigortalılık başlangıç tarihinizi ve emeklilik durumunuzu
                    öğrenebilirsiniz.
                </p>
            </article>
        </div>
    )
}
