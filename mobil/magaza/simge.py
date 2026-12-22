"""Simgeyi üretir: mobil/magaza/simge.svg + Android kaynakları. Çalıştır: python3 mobil/magaza/simge.py"""
import subprocess, pathlib
from PIL import Image, ImageDraw
KOK = pathlib.Path(__file__).parent
RES = KOK.parent / "android/app/src/main/res"
MAVI, LACIVERT, AMBER = "#2563EB", "#4338CA", "#F59E0B"
# 108x108 tuval; hesap makinesi gövdesi, üstünde ₺, altında tuşlar.
def yr(x, y, w, h, r):
    return f"M{x+r},{y}h{w-2*r}a{r},{r} 0 0 1 {r},{r}v{h-2*r}a{r},{r} 0 0 1 -{r},{r}h-{w-2*r}a{r},{r} 0 0 1 -{r},-{r}v-{h-2*r}a{r},{r} 0 0 1 {r},-{r}z"
GOVDE = yr(34, 26, 40, 56, 8)
LIRA = "M57.5,32.2L48.2,36.9M57.5,36.6L48.2,41.3M60.5,41.5a8.6,8.6 0 0 1 -8.6,8.6V31.2"
TUS = [yr(40, 57, 8, 7, 2), yr(50, 57, 8, 7, 2), yr(60, 57, 8, 7, 2), yr(40, 68, 8, 7, 2)]
ESIT = yr(50, 68, 18, 7, 2)
def on(govde="#FFFFFF", cizgi=MAVI, tus="#BFDBFE", esit=AMBER):
    return "".join([f'<path d="{GOVDE}" fill="{govde}"/>', f'<path d="{LIRA}" fill="none" stroke="{cizgi}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
        *[f'<path d="{t}" fill="{tus}"/>' for t in TUS], f'<path d="{ESIT}" fill="{esit}"/>'])
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72" width="512" height="512"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{MAVI}"/><stop offset="1" stop-color="{LACIVERT}"/></linearGradient></defs><rect width="108" height="108" fill="url(#g)"/>{on()}</svg>'
(KOK / "simge.svg").write_text(svg)
def p(d, renk): return f'    <path android:pathData="{d}" android:fillColor="{renk}"/>\n'
def vek(ic): return f'<?xml version="1.0" encoding="utf-8"?>\n<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">\n{ic}</vector>\n'
def ciz(renk): return f'    <path android:pathData="{LIRA}" android:strokeColor="{renk}" android:strokeWidth="3.4" android:strokeLineCap="round" android:strokeLineJoin="round"/>\n'
(RES / "drawable/simge_on.xml").write_text(vek(p(GOVDE, "#FFFFFF") + ciz(MAVI) + "".join(p(t, "#BFDBFE") for t in TUS) + p(ESIT, AMBER)))
cerceve = f'    <path android:pathData="{GOVDE}" android:strokeColor="#FFFFFF" android:strokeWidth="3"/>\n'
(RES / "drawable/simge_tek_renk.xml").write_text(vek(cerceve + ciz("#FFFFFF") + "".join(p(t, "#FFFFFF") for t in TUS + [ESIT])))
(RES / "drawable/simge_arka.xml").write_text(f'<?xml version="1.0" encoding="utf-8"?>\n<shape xmlns:android="http://schemas.android.com/apk/res/android">\n    <gradient android:angle="315" android:startColor="{MAVI}" android:endColor="{LACIVERT}"/>\n</shape>\n')
for ad in ("ic_launcher", "ic_launcher_round"):
    (RES / f"mipmap-anydpi-v26/{ad}.xml").write_text('<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@drawable/simge_arka"/>\n    <foreground android:drawable="@drawable/simge_on"/>\n    <monochrome android:drawable="@drawable/simge_tek_renk"/>\n</adaptive-icon>\n')
cikti = KOK / "simge-512.png"
subprocess.run(["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "--headless=new", "--hide-scrollbars", "--window-size=512,512", f"--screenshot={cikti}", f"data:text/html,<style>*{{margin:0}}</style>{svg.replace('#', '%23')}"], check=True, capture_output=True, timeout=40)
img = Image.open(cikti).convert("RGB"); img.save(cikti)
for yog, n in dict(mdpi=48, hdpi=72, xhdpi=96, xxhdpi=144, xxxhdpi=192).items():
    for ad, yuvarlak in (("ic_launcher", 0.2), ("ic_launcher_round", 0.5)):
        m = Image.new("L", (512, 512), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, 511, 511), int(512 * yuvarlak), fill=255)
        k = img.convert("RGBA"); k.putalpha(m); k.resize((n, n), Image.LANCZOS).save(RES / f"mipmap-{yog}/{ad}.png")
