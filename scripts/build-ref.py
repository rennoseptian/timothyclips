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
END = 42.4                   # durasi footage (video 42.4 dtk)
HOLD = 0.8                   # frame terakhir ditahan (audio senyap) supaya baris terakhir sempat terbaca
TOTAL = END + HOLD
LEAD = 0.04                  # baris muncul sedikit sebelum kata pertamanya

WORDS = json.load(open("scripts/words-ref.json"))
WORDS = [w for w in WORDS if not w.get("x")]

TRACK = {"s": -0.02, "l": -0.045}   # harus sama dengan RefCaptions.tsx
FONT_FILE = {"s": "public/Fonts/inter/InterDisplay-Medium.otf", "l": "public/Fonts/inter/InterDisplay-SemiBold.otf"}
_fonts = {k: ImageFont.truetype(v, 1000) for k, v in FONT_FILE.items()}


def width_em(text, kind):
    """lebar teks dalam em (termasuk tracking, spasi kata dipersempit 0.06em di RefCaptions)."""
    f = _fonts[kind]
    w = f.getlength(text) / 1000
    return round(w + TRACK[kind] * len(text) - 0.06 * text.count(" "), 3)


# ---------------- SHOTS (from, to, zoom0, zoom1, px, py, blur) ----------------
# Potongan jatuh di awal frasa; ukuran bergantian lebar/rapat supaya tension naik. px = posisi wajah di layar 16:9
# (wajah selalu di kanan karena teks di kiri-atas); di 9:16 wajah di tengah-bawah.
SHOTS = [
    (0.00, 2.40, 1.30, 1.38, 0.62, 0.50, 0),
    (2.40, 5.18, 1.65, 1.75, 0.64, 0.46, 12),
    (5.18, 9.04, 1.15, 1.22, 0.60, 0.52, 12),
    (9.04, 12.84, 1.55, 1.65, 0.63, 0.48, 12),
    (12.84, 16.14, 1.25, 1.32, 0.61, 0.50, 12),
    (16.14, 19.05, 1.80, 1.90, 0.64, 0.46, 12),
    (19.05, 22.63, 1.20, 1.28, 0.60, 0.52, 12),
    (22.63, 26.76, 1.60, 1.70, 0.63, 0.48, 12),
    (26.76, 31.14, 1.30, 1.40, 0.61, 0.50, 12),
    (31.14, 33.00, 1.45, 1.50, 0.62, 0.48, 12),
    (33.00, 36.71, 1.90, 2.00, 0.64, 0.46, 12),
    (36.71, 40.18, 1.25, 1.32, 0.60, 0.52, 12),
    (40.18, TOTAL, 1.70, 1.88, 0.63, 0.48, 12),
]

# ---------------- PHRASES: ((kata_dari, kata_sampai), "baris / baris / **kunci**") ----------------
PHRASES = [
    ((0, 2), "gua selalu / **bilang,**"),
    ((3, 7), "seni dari / menjadi seorang / **pengusaha**"),
    ((8, 13), "<adalah kita bisa / **menerima** / **tai ini.**"),
    ((14, 16), "kalian dengar / **baik-baik,**"),
    ((17, 20), "kita bisa / menerima / **tai**"),
    ((21, 26), "dalam jangka / waktu yang super / **panjang,**"),
    ((27, 31), "dan kita bisa / **endure pain,**"),
    ((32, 34), "kesakitan, / **dikhianati** / partner."),
    ((35, 40), ">kita harus bisa / ngalamin / **semua itu.**"),
    ((41, 45), "itu baru namanya / jadi / **pengusaha.**"),
    ((46, 52), "pengusaha itu / **susah banget** / dan gak gampang."),
    ((53, 55), "lu semua / **bilang,**"),
    ((56, 60), ">\"oh enak lu / jadi / **pengusaha,\"**"),
    ((61, 66), "ya kan / karyawan yang kerja / **capek-capek,**"),
    ((67, 70), "kita yang dapat / **duitnya.**"),
    ((71, 78), "tapi lu pikir gak, / kalau usaha lu / **bangkrut,**"),
    ((79, 82), "karyawan lu / **mau kemana?**"),
    ((83, 89), "pernah gak lu / **lay off** / 60 orang?"),
    ((90, 97), "lu lihat mereka / keluar dari kantor lu / **nangis.**"),
    ((98, 106), "itu hal-hal yang gak pernah / **masuk di pikiran lu.**"),
    ((107, 111), ">jadi / **pengusaha** / itu fungsinya adalah"),
    ((112, 116), "kita bisa tahan / **rasa sakit**"),
    ((117, 121), "dalam waktu / yang sangat / **panjang.**"),
    ((122, 126), "yang gua bilang / **tadi semua,**"),
    ((127, 133), "mampu gak lu / **lay off** / karyawan gitu?"),
    ((134, 136), "di saat / **diperlukan.**"),
    ((137, 141), "mampu gak lu bikin / **keputusan-keputusan**"),
    ((142, 143), "yang / **susah?**"),
]


def norm(s):
    return re.sub(r"[^\w\-]", "", s.lower())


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
