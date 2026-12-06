/**
 * Uygulamadaki hesaplayıcı listesi. Bileşenlerin hepsi sitenin kendi
 * bileşenleridir (components/calculators); burada yalnız sıra, ad ve sitedeki
 * karşılık sayfası tutulur.
 *
 * BİLEREK YOK (docs/play-uygulama-plani.md):
 *  - astroloji (gerçek gök konumu hesaplamıyor), Calpol doz, QTc, promil, cinsiyet
 *  - döviz, altın (canlı veri ister)
 *  - MTV, ÖTV, taksi, zekat, asgari ödeme, engelli araç (rakamlar doğrulanmamış)
 *  - çalışma günü (resmî tatil listesi doğrulanmamış)
 */
import type { ComponentType } from "react"
import {
    ArrowRightLeft,
    Banknote,
    Briefcase,
    Cake,
    CalendarDays,
    CalendarPlus,
    Database,
    FileText,
    Gauge,
    HandCoins,
    Home,
    Landmark,
    type LucideIcon,
    Percent,
    PiggyBank,
    Receipt,
    Ruler,
    Scale,
    Square,
    Stamp,
    Tag,
    Thermometer,
    TrendingUp,
} from "lucide-react"
import { SalaryCalculator } from "@/components/calculators/finance/salary-calculator"
import { SeveranceCalculator } from "@/components/calculators/finance/severance-calculator"
import { UnemploymentCalculator } from "@/components/calculators/finance/unemployment-calculator"
import { DepositCalculator } from "@/components/calculators/finance/deposit-calculator"
import { RentIncreaseCalculator } from "@/components/calculators/finance/rent-increase-calculator"
import { LoanCalculator } from "@/components/calculators/finance/loan-calculator"
import { CompoundInterestCalculator } from "@/components/calculators/finance/compound-interest-calculator"
import { VatCalculator } from "@/components/calculators/finance/vat-calculator"
import { IncomeTaxCalculator } from "@/components/calculators/tax/income-tax-calculator"
import { StampTaxCalculator } from "@/components/calculators/tax/stamp-tax-calculator"
import { PercentageCalculator } from "@/components/calculators/math/percentage-calculator"
import { DiscountCalculator } from "@/components/calculators/math/discount-calculator"
import { UnitConverter } from "@/components/calculators/converter/unit-converter"
import { LengthConverter } from "@/components/calculators/converter/length-converter"
import { WeightConverter } from "@/components/calculators/converter/weight-converter"
import { AreaConverter } from "@/components/calculators/converter/area-converter"
import { SpeedConverter } from "@/components/calculators/converter/speed-converter"
import { TemperatureConverter } from "@/components/calculators/converter/temperature-converter"
import { DataSizeConverter } from "@/components/calculators/converter/data-size-converter"
import { AgeCalculator } from "@/components/calculators/time/age-calculator"
import { DateDifferenceCalculator } from "@/components/calculators/time/date-difference-calculator"
import { DateAddCalculator } from "@/components/calculators/time/date-add-calculator"

export type Arac = {
    /** Uygulama içi adres parçası (#/arac/<id>). */
    id: string
    ad: string
    aciklama: string
    simge: LucideIcon
    Bilesen: ComponentType
    /** Sitedeki karşılık sayfası ("Nasıl hesaplanır?" bağlantısı). */
    siteYolu: string
    /** Sonucu devlet rakamına dayanan araçlarda kaynak uyarısı gösterilir. */
    devletVerisi?: boolean
    /** Arama için ek kelimeler. */
    anahtar?: string
}

export type Grup = { ad: string; araclar: Arac[] }

export const GRUPLAR: Grup[] = [
    {
        ad: "İş ve maaş",
        araclar: [
            { id: "maas", ad: "Maaş hesaplama", aciklama: "Brütten nete, netten brüte", simge: Banknote, Bilesen: SalaryCalculator, siteYolu: "/finans/maas-hesaplama", devletVerisi: true, anahtar: "brüt net ücret bordro asgari sgk" },
            { id: "kidem", ad: "Kıdem ve ihbar tazminatı", aciklama: "Tavan dahil tazminat tutarı", simge: HandCoins, Bilesen: SeveranceCalculator, siteYolu: "/finans/tazminat-hesaplama", devletVerisi: true, anahtar: "tazminat işten çıkış" },
            { id: "issizlik", ad: "İşsizlik maaşı", aciklama: "Aylık ödenek ve ödeme süresi", simge: Briefcase, Bilesen: UnemploymentCalculator, siteYolu: "/finans/issizlik-maasi-hesaplama", devletVerisi: true, anahtar: "işsizlik ödeneği işkur" },
            { id: "gelir-vergisi", ad: "Gelir vergisi", aciklama: "Dilimlere göre yıllık vergi", simge: Landmark, Bilesen: IncomeTaxCalculator, siteYolu: "/vergi-muhasebe/gelir-vergisi-hesaplama", devletVerisi: true, anahtar: "vergi dilimi matrah" },
            { id: "damga-vergisi", ad: "Damga vergisi", aciklama: "Ücret, sözleşme ve kira", simge: Stamp, Bilesen: StampTaxCalculator, siteYolu: "/vergi-muhasebe/damga-vergisi", devletVerisi: true, anahtar: "sözleşme" },
            { id: "kira-artis", ad: "Kira artışı", aciklama: "Yasal üst sınıra göre yeni kira", simge: Home, Bilesen: RentIncreaseCalculator, siteYolu: "/finans/kira-artis-hesaplama", devletVerisi: true, anahtar: "kira zammı tüfe" },
        ],
    },
    {
        ad: "Para",
        araclar: [
            { id: "kredi", ad: "Kredi hesaplama", aciklama: "Taksit ve toplam geri ödeme", simge: Receipt, Bilesen: LoanCalculator, siteYolu: "/finans/kredi-hesaplama", anahtar: "taksit faiz ihtiyaç konut taşıt" },
            { id: "mevduat", ad: "Mevduat faizi", aciklama: "Stopaj sonrası net getiri", simge: PiggyBank, Bilesen: DepositCalculator, siteYolu: "/finans/mevduat-faizi-hesaplama", devletVerisi: true, anahtar: "vadeli faiz getirisi stopaj banka" },
            { id: "bilesik-faiz", ad: "Bileşik faiz", aciklama: "Birikimin yıllar içindeki değeri", simge: TrendingUp, Bilesen: CompoundInterestCalculator, siteYolu: "/finans/bilesik-faiz-hesaplama", anahtar: "birikim yatırım getiri" },
            { id: "kdv", ad: "KDV hesaplama", aciklama: "KDV dahil ve hariç tutar", simge: FileText, Bilesen: VatCalculator, siteYolu: "/vergi-muhasebe/kdv-hesaplama", anahtar: "katma değer vergisi fatura" },
            { id: "yuzde", ad: "Yüzde hesaplama", aciklama: "Yüzdesi, artış ve azalış", simge: Percent, Bilesen: PercentageCalculator, siteYolu: "/matematik-egitim/yuzde-hesaplama", anahtar: "oran zam" },
            { id: "indirim", ad: "İndirim hesaplama", aciklama: "İndirimli fiyat ve kazanç", simge: Tag, Bilesen: DiscountCalculator, siteYolu: "/matematik-egitim/iskonto-hesaplama", anahtar: "iskonto kampanya" },
        ],
    },
    {
        ad: "Birim çevirici",
        araclar: [
            { id: "uzunluk", ad: "Uzunluk", aciklama: "cm, metre, inç, feet, mil", simge: Ruler, Bilesen: LengthConverter, siteYolu: "/donusturuculer/uzunluk-donusturucu", anahtar: "km mm yard boy" },
            { id: "agirlik", ad: "Ağırlık", aciklama: "gram, kg, pound, ons, ton", simge: Scale, Bilesen: WeightConverter, siteYolu: "/donusturuculer/agirlik-donusturucu", anahtar: "kilo libre" },
            { id: "alan", ad: "Alan", aciklama: "m², dönüm, hektar, dekar", simge: Square, Bilesen: AreaConverter, siteYolu: "/donusturuculer/alan-donusturucu", anahtar: "metrekare arsa tarla" },
            { id: "hiz", ad: "Hız", aciklama: "km/sa, m/sn, mil/sa, knot", simge: Gauge, Bilesen: SpeedConverter, siteYolu: "/donusturuculer/hiz-donusturucu", anahtar: "sürat" },
            { id: "sicaklik", ad: "Sıcaklık", aciklama: "Celsius, Fahrenheit, Kelvin", simge: Thermometer, Bilesen: TemperatureConverter, siteYolu: "/donusturuculer/sicaklik-donusturucu", anahtar: "derece santigrat" },
            { id: "veri", ad: "Veri boyutu", aciklama: "MB, GB, TB, bit, bayt", simge: Database, Bilesen: DataSizeConverter, siteYolu: "/donusturuculer/veri-boyutu-donusturucu", anahtar: "dosya kb megabayt" },
            { id: "birim", ad: "Tüm birimler", aciklama: "Bütün birim türleri tek ekranda", simge: ArrowRightLeft, Bilesen: UnitConverter, siteYolu: "/donusturuculer/birim-donusturucu", anahtar: "çevirici dönüştürücü" },
        ],
    },
    {
        ad: "Tarih",
        araclar: [
            { id: "yas", ad: "Yaş hesaplama", aciklama: "Yıl, ay, gün olarak yaşınız", simge: Cake, Bilesen: AgeCalculator, siteYolu: "/zaman-takvim/yas-hesaplama", anahtar: "doğum günü kaç yaşındayım" },
            { id: "gun-farki", ad: "İki tarih arası gün", aciklama: "Gün, hafta ve ay farkı", simge: CalendarDays, Bilesen: DateDifferenceCalculator, siteYolu: "/zaman-takvim/gun-farki-hesaplama", anahtar: "kaç gün kaldı süre" },
            { id: "tarih-ekleme", ad: "Tarihe gün ekleme", aciklama: "Şu kadar gün sonrası hangi tarih", simge: CalendarPlus, Bilesen: DateAddCalculator, siteYolu: "/zaman-takvim/tarih-ekleme", anahtar: "gün sonra önce" },
        ],
    },
]

export const TUM_ARACLAR: Arac[] = GRUPLAR.flatMap((g) => g.araclar)

export function aracBul(id: string): Arac | undefined {
    return TUM_ARACLAR.find((a) => a.id === id)
}

/** Türkçe harfleri sadeleştirerek arar ("maas" → "Maaş"). */
const sade = (s: string) =>
    s
        .toLocaleLowerCase("tr-TR")
        .replace(/ı/g, "i")
        .replace(/ğ/g, "g")
        .replace(/ü/g, "u")
        .replace(/ş/g, "s")
        .replace(/ö/g, "o")
        .replace(/ç/g, "c")

export function aracAra(sorgu: string): Arac[] {
    const q = sade(sorgu.trim())
    if (!q) return TUM_ARACLAR
    return TUM_ARACLAR.filter((a) => sade(`${a.ad} ${a.aciklama} ${a.anahtar ?? ""}`).includes(q))
}
