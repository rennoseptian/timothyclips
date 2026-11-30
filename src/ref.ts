// Edit script template "Ref" (dihasilkan oleh scripts/build-ref.py; edit di sana lalu jalankan ulang). Detik dari awal klip.
export const REF_FPS = 30;
export const REF_END_SEC = 69.45; // footage
export const REF_HOLD_SEC = 0.8;
export const REF_VIDEO_FRAMES = 2084; // sesudahnya frame terakhir ditahan, audio senyap
export const REF_DURATION_FRAMES = 2108;

export type RefShot = { from: number; to: number; s: [number, number]; px: number; py: number; blur: number };
/** k: s = label kecil, l = baris kunci. m: ">" label diindentasi, "<" rata kanan. w = lebar dalam em. at = detik muncul */
export type RefLine = { t: string; k: "s" | "l"; at: number; w: number; m?: "<" | ">" };
export type RefCap = { at: number; end: number; lines: RefLine[] };

export const REF_SHOTS: RefShot[] = [
  { from: 0.0, to: 4.27, s: [1.3, 1.38], px: 0.62, py: 0.5, blur: 0 },
  { from: 4.27, to: 8.05, s: [1.65, 1.74], px: 0.64, py: 0.46, blur: 12 },
  { from: 8.05, to: 11.3, s: [1.15, 1.23], px: 0.6, py: 0.52, blur: 12 },
  { from: 11.3, to: 15.55, s: [1.55, 1.64], px: 0.63, py: 0.48, blur: 12 },
  { from: 15.55, to: 18.89, s: [1.25, 1.33], px: 0.62, py: 0.5, blur: 12 },
  { from: 18.89, to: 22.9, s: [1.8, 1.89], px: 0.64, py: 0.46, blur: 12 },
  { from: 22.9, to: 27.18, s: [1.2, 1.28], px: 0.6, py: 0.52, blur: 12 },
  { from: 27.18, to: 30.39, s: [1.6, 1.69], px: 0.63, py: 0.48, blur: 12 },
  { from: 30.39, to: 33.7, s: [1.35, 1.43], px: 0.62, py: 0.5, blur: 12 },
  { from: 33.7, to: 38.68, s: [1.9, 1.99], px: 0.64, py: 0.46, blur: 12 },
  { from: 38.68, to: 42.66, s: [1.25, 1.33], px: 0.6, py: 0.52, blur: 12 },
  { from: 42.66, to: 46.29, s: [1.7, 1.79], px: 0.63, py: 0.48, blur: 12 },
  { from: 46.29, to: 50.8, s: [1.3, 1.38], px: 0.62, py: 0.5, blur: 12 },
  { from: 50.8, to: 54.31, s: [1.65, 1.74], px: 0.64, py: 0.46, blur: 12 },
  { from: 54.31, to: 57.64, s: [1.15, 1.23], px: 0.6, py: 0.52, blur: 12 },
  { from: 57.64, to: 62.43, s: [1.55, 1.64], px: 0.63, py: 0.48, blur: 12 },
  { from: 62.43, to: 66.89, s: [1.25, 1.33], px: 0.62, py: 0.5, blur: 12 },
  { from: 66.89, to: 70.25, s: [1.8, 1.89], px: 0.64, py: 0.46, blur: 12 },
];

export const REF_CAPS: RefCap[] = [
 {
  "at": 0.0,
  "end": 1.39,
  "lines": [
   {
    "t": "gua kasih tau ya,",
    "k": "s",
    "at": 0.0,
    "w": 6.878
   },
   {
    "t": "fungsinya",
    "k": "s",
    "at": 0.46,
    "w": 4.128
   },
   {
    "t": "duit asli",
    "k": "l",
    "at": 1.02,
    "w": 3.021
   },
   {
    "t": "ya.",
    "k": "s",
    "at": 1.32,
    "w": 1.208
   }
  ]
 },
 {
  "at": 1.42,
  "end": 3.12,
  "lines": [
   {
    "t": "di saat lu bisa",
    "k": "s",
    "at": 1.42,
    "w": 5.502
   },
   {
    "t": "teleponnya kapel lu,",
    "k": "s",
    "at": 1.93,
    "w": 8.254
   },
   {
    "t": "lu bilang,",
    "k": "l",
    "at": 2.73,
    "w": 3.51
   }
  ]
 },
 {
  "at": 3.15,
  "end": 4.24,
  "lines": [
   {
    "t": "mah, mama gausah",
    "k": "s",
    "at": 3.15,
    "w": 8.207
   },
   {
    "t": "kerja lagi ya.",
    "k": "l",
    "at": 3.77,
    "w": 4.796
   }
  ]
 },
 {
  "at": 4.27,
  "end": 5.44,
  "lines": [
   {
    "t": "itu baru",
    "k": "s",
    "at": 4.27,
    "w": 3.146
   },
   {
    "t": "bahagia.",
    "k": "l",
    "at": 4.83,
    "w": 3.485
   }
  ]
 },
 {
  "at": 5.47,
  "end": 7.08,
  "lines": [
   {
    "t": "itu dapet",
    "k": "s",
    "at": 5.47,
    "w": 3.672
   },
   {
    "t": "dari mana?",
    "k": "l",
    "at": 5.94,
    "w": 4.512
   },
   {
    "t": "tahun Jawa.",
    "k": "s",
    "at": 6.64,
    "w": 5.107
   }
  ]
 },
 {
  "at": 7.11,
  "end": 8.02,
  "lines": [
   {
    "t": "jadi jangan jadi",
    "k": "s",
    "at": 7.11,
    "w": 6.098
   },
   {
    "t": "banci.",
    "k": "l",
    "at": 7.82,
    "w": 2.451
   }
  ]
 },
 {
  "at": 8.05,
  "end": 9.43,
  "lines": [
   {
    "t": "yang paling lu laki,",
    "k": "s",
    "at": 8.05,
    "w": 7.492
   },
   {
    "t": "jangan jadi",
    "k": "s",
    "at": 8.76,
    "w": 4.475
   },
   {
    "t": "banci.",
    "k": "l",
    "at": 9.23,
    "w": 2.451
   }
  ]
 },
 {
  "at": 9.46,
  "end": 11.27,
  "lines": [
   {
    "t": "kayak pecundang lah,",
    "k": "s",
    "at": 9.46,
    "w": 9.096
   },
   {
    "t": "cuma lu",
    "k": "s",
    "at": 10.29,
    "w": 3.294
   },
   {
    "t": "komen-komen.",
    "k": "l",
    "at": 10.73,
    "w": 6.292
   }
  ]
 },
 {
  "at": 11.3,
  "end": 12.85,
  "lines": [
   {
    "t": "gua paling benci ya",
    "k": "s",
    "at": 11.3,
    "w": 7.978
   },
   {
    "t": "orang di",
    "k": "s",
    "at": 12.16,
    "w": 3.365
   },
   {
    "t": "dunia",
    "k": "l",
    "at": 12.59,
    "w": 2.281
   }
  ]
 },
 {
  "at": 12.88,
  "end": 14.13,
  "lines": [
   {
    "t": "yang cuma kerjanya",
    "k": "s",
    "at": 12.88,
    "w": 8.357
   },
   {
    "t": "komen,",
    "k": "l",
    "at": 13.88,
    "w": 3.044
   }
  ]
 },
 {
  "at": 14.16,
  "end": 15.52,
  "lines": [
   {
    "t": "misalnya di",
    "k": "s",
    "at": 14.16,
    "w": 4.641
   },
   {
    "t": "YouTube nih,",
    "k": "l",
    "at": 14.88,
    "w": 5.135
   }
  ]
 },
 {
  "at": 15.55,
  "end": 16.74,
  "lines": [
   {
    "t": "di TikTok lu,",
    "k": "s",
    "at": 15.55,
    "w": 4.782
   },
   {
    "t": "lu komen,",
    "k": "l",
    "at": 16.24,
    "w": 3.881
   }
  ]
 },
 {
  "at": 16.77,
  "end": 18.86,
  "lines": [
   {
    "t": "oh ini... apa sih ini,",
    "k": "s",
    "at": 16.77,
    "w": 7.199
   },
   {
    "t": "ini",
    "k": "s",
    "at": 18.07,
    "w": 0.938
   },
   {
    "t": "Brevin Lecci,",
    "k": "l",
    "at": 18.34,
    "w": 5.114
   }
  ]
 },
 {
  "at": 18.89,
  "end": 20.9,
  "lines": [
   {
    "t": "orang tuanya kaya,",
    "k": "s",
    "at": 18.89,
    "w": 7.837
   },
   {
    "t": "ini",
    "k": "s",
    "at": 19.98,
    "w": 0.938
   },
   {
    "t": "orang tuanya.",
    "k": "l",
    "at": 20.25,
    "w": 5.512
   }
  ]
 },
 {
  "at": 20.93,
  "end": 22.87,
  "lines": [
   {
    "t": "lu",
    "k": "s",
    "at": 20.93,
    "w": 0.739
   },
   {
    "t": "sadar gak sih?",
    "k": "l",
    "at": 21.07,
    "w": 5.759
   },
   {
    "t": "lu ngetik kita apa?",
    "k": "s",
    "at": 21.72,
    "w": 7.485
   }
  ]
 },
 {
  "at": 22.9,
  "end": 24.65,
  "lines": [
   {
    "t": "lu ngetik kita pake",
    "k": "s",
    "at": 22.9,
    "w": 7.461
   },
   {
    "t": "handphone",
    "k": "l",
    "at": 23.8,
    "w": 4.724
   },
   {
    "t": "loh.",
    "k": "s",
    "at": 24.55,
    "w": 1.486
   }
  ]
 },
 {
  "at": 24.68,
  "end": 27.15,
  "lines": [
   {
    "t": "lu ngetik pake",
    "k": "s",
    "at": 24.68,
    "w": 5.761
   },
   {
    "t": "handphone,",
    "k": "l",
    "at": 25.71,
    "w": 4.915
   },
   {
    "t": "lu masih punya",
    "k": "s",
    "at": 26.09,
    "w": 6.219
   }
  ]
 },
 {
  "at": 27.18,
  "end": 29.02,
  "lines": [
   {
    "t": "kuota, lu punya",
    "k": "s",
    "at": 27.18,
    "w": 6.277
   },
   {
    "t": "pulsa",
    "k": "l",
    "at": 28.24,
    "w": 2.213
   },
   {
    "t": "untuk komen.",
    "k": "s",
    "at": 28.51,
    "w": 5.713
   }
  ]
 },
 {
  "at": 29.05,
  "end": 30.36,
  "lines": [
   {
    "t": "lu bahkan punya",
    "k": "s",
    "at": 29.05,
    "w": 6.828
   },
   {
    "t": "waktu,",
    "k": "l",
    "at": 30.11,
    "w": 2.754
   }
  ]
 },
 {
  "at": 30.39,
  "end": 31.69,
  "lines": [
   {
    "t": "ya lu masih punya",
    "k": "s",
    "at": 30.39,
    "w": 7.377
   },
   {
    "t": "mata,",
    "k": "l",
    "at": 31.45,
    "w": 2.323
   }
  ]
 },
 {
  "at": 31.72,
  "end": 33.67,
  "lines": [
   {
    "t": "masih punya",
    "k": "s",
    "at": 31.72,
    "w": 5.322
   },
   {
    "t": "jari lu,",
    "k": "l",
    "at": 32.51,
    "w": 2.213
   },
   {
    "t": "kaptangan.",
    "k": "s",
    "at": 32.92,
    "w": 4.752
   }
  ]
 },
 {
  "at": 33.7,
  "end": 35.1,
  "lines": [
   {
    "t": "lu bisa komen",
    "k": "s",
    "at": 33.7,
    "w": 5.706
   },
   {
    "t": "orang lain",
    "k": "s",
    "at": 34.3,
    "w": 4.057
   },
   {
    "t": "privilege,",
    "k": "l",
    "at": 34.65,
    "w": 3.663
   }
  ]
 },
 {
  "at": 35.13,
  "end": 36.51,
  "lines": [
   {
    "t": "itu",
    "k": "s",
    "at": 35.13,
    "w": 1.058
   },
   {
    "t": "goblok",
    "k": "l",
    "at": 35.37,
    "w": 2.812
   },
   {
    "t": "ga sih lu bayangin?",
    "k": "s",
    "at": 35.61,
    "w": 7.888
   }
  ]
 },
 {
  "at": 36.54,
  "end": 38.65,
  "lines": [
   {
    "t": "lu ga liat orang-orang",
    "k": "s",
    "at": 36.54,
    "w": 8.814
   },
   {
    "t": "yang susah",
    "k": "s",
    "at": 37.38,
    "w": 4.782
   },
   {
    "t": "setengah mati ya?",
    "k": "l",
    "at": 37.73,
    "w": 7.403
   }
  ]
 },
 {
  "at": 38.68,
  "end": 39.59,
  "lines": [
   {
    "t": "yang mau makan aja",
    "k": "s",
    "at": 38.68,
    "w": 8.565
   },
   {
    "t": "susah.",
    "k": "l",
    "at": 39.38,
    "w": 2.663
   }
  ]
 },
 {
  "at": 39.62,
  "end": 40.88,
  "lines": [
   {
    "t": "lu ga liat orang-orang",
    "k": "s",
    "at": 39.62,
    "w": 8.814
   },
   {
    "t": "di",
    "k": "s",
    "at": 40.56,
    "w": 0.755
   },
   {
    "t": "Syria",
    "k": "l",
    "at": 40.67,
    "w": 2.088
   }
  ]
 },
 {
  "at": 40.91,
  "end": 42.63,
  "lines": [
   {
    "t": "yang tiba-tiba atapnya",
    "k": "s",
    "at": 40.91,
    "w": 9.4
   },
   {
    "t": "dikenak",
    "k": "s",
    "at": 41.96,
    "w": 3.309
   },
   {
    "t": "bom gitu?",
    "k": "l",
    "at": 42.31,
    "w": 4.089
   }
  ]
 },
 {
  "at": 42.66,
  "end": 44.43,
  "lines": [
   {
    "t": "dan mereka masih harus",
    "k": "s",
    "at": 42.66,
    "w": 10.215
   },
   {
    "t": "cari",
    "k": "s",
    "at": 43.6,
    "w": 1.549
   },
   {
    "t": "roti.",
    "k": "l",
    "at": 43.98,
    "w": 1.513
   }
  ]
 },
 {
  "at": 44.46,
  "end": 46.26,
  "lines": [
   {
    "t": "lu masih bisa bilang",
    "k": "s",
    "at": 44.46,
    "w": 8.06
   },
   {
    "t": "hidup lu",
    "k": "s",
    "at": 45.31,
    "w": 3.288
   },
   {
    "t": "privilege",
    "k": "l",
    "at": 45.8,
    "w": 3.472
   }
  ]
 },
 {
  "at": 46.29,
  "end": 47.48,
  "lines": [
   {
    "t": "dengan main",
    "k": "s",
    "at": 46.29,
    "w": 5.466
   },
   {
    "t": "handphone",
    "k": "l",
    "at": 46.65,
    "w": 4.724
   },
   {
    "t": "begini?",
    "k": "s",
    "at": 47.02,
    "w": 3.093
   }
  ]
 },
 {
  "at": 47.51,
  "end": 48.7,
  "lines": [
   {
    "t": "lu orang paling",
    "k": "s",
    "at": 47.51,
    "w": 6.072
   },
   {
    "t": "goblok",
    "k": "l",
    "at": 48.12,
    "w": 2.812
   },
   {
    "t": "di dunia.",
    "k": "s",
    "at": 48.37,
    "w": 3.466
   }
  ]
 },
 {
  "at": 48.73,
  "end": 50.77,
  "lines": [
   {
    "t": "lu tuker hidup",
    "k": "s",
    "at": 48.73,
    "w": 5.619
   },
   {
    "t": "gua sama lu",
    "k": "l",
    "at": 49.45,
    "w": 4.799
   },
   {
    "t": "dengan",
    "k": "s",
    "at": 49.94,
    "w": 3.225
   },
   {
    "t": "otak gua.",
    "k": "l",
    "at": 50.18,
    "w": 3.706
   }
  ]
 },
 {
  "at": 50.8,
  "end": 51.95,
  "lines": [
   {
    "t": "gua jamin",
    "k": "s",
    "at": 50.8,
    "w": 4.045
   },
   {
    "t": "satu tahun gua udah",
    "k": "s",
    "at": 51.07,
    "w": 8.504
   },
   {
    "t": "kaya.",
    "k": "l",
    "at": 51.71,
    "w": 2.131
   }
  ]
 },
 {
  "at": 51.98,
  "end": 52.81,
  "lines": [
   {
    "t": "kenapa lu",
    "k": "s",
    "at": 51.98,
    "w": 4.021
   },
   {
    "t": "ga kaya?",
    "k": "l",
    "at": 52.48,
    "w": 3.606
   }
  ]
 },
 {
  "at": 52.84,
  "end": 54.28,
  "lines": [
   {
    "t": "lu",
    "k": "s",
    "at": 52.84,
    "w": 0.739
   },
   {
    "t": "miskin",
    "k": "l",
    "at": 52.93,
    "w": 2.677
   },
   {
    "t": "aja kayak gitu, kenapa?",
    "k": "s",
    "at": 53.11,
    "w": 9.635
   }
  ]
 },
 {
  "at": 54.31,
  "end": 55.67,
  "lines": [
   {
    "t": "gak perlu",
    "k": "s",
    "at": 54.31,
    "w": 3.858
   },
   {
    "t": "otak",
    "k": "l",
    "at": 54.63,
    "w": 1.828
   },
   {
    "t": "tuh,",
    "k": "s",
    "at": 54.85,
    "w": 1.597
   },
   {
    "t": "liat gue",
    "k": "s",
    "at": 55.05,
    "w": 2.996
   },
   {
    "t": "otaknya.",
    "k": "l",
    "at": 55.27,
    "w": 3.499
   }
  ]
 },
 {
  "at": 55.7,
  "end": 56.74,
  "lines": [
   {
    "t": "gak ada isinya",
    "k": "s",
    "at": 55.7,
    "w": 5.842
   },
   {
    "t": "otak lu,",
    "k": "l",
    "at": 56.45,
    "w": 2.855
   }
  ]
 },
 {
  "at": 56.77,
  "end": 57.61,
  "lines": [
   {
    "t": "sampah doang",
    "k": "s",
    "at": 56.77,
    "w": 6.289
   },
   {
    "t": "isinya.",
    "k": "l",
    "at": 57.09,
    "w": 2.506
   }
  ]
 },
 {
  "at": 57.64,
  "end": 59.56,
  "lines": [
   {
    "t": "makanya kalau udah",
    "k": "s",
    "at": 57.64,
    "w": 8.59
   },
   {
    "t": "tau otak isi",
    "k": "s",
    "at": 58.49,
    "w": 4.43
   },
   {
    "t": "sampah,",
    "k": "l",
    "at": 59.03,
    "w": 3.543
   },
   {
    "t": "diisi.",
    "k": "l",
    "at": 59.25,
    "w": 1.755
   }
  ]
 },
 {
  "at": 59.59,
  "end": 60.61,
  "lines": [
   {
    "t": "tiap kali cari",
    "k": "s",
    "at": 59.59,
    "w": 4.85
   },
   {
    "t": "di",
    "k": "s",
    "at": 60.23,
    "w": 0.755
   },
   {
    "t": "internet,",
    "k": "l",
    "at": 60.33,
    "w": 3.368
   }
  ]
 },
 {
  "at": 60.64,
  "end": 62.4,
  "lines": [
   {
    "t": "kalian cari gimana sih",
    "k": "s",
    "at": 60.64,
    "w": 8.839
   },
   {
    "t": "caranya mau",
    "k": "s",
    "at": 61.61,
    "w": 5.402
   },
   {
    "t": "bekerja?",
    "k": "l",
    "at": 62.12,
    "w": 3.533
   }
  ]
 },
 {
  "at": 62.43,
  "end": 64.13,
  "lines": [
   {
    "t": "gimana sih cara ini",
    "k": "s",
    "at": 62.43,
    "w": 7.614
   },
   {
    "t": "bekerja?",
    "k": "l",
    "at": 63.5,
    "w": 3.533
   }
  ]
 },
 {
  "at": 64.16,
  "end": 65.33,
  "lines": [
   {
    "t": "oh,",
    "k": "s",
    "at": 64.16,
    "w": 1.287
   },
   {
    "t": "bisnis",
    "k": "l",
    "at": 64.27,
    "w": 2.364
   },
   {
    "t": "tuh kerjanya gimana?",
    "k": "s",
    "at": 64.49,
    "w": 8.921
   }
  ]
 },
 {
  "at": 65.36,
  "end": 66.86,
  "lines": [
   {
    "t": "kolaborasi",
    "k": "l",
    "at": 65.36,
    "w": 4.188
   },
   {
    "t": "tuh kerjanya gimana?",
    "k": "s",
    "at": 65.91,
    "w": 8.921
   }
  ]
 },
 {
  "at": 66.89,
  "end": 68.17,
  "lines": [
   {
    "t": "jangan cuma cari",
    "k": "s",
    "at": 66.89,
    "w": 7.116
   },
   {
    "t": "gosip-gosip",
    "k": "l",
    "at": 67.55,
    "w": 4.906
   },
   {
    "t": "artis,",
    "k": "s",
    "at": 67.99,
    "w": 2.033
   }
  ]
 },
 {
  "at": 68.2,
  "end": 70.15,
  "lines": [
   {
    "t": "isinya",
    "k": "s",
    "at": 68.2,
    "w": 2.384
   },
   {
    "t": "sampah",
    "k": "l",
    "at": 68.64,
    "w": 3.352
   },
   {
    "t": "lagi",
    "k": "s",
    "at": 68.86,
    "w": 1.464
   },
   {
    "t": "otak lu.",
    "k": "l",
    "at": 69.08,
    "w": 2.855
   }
  ]
 }
];

/** tick halus saat baris kunci muncul */
export const REF_TICKS: number[] = [1.02, 2.73, 3.77, 4.83, 5.94, 7.82, 9.23, 10.73, 12.59, 13.88, 14.88, 16.24, 18.34, 20.25, 21.07, 23.8, 25.71, 28.24, 30.11, 31.45, 32.51, 34.65, 35.37, 37.73, 39.38, 40.67, 42.31, 43.98, 45.8, 46.65, 48.12, 49.45, 50.18, 51.71, 52.48, 52.93, 54.63, 55.27, 56.45, 57.09, 59.03, 59.25, 60.33, 62.12, 63.5, 64.27, 65.36, 67.55, 68.64, 69.08];
