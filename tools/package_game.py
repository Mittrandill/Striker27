"""Build an offline and localhost copy from the compiled game only."""
from hashlib import sha256
from pathlib import Path, PurePosixPath
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile
import argparse
import json
import re

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / "tests/captures/Striker27-Port-Azure.zip"
FOLDER = "Striker27/"
STATIC = """
index.html metahuman.html server.cjs style.css striker.js striker.web.js striker.metahuman.js
art/icon.svg art/locker.png art/tunnel.png art/stadium/README.md
THREE-LICENSE FFLATE-LICENSE fonts/Barlow-LICENSE fonts/Inter-LICENSE
models/CREDITS.md models/MESHOPT-LICENSE models/people/CREDITS.md
models/people/LICENSE-ROCKETBOX.md models/people/LICENSE-CONVERSION maps/pbr/SOURCES.md
tools/commentary.md tools/metahuman/README.md
""".split()
START = """STRIKER 27   /   PORT AZURE

Zip dosyasının tamamını bir klasöre çıkar. Tarayıcında donanım hızlandırmayı aç.

MetaHuman yüzleriyle oynamak için index.html dosyasına çift tıkla.
Eski metahuman.html bağlantısı da aynı oyunu açar. İnternet bağlantısı gerekmez. Her iki sürümde de Hızlı Maç ile
kayıtlı kariyerine dokunmadan sahaya çıkabilirsin.

Daha önce yerel sunucuyla oynadıysan aynı tarayıcı profili ve aynı adresle gir.
Sunucu kapalıysa bu klasörde Node.js ile node server.cjs komutunu çalıştır.
Ana oyun       http://127.0.0.1:5277/
Klasik sürüm   http://127.0.0.1:5277/index.html?classic

Sunucu zaten açıksa ikinci kez başlatmana gerek yok. Maç dışındayken
Ctrl + F5 ile sayfayı yenileyebilirsin. Kayıtlar tarayıcında saklanır.
Ana oyun mevcut MetaHuman kariyerinle devam eder. Sadece klasik kariyerin
varsa onun bir kopyasıyla başlar. Kayıtlar daha sonra ayrı ilerler.
Klasik sürüme ana menüdeki Ayarlar bölümünden geçebilirsin. Dosyadan ve farklı adreslerden açılan oyunda
önceki kariyerin görünmeyebilir. Bu arşiv kişisel kayıt içermez.

Tab ile telefonu aç. Futbolcum bölümünde görünümünü düzenleyebilir,
Rehber’de 178 kişiyle tanışabilirsin. M ile haritaya bak, E ile etkileşime gir.
N ile yakındaki kişiye seslen. Tab → Görevler ekranında Sofia’nın hikâyesini
takip et. Arkadaşına verdiğin sözü tutunca Mesajlar’dan Haber ver’i seç.
Sohbet eden iki kişinin yanına yaklaşırsan ikisinin de fikrini dinleyebilirsin.
İlk gün hava açıksa öğleden sonra Café Mira’nın karşısındaki rıhtıma uğra.

Kariyer maçına gitmek için Tab → Fikstür → Takım otobüsü ile kulübe
rota çiz. Güvenlikten geç. Otoparktaki otobüsün yanında E ile kadroyu aç.
Soyunma odasında hazırlan, takım konuşmasından sonra Ronan’la stada git.
Kendi maçın için bilet gerekmez. Boşluk ile yolculuğu geçebilirsin.

Stadı gezmek için Tab → Fikstür → Azure Arena ile Aster Garı’na git.
Perondan ücretsiz trene bin. Yolculuk 6 oyun dakikası sürer. Statta M
ile rehberi aç. Gişeden bir yakınına iç saha bileti veya kendine tribün
turu alabilirsin. Mağazada 27 numaralı taraftar forması satılır.
Turda sağ ve sol oklarla bakış açını değiştir. Dış görünümde A ve D
ile stadın çevresinde dön. E ile turdan çık. Trenle şehre dönebilirsin.
Atlas Meydanı’ndaki eski maç girişinde Lumen Fotoğraf Galerisi var.

Tab → Kumda 2’ye 2 ile plaj maçına rota çiz. İlk gün saat 10.15’te Aster
Plajı’nda, denize bakarken sağdaki panoyu E ile aç. Kaptanını seç veya izle.
Hücum sağa. WASD düzeninde L ile pas ver, Ş ile şut çek. Üç golü bulan
kazanır. Maçtan sonra fotoğraf çekebilir ve rövanş için sözleşebilirsin.

Silas Voss çok ender olarak lig maçı hazırlığında arar. Her 10 sezonda
en fazla iki teklif görebilirsin. Esc ile kararı erteleyebilirsin.
Kabul edersen rakip 2. dakikada öne geçer. Yakalanmazsan en az €90.000
alırsın ve 2–4 sezon sonra Silas ikinci kez arar. Reddedersen %5 ihtimalle
karakterin ölür ve bu kayıt biter. Kayıt yenilemek sonuçları değiştirmez.

Yakalanma ihtimalin %25. Yakalanırsan yalnızca Solis Çiftliği’nde
çalışabilirsin. Tab ile mesai defterini aç. İş seçip üç hedefte E tuşunu
basılı tut. Yatağın yanında E ile uyu. Sabah 06.30’da yeni mesai başlar.

H ile hava durumunu ve gün ışığı saatlerini gör. Vapurda R ile tur hızını
değiştir. Esc ile önizlemeyi kapatabilir veya iskeleye dönebilirsin.
Ayarlar’da Acil araç sireni seviyesini sıfıra indirerek sireni kapatabilirsin.

Frikikte sağ ve sol oklarla yön ver. Normal şut tuşunu basılı tutup bırak.
WASD düzeninde Ş, ok düzeninde D kullanılır. VAR tekrarını boşlukla geçebilirsin.

Ayrıntılı kontrolleri KILAVUZ.md dosyasında bulabilirsin.
"""


def read(name):
    return (ROOT / name).read_text(encoding="utf-8-sig")


def distribution():
    # Only files referenced by the two launchers and the build. Never walk
    # the worktree, raw model library, captures, local saves or build caches.
    if read('metahuman.html') != read('index.html') or 'data-cast="epic"' not in read('index.html'):
        raise ValueError('Rebuild the main and legacy MetaHuman launchers together')
    names = set(STATIC)
    names.update(re.findall(r"(?:art|fonts)/[\w-]+\.(?:png|woff2)", read("style.css")))
    scripts = re.findall(r"striker\.textures-\d+\.js", read("striker.js"))
    if not scripts:
        raise ValueError("Build the game first with npm run build")
    for script in scripts:
        names.add(script)
        images = re.findall(rb'"(maps/(?:pbr/)?[\w-]+\.jpg)":', (ROOT / script).read_bytes())
        if not images:
            raise ValueError("No texture URLs in " + script)
        names.update(path.decode("ascii") for path in images)
    for name in sorted(names):
        path = (ROOT / name).resolve(strict=True)
        if path != ROOT / name or not path.is_file():
            raise ValueError("Unexpected release path " + name)
        yield name, path
    doc = read("README.md")
    guide = doc.split("## Geliştirme")[0]
    guide = re.sub(r"^\[Görsel arşiv\].*\n", "", guide, flags=re.M)
    guide = guide.replace("[Yüzme parkuru](comparison.html#seatrial)", "Yüzme parkuru")
    guide = re.sub(r" \[Plajın genelinde\]\(comparison\.html#.*", "", guide)
    notes = doc[doc.index("- Otomobillerin özgün"):doc.index("- Kod ")]
    guide += "## Kaynaklar\n\n" + notes + "- Three.js ve fflate için THREE-LICENSE ve FFLATE-LICENSE dosyalarına bak.\n"
    if "comparison.html" in guide:
        raise ValueError("Missing comparison archive referenced by guide")
    yield "KILAVUZ.md", guide.encode("utf-8")
    yield "BASLARKEN.txt", START.replace("\n", "\r\n").encode("utf-8-sig")
    package = {"name": "striker-27", "private": True, "scripts": {"start": "node server.cjs"}}
    yield "package.json", (json.dumps(package, indent=2) + "\n").encode()


def digest(data):
    if isinstance(data, bytes):
        return sha256(data).hexdigest()
    result = sha256()
    with data.open("rb") as src:
        for block in iter(lambda: src.read(1024 * 1024), b""):
            result.update(block)
    return result.hexdigest()


def verify(path, files):
    with ZipFile(path) as archive:
        if len(archive.infolist()) != len(files):
            raise ValueError("Duplicate or missing entries")
        for entry in archive.infolist():
            name = entry.filename.removeprefix(FOLDER)
            if entry.filename != FOLDER + name or ".." in PurePosixPath(name).parts or name not in files:
                raise ValueError("Unexpected ZIP member " + name)
            if digest(archive.read(entry)) != digest(files[name]):
                raise ValueError("Outdated or damaged file " + name)
    print(len(files), "files verified,", round(path.stat().st_size / 2**20, 1), "MiB")
    print("SHA-256", digest(path))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verify the existing ZIP against this build")
    options = parser.parse_args()
    files = dict(distribution())
    if options.check:
        verify(DEST, files)
        return
    DEST.parent.mkdir(parents=True, exist_ok=True)
    pending = DEST.with_suffix(".partial")
    with ZipFile(pending, "w", compression=ZIP_DEFLATED, compresslevel=5) as archive:
        for name, data in files.items():
            if isinstance(data, bytes):
                archive.writestr(FOLDER + name, data)
            else:
                compact = data.suffix in (".jpg", ".png", ".woff2")
                archive.write(data, FOLDER + name, ZIP_STORED if compact else ZIP_DEFLATED)
    verify(pending, files)
    pending.replace(DEST)
    print(DEST.relative_to(ROOT))


if __name__ == "__main__":
    main()
