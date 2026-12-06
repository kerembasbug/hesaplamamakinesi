import { useEffect, useState, useSyncExternalStore } from "react"
import { ArrowLeft, ChevronRight, ExternalLink, Info, Search, ShieldAlert } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { KAYNAKLAR, guncellemeEtiketi } from "@/lib/constants/tr-2026"
import { GRUPLAR, aracAra, aracBul, type Arac } from "./katalog"
import { bekleyeniUygula, veriSurumu, veriyeAboneOl } from "./veri-yukle"

const SITE = "https://hesaplamamakinesi.com"
const izli = (yol: string, konum: string) => `${SITE}${yol}?utm_source=android-app&utm_medium=app&utm_campaign=${konum}`

/* ------------------------------------------------------------------ yön bulma */

function adresOku(): string {
    return window.location.hash.replace(/^#/, "") || "/"
}

function useAdres(): string {
    const [adres, setAdres] = useState(adresOku)
    useEffect(() => {
        const dinle = () => {
            setAdres(adresOku())
            window.scrollTo(0, 0)
        }
        window.addEventListener("hashchange", dinle)
        return () => window.removeEventListener("hashchange", dinle)
    }, [])
    return adres
}

/* ------------------------------------------------------------------- parçalar */

function DisBaglanti({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-blue-700 underline underline-offset-2 dark:text-blue-400">
            {children}
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
    )
}

/** Devlet rakamına dayanan araçlarda ve ana ekranda görünen bağımsızlık notu. */
function BagimsizlikNotu({ kisa = false, baglantisiz = false }: { kisa?: boolean; baglantisiz?: boolean }) {
    if (baglantisiz) {
        return (
            <div className="flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/40">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <div className="text-sm text-amber-900 dark:text-amber-200">
                    <p className="font-semibold">Bu uygulama bir devlet kurumuna ait değildir.</p>
                    <p className="mt-1">
                        Bağımsız bir hesaplama aracıdır; hiçbir kamu kurumunu temsil etmez. Sonuçlar bilgi amaçlıdır, resmî işlemleriniz için aşağıdaki kurumlardan teyit edin.
                    </p>
                </div>
            </div>
        )
    }
    return (
        <div className="flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/40">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <div className="text-sm text-amber-900 dark:text-amber-200">
                <p className="font-semibold">Bu uygulama bir devlet kurumuna ait değildir.</p>
                <p className="mt-1">
                    {kisa
                        ? "Sonuçlar bilgi amaçlıdır. Rakamların alındığı kurumlar "
                        : "Bağımsız bir hesaplama aracıdır; hiçbir kamu kurumunu temsil etmez. Sonuçlar bilgi amaçlıdır, resmî işlemleriniz için ilgili kurumdan teyit edin. Rakamların alındığı kurumlar "}
                    <a href="#/kaynaklar" className="font-medium underline underline-offset-2">
                        Kaynaklar
                    </a>{" "}
                    sayfasında.
                </p>
            </div>
        </div>
    )
}

function UstCubuk({ baslik, geri }: { baslik: string; geri?: boolean }) {
    return (
        <header className="guvenli-ust sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
            <div className="mx-auto flex h-14 max-w-2xl items-center gap-2 px-3">
                {geri && (
                    <button
                        type="button"
                        onClick={() => (window.history.length > 1 ? window.history.back() : (window.location.hash = "/"))}
                        aria-label="Geri"
                        className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 active:bg-slate-100 dark:text-slate-200 dark:active:bg-slate-800"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                )}
                <h1 className={`truncate text-lg font-bold text-slate-900 dark:text-white ${geri ? "" : "pl-1"}`}>{baslik}</h1>
                {!geri && (
                    <a
                        href="#/kaynaklar"
                        aria-label="Kaynaklar ve hakkında"
                        className="ml-auto flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 active:bg-slate-100 dark:text-slate-200 dark:active:bg-slate-800"
                    >
                        <Info className="h-5 w-5" />
                    </a>
                )}
            </div>
        </header>
    )
}

function AracSatiri({ arac }: { arac: Arac }) {
    const Simge = arac.simge
    return (
        <a href={`#/arac/${arac.id}`} className="flex min-h-16 items-center gap-3 px-4 py-3 active:bg-slate-50 dark:active:bg-slate-800/60">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                <Simge className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
                <span className="block font-semibold text-slate-900 dark:text-white">{arac.ad}</span>
                <span className="block truncate text-sm text-slate-600 dark:text-slate-400">{arac.aciklama}</span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
        </a>
    )
}

function AracListesi({ araclar }: { araclar: Arac[] }) {
    return (
        <Card className="gap-0 overflow-hidden py-0">
            <CardContent className="divide-y divide-slate-200 p-0 dark:divide-slate-800">
                {araclar.map((a) => (
                    <AracSatiri key={a.id} arac={a} />
                ))}
            </CardContent>
        </Card>
    )
}

/* -------------------------------------------------------------------- ekranlar */

function AnaEkran() {
    const [sorgu, setSorgu] = useState("")
    const bulunan = sorgu.trim() ? aracAra(sorgu) : null
    return (
        <>
            <UstCubuk baslik="Hesaplama Makinesi" />
            <main className="guvenli-alt mx-auto max-w-2xl space-y-6 px-3 pt-4">
                <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                    <Input
                        type="search"
                        value={sorgu}
                        onChange={(e) => setSorgu(e.target.value)}
                        placeholder="Hesaplama ara: maaş, KDV, yüzde…"
                        aria-label="Hesaplama ara"
                        className="h-12 pl-10 text-base"
                    />
                </div>

                {bulunan ? (
                    bulunan.length > 0 ? (
                        <AracListesi araclar={bulunan} />
                    ) : (
                        <p className="px-1 text-slate-600 dark:text-slate-400">“{sorgu.trim()}” için hesaplama bulunamadı.</p>
                    )
                ) : (
                    GRUPLAR.map((g) => (
                        <section key={g.ad} className="space-y-2">
                            <h2 className="px-1 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{g.ad}</h2>
                            <AracListesi araclar={g.araclar} />
                        </section>
                    ))
                )}

                <BagimsizlikNotu />
                <p className="px-1 text-xs text-slate-500 dark:text-slate-400">{guncellemeEtiketi()}</p>
            </main>
        </>
    )
}

function AracEkrani({ arac }: { arac: Arac }) {
    const { Bilesen } = arac
    return (
        <>
            <UstCubuk baslik={arac.ad} geri />
            <main className="guvenli-alt mx-auto max-w-2xl space-y-6 px-3 pt-4">
                <Bilesen />
                {arac.devletVerisi && <BagimsizlikNotu kisa />}
                <p className="px-1 text-sm">
                    <DisBaglanti href={izli(arac.siteYolu, arac.id)}>Nasıl hesaplanır? Formül ve örnekler</DisBaglanti>
                </p>
            </main>
        </>
    )
}

const RESMI_KAYNAKLAR: { ad: string; url: string; konu: string }[] = [
    { ...KAYNAKLAR.gib, konu: "Gelir vergisi dilimleri, KDV oranları, damga vergisi" },
    { ...KAYNAKLAR.csgb, konu: "Asgari ücret, kıdem tazminatı tavanı" },
    { ...KAYNAKLAR.sgk, konu: "Sigorta primi oranları, prime esas kazanç sınırları" },
    { ...KAYNAKLAR.resmiGazete, konu: "Yürürlükteki kanun ve tebliğ metinleri" },
    { ad: "Türkiye İstatistik Kurumu (TÜİK)", url: "https://www.tuik.gov.tr/", konu: "Kira artışında kullanılan tüketici fiyat endeksi" },
]

function KaynaklarEkrani() {
    return (
        <>
            <UstCubuk baslik="Kaynaklar ve hakkında" geri />
            <main className="guvenli-alt mx-auto max-w-2xl space-y-6 px-3 pt-4">
                <BagimsizlikNotu baglantisiz />

                <section className="space-y-2">
                    <h2 className="px-1 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Rakamların kaynağı</h2>
                    <Card className="gap-0 py-0">
                        <CardContent className="divide-y divide-slate-200 p-0 dark:divide-slate-800">
                            {RESMI_KAYNAKLAR.map((k) => (
                                <div key={k.url} className="px-4 py-3">
                                    <DisBaglanti href={k.url}>{k.ad}</DisBaglanti>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{k.konu}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    <p className="px-1 text-xs text-slate-500 dark:text-slate-400">{guncellemeEtiketi()}</p>
                </section>

                <section className="space-y-2">
                    <h2 className="px-1 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Uygulama</h2>
                    <Card className="gap-0 py-0">
                        <CardContent className="space-y-1 px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
                            <p>Hesaplamalar telefonunuzda yapılır; girdiğiniz hiçbir değer dışarı gönderilmez. Uygulama internetsiz çalışır, yalnız güncel rakamları almak için siteye bakar.</p>
                            <p>
                                <DisBaglanti href={izli("/uygulama-gizlilik", "gizlilik")}>Gizlilik politikası</DisBaglanti>
                            </p>
                            <p>
                                <DisBaglanti href={izli("/", "hakkinda")}>hesaplamamakinesi.com</DisBaglanti>
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Sürüm {__SURUM__}</p>
                        </CardContent>
                    </Card>
                </section>
            </main>
        </>
    )
}

export function App() {
    const adres = useAdres()
    // Yeni rakam geldiyse ekranı yeniden kurar (yalnız ana ekrandayken uygulanır).
    const surum = useSyncExternalStore(veriyeAboneOl, veriSurumu)

    useEffect(() => {
        if (adres === "/") bekleyeniUygula()
    }, [adres])

    const arac = adres.startsWith("/arac/") ? aracBul(adres.slice("/arac/".length)) : undefined

    return (
        <div key={surum} className="min-h-full bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            {arac ? <AracEkrani key={arac.id} arac={arac} /> : adres === "/kaynaklar" ? <KaynaklarEkrani /> : <AnaEkran />}
        </div>
    )
}
