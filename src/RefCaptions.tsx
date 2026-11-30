import { loadFont } from "@remotion/fonts";
import { useEffect, useState } from "react";
import { AbsoluteFill, Easing, Sequence, staticFile, useCurrentFrame, useDelayRender, useVideoConfig } from "remotion";
import { REF_CAPS, REF_FPS, RefCap, RefLine } from "./ref";

// Template caption "Ref" (v14), ditiru dari dataset Reference (public/Reference). Detail:
//  - Font grotesk gaya Helvetica (Inter Display): label kecil Medium, baris kunci SemiBold. Rasio ukuran 0.36 : 1.
//  - Tracking rapat (kunci -0.045em, label -0.02em), spasi antar-kata dipersempit (-0.06em), line-height ~0.9.
//  - (16:9/4:3) rata kiri; (9:16, permintaan user) rata TENGAH di bawah dagu. Blok menempel di pojok kiri-atas (di vertikal: di atas kepala). Baris menumpuk ke bawah mengikuti ucapan.
//  - Satu baris = satu unit muncul: opacity naik cepat (4-5 frame), blur ~13% ukuran huruf menajam (8-11 frame, ease-out),
//    naik 10% ukuran huruf, dan tracking mengetat dari +0.05em ke nilai akhir. Baris sebelumnya TETAP tajam.
//  - Keluar cepat (3 frame) bersama potongan kamera / frasa berikutnya.

// harus sama dengan TRACK di scripts/build-ref.py
const TRACK = { s: -0.02, l: -0.045 } as const;
const FAM = { s: "InterDisplayMedium, sans-serif", l: "InterDisplaySemiBold, sans-serif" } as const;
export const SMALL_RATIO = 0.42;
const bigRatio = (W: number, H: number) => (H > W ? 0.15 : 0.115); // ukuran huruf kunci maksimum, pecahan sisi terpendek layar

export const useRefFonts = () => {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [handle] = useState(() => delayRender("Memuat font caption Ref"));
  useEffect(() => {
    Promise.all([
      loadFont({ family: "InterDisplayMedium", url: staticFile("Fonts/inter/InterDisplay-Medium.otf") }),
      loadFont({ family: "InterDisplaySemiBold", url: staticFile("Fonts/inter/InterDisplay-SemiBold.otf") }),
    ])
      .then(() => continueRender(handle))
      .catch((e) => cancelRender(e));
  }, [handle, continueRender, cancelRender]);
};

const ramp = (v: number, dur: number) => Math.min(1, Math.max(0, v / dur));
const ease = (v: number, dur: number) => Easing.out(Easing.cubic)(ramp(v, dur));

/** kotak teks (px). Di vertikal: di bawah dagu (chin, px), di atas baju hitam; di 16:9/4:3: kiri-atas, wajah di kanan */
export const boxFor = (W: number, H: number, avoid?: number) => {
  if (H > W) {
    // vertikal: blok rata tengah, menempel tepat di bawah dagu (sedekat mungkin ke tengah layar tanpa menutup wajah)
    const top = Math.min(0.75 * H, Math.max(0.45 * H, (avoid ?? 0.5 * H) + 0.03 * H));
    return { left: 0.05 * W, top, width: 0.9 * W, height: 0.94 * H - top };
  }
  // avoid = tepi kiri wajah (px): kotak tidak boleh menyentuh kepala
  const left = 0.045 * W;
  const width = Math.max(0.2 * W, Math.min(0.43 * W, (avoid ?? W) - left - 0.03 * W));
  return { left, top: 0.075 * H, width, height: 0.5 * H };
};

/** ukuran huruf kunci (hs) yang membuat seluruh blok muat di kotak */
const fit = (lines: RefLine[], boxW: number, boxH: number, base: number) => {
  let hs = base;
  const maxW = Math.max(...lines.map((l) => (l.k === "l" ? l.w : l.w * SMALL_RATIO)));
  hs = Math.min(hs, boxW / maxW);
  const heightAt = (h: number) => {
    let tot = 0;
    lines.forEach((l, i) => {
      tot += l.k === "l" ? h * 0.92 : h * SMALL_RATIO * 1.12;
      if (i > 0) tot += l.k === "l" ? h * 0.01 : h * 0.03;
    });
    return tot;
  };
  while (heightAt(hs) > boxH && hs > 20) hs -= 2;
  return hs;
};

export const RefCapView: React.FC<{ cap: RefCap; index: number; avoid?: number }> = ({ cap, index, avoid }) => {
  const frame = useCurrentFrame();
  const { width: W, height: H, durationInFrames } = useVideoConfig();
  const box = boxFor(W, H, avoid);
  const center = H > W;
  const hs = fit(cap.lines, box.width, box.height, bigRatio(W, H) * Math.min(W, H));
  const ss = hs * SMALL_RATIO;
  const q = ramp(frame - (durationInFrames - 3), 3); // keluar cepat
  const bigW = Math.max(0, ...cap.lines.filter((l) => l.k === "l").map((l) => l.w * hs));

  return (
    <AbsoluteFill name={`Caption ${index + 1}`}>
      <div style={{ position: "absolute", ...box, display: "flex", flexDirection: "column", alignItems: center ? "center" : "flex-start", justifyContent: "flex-start" }}>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: center ? "center" : "flex-start" }}>
          {/* peredam tipis di belakang blok supaya putih tetap terbaca di dinding terang */}
          <div
            style={{
              position: "absolute",
              left: -hs * 0.5,
              right: -hs * 0.5,
              top: -hs * 0.3,
              bottom: -hs * 0.3,
              opacity: Math.min(1, frame / 6) * (1 - q),
              background: "radial-gradient(ellipse closest-side at 50% 50%, rgba(0,0,0,0.30) 20%, rgba(0,0,0,0) 100%)",
            }}
          />
          {cap.lines.map((line, i) => {
            const big = line.k === "l";
            const fs = big ? hs : ss;
            const startF = Math.round((line.at - cap.at) * REF_FPS);
            const age = frame - startF;
            const dur = big ? 11 : 8;
            const p = ease(age, dur);
            const opacity = age < 0 ? 0 : Math.min(1, age / (big ? 5 : 4)) * (1 - q);
            const blur = (1 - p) * fs * 0.13 + q * fs * 0.05;
            const ty = (1 - p) * fs * 0.1;
            const tracking = TRACK[line.k] + (1 - p) * 0.05;
            const mt = i === 0 ? 0 : big ? hs * 0.01 : hs * 0.03;
            const align = center ? "center" : line.m === "<" ? "flex-end" : "flex-start";
            const ml = !center && line.m === ">" ? bigW * 0.12 : 0;
            return (
              <div
                key={i}
                style={{
                  alignSelf: align,
                  marginTop: mt,
                  marginLeft: ml,
                  fontFamily: FAM[line.k],
                  fontSize: fs,
                  lineHeight: big ? 0.92 : 1.12,
                  letterSpacing: `${tracking}em`,
                  wordSpacing: "-0.06em",
                  whiteSpace: "nowrap",
                  textAlign: center ? "center" : "left",
                  color: "#fff",
                  opacity,
                  filter: `blur(${blur}px)`,
                  translate: `0px ${ty}px`,
                  textShadow: big ? `0 ${hs * 0.02}px ${hs * 0.25}px rgba(0,0,0,0.38)` : `0 1px ${ss * 0.5}px rgba(0,0,0,0.5)`,
                  fontKerning: "normal",
                }}
              >
                {line.t}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** semua caption; avoids[i] = batas yang dihindari untuk caption i (px): vertikal = posisi dagu, 16:9/4:3 = tepi kiri wajah */
export const RefCaptions: React.FC<{ avoids: (number | undefined)[] }> = ({ avoids }) => {
  useRefFonts();
  return (
    <AbsoluteFill name="Caption Ref">
      {REF_CAPS.map((cap, i) => {
        const from = Math.round(cap.at * REF_FPS);
        const to = Math.round(cap.end * REF_FPS);
        return (
          <Sequence key={i} name={`Caption ${i + 1}: ${cap.lines.map((l) => l.t).join(" ")}`} from={from} durationInFrames={Math.max(8, to - from)}>
            <RefCapView cap={cap} index={i} avoid={avoids[i]} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
