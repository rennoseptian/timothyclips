"""Template caption "Ref" untuk Shotcut (MLT). Membaca src/ref.ts (hasil build-ref.py) -> shotcut/*.mlt.
Pakai: python3 scripts/make-shotcut.py
Keluaran:
  shotcut/Ref-Caption-9x16-JIdT4vx38lk.mlt  proyek penuh (video + 28 caption, 3 track teks)
  shotcut/Ref-Caption-Template-9x16.mlt     template kosong: contoh 1 caption 3 baris, tanpa video
"""
import json, re, html

W, H, FPS = 1080, 1920, 30
KEY_RATIO, SMALL_RATIO = 0.15, 0.42
BOX_W = 0.9 * W
TOP = 0.56 * H           # blok teks mulai di bawah dagu (tetap; geser lewat rect bila perlu)
BOT = 0.94 * H
VIDEO = "../public/Video/JIdT4vx38lk-8.04-8.46.mp4"

src = open("src/ref.ts").read()
CAPS = json.loads(re.search(r"REF_CAPS: RefCap\[\] = (\[.*?\n\]);", src, re.S).group(1))
VIDEO_FRAMES = int(re.search(r"REF_VIDEO_FRAMES = (\d+)", src).group(1))
TOTAL = int(re.search(r"REF_DURATION_FRAMES = (\d+)", src).group(1))


def tc(f):
    ms = round(f * 1000 / FPS)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d}.{ms % 1000:03d}"


def fit(lines, boxH):
    hs = KEY_RATIO * W
    mw = max(l["w"] if l["k"] == "l" else l["w"] * SMALL_RATIO for l in lines)
    hs = min(hs, BOX_W / mw)
    def height(h):
        t = 0
        for i, l in enumerate(lines):
            t += h * 0.92 if l["k"] == "l" else h * SMALL_RATIO * 1.12
            if i: t += h * 0.01 if l["k"] == "l" else h * 0.03
        return t
    while height(hs) > boxH and hs > 20:
        hs -= 2
    return hs


def line_html(l, fs):
    key = l["k"] == "l"
    track = -0.045 if key else -0.02
    body = (
        "<html><head><meta name=\"qrichtext\" content=\"1\"/></head><body style=\"font-family:'Inter Display'; "
        f"font-size:{fs:.0f}px; font-weight:{600 if key else 500}; color:#ffffff;\">"
        f"<p align=\"center\" style=\"margin:0; line-height:{0.92 if key else 1.12}; "
        f"letter-spacing:{track * fs:.2f}px; word-spacing:{-0.06 * fs:.2f}px;\">"
        f"<span style=\"font-family:'Inter Display'; font-size:{fs:.0f}px; font-weight:{600 if key else 500}; "
        f"letter-spacing:{track * fs:.2f}px; word-spacing:{-0.06 * fs:.2f}px; color:#ffffff;\">{html.escape(l['t'])}</span></p></body></html>"
    )
    return body


def clip_xml(cid, cap_at, cap_end, l, fs, y, lh):
    """satu baris = satu klip transparan + filter: teks, blur menajam, fade-in, naik 10%, fade-out 3 frame"""
    f0 = max(0, round(l["at"] * FPS))
    f1 = max(f0 + 8, round(cap_end * FPS))
    n = f1 - f0
    big = l["k"] == "l"
    dur_in, fade_in = (11, 5) if big else (8, 4)
    sig = round(fs * 0.13 * 0.5, 1)  # sigma ~ setengah blur radius CSS
    rise = round(fs * 0.10)
    rect = lambda dy: f"0/{round(y + dy)}:{W}x{round(lh + 8)}:100"
    geo = f"0={rect(rise)};{dur_in // 3}={rect(round(rise * 0.25))};{dur_in}={rect(0)}"
    blur = f"0={sig};{dur_in // 3}={round(sig * 0.25, 1)};{dur_in}=0"
    xml = f'''  <producer id="{cid}" in="{tc(0)}" out="{tc(n - 1)}">
    <property name="length">{tc(n)}</property>
    <property name="eof">pause</property>
    <property name="resource">#00000000</property>
    <property name="mlt_service">color</property>
    <property name="mlt_image_format">rgba</property>
    <property name="aspect_ratio">1</property>
    <property name="shotcut:caption">{html.escape(l['t'])}</property>
    <filter id="{cid}_text" out="{tc(n - 1)}">
      <property name="argument">{html.escape(l['t'])}</property>
      <property name="geometry">{geo}</property>
      <property name="family">Inter Display</property>
      <property name="size">{fs:.0f}</property>
      <property name="weight">{600 * 1 if big else 500}</property>
      <property name="style">normal</property>
      <property name="fgcolour">#ffffffff</property>
      <property name="bgcolour">#00000000</property>
      <property name="olcolour">#00000000</property>
      <property name="outline">0</property>
      <property name="pad">0</property>
      <property name="halign">center</property>
      <property name="valign">top</property>
      <property name="opacity">1</property>
      <property name="html">{html.escape(line_html(l, fs))}</property>
      <property name="mlt_service">qtext</property>
      <property name="shotcut:filter">richText</property>
      <property name="shotcut:animIn">00:00:00.000</property>
      <property name="shotcut:animOut">00:00:00.000</property>
    </filter>
    <filter id="{cid}_blur" out="{tc(n - 1)}">
      <property name="av.sigma">{blur}</property>
      <property name="av.steps">2</property>
      <property name="mlt_service">avfilter.gblur</property>
      <property name="shotcut:filter">blur_gaussian_av</property>
    </filter>
    <filter id="{cid}_fin" in="{tc(0)}" out="{tc(fade_in - 1)}">
      <property name="start">1</property>
      <property name="level">0=0;{fade_in - 1}=1</property>
      <property name="alpha">0=0;{fade_in - 1}=1</property>
      <property name="mlt_service">brightness</property>
      <property name="shotcut:filter">fadeInBrightness</property>
      <property name="shotcut:animIn">{tc(fade_in)}</property>
    </filter>
    <filter id="{cid}_fout" in="{tc(n - 3)}" out="{tc(n - 1)}">
      <property name="start">1</property>
      <property name="level">0=1;2=0</property>
      <property name="alpha">0=1;2=0</property>
      <property name="mlt_service">brightness</property>
      <property name="shotcut:filter">fadeOutBrightness</property>
      <property name="shotcut:animOut">{tc(3)}</property>
    </filter>
  </producer>
'''
    return xml, f0, n


def build(caps, with_video, total, path, title):
    prods, tracks = [], {0: [], 1: [], 2: []}
    ids = 0
    for cap in caps:
        lines = cap["lines"]
        boxH = BOT - TOP
        hs = fit(lines, boxH)
        y = TOP
        for i, l in enumerate(lines):
            big = l["k"] == "l"
            fs = hs if big else hs * SMALL_RATIO
            lh = hs * 0.92 if big else fs * 1.12
            if i: y += hs * 0.01 if big else hs * 0.03
            cid = f"cap{ids}"; ids += 1
            xml, f0, n = clip_xml(cid, cap["at"], cap["end"], l, fs, y, lh)
            prods.append(xml)
            tracks[i].append((cid, f0, n))
            y += lh
    out = [f'<?xml version="1.0" encoding="utf-8"?>\n<mlt LC_NUMERIC="C" version="7.22.0" title="{title}" producer="main_bin">',
           f'  <profile description="Vertical HD 30 fps" width="{W}" height="{H}" progressive="1" sample_aspect_num="1" sample_aspect_den="1" display_aspect_num="9" display_aspect_den="16" frame_rate_num="{FPS}" frame_rate_den="1" colorspace="709"/>',
           f'  <producer id="black" in="{tc(0)}" out="{tc(total - 1)}"><property name="length">{tc(total)}</property><property name="eof">pause</property><property name="resource">0</property><property name="aspect_ratio">1</property><property name="mlt_service">color</property><property name="mlt_image_format">rgba</property><property name="set.test_audio">0</property></producer>',
           '  <playlist id="background"><entry producer="black" in="%s" out="%s"/></playlist>' % (tc(0), tc(total - 1))]
    if with_video:
        out.append(f'''  <chain id="chain0" out="{tc(VIDEO_FRAMES - 1)}">
    <property name="length">{tc(VIDEO_FRAMES)}</property>
    <property name="eof">pause</property>
    <property name="resource">{VIDEO}</property>
    <property name="mlt_service">avformat-novalidate</property>
    <property name="seekable">1</property>
    <property name="audio_index">1</property>
    <property name="video_index">0</property>
    <property name="shotcut:caption">JIdT4vx38lk-8.04-8.46.mp4</property>
  </chain>''')
    out += prods
    out.append(f'  <playlist id="playlist0"><property name="shotcut:video">1</property><property name="shotcut:name">V1 Video</property>'
               + (f'<entry producer="chain0" in="{tc(0)}" out="{tc(VIDEO_FRAMES - 1)}"/>' if with_video else "") + '</playlist>')
    names = ["Teks baris 1 (atas)", "Teks baris 2", "Teks baris 3"]
    for t in range(3):
        out.append(f'  <playlist id="playlist{t + 1}"><property name="shotcut:video">1</property><property name="shotcut:name">V{t + 2} {names[t]}</property>')
        pos = 0
        for cid, f0, n in tracks[t]:
            if f0 > pos:
                out.append(f'    <blank length="{tc(f0 - pos)}"/>')
            out.append(f'    <entry producer="{cid}" in="{tc(0)}" out="{tc(n - 1)}"/>')
            pos = f0 + n
        out.append("  </playlist>")
    out.append(f'  <tractor id="tractor0" in="{tc(0)}" out="{tc(total - 1)}">')
    out.append('    <property name="shotcut">1</property>')
    out.append('    <track producer="background"/>')
    for t in range(4):
        out.append(f'    <track producer="playlist{t}"/>')
    out.append('    <transition mlt_service="mix" a_track="0" b_track="1" always_active="1" sum="1"/>')
    for t in range(1, 5):
        out.append(f'    <transition mlt_service="qtblend" a_track="0" b_track="{t}" compositing="0" distort="0" rotate_center="0"/>')
    out.append("  </tractor>\n</mlt>\n")
    open(path, "w").write("\n".join(out))
    print(path, f"{len(prods)} klip teks")


build(CAPS, True, TOTAL, "shotcut/Ref-Caption-9x16-JIdT4vx38lk.mlt", "Ref caption 9x16 JIdT4vx38lk")
sample = [{"at": 0, "end": 3, "lines": [
    {"t": "label kecil di atas", "k": "s", "at": 0.0, "w": 0},
    {"t": "Baris Kunci", "k": "l", "at": 0.6, "w": 0},
    {"t": "label penutup", "k": "s", "at": 1.2, "w": 0}]}]
# lebar em contoh (pakai PIL kalau ada)
from PIL import ImageFont
fm = {"s": ImageFont.truetype("public/Fonts/inter/InterDisplay-Medium.otf", 1000), "l": ImageFont.truetype("public/Fonts/inter/InterDisplay-SemiBold.otf", 1000)}
tr = {"s": -0.02, "l": -0.045}
for l in sample[0]["lines"]:
    l["w"] = fm[l["k"]].getlength(l["t"]) / 1000 + tr[l["k"]] * len(l["t"]) - 0.06 * l["t"].count(" ")
build(sample, False, 150, "shotcut/Ref-Caption-Template-9x16.mlt", "Ref caption template 9x16")
