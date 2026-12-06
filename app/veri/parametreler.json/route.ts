/**
 * Mobil uygulamanın okuduğu rakam dosyası: /veri/parametreler.json
 *
 * İçerik lib/constants/tr-2026.ts ve lib/kira-artis.ts dosyalarından üretilir;
 * burada elle rakam YOKTUR. O dosyalar güncellenip site yayınlanınca uygulama
 * da güncel rakamı alır (mağazaya yeni sürüm gerekmez).
 */
import {
    ASGARI_UCRET,
    DAMGA_VERGISI,
    GELIR_VERGISI_UCRET,
    GELIR_VERGISI_UCRET_DISI,
    KIDEM_TAZMINATI,
    MEVDUAT_STOPAJI,
    SGK,
    SON_GUNCELLEME,
    VERGI_YILI,
} from "@/lib/constants/tr-2026"
import { KIRA_TUFE_VERISI } from "@/lib/kira-artis"
import { uygulamaVerisi } from "@/lib/uygulama-verisi"

export const dynamic = "force-static"

export function GET() {
    return Response.json(
        uygulamaVerisi({
            vergiYili: VERGI_YILI,
            sonGuncelleme: SON_GUNCELLEME,
            asgariUcret: ASGARI_UCRET,
            sgk: SGK,
            gelirVergisiUcret: GELIR_VERGISI_UCRET,
            gelirVergisiUcretDisi: GELIR_VERGISI_UCRET_DISI,
            damgaVergisi: DAMGA_VERGISI,
            kidemTazminati: KIDEM_TAZMINATI,
            kiraTufe: KIRA_TUFE_VERISI,
            mevduatStopaji: MEVDUAT_STOPAJI,
        }),
        {
            headers: {
                // Uygulama farklı bir kökenden (https://localhost) okur.
                "Access-Control-Allow-Origin": "*",
                "Cache-Control": "public, max-age=3600",
            },
        }
    )
}
