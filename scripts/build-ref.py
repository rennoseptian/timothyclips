"""Template caption "Ref" (v14): meniru dataset Reference (public/Reference, halaman 1-7).

Menulis src/ref.ts dari scripts/words-ref.json (hasil align-words.py) + PHRASES/SHOTS di bawah.
Pakai: python3 scripts/build-ref.py [--print]

Gaya yang ditiru dari dataset:
  - Font grotesk gaya Helvetica (dipakai: Inter Display; Medium untuk label, SemiBold untuk kata kunci).
  - Tracking sangat rapat (-0.045em kata kunci, -0.02em label), spasi antar-kata dipersempit, line-height ~0.9.
  - 2 tingkat ukuran: label kecil (0.36x) dan baris kunci (1.0x). Rata kiri, blok di atas kepala subjek.
  - Satu baris = satu unit muncul (bukan per huruf): fade + blur menajam + naik sedikit + tracking mengetat.
  - Baris menumpuk ke bawah mengikuti ucapan; semua hilang bersamaan (cepat) saat ganti frasa/potongan kamera.
Notasi teks frasa: baris dipisah " / ". Biasa = label kecil. **teks** = baris kunci besar.
  Awalan ">" = label diindentasi (di atas baris kunci), "<" = label rata kanan blok.
"""
import json
import re
import sys

from PIL import ImageFont

FPS = 30
START = 0.0                  # klip mulai dari awal video (ucapan langsung mulai)
END = 69.45                  # footage berakhir setelah "otak lu." (sumber 70.0 dtk berakhir di tengah kata berikutnya, jadi serpihan itu dibuang)
HOLD = 0.8                   # frame terakhir ditahan (audio senyap) supaya baris terakhir sempat terbaca
TOTAL = END + HOLD
LEAD = 0.04                  # baris muncul sedikit sebelum kata pertamanya

WORDS = json.load(open("scripts/words-momen.json"))
WORDS = [w for w in WORDS if not w.get("x")]

TRACK = {"s": -0.02, "l": -0.045}   # harus sama dengan RefCaptions.tsx
FONT_FILE = {"s": "public/Fonts/inter/InterDisplay-Medium.otf", "l": "public/Fonts/inter/InterDisplay-SemiBold.otf"}
_fonts = {k: ImageFont.truetype(v, 1000) for k, v in FONT_FILE.items()}


def width_em(text, kind):
    """lebar teks dalam em (termasuk tracking, spasi kata dipersempit 0.06em di RefCaptions)."""
    f = _fonts[kind]
    w = f.getlength(text) / 1000
    return round(w + TRACK[kind] * len(text) - 0.06 * text.count(" "), 3)


# ---------------- SHOTS dibuat otomatis dari awal caption ----------------
# Potongan selalu jatuh di awal caption, minimal MIN_SHOT dtk per shot; zoom bergantian lebar/rapat (tension naik
# bertahap), tiap shot zoom-in pelan saja. px/py = posisi wajah di layar 16:9 (wajah di kanan karena teks kiri-atas).
MIN_SHOT = 3.2
ZOOMS = [1.30, 1.65, 1.15, 1.55, 1.25, 1.80, 1.20, 1.60, 1.35, 1.90, 1.25, 1.70]
PXY = [(0.62, 0.50), (0.64, 0.46), (0.60, 0.52), (0.63, 0.48)]


def make_shots(caps):
    cuts = [0.0]
    for c in caps:
        if c["at"] - cuts[-1] >= MIN_SHOT and TOTAL - c["at"] >= 1.5:
            cuts.append(c["at"])
    bounds = cuts + [TOTAL]
    shots = []
    for i in range(len(cuts)):
        z0 = ZOOMS[i % len(ZOOMS)]
        px, py = PXY[i % len(PXY)]
        shots.append((bounds[i], bounds[i + 1], z0, round(z0 + 0.08 + 0.01 * (z0 > 1.5), 2), px, py, 0 if i == 0 else 12))
    return shots


# ---------------- PHRASES: ((kata_dari, kata_sampai), "baris / baris / **kunci**") ----------------
PHRASES = [
    ((0, 7), "gua kasih tau ya, / fungsi / **duit asli** / ya."),
    ((8, 16), "di saat lu bisa / telepon nyokap lu, / **lu bilang,**"),
    ((17, 22), "mah, mama gausah / **kerja lagi ya.**"),
    ((23, 25), "itu baru / **bahagia.**"),
    ((26, 31), "itu dapet / **dari mana?** / Tanggung Jawab."),
    ((32, 35), "jadi jangan jadi / **banci.**"),
    ((36, 41), "apalagi lu laki, / jangan jadi / **banci.**"),
    ((42, 46), "kayak pecundang lah, / cuma / **komen-komen.**"),
    ((47, 53), "gua paling benci ya / orang di / **dunia**"),
    ((54, 57), "yang cuma kerjanya / **komen,**"),
    ((58, 61), "misalnya di / **YouTube nih,**"),
    ((62, 66), "di TikTok lu, / **lu komen,**"),
    ((67, 73), "oh ini... apa sih ini, / ini / **Privilege,**"),
    ((74, 79), "orang tuanya kaya, / ini / **orang tuanya\u2014**"),
    ((80, 88), "lu / **sadar gak sih?** / lu ngetik itu pake apa?"),
    ((89, 94), "lu ngetik itu pake / **handphone** / loh."),
    ((95, 101), "lu ngetik pake / **handphone,** / lu masih punya"),
    ((102, 107), "kuota, lu punya / **pulsa** / untuk komen."),
    ((108, 111), "lu bahkan punya / **waktu,**"),
    ((112, 116), "ya lu masih punya / **mata,**"),
    ((117, 121), "masih punya / **jari lengkap,** / tangan."),
    ((122, 127), "lu bisa komen / orang lain / **privilege,**"),
    ((128, 133), "itu / **goblok** / ga sih lu bayangin?"),
    ((134, 142), "lu ga liat orang-orang / yang susah / **setengah mati ya?**"),
    ((143, 147), "yang mau makan aja / **susah.**"),
    ((148, 153), "lu ga liat orang-orang / di / **Syria**"),
    ((154, 159), "yang tiba-tiba atapnya / dikenak / **bom gitu?**"),
    ((160, 165), "dan mereka masih harus / cari / **roti.**"),
    ((166, 172), "lu masih bisa bilang / hidup lu / **privilege**"),
    ((173, 176), "dengan main / **handphone** / begini?"),
    ((177, 182), "lu orang paling / **goblok** / di dunia."),
    ((183, 191), "lu tuker hidup / **gua sama lu** / dengan / **otak gua.**"),
    ((192, 198), "gua jamin / satu tahun gua udah / **kaya.**"),
    ((199, 202), "kenapa lu / **ga kaya?**"),
    ((203, 208), "lu / **miskin** / aja kayak gitu, kenapa?"),
    ((209, 215), "gak punya / **otak** / tuh, / liat gue / **otaknya.**"),
    ((216, 220), "gak ada isinya / **otak lu,**"),
    ((221, 223), "sampah doang / **isinya.**"),
    ((224, 231), "makanya kalau udah / tau otak isi / **sampah,** / **diisi.**"),
    ((232, 236), "tiap kali cari / di / **internet,**"),
    ((237, 243), "kalian cari gimana sih / caranya uang / **bekerja?**"),
    ((244, 248), "gimana sih cara ini / **bekerja?**"),
    ((249, 253), "oh, / **bisnis** / tuh kerjanya gimana?"),
    ((254, 257), "**konglomerasi** / tuh kerjanya gimana?"),
    ((258, 262), "jangan cuma cari / **gosip-gosip** / artis,"),
    ((263, 267), "isinya / **sampah** / lagi / **otak lu.**"),
]


def big_ok(raw):
    # ** hanya boleh membungkus SELURUH baris (satu baris = satu ukuran)
    return "**" not in raw or (raw.startswith("**") and raw.endswith("**") and raw.count("**") == 2)


def norm(s):
    return re.sub(r"[^\w\-]", "", s.lower()).strip("-")


def build():
    caps = []
    prev_end_idx = -1
    for (a, b), text in PHRASES:
        assert a == prev_end_idx + 1, f"frasa tidak berurutan di kata {a} (seharusnya {prev_end_idx + 1})"
        prev_end_idx = b
        spoken = [norm(w["w"]) for w in WORDS[a : b + 1]]
        lines = []
        wi = a
        flat = []
        for raw in [p.strip() for p in text.split(" / ")]:
            mode = ""
            if raw[:1] in "<>":
                mode, raw = raw[0], raw[1:]
            assert big_ok(raw), f"tanda ** tidak utuh di baris: {raw}"
            big = raw.startswith("**") and raw.endswith("**")
            body = raw[2:-2] if big else raw
            toks = body.split()
            flat += [norm(t) for t in toks]
            kind = "l" if big else "s"
            lines.append(
                {
                    "t": body,
                    "k": kind,
                    "at": round(max(0.0, WORDS[wi]["t0"] - LEAD), 2),
                    "w": width_em(body, kind),
                    **({"m": mode} if mode else {}),
                }
            )
            wi += len(toks)
        assert flat == spoken, f"teks tidak cocok dengan ucapan di kata {a}-{b}:\n  caption: {flat}\n  ucapan : {spoken}"
        assert sum(1 for l in lines if l["k"] == "l") >= 1, f"frasa {a}-{b} tanpa baris kunci"
        caps.append({"at": lines[0]["at"], "t1": WORDS[b]["t1"], "lines": lines})
    assert prev_end_idx == len(WORDS) - 1, f"kata belum tercakup: {prev_end_idx + 1}..{len(WORDS) - 1}"
    for i, c in enumerate(caps):
        nxt = caps[i + 1]["at"] if i + 1 < len(caps) else TOTAL
        # tahan sampai kata terakhir selesai + 0.7 dtk, tapi hilang sebelum frasa berikutnya
        c["end"] = round(min(max(c["t1"] + 0.7, c["at"] + 0.9), nxt - 0.03, TOTAL), 2)
    return caps


caps = build()
SHOTS = make_shots(caps)

if "--print" in sys.argv:
    for i, w in enumerate(WORDS):
        print(f"{i}:{w['w']}@{w['t0']:.2f}", end="  ")
    print()
for c in caps:
    print(f"{c['at']:6.2f}-{c['end']:6.2f}  " + " / ".join(("**" + l["t"] + "**") if l["k"] == "l" else l["t"] for l in c["lines"]))

HEADER = f"""// Edit script template "Ref" (dihasilkan oleh scripts/build-ref.py; edit di sana lalu jalankan ulang). Detik dari awal klip.
export const REF_FPS = {FPS};
export const REF_END_SEC = {END}; // footage
export const REF_HOLD_SEC = {HOLD};
export const REF_VIDEO_FRAMES = {round(END * FPS)}; // sesudahnya frame terakhir ditahan, audio senyap
export const REF_DURATION_FRAMES = {round(TOTAL * FPS)};

export type RefShot = {{ from: number; to: number; s: [number, number]; px: number; py: number; blur: number }};
/** k: s = label kecil, l = baris kunci. m: ">" label diindentasi, "<" rata kanan. w = lebar dalam em. at = detik muncul */
export type RefLine = {{ t: string; k: "s" | "l"; at: number; w: number; m?: "<" | ">" }};
export type RefCap = {{ at: number; end: number; lines: RefLine[] }};
"""

shots = ",\n".join(
    f"  {{ from: {a}, to: {round(b, 2)}, s: [{s0}, {s1}], px: {px}, py: {py}, blur: {bl} }}" for a, b, s0, s1, px, py, bl in SHOTS
)
capjs = json.dumps([{"at": c["at"], "end": c["end"], "lines": c["lines"]} for c in caps], ensure_ascii=False, indent=1)
tick = [l["at"] for c in caps for l in c["lines"] if l["k"] == "l"]
with open("src/ref.ts", "w") as f:
    f.write(HEADER)
    f.write(f"\nexport const REF_SHOTS: RefShot[] = [\n{shots},\n];\n")
    f.write(f"\nexport const REF_CAPS: RefCap[] = {capjs};\n")
    f.write(f"\n/** tick halus saat baris kunci muncul */\nexport const REF_TICKS: number[] = {json.dumps(tick)};\n")
print(f"\n{len(caps)} caption, {len(tick)} tick -> src/ref.ts")
