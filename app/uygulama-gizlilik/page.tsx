import Link from "next/link"
import { Shield } from "lucide-react"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"

export const metadata = buildMetadata({
    title: "Android Uygulaması Gizlilik Politikası",
    description: "Hesaplama Makinesi Android uygulamasının gizlilik politikası. Uygulama kişisel veri toplamaz; hesaplamalar telefonda yapılır.",
    keywords: ["hesaplama makinesi uygulaması", "gizlilik politikası"],
    path: "/uygulama-gizlilik",
})

export default function UygulamaGizlilikPage() {
    return (
        <div className="max-w-4xl mx-auto">
            <Breadcrumb items={[
                { name: "Uygulama Gizlilik Politikası" },
            ]} />

            <div className="mb-8 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
                    <Shield className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Android Uygulaması Gizlilik Politikası</h1>
                    <p className="text-slate-600 dark:text-slate-400">Son güncelleme: 22 Aralık 2026</p>
                </div>
            </div>

            <article className="prose prose-slate dark:prose-invert max-w-none">
                <p>
                    Bu metin, Revoba tarafından yayımlanan <strong>Hesaplama Makinesi</strong> Android uygulamasını
                    (com.hesaplamamakinesi.app) kapsar. Web sitesinin kuralları farklıdır ve{" "}
                    <Link href="/gizlilik-politikasi">Gizlilik Politikası</Link> sayfasında yazılıdır.
                </p>

                <h2>Kısaca</h2>
                <ul>
                    <li>Uygulama kişisel veri toplamaz ve kimseyle veri paylaşmaz.</li>
                    <li>Yazdığınız maaş, tarih ve tutarlar telefonunuzdan çıkmaz.</li>
                    <li>Hesap açmanız istenmez. Reklam ve ziyaretçi ölçümü yoktur.</li>
                </ul>

                <h2>Hesaplamalar nerede yapılır?</h2>
                <p>
                    Bütün hesaplamalar telefonunuzda yapılır, bu yüzden uygulama internetsiz de çalışır. Girdiğiniz
                    değerler kaydedilmez; uygulamayı kapattığınızda silinir.
                </p>

                <h2>Uygulama neden internete bağlanır?</h2>
                <p>
                    Asgari ücret, vergi dilimi, kıdem tavanı gibi rakamlar değiştiğinde güncel halini almak için açılışta
                    hesaplamamakinesi.com adresinden bir rakam dosyası indirir. Bu istekle sizin hakkınızda bilgi ya da
                    girdiğiniz değerler gönderilmez. İnternetteki her bağlantıda olduğu gibi sunucu IP adresinizi teknik
                    olarak görür; bu bilgi sizi tanımak ya da izlemek için kullanılmaz. İndirilen rakamlar telefonunuzda
                    saklanır ve uygulamayı kaldırdığınızda silinir.
                </p>

                <h2>Dış bağlantılar</h2>
                <p>
                    &quot;Nasıl hesaplanır?&quot; ve resmî kaynak bağlantıları telefonunuzun tarayıcısında açılır. Orada
                    açtığınız sitenin kendi gizlilik kuralları geçerlidir. hesaplamamakinesi.com bağlantılarında, ziyaretin
                    uygulamadan geldiğini gösteren bir etiket bulunur; bu etiket sizi tanımlamaz.
                </p>

                <h2>İzinler</h2>
                <p>
                    Uygulama yalnız internet erişimi kullanır. Konum, kamera, mikrofon, rehber ve dosya izni istemez.
                </p>

                <h2>Çocuklar</h2>
                <p>Uygulama yetişkinlere yöneliktir ve çocuklardan veri toplamaz.</p>

                <h2>Değişiklikler ve iletişim</h2>
                <p>
                    Bu metin değişirse yeni hali ve tarihi bu sayfada yayımlanır. Sorularınızı{" "}
                    <a href="mailto:play@revoba.net">play@revoba.net</a> adresine yazabilirsiniz.
                </p>
            </article>
        </div>
    )
}
