import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const burasi = path.dirname(fileURLToPath(import.meta.url))
const kok = path.resolve(burasi, "..")
const ASIL = path.join(kok, "lib/constants/tr-2026.ts")
const SARMAL = path.join(burasi, "src/parametreler.ts")

/**
 * Sitenin rakam dosyasını (lib/constants/tr-2026.ts) isteyen her modüle
 * src/parametreler.ts verilir. O dosya asıl dosyayı aynen dışa aktarır, üstüne
 * uzaktan gelen güncel rakamları yazabilir. Böylece site kodu hiç değişmeden
 * uygulama, mağazaya yeni sürüm göndermeden güncel rakamla çalışır.
 */
function parametreSarmalayici(): Plugin {
    return {
        name: "parametre-sarmalayici",
        enforce: "pre",
        async resolveId(kaynak, isteyen, secenek) {
            if (!isteyen || isteyen === SARMAL) return null
            const cozulen = await this.resolve(kaynak, isteyen, { ...secenek, skipSelf: true })
            if (cozulen && cozulen.id === ASIL) return SARMAL
            return null
        },
    }
}

export default defineConfig({
    root: burasi,
    base: "./",
    plugins: [parametreSarmalayici(), react(), tailwindcss()],
    define: { __SURUM__: JSON.stringify(process.env.npm_package_version ?? "1.0.0") },
    resolve: { alias: { "@": kok } },
    server: { fs: { allow: [kok] } },
    build: { outDir: "dist", emptyOutDir: true },
})
