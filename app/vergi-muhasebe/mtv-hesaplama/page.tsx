import { MtvCalculator } from "@/components/calculators/tax/mtv-calculator"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumb } from "@/components/layout/breadcrumb"
import { JsonLd } from "@/components/seo/json-ld"
import { calculatorSchema } from "@/lib/schema"
import { TarifeUyarisi } from "@/components/content/tarife-uyarisi"
import {
    MTV_GUNCEL,
    MTV_SIRADAKI_YIL,
    MTV_TARIFESI,
    MTV_YAS_DILIMLERI,
    MTV_YILI,
    degerDilimiEtiketi,
    mtvArtisAraligi,
    mtvSayfaMetni,
    mtvTaksitSonGunleri,
} from "@/lib/mtv"

// Yıl, başlık, tarife ve taksit günleri lib/mtv.ts'ten okunur. Yeni yıl tarifesi Resmî Gazete'de
// yayımlanınca yalnız o dosya güncellenir (adımlar dosyanın başında).
const sayfa = mtvSayfaMetni(MTV_YILI)
const PATH = "/vergi-muhasebe/mtv-hesaplama"

export const metadata = buildMetadata({
    title: sayfa.baslik,
    description: sayfa.aciklama,
    keywords: [`mtv hesaplama ${MTV_YILI}`, "motorlu taşıtlar vergisi", `mtv ${MTV_YILI}`, "araç vergisi hesaplama", "mtv taksit"],
    path: PATH,
})

const tl = (n: number) => n.toLocaleString("tr-TR")
const yuzde = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 })
const tarih = (iso: string) =>
    new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", weekday: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`))
const kisaTarih = (iso: string) =>
    new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`))

const YAS_BASLIKLARI = ["1–3 yaş", "4–6 yaş", "7–11 yaş", "12–15 yaş", "16 yaş ve üzeri"]

export default function MtvHesaplamaPage() {
    const taksit = mtvTaksitSonGunleri(MTV_YILI)
    // Tarifesi henüz yayımlanmamış sonraki yıl: yalnız resmî oran ve takvim anlatılır, tutar verilmez.
    const siradaki = MTV_SIRADAKI_YIL && MTV_SIRADAKI_YIL.yil > MTV_YILI ? MTV_SIRADAKI_YIL : null
    const siradakiTaksit = siradaki ? mtvTaksitSonGunleri(siradaki.yil) : null
    const aralik = siradaki ? mtvArtisAraligi(siradaki.yenidenDegerlemeOrani) : null

    return (
        <div className="max-w-4xl mx-auto">
            <JsonLd
                data={calculatorSchema({
                    name: `MTV Hesaplama ${MTV_YILI}`,
                    description: `${MTV_YILI} MTV hesaplama aracı. Araç yaşı ve motor hacmine göre motorlu taşıtlar vergisi tutarını hesaplayın. Taksit bilgileri.`,
                    path: PATH,
                    applicationCategory: "FinanceApplication",
                })}
            />
            <Breadcrumb items={[
                { name: "Vergi & Muhasebe", path: "/vergi-muhasebe" },
                { name: "MTV Hesaplama" },
            ]} />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">MTV Hesaplama {MTV_YILI}</h1>
                <p className="text-slate-600 dark:text-slate-400">Araç yaşı, motor hacmi ve taşıt değerine göre {MTV_YILI} yılı motorlu taşıtlar vergisini hesaplayın.</p>
            </div>

            <MtvCalculator />

            <article className="mt-12 prose prose-slate dark:prose-invert max-w-none">
                <TarifeUyarisi yil={MTV_YILI} konu="MTV tarifesi" kaynakAdi={`Resmî Gazete (${MTV_GUNCEL.teblig})`} kaynakUrl={MTV_GUNCEL.kaynakUrl} />

                {siradaki && siradakiTaksit && aralik && (
                    <>
                        <h2>{siradaki.yil} MTV Ne Kadar Olacak?</h2>
                        <p>
                            {siradaki.yil} MTV tarifesi henüz Resmî Gazete&apos;de yayımlanmadı (son kontrol: {kisaTarih(siradaki.sonKontrol)}).
                            Bu yüzden hesaplayıcı yürürlükteki {MTV_YILI} tarifesiyle çalışır ve tahmini {siradaki.yil} tutarı göstermez.
                        </p>
                        <p>
                            Şu an bilinen tek resmî veri yeniden değerleme oranıdır: <strong>%{yuzde(siradaki.yenidenDegerlemeOrani)}</strong> ({siradaki.oranKaynagi}).
                            MTV tutarları her yıl bu oranda artar; ancak Cumhurbaşkanı, oranın %20&apos;sinden az ve %50 fazlasından çok olmamak üzere
                            farklı bir oran belirleyebilir. Buna göre {siradaki.yil} artışı %{yuzde(aralik.alt)} ile %{yuzde(aralik.ust)} arasında bir yerde olur.
                            Bu yetki geçen yıl kullanıldı: yeniden değerleme oranı %25,49 iken {MTV_YILI} MTV&apos;si %18,95 artırıldı.
                        </p>
                        <p>
                            Kesin tutarlar, yıl sonunda Resmî Gazete&apos;de yayımlanan MTV Genel Tebliği ile belli olur ({MTV_YILI} tarifesi {MTV_GUNCEL.resmiGazete.split(",")[0]} tarihinde
                            yayımlanmıştı). Tebliğ çıktığında bu sayfadaki hesaplayıcı ve tablo {siradaki.yil} tarifesine geçer.
                        </p>

                        <h2>{siradaki.yil} MTV Taksit Tarihleri</h2>
                        <p>
                            MTV, ocak ve temmuz aylarında iki eşit taksitte ödenir; bu takvim tarifeden bağımsızdır. Son gün hafta sonuna
                            rastlarsa süre izleyen ilk iş gününe uzar (Vergi Usul Kanunu md. 18).
                        </p>
                        <ul>
                            <li><strong>1. Taksit:</strong> son gün {tarih(siradakiTaksit.ocak)}</li>
                            <li><strong>2. Taksit:</strong> son gün {tarih(siradakiTaksit.temmuz)}</li>
                        </ul>
                    </>
                )}

                <h2>MTV (Motorlu Taşıtlar Vergisi) Nedir?</h2>
                <p>MTV, motorlu taşıt sahiplerinin her yıl ödemesi gereken bir vergidir. Otomobillerde vergi tutarı aracın motor hacmi ve yaşına, 2018 ve sonrasında tescil edilen araçlarda ayrıca ilk tescildeki taşıt değerine göre belirlenir.</p>

                <h2>{MTV_YILI} MTV Ödeme Tarihleri</h2>
                <ul>
                    <li><strong>1. Taksit:</strong> Ocak ayı sonuna kadar (son gün {tarih(taksit.ocak)})</li>
                    <li><strong>2. Taksit:</strong> Temmuz ayı sonuna kadar (son gün {tarih(taksit.temmuz)})</li>
                </ul>

                <h2>{MTV_YILI} MTV Tablosu (Otomobil)</h2>
                <p>
                    Aşağıdaki tutarlar {MTV_GUNCEL.teblig} ile yayımlanan yıllık vergidir (TL); her taksit bunun yarısıdır.
                    1 Ocak 2018 ve sonrasında tescil edilen otomobillerde satırı, ilk tescildeki taşıt değeri belirler.
                </p>
                <h3>1 Ocak 2018 ve sonrasında tescil edilenler</h3>
                <div className="overflow-x-auto">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Motor hacmi</th>
                                <th scope="col">Taşıt değeri</th>
                                {YAS_BASLIKLARI.map((y) => <th key={y} scope="col">{y}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {MTV_TARIFESI.flatMap((motor) => motor.degerDilimleri.map((dilim) => (
                                <tr key={dilim.satir}>
                                    <th scope="row">{motor.etiket}</th>
                                    <td>{degerDilimiEtiketi(motor, dilim.satir)}</td>
                                    {MTV_YAS_DILIMLERI.map((y, i) => <td key={y}>{tl(dilim.vergi[i])}</td>)}
                                </tr>
                            )))}
                        </tbody>
                    </table>
                </div>
                <h3>31 Aralık 2017 ve öncesinde tescil edilenler</h3>
                <div className="overflow-x-auto">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Motor hacmi</th>
                                {YAS_BASLIKLARI.map((y) => <th key={y} scope="col">{y}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {MTV_TARIFESI.map((motor) => (
                                <tr key={motor.id}>
                                    <th scope="row">{motor.etiket}</th>
                                    {MTV_YAS_DILIMLERI.map((y, i) => <td key={y}>{tl(motor.eskiTescil[i])}</td>)}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2>MTV Neye Göre Belirlenir?</h2>
                <p>MTV tutarı aracın motor hacmi (cc) ve model yılına göre değişir. 1 Ocak 2018 ve sonrasında tescil edilen otomobillerde ilk tescildeki taşıt değeri de hesaba girer ve bu değerin düştüğü satır sonraki yıllarda değişmez. Genç araçlar daha yüksek, eski araçlar daha düşük vergi öder.</p>

                <h2>MTV Ödenmezse Ne Olur?</h2>
                <p>MTV ödenmezse gecikme zammı uygulanır. Ayrıca araç muayenesi yaptırılamaz ve satış işlemi gerçekleştirilemez.</p>
            </article>
        </div>
    )
}
