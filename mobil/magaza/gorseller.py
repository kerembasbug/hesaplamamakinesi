"""Mağaza görselleri: 6 ekran (1080x1920) + kapak (1024x500). ham/ içindeki telefon görüntülerini kullanır."""
import pathlib, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
K = pathlib.Path(__file__).parent.resolve()
EKRAN = [("1-ana", "ana", "22 hesaplama,<br><b>internetsiz</b>"), ("2-maas", "maas", "Brütten nete,<br><b>kesinti kesinti</b>"), ("3-kidem", "kidem", "Kıdem ve ihbar<br><b>ne kadar tutar?</b>"),
         ("4-kredi", "kredi", "Kredi taksiti,<br><b>vergiler dahil</b>"), ("5-kira", "kira", "Kira en fazla<br><b>ne kadar artar?</b>"), ("6-kdv", "kdv", "KDV dahil mi,<br><b>hariç mi?</b>")]
ORTAK = "*{margin:0;box-sizing:border-box}body{background:linear-gradient(135deg,#2563EB,#4338CA);font-family:-apple-system,'SF Pro Display',sans-serif;color:#fff;overflow:hidden}b{color:#FCD34D;font-weight:800}.tel{border:14px solid #0F172A;background:#0F172A;overflow:hidden;box-shadow:0 40px 90px rgba(2,6,23,.45)}.tel img{display:block;width:100%}"
def sayfa(ham, baslik):
    return f"<meta charset=utf-8><style>{ORTAK}body{{width:1080px;height:1920px}}h1{{font-size:98px;line-height:1.08;font-weight:700;letter-spacing:-2.5px;padding:96px 84px 0}}.tel{{position:absolute;top:404px;left:130px;width:820px;border-radius:78px}}.tel img{{border-radius:64px}}</style><h1>{baslik}</h1><div class=tel><img src='file://{K}/ham/{ham}.png'></div>"
KAPAK = f"<meta charset=utf-8><style>{ORTAK}body{{width:1024px;height:500px}}h1{{position:absolute;left:64px;top:122px;font-size:66px;line-height:1.08;font-weight:700;letter-spacing:-1.8px}}p{{position:absolute;left:66px;top:352px;font-size:29px;color:#DBEAFE}}.tel{{position:absolute;width:290px;border-width:7px;border-radius:36px}}.tel img{{border-radius:29px}}.a{{right:236px;top:112px;transform:rotate(-7deg)}}.b{{right:-14px;top:50px;transform:rotate(6deg)}}</style><h1>Maaş, kıdem,<br>kredi, KDV:<br><b>tek yerde</b></h1><p>İnternetsiz çalışır</p><div class='tel a'><img src='file://{K}/ham/ana.png'></div><div class='tel b'><img src='file://{K}/ham/maas.png'></div>"
def cek(is_):
    ad, html, w, h = is_
    with tempfile.TemporaryDirectory() as d:
        f = pathlib.Path(d) / "s.html"; f.write_text(html); c = K / "gorsel" / f"{ad}.png"
        subprocess.run(["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "--headless=new", "--hide-scrollbars", "--allow-file-access-from-files", f"--user-data-dir={d}/p", f"--window-size={w},{h}", f"--screenshot={c}", f"file://{f}"], check=True, capture_output=True, timeout=50)
        i = Image.open(c).convert("RGB"); assert i.size == (w, h), i.size; i.save(c, optimize=True)
isler = [(ad, sayfa(h, b), 1080, 1920) for ad, h, b in EKRAN] + [("kapak-1024x500", KAPAK, 1024, 500)]
with ThreadPoolExecutor(3) as p: list(p.map(cek, isler))
