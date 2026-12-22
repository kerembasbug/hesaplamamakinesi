import type { CapacitorConfig } from "@capacitor/cli"

const config: CapacitorConfig = {
    appId: "com.hesaplamamakinesi.app",
    appName: "Hesaplama Makinesi",
    webDir: "dist",
    // Tasarım (Tailwind 4) Chrome 111 ve üstünü ister; eskisinde ekran bozulur, uyarı sayfası gösterilir.
    android: { minWebViewVersion: 111 },
    server: { errorPath: "eski-telefon.html" },
}

export default config
