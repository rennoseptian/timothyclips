import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, Easing, Freeze, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FACE_TRACK } from "./facetrack-momen";
import { REF_CAPS, REF_DURATION_FRAMES, REF_FPS, REF_SHOTS, REF_TICKS, REF_VIDEO_FRAMES } from "./ref";
import { RefCaptions } from "./RefCaptions";

// Kamera template "Ref": bingkai tetap per shot, zoom-in pelan, blur singkat saat shot baru (aturan Timothy).
// Wajah selalu di sisi kanan (16:9/4:3) atau di bawah blok teks (9:16).
export const REF_VIDEO = "Video/momen_timothy.mp4";
const AUDIO_FADE = 5; // frame terakhir footage: suara dipudarkan supaya tidak ada ujung kata terpotong
const SRC_W = 1920;
const SRC_H = 1080;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const median = (a: number[]) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

const ANCHORS = REF_SHOTS.map((shot) => {
  const pts = FACE_TRACK.filter((p) => p[0] >= shot.from && p[0] < shot.to);
  const use = pts.length > 0 ? pts : FACE_TRACK;
  return { x: median(use.map((p) => p[1])), y: median(use.map((p) => p[2])), w: median(use.map((p) => p[3])) };
});

export const refCameraAt = (t: number, outW: number, outH: number) => {
  const vertical = outH > outW;
  const base = outH / SRC_H;
  let idx = REF_SHOTS.findIndex((s) => t >= s.from && t < s.to);
  if (idx < 0) idx = REF_SHOTS.length - 1;
  const shot = REF_SHOTS[idx];
  const anchor = ANCHORS[idx];
  const p = clamp((t - shot.from) / (shot.to - shot.from), 0, 1);
  let s = lerp(shot.s[0], shot.s[1], p);
  if (vertical) s = 1 + (s - 1) * 0.45;
  const z = s * base;
  const w = outW / z;
  const h = outH / z;
  const px = vertical ? 0.5 : shot.px;
  const py = vertical ? 0.4 : shot.py;
  const cx = clamp(anchor.x * SRC_W + (0.5 - px) * w, w / 2, SRC_W - w / 2);
  const cy = clamp(anchor.y * SRC_H + (0.5 - py) * h, h / 2, SRC_H - h / 2);
  const blur = shot.blur * (1 - Easing.out(Easing.cubic)(clamp((t - shot.from) / 0.35, 0, 1)));
  const face = { x: (anchor.x * SRC_W - (cx - w / 2)) * z, y: (anchor.y * SRC_H - (cy - h / 2)) * z, w: anchor.w * SRC_W * z };
  return { z, tx: -(cx - w / 2) * z, ty: -(cy - h / 2) * z, blur, face };
};

/** batas yang dihindari tiap caption, dari kamera pada pertengahan caption: vertikal = dagu (teks di bawahnya), landscape = tepi kiri wajah */
const avoidsFor = (W: number, H: number) =>
  REF_CAPS.map((c) => {
    const f = refCameraAt((c.at + c.end) / 2, W, H).face;
    return H > W ? f.y + f.w * 0.8 : f.x - f.w * 0.75;
  });

const Footage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const c = refCameraAt(frame / fps, width, height);
  const style = {
    position: "absolute",
    left: 0,
    top: 0,
    width: SRC_W,
    height: SRC_H,
    transformOrigin: "0 0",
    transform: `translate(${c.tx}px, ${c.ty}px) scale(${c.z})`,
    filter: `blur(${c.blur}px) contrast(1.03) saturate(1.04)`,
  } as const;
  // PENTING: <Video> tidak boleh dibungkus <Freeze>. Freeze membuat audio video senyap (bug "suara hilang" di render).
  // Footage diputar normal selama REF_VIDEO_FRAMES; sesudahnya frame terakhir ditahan lewat Sequence terpisah (tanpa suara).
  return (
    <>
      <Sequence name="Footage" from={0} durationInFrames={REF_VIDEO_FRAMES} layout="none">
        <Video
          name="Footage"
          src={staticFile(REF_VIDEO)}
          volume={(f) => interpolate(f, [REF_VIDEO_FRAMES - AUDIO_FADE, REF_VIDEO_FRAMES - 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          style={style}
        />
      </Sequence>
      <Sequence name="Tahan frame terakhir" from={REF_VIDEO_FRAMES} layout="none">
        <Freeze frame={0}>
          <Video name="Frame terakhir" src={staticFile(REF_VIDEO)} trimBefore={REF_VIDEO_FRAMES - 1} muted style={style} />
        </Freeze>
      </Sequence>
    </>
  );
};

// variasi klik: beberapa bunyi (sudah dinormalkan ke loudness yang sama) dipakai bergantian,
// tanpa pengulangan berurutan, dengan sedikit variasi kecepatan dan volume supaya tidak terdengar mekanis
const TICKS = [
  "Sfx/normalized/click-1-boost.wav",
  "Sfx/normalized/tick-click.wav",
  "Sfx/normalized/tick-finger.wav",
  "Sfx/normalized/tick-app-click.wav",
  "Sfx/normalized/tick-click-1.wav",
  "Sfx/normalized/tick-cut-game.wav",
];
const TICK_ORDER = [0, 2, 1, 4, 3, 5, 1, 0, 3, 2, 5, 4, 2, 0, 4, 1, 5, 3]; // tiap angka beda dari tetangganya
const TICK_RATE = [1.0, 1.06, 0.94, 1.1, 0.97, 1.03, 0.92];
const TICK_VOL = [1.0, 0.85, 1.1, 0.9, 1.05, 0.8, 0.95];
const tickFor = (i: number) => ({
  src: TICKS[TICK_ORDER[i % TICK_ORDER.length]],
  rate: TICK_RATE[(i * 3) % TICK_RATE.length],
  vol: TICK_VOL[(i * 5) % TICK_VOL.length],
});

export const RefClip: React.FC<{ sfx: boolean; sfxGain: number }> = ({ sfx, sfxGain }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill name="Klip Ref" style={{ backgroundColor: "#000" }}>
      <AbsoluteFill name="Adegan" style={{ overflow: "hidden" }}>
        <Footage />
      </AbsoluteFill>
      <RefCaptions avoids={avoidsFor(width, height)} />
      {sfx
        ? REF_TICKS.map((t, i) => (
            <Sequence key={i} name={`Tick ${i + 1}`} from={Math.round(t * REF_FPS)} durationInFrames={8} layout="none">
              <Audio src={staticFile(tickFor(i).src)} playbackRate={tickFor(i).rate} volume={0.18 * tickFor(i).vol * sfxGain} />
            </Sequence>
          ))
        : null}
      <AbsoluteFill
        name="Turun ke hitam"
        style={{
          backgroundColor: "#000",
          opacity: interpolate(frame, [REF_DURATION_FRAMES - 10, REF_DURATION_FRAMES], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
