import { DepositCalculator } from "@/components/calculators/finance/deposit-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"

import { MEVDUAT_STOPAJI, mevduatStopajOrani } from "@/lib/constants/tr-2026"

const yuzde = (oran: number) => `%${(oran * 100).toLocaleString("tr-TR", { maximumFractionDigits: 1 })}`
const SON_GUN = new Date(`${MEVDUAT_STOPAJI.gecerlilikSonu}T00:00:00`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })
const tlTam = (n: number) => Math.round(n).toLocaleString("tr-TR")
// Sayfadaki örnek: 100.000 TL, yıllık %45, 90 gün.
const ORNEK_BRUT = (100000 * 0.45 * 90) / 365
const ORNEK_ORAN = mevduatStopajOrani(90)
const ORNEK_STOPAJ = ORNEK_BRUT * ORNEK_ORAN
const ORNEK_NET = Math.round(ORNEK_BRUT) - Math.round(ORNEK_STOPAJ)

export const metadata = buildMetadata({
    title: "Mevduat Faizi Hesaplama - Vadeli Getiri",
    description: "Vadeli mevduat hesabınızın brüt ve net faiz getirisini, stopaj kesintisini ve vade sonu tutarını hesaplayın. Ücretsiz ve anlık sonuç veren araç.",
    keywords: ["mevduat faizi hesaplama", "vadeli mevduat hesaplama", "faiz hesaplama", "mevduat getirisi", "stopaj hesaplama", "banka faizi hesaplama"],
    path: "/finans/mevduat-faizi-hesaplama",
})

export default function MevduatFaiziHesaplamaPage() {
    return (
        <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <JsonLd
                data={calculatorSchema({
                    name: "Mevduat Faizi Hesaplama",
                    description: "Online mevduat faizi hesaplama aracı. Vadeli mevduat hesabınızın brüt ve net faiz getirisini, stopaj kesintisini ve vade sonu tutarını hesaplayın. Ücretsiz ve anlık sonuçlar.",
                    path: "/finans/mevduat-faizi-hesaplama",
                    applicationCategory: "FinanceApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Finans", path: "/finans" },
                { name: "Mevduat Faizi Hesaplama" },
            ]} />

            {/* Page Title */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    Mevduat Faizi Hesaplama
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                    Vadeli mevduat hesabınızın net faiz getirisini ve vade sonu toplam tutarını hesaplayın.
                </p>
            </div>

            {/* Calculator */}
            <DepositCalculator />

            {/* SEO Content */}
            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <h2>Vadeli Mevduat Nedir?</h2>
                <p>
                    Vadeli mevduat, belirli bir süre boyunca bankada tutmayı taahhüt ettiğiniz paranız
                    karşılığında faiz geliri elde ettiğiniz bir tasarruf yöntemidir. Vadesiz hesaplardan
                    farklı olarak, paranızı belirli bir süre çekemezsiniz ancak bu karşılığında daha
                    yüksek faiz oranından yararlanırsınız.
                </p>
                <p>
                    Türkiye&apos;de vadeli mevduat hesapları TL ve döviz cinsinden açılabilir. En yaygın
                    vade seçenekleri 1 ay, 3 ay, 6 ay ve 1 yıldır. Bazı bankalar 1 hafta veya 2 hafta
                    gibi kısa vadeli seçenekler de sunmaktadır.
                </p>

                <h2>Mevduat Faizi Nasıl Hesaplanır?</h2>
                <p>
                    Vadeli mevduat faizi basit faiz yöntemiyle hesaplanır. Formül şu şekildedir:
                </p>
                <p>
                    <strong>Brüt Faiz = Anapara × (Yıllık Faiz Oranı / 100) × (Vade Günü / 365)</strong>
                </p>
                <p>
                    Hesaplanan brüt faiz üzerinden vadeye göre stopaj (gelir vergisi kesintisi)
                    yapılır. Kalan tutar net faiz olarak hesabınıza yansır.
                </p>
                <p>
                    <strong>Net Faiz = Brüt Faiz × (1 − Stopaj Oranı)</strong>
                </p>
                <table>
                    <thead><tr><th>TL mevduat vadesi</th><th>Stopaj oranı</th></tr></thead>
                    <tbody>
                        <tr><td>Vadesiz ve 6 aya kadar</td><td>{yuzde(MEVDUAT_STOPAJI.altiAyaKadar)}</td></tr>
                        <tr><td>1 yıla kadar</td><td>{yuzde(MEVDUAT_STOPAJI.birYilaKadar)}</td></tr>
                        <tr><td>1 yıldan uzun</td><td>{yuzde(MEVDUAT_STOPAJI.birYildanUzun)}</td></tr>
                    </tbody>
                </table>
                <p>
                    Bu oranlar 11444 sayılı Cumhurbaşkanı Kararı ile {SON_GUN} tarihine kadar uzatılmıştır
                    (Resmî Gazete, 20 Haziran 2026). Sonrası için yeni karar yayımlanabilir.
                </p>
                <p>
                    Örneğin, 100.000 TL&apos;yi %45 yıllık faizle 90 gün vadeli mevduata yatırdığınızda:
                </p>
                <ul>
                    <li>Brüt Faiz = 100.000 × 0,45 × (90/365) = {tlTam(ORNEK_BRUT)} TL</li>
                    <li>Stopaj = {tlTam(ORNEK_BRUT)} × {yuzde(ORNEK_ORAN)} = {tlTam(ORNEK_STOPAJ)} TL</li>
                    <li>Net Faiz = {tlTam(ORNEK_BRUT)} − {tlTam(ORNEK_STOPAJ)} = {tlTam(ORNEK_NET)} TL</li>
                    <li>Vade Sonu Toplam = 100.000 + {tlTam(ORNEK_NET)} = {tlTam(100000 + ORNEK_NET)} TL</li>
                </ul>

                <h2>Stopaj Nedir ve Neden Kesilir?</h2>
                <p>
                    Stopaj, mevduat faizi gelirleri üzerinden kaynağında kesilen vergidir. Banka,
                    hesaplanan faizi hesabınıza yatırmadan önce vadeye göre stopaj kesintisi yapar
                    ve bu tutarı devlete öder. Bu sayede:
                </p>
                <ul>
                    <li>Mükellefler ayrı vergi beyanı vermekle uğraşmaz</li>
                    <li>Devlet vergi gelirini zamanında toplar</li>
                    <li>Vergi kaçağı önlenir</li>
                </ul>
                <p>
                    Mevduat faizi gelirleri için beyanname verme zorunluluğu bulunmadığından, stopaj
                    nihai vergi niteliğindedir. Yani ek bir vergi ödemeniz gerekmez.
                </p>

                <h2>Vadeli Mevduatın Avantajları</h2>
                <ul>
                    <li>
                        <strong>Güvenli Yatırım:</strong> Mevduat hesapları TMSF (Tasarruf Mevduatı
                        Sigorta Fonu) güvencesi altındadır. Kişi başı 600.000 TL&apos;ye kadar mevduat
                        devlet güvencesi altındadır.
                    </li>
                    <li>
                        <strong>Sabit Getiri:</strong> Vade boyunca faiz oranı değişmez. Bu sayede
                        getirinizi önceden bilirsiniz.
                    </li>
                    <li>
                        <strong>Kolay Erişim:</strong> Her bankada kolayca vadeli mevduat açabilirsiniz.
                        İnternet bankacılığı üzerinden bile işlem yapılabilir.
                    </li>
                    <li>
                        <strong>Esnek Vadeler:</strong> 1 haftadan 1 yıla kadar farklı vade seçenekleri
                        mevcuttur.
                    </li>
                </ul>

                <h2>Vadeli Mevduatın Dezavantajları</h2>
                <ul>
                    <li>
                        <strong>Likidite Sorunu:</strong> Vadesinden önce paranızı çekerseniz faizinizi
                        kaybedersiniz veya düşük faiz uygulanır.
                    </li>
                    <li>
                        <strong>Enflasyon Riski:</strong> Yüksek enflasyon dönemlerinde reel getiriniz
                        negatif olabilir (faiz oranı enflasyonun altında kalırsa).
                    </li>
                    <li>
                        <strong>Fırsat Maliyeti:</strong> Paranız bağlı kaldığı sürede daha yüksek
                        getirili yatırım fırsatlarını kaçırabilirsiniz.
                    </li>
                </ul>

                <h2>Sıkça Sorulan Sorular</h2>

                <h3>En yüksek mevduat faizi hangi bankada?</h3>
                <p>
                    Mevduat faiz oranları bankadan bankaya ve dönemden döneme değişir. Yeni müşteri
                    kampanyaları veya özel dönemler (bayram, yılsonu) daha yüksek oranlar sunabilir.
                    Karşılaştırma yapmak için birden fazla bankanın güncel oranlarını kontrol edin.
                </p>

                <h3>Döviz mevduatında stopaj oranı aynı mı?</h3>
                <p>
                    Hayır. Döviz mevduatına TL mevduattan farklı oranlar uygulanır; yukarıdaki tablo ve
                    hesaplayıcı yalnız TL mevduat içindir. Döviz hesabınız için güncel oranı bankanızdan öğrenin.
                </p>

                <h3>Kur korumalı mevduat (KKM) nasıl çalışır?</h3>
                <p>
                    KKM hesaplarında TL mevduat faizi ve kur farkı koruması birlikte sunulur.
                    Vade sonunda kur artışı faiz getirisinden yüksekse, aradaki fark devlet
                    tarafından karşılanır.
                </p>

                <h3>Vadeli mevduatı erken bozarsam ne olur?</h3>
                <p>
                    Vadeden önce hesabınızı kapatırsanız, genellikle vadesiz mevduat faizi
                    (çok düşük bir oran) uygulanır veya hiç faiz alamazsınız. Bazı bankalar
                    kısmi çekim imkanı sunar, bu durumda çekilen tutara düşük faiz, kalan
                    tutara normal faiz uygulanabilir.
                </p>

                <h2>Mevduat Faizi Hesaplama İpuçları</h2>
                <ul>
                    <li>Uzun vadeli mevduatlar genellikle daha yüksek faiz sunar</li>
                    <li>Vade sonunda otomatik yenileme seçeneğini değerlendirin</li>
                    <li>Enflasyon oranını takip ederek reel getirinizi hesaplayın</li>
                    <li>TMSF limitini aşan tutarlar için birden fazla banka tercih edin</li>
                    <li>Özel kampanya dönemlerini takip edin</li>
                </ul>
            </article>
        </div>
    )
}
