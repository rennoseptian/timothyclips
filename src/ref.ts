// Edit script template "Ref" (dihasilkan oleh scripts/build-ref.py; edit di sana lalu jalankan ulang). Detik dari awal klip.
export const REF_FPS = 30;
export const REF_END_SEC = 42.4; // footage
export const REF_HOLD_SEC = 0.8;
export const REF_VIDEO_FRAMES = 1272; // sesudahnya frame terakhir ditahan, audio senyap
export const REF_DURATION_FRAMES = 1296;

export type RefShot = { from: number; to: number; s: [number, number]; px: number; py: number; blur: number };
/** k: s = label kecil, l = baris kunci. m: ">" label diindentasi, "<" rata kanan. w = lebar dalam em. at = detik muncul */
export type RefLine = { t: string; k: "s" | "l"; at: number; w: number; m?: "<" | ">" };
export type RefCap = { at: number; end: number; lines: RefLine[] };

export const REF_SHOTS: RefShot[] = [
  { from: 0.0, to: 2.4, s: [1.3, 1.38], px: 0.62, py: 0.5, blur: 0 },
  { from: 2.4, to: 5.18, s: [1.65, 1.75], px: 0.64, py: 0.46, blur: 12 },
  { from: 5.18, to: 9.04, s: [1.15, 1.22], px: 0.6, py: 0.52, blur: 12 },
  { from: 9.04, to: 12.84, s: [1.55, 1.65], px: 0.63, py: 0.48, blur: 12 },
  { from: 12.84, to: 16.14, s: [1.25, 1.32], px: 0.61, py: 0.5, blur: 12 },
  { from: 16.14, to: 19.05, s: [1.8, 1.9], px: 0.64, py: 0.46, blur: 12 },
  { from: 19.05, to: 22.63, s: [1.2, 1.28], px: 0.6, py: 0.52, blur: 12 },
  { from: 22.63, to: 26.76, s: [1.6, 1.7], px: 0.63, py: 0.48, blur: 12 },
  { from: 26.76, to: 31.14, s: [1.3, 1.4], px: 0.61, py: 0.5, blur: 12 },
  { from: 31.14, to: 33.0, s: [1.45, 1.5], px: 0.62, py: 0.48, blur: 12 },
  { from: 33.0, to: 36.71, s: [1.9, 2.0], px: 0.64, py: 0.46, blur: 12 },
  { from: 36.71, to: 40.18, s: [1.25, 1.32], px: 0.6, py: 0.52, blur: 12 },
  { from: 40.18, to: 43.2, s: [1.7, 1.88], px: 0.63, py: 0.48, blur: 12 },
];

export const REF_CAPS: RefCap[] = [
 {
  "at": 0.0,
  "end": 0.99,
  "lines": [
   {
    "t": "gua selalu",
    "k": "s",
    "at": 0.0,
    "w": 4.205
   },
   {
    "t": "bilang,",
    "k": "l",
    "at": 0.67,
    "w": 2.674
   }
  ]
 },
 {
  "at": 1.02,
  "end": 2.37,
  "lines": [
   {
    "t": "seni dari",
    "k": "s",
    "at": 1.02,
    "w": 3.477
   },
   {
    "t": "menjadi seorang",
    "k": "s",
    "at": 1.45,
    "w": 6.966
   },
   {
    "t": "pengusaha",
    "k": "l",
    "at": 1.98,
    "w": 4.627
   }
  ]
 },
 {
  "at": 2.4,
  "end": 5.15,
  "lines": [
   {
    "t": "adalah kita bisa",
    "k": "s",
    "at": 2.4,
    "w": 6.415,
    "m": "<"
   },
   {
    "t": "menerima",
    "k": "l",
    "at": 3.81,
    "w": 4.189
   },
   {
    "t": "tai ini.",
    "k": "l",
    "at": 4.58,
    "w": 2.214
   }
  ]
 },
 {
  "at": 5.18,
  "end": 6.09,
  "lines": [
   {
    "t": "kalian dengar",
    "k": "s",
    "at": 5.18,
    "w": 5.621
   },
   {
    "t": "baik-baik,",
    "k": "l",
    "at": 5.73,
    "w": 3.979
   }
  ]
 },
 {
  "at": 6.12,
  "end": 7.21,
  "lines": [
   {
    "t": "kita bisa",
    "k": "s",
    "at": 6.12,
    "w": 3.434
   },
   {
    "t": "menerima",
    "k": "s",
    "at": 6.62,
    "w": 4.286
   },
   {
    "t": "tai",
    "k": "l",
    "at": 7.12,
    "w": 0.999
   }
  ]
 },
 {
  "at": 7.24,
  "end": 9.01,
  "lines": [
   {
    "t": "dalam jangka",
    "k": "s",
    "at": 7.24,
    "w": 5.581
   },
   {
    "t": "waktu yang super",
    "k": "s",
    "at": 7.86,
    "w": 7.429
   },
   {
    "t": "panjang,",
    "k": "l",
    "at": 8.73,
    "w": 3.517
   }
  ]
 },
 {
  "at": 9.04,
  "end": 10.61,
  "lines": [
   {
    "t": "dan kita bisa",
    "k": "s",
    "at": 9.04,
    "w": 5.198
   },
   {
    "t": "endure pain,",
    "k": "l",
    "at": 9.82,
    "w": 4.991
   }
  ]
 },
 {
  "at": 10.64,
  "end": 12.81,
  "lines": [
   {
    "t": "kesakitan,",
    "k": "s",
    "at": 10.64,
    "w": 4.272
   },
   {
    "t": "dikhianati",
    "k": "l",
    "at": 11.53,
    "w": 3.947
   },
   {
    "t": "partner.",
    "k": "s",
    "at": 12.18,
    "w": 3.247
   }
  ]
 },
 {
  "at": 12.84,
  "end": 14.65,
  "lines": [
   {
    "t": "kita harus bisa",
    "k": "s",
    "at": 12.84,
    "w": 5.97,
    "m": ">"
   },
   {
    "t": "ngalamin",
    "k": "s",
    "at": 13.56,
    "w": 3.886
   },
   {
    "t": "semua itu.",
    "k": "l",
    "at": 14.08,
    "w": 4.156
   }
  ]
 },
 {
  "at": 14.68,
  "end": 16.11,
  "lines": [
   {
    "t": "itu baru namanya",
    "k": "s",
    "at": 14.68,
    "w": 7.212
   },
   {
    "t": "jadi",
    "k": "s",
    "at": 15.41,
    "w": 1.464
   },
   {
    "t": "pengusaha.",
    "k": "l",
    "at": 15.59,
    "w": 4.819
   }
  ]
 },
 {
  "at": 16.14,
  "end": 18.15,
  "lines": [
   {
    "t": "pengusaha itu",
    "k": "s",
    "at": 16.14,
    "w": 5.96
   },
   {
    "t": "susah banget",
    "k": "l",
    "at": 16.93,
    "w": 5.52
   },
   {
    "t": "dan gak gampang.",
    "k": "s",
    "at": 17.57,
    "w": 7.763
   }
  ]
 },
 {
  "at": 18.18,
  "end": 19.02,
  "lines": [
   {
    "t": "lu semua",
    "k": "s",
    "at": 18.18,
    "w": 3.774
   },
   {
    "t": "bilang,",
    "k": "l",
    "at": 18.55,
    "w": 2.674
   }
  ]
 },
 {
  "at": 19.05,
  "end": 20.09,
  "lines": [
   {
    "t": "\"oh enak lu",
    "k": "s",
    "at": 19.05,
    "w": 4.572,
    "m": ">"
   },
   {
    "t": "jadi",
    "k": "s",
    "at": 19.48,
    "w": 1.464
   },
   {
    "t": "pengusaha,\"",
    "k": "l",
    "at": 19.69,
    "w": 5.13
   }
  ]
 },
 {
  "at": 20.12,
  "end": 21.59,
  "lines": [
   {
    "t": "ya kan",
    "k": "s",
    "at": 20.12,
    "w": 2.708
   },
   {
    "t": "karyawan yang kerja",
    "k": "s",
    "at": 20.35,
    "w": 8.581
   },
   {
    "t": "capek-capek,",
    "k": "l",
    "at": 21.16,
    "w": 5.619
   }
  ]
 },
 {
  "at": 21.62,
  "end": 22.6,
  "lines": [
   {
    "t": "kita yang dapat",
    "k": "s",
    "at": 21.62,
    "w": 6.4
   },
   {
    "t": "duitnya.",
    "k": "l",
    "at": 22.12,
    "w": 3.241
   }
  ]
 },
 {
  "at": 22.63,
  "end": 23.79,
  "lines": [
   {
    "t": "tapi lu pikir gak,",
    "k": "s",
    "at": 22.63,
    "w": 6.352
   },
   {
    "t": "kalau usaha lu",
    "k": "s",
    "at": 23.14,
    "w": 5.882
   },
   {
    "t": "bangkrut,",
    "k": "l",
    "at": 23.65,
    "w": 3.94
   }
  ]
 },
 {
  "at": 23.82,
  "end": 25.24,
  "lines": [
   {
    "t": "karyawan lu",
    "k": "s",
    "at": 23.82,
    "w": 5.033
   },
   {
    "t": "mau kemana?",
    "k": "l",
    "at": 24.49,
    "w": 5.797
   }
  ]
 },
 {
  "at": 25.27,
  "end": 26.73,
  "lines": [
   {
    "t": "pernah gak lu",
    "k": "s",
    "at": 25.27,
    "w": 5.613
   },
   {
    "t": "lay off",
    "k": "l",
    "at": 25.81,
    "w": 2.365
   },
   {
    "t": "60 orang?",
    "k": "s",
    "at": 26.21,
    "w": 4.309
   }
  ]
 },
 {
  "at": 26.76,
  "end": 28.79,
  "lines": [
   {
    "t": "lu lihat mereka",
    "k": "s",
    "at": 26.76,
    "w": 6.018
   },
   {
    "t": "keluar dari kantor lu",
    "k": "s",
    "at": 27.64,
    "w": 8.081
   },
   {
    "t": "nangis.",
    "k": "l",
    "at": 28.48,
    "w": 2.932
   }
  ]
 },
 {
  "at": 28.82,
  "end": 31.11,
  "lines": [
   {
    "t": "itu hal-hal yang gak pernah",
    "k": "s",
    "at": 28.82,
    "w": 11.254
   },
   {
    "t": "masuk di pikiran lu.",
    "k": "l",
    "at": 29.97,
    "w": 7.53
   }
  ]
 },
 {
  "at": 31.14,
  "end": 32.97,
  "lines": [
   {
    "t": "jadi",
    "k": "s",
    "at": 31.14,
    "w": 1.464,
    "m": ">"
   },
   {
    "t": "pengusaha",
    "k": "l",
    "at": 31.33,
    "w": 4.627
   },
   {
    "t": "itu fungsinya adalah",
    "k": "s",
    "at": 31.88,
    "w": 8.325
   }
  ]
 },
 {
  "at": 33.0,
  "end": 34.77,
  "lines": [
   {
    "t": "kita bisa tahan",
    "k": "s",
    "at": 33.0,
    "w": 6.013
   },
   {
    "t": "rasa sakit",
    "k": "l",
    "at": 34.22,
    "w": 3.821
   }
  ]
 },
 {
  "at": 34.8,
  "end": 36.68,
  "lines": [
   {
    "t": "dalam waktu",
    "k": "s",
    "at": 34.8,
    "w": 5.374
   },
   {
    "t": "yang sangat",
    "k": "s",
    "at": 35.6,
    "w": 5.148
   },
   {
    "t": "panjang.",
    "k": "l",
    "at": 36.08,
    "w": 3.517
   }
  ]
 },
 {
  "at": 36.71,
  "end": 37.49,
  "lines": [
   {
    "t": "yang gua bilang",
    "k": "s",
    "at": 36.71,
    "w": 6.577
   },
   {
    "t": "tadi semua,",
    "k": "l",
    "at": 37.05,
    "w": 4.669
   }
  ]
 },
 {
  "at": 37.52,
  "end": 39.09,
  "lines": [
   {
    "t": "mampu gak lu",
    "k": "s",
    "at": 37.52,
    "w": 5.895
   },
   {
    "t": "lay off",
    "k": "l",
    "at": 37.93,
    "w": 2.365
   },
   {
    "t": "karyawan gitu?",
    "k": "s",
    "at": 38.24,
    "w": 6.427
   }
  ]
 },
 {
  "at": 39.12,
  "end": 40.15,
  "lines": [
   {
    "t": "di saat",
    "k": "s",
    "at": 39.12,
    "w": 2.712
   },
   {
    "t": "diperlukan.",
    "k": "l",
    "at": 39.37,
    "w": 4.509
   }
  ]
 },
 {
  "at": 40.18,
  "end": 41.72,
  "lines": [
   {
    "t": "mampu gak lu bikin",
    "k": "s",
    "at": 40.18,
    "w": 8.049
   },
   {
    "t": "keputusan-keputusan",
    "k": "l",
    "at": 40.85,
    "w": 9.12
   }
  ]
 },
 {
  "at": 41.75,
  "end": 42.93,
  "lines": [
   {
    "t": "yang",
    "k": "s",
    "at": 41.75,
    "w": 2.095
   },
   {
    "t": "susah?",
    "k": "l",
    "at": 41.87,
    "w": 2.979
   }
  ]
 }
];

/** tick halus saat baris kunci muncul */
export const REF_TICKS: number[] = [0.67, 1.98, 3.81, 4.58, 5.73, 7.12, 8.73, 9.82, 11.53, 14.08, 15.59, 16.93, 18.55, 19.69, 21.16, 22.12, 23.65, 24.49, 25.81, 28.48, 29.97, 31.33, 34.22, 36.08, 37.05, 37.93, 39.37, 40.85, 41.87];
