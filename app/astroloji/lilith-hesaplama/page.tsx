import { AstrologyCalculator } from "@/components/calculators/astrology/astrology-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"

export const metadata = buildMetadata({
    title: "Lilith Burcu Hesaplama - Kara Ay",
    description: "Doğum haritanızda Lilith (Kara Ay) burcu hesaplama aracı. İçsel gücünüzü, bastırdığınız arzuları ve bilinçaltındaki gölge yanları ücretsiz keşfedin.",
    keywords: ["lilith burcu hesaplama", "kara ay hesaplama", "lilith hesaplama", "lilith nedir", "astroloji lilith"],
    path: "/astroloji/lilith-hesaplama",
})

export default function LilithPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: "Lilith Burcu Hesaplama",
                    description: "Doğum haritasında Lilith (Kara Ay) burcu hesaplama. İçsel gücünüzü ve bilinçaltınızdaki gölge yanları keşfedin.",
                    path: "/astroloji/lilith-hesaplama",
                    applicationCategory: "LifestyleApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Astroloji", path: "/astroloji" },
                { name: "Lilith Hesaplama" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Lilith (Kara Ay) Burcu Hesaplama</h1>
                <p className="text-slate-600 dark:text-slate-400">Bilinçaltınızdaki en gizli noktaları ve içgüdüsel tepkilerinizi temsil eden Lilith'i öğrenin.</p>
            </div>

            <AstrologyCalculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <h2>Lilith (Kara Ay) Nedir? Astrolojideki Gizemli Güç</h2>
                <p>
                    Astrolojide Lilith, fiziksel bir gök cismi değil, Ay&apos;ın Dünya&apos;dan en uzak olduğu nokta olan &quot;Apogee&quot; noktasıdır.
                    Mitolojik olarak Adem&apos;in ilk eşi olduğuna inanılan Lilith; bağımsızlığı, boyun eğmeyen vahşi doğayı ve kişinin en derin,
                    belki de toplumdan gizlediği arzularını temsil eder. Doğum haritalarında Lilith, &quot;Kara Ay&quot; olarak da adlandırılır.
                </p>

                <h2>Lilith&apos;in Doğum Haritasındaki Mesajı</h2>
                <p>
                    Lilith burcunuz, nerede taviz vermediğinizi, nerede haksızlığa uğradığınızı hissettiğinizi ve en güçlü savunma mekanizmalarınızı
                    nerede kurduğunuzu anlatır. Bu nokta, kişinin &quot;gölge yanı&quot; ile yüzleştiği alandır. Lilith&apos;i anlamak, bastırılmış duyguların
                    yapıcı bir güce dönüştürülmesini sağlar.
                </p>

                <h2>Lilith Burçlara Göre Temel Temalar</h2>
                <div className="overflow-x-auto my-6">
                    <table className="min-w-full border-collapse border border-slate-200 dark:border-slate-700">
                        <thead>
                            <tr className="bg-slate-100 dark:bg-slate-800">
                                <th className="p-3 border border-slate-200 dark:border-slate-700">Lilith Burcu</th>
                                <th className="p-3 border border-slate-200 dark:border-slate-700">Gizli Güç ve Gölge Yan</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Koç</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Aşırı rekabetçilik, bastırılmış öfke ve hayatta kalma dürtüsü.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Boğa</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Maddi güvenlik takıntısı, haz düşkünlüğü ve sahiplenme arzusu.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">İkizler</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Bilgiyle manipülasyon, yüzeysellikten kaçış ve zihinsel huzursuzluk.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Yengeç</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Ailevi reddedilme korkusu, derin anaçlık veya annelikle ilgili sınavlar.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Aslan</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Onaylanma ihtiyacı, yaratıcı blokajlar ve dikkat çekme dürtüsü.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Başak</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Aşırı eleştirellik, sağlık evhamları ve mükemmeliyetçilik sancıları.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Terazi</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Onay arama, çatışmadan kaçınma ve ilişkide dengeyi kaybetme korkusu.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Akrep</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Kontrol ihtiyacı, kıskançlık ve güçlü bir dönüşüm isteği.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Yay</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Kısıtlanmaya tahammülsüzlük, inançlarda aşırılık ve kaçma dürtüsü.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Oğlak</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Başarı baskısı, otoriteyle çatışma ve duyguları saklama.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Kova</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Dışlanma korkusu, kurallara başkaldırı ve mesafe koyma.</td>
                            </tr>
                            <tr>
                                <td className="p-3 border border-slate-200 dark:border-slate-700 font-semibold">Balık</td>
                                <td className="p-3 border border-slate-200 dark:border-slate-700">Sınır koymakta zorlanma, kendini feda etme ve gerçeklerden kaçış.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2>Lilith Evlerde: Sınandığımız Alanlar</h2>
                <ul>
                    <li><strong>1. Ev:</strong> Kişisel imaj ve dış dünyaya verilen ilk izlenimde gizemli ve çekici bir hava.</li>
                    <li><strong>5. Ev:</strong> Aşk hayatında ve yaratıcılıkta sıra dışı, bazen riskli tercihler.</li>
                    <li><strong>8. Ev:</strong> Cinsellik, ortak paralar ve krizler yönetiminde derin sezgiler ve dönüşüm gücü.</li>
                    <li><strong>12. Ev:</strong> Gizli düşmanlar, rüyalar ve bilinçaltındaki en kuytu köşelerdeki savaşlar.</li>
                </ul>

                <h2>Sıkça Sorulan Sorular</h2>

                <h3>Lilith hesaplama için ne gereklidir?</h3>
                <p>
                    Lilith burcu için doğum tarihi yeterlidir; bu nokta bir burçta yaklaşık dokuz ay kalır. Doğum saati ve yeri, hangi evde
                    olduğunu bulmak için gerekir. Bu sayfada &quot;ortalama Kara Ay&quot; kullanılır; &quot;gerçek&quot; (osküle) Lilith
                    veren sitelerde sonuç farklı çıkabilir.
                </p>

                <h3>Lilith kötü bir şey mi?</h3>
                <p>
                    Hayır, astrolojide &quot;iyi&quot; veya &quot;kötü&quot; yoktur. Lilith sadece bizim daha ilkel, daha dürüst ve daha bağımsız tarafımızı temsil eder.
                    Bu tarafı reddetmek yerine kabul etmek, kişisel bütünlük için çok önemlidir.
                </p>

                <h3>Lilith ve Pluto arasındaki ilişki nedir?</h3>
                <p>
                    Her ikisi de dönüşüm, krizler ve yeraltı dünyası (bilinçaltı) ile ilgilidir. Ancak Pluto jenerasyonel bir değişim gücüyken, Lilith
                    kişinin bireysel düzeydeki isyanını ve özgünlüğünü temsil eder.
                </p>

                <h2>Lilith Burcu Hesaplayarak Kendini Tanı</h2>
                <p>
                    Lilith burcunuzu öğrendikten sonra, hayatınızda nerede &quot;hayır&quot; dediğinizde kendinizi daha güçlü hissettiğinizi fark edebilirsiniz.
                    Bu nokta, başkalarının beklentilerinden bağımsız olarak gerçek benliğinizi bulduğunuz yerdir.
                </p>
                <p>
                    Hemen yukarıdaki hesaplama aracını kullanarak doğum bilgilerinizle Lilith (Kara Ay) analizinizi yapın ve haritanızdaki bu mistik noktanın
                    size ne fısıldadığını keşfedin.
                </p>
            </article>
        </div>
    )
}
