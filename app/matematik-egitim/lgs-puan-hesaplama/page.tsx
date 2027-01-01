import { LgsCalculator } from "@/components/calculators/education/lgs-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"

export const metadata = buildMetadata({
    title: "LGS Puan Hesaplama 2027",
    description: "2027 LGS puan hesaplama aracı. Türkçe, Matematik, Fen, Sosyal, Din Kültürü ve Yabancı Dil netlerinize göre netinizi ve tahmini LGS puanınızı hesaplayın.",
    keywords: ["lgs puan hesaplama 2027", "lgs hesaplama", "lgs net hesaplama", "lgs puan hesaplayıcı", "liselere geçiş sistemi", "lgs 2027"],
    path: "/matematik-egitim/lgs-puan-hesaplama",
})

export default function LgsHesaplamaPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: "LGS Puan Hesaplama 2027",
                    description: "2027 LGS puan hesaplama aracı. Türkçe, Matematik, Fen, Sosyal, Din Kültürü ve Yabancı Dil netlerinize göre netinizi ve tahmini LGS puanınızı hesaplayın.",
                    path: "/matematik-egitim/lgs-puan-hesaplama",
                    applicationCategory: "EducationalApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Matematik & Eğitim", path: "/matematik-egitim" },
                { name: "LGS Puan Hesaplama" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    LGS Puan Hesaplama 2027
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                    Doğru ve yanlış sayılarınızı girerek netlerinizi ve tahmini 2027 LGS puanınızı hesaplayın.
                </p>
            </div>

            <LgsCalculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <p className="text-sm">
                    <strong>Kaynak:</strong>{" "}
                    <a href="https://www.meb.gov.tr/meb_iys_dosyalar/2026_04/03170012_LGS_Basvuru_ve_Uygulama_Kilavuzu_2026_.pdf" target="_blank" rel="noopener">MEB LGS Başvuru ve Uygulama Kılavuzu 2026</a>.
                    Son güncelleme: 1 Ocak 2027.
                </p>

                <h2>LGS (Liselere Geçiş Sistemi) Nedir?</h2>
                <p>
                    LGS, Türkiye&apos;de ortaokul 8. sınıf öğrencilerinin liselere yerleştirilmesi için uygulanan
                    merkezi sınav sistemidir. Milli Eğitim Bakanlığı (MEB) tarafından her yıl Haziran ayında
                    düzenlenen bu sınav, öğrencilerin Fen Lisesi, Anadolu Lisesi, Sosyal Bilimler Lisesi
                    gibi nitelikli liselere yerleşmesini belirler.
                </p>

                <h2>2027 LGS Sınav Formatı</h2>
                <p>
                    LGS sınavında toplam 90 soru sorulmaktadır. Sınav iki oturumdur: sözel 50 soru
                    75 dakika, sayısal 40 soru 80 dakika. 2027 kılavuzu yayımlanana kadar 2026 kılavuzu esas alınmıştır.
                    Soru dağılımı şu şekildedir:
                </p>
                <table>
                    <thead>
                        <tr>
                            <th>Ders</th>
                            <th>Soru Sayısı</th>
                            <th>Ağırlık Katsayısı</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>Türkçe</td><td>20</td><td>4</td></tr>
                        <tr><td>Matematik</td><td>20</td><td>4</td></tr>
                        <tr><td>Fen Bilimleri</td><td>20</td><td>4</td></tr>
                        <tr><td>T.C. İnkılap Tarihi ve Atatürkçülük</td><td>10</td><td>1</td></tr>
                        <tr><td>Din Kültürü ve Ahlak Bilgisi</td><td>10</td><td>1</td></tr>
                        <tr><td>Yabancı Dil (İngilizce)</td><td>10</td><td>1</td></tr>
                    </tbody>
                </table>

                <h2>LGS Puan Hesaplama Formülü</h2>
                <p>
                    LGS puanı hesaplanırken önce her ders için net sayısı bulunur. Net hesaplama formülü:
                </p>
                <p>
                    <strong>Net = Doğru Sayısı - (Yanlış Sayısı ÷ 3)</strong>
                </p>
                <p>
                    Yani 3 yanlış cevap, 1 doğru cevabı götürür. Boş bırakılan sorular net hesaplamasına dahil edilmez.
                </p>
                <p>
                    MEB her testin netini, o yıl sınava girenlerin ortalamasına göre standart puana çevirir,
                    katsayıyla çarpar ve toplamı 100 ile 500 arasına yayar. Ortalamalar sınavdan önce
                    bilinemeyeceği için hesaplayıcı ağırlıklı netinizi doğrudan bu aralığa yerleştirir;
                    sonuç bir tahmindir.
                </p>

                <h2>Yüzdelik Dilim Nedir?</h2>
                <p>
                    Yüzdelik dilim, bir öğrencinin sınavda diğer öğrencilere göre nerede konumlandığını gösterir.
                    Örneğin, %1&apos;lik dilimde olan bir öğrenci, sınava giren öğrencilerin %99&apos;undan daha başarılıdır.
                </p>
                <ul>
                    <li><strong>Fen Liseleri:</strong> Genellikle ilk %1-3 dilimindeki öğrencileri alır</li>
                    <li><strong>Anadolu Liseleri (İyi):</strong> %5-10 dilimi</li>
                    <li><strong>Anadolu Liseleri (Orta):</strong> %10-25 dilimi</li>
                </ul>

                <h2>LGS 2027 İçin Hazırlık Tavsiyeleri</h2>
                <ul>
                    <li>Düzenli olarak deneme sınavları çözün ve eksiklerinizi belirleyin</li>
                    <li>Matematik ve Fen derslerine ayrı önem verin (yüksek ağırlık katsayısı)</li>
                    <li>Paragraf okuma ve yorumlama becerilerinizi geliştirin</li>
                    <li>Zaman yönetimini pratik yaparak öğrenin</li>
                    <li>Stres yönetimi için düzenli mola verin</li>
                    <li>Yanlış yaptığınız soruları tekrar çözün</li>
                </ul>

                <h2>Sıkça Sorulan Sorular</h2>

                <h3>LGS&apos;de boş bırakmak mı yanlış yapmak mı daha iyi?</h3>
                <p>
                    3 yanlış 1 doğruyu götürdüğü için, emin olmadığınız sorularda boş bırakmak genellikle
                    daha mantıklıdır. Ancak 4 şıktan 2&apos;sini elediyseniz, tahmin yapmanız avantajlı olabilir.
                </p>

                <h3>LGS puanı liseden liseye değişir mi?</h3>
                <p>
                    Hayır, LGS puanı sabittir. Ancak her lisenin taban puanı farklıdır ve bu taban puanlar
                    her yıl o liseye başvuran öğrencilerin puanlarına göre değişir.
                </p>

                <h3>LGS 2027 ne zaman yapılacak?</h3>
                <p>
                    MEB&apos;in 2027 tarihini duyuran bir açıklamasına 1 Ocak 2027 itibarıyla ulaşamadık. 2026 sınavı
                    14 Haziran Pazar günü yapılmıştı. Kesin tarihi MEB duyurur.
                </p>
            </article>
        </div>
    )
}
