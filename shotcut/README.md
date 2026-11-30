# Template caption "Ref" untuk Shotcut (9:16, 1080x1920, 30 fps)

1. Pasang font `InterDisplay-Medium.otf` dan `InterDisplay-SemiBold.otf` (folder ini) ke sistem, lalu buka ulang Shotcut.
2. `Ref-Caption-Template-9x16.mlt`: template kosong. Buka, taruh videomu di track V1, ubah teks 3 klip contoh (klik klip > filter "Text: Rich"), atau duplikat klip untuk caption berikutnya.
3. `Ref-Caption-9x16-JIdT4vx38lk.mlt`: proyek lengkap klip JIdT4vx38lk (video + 72 baris caption). Simpan di folder `shotcut/` repo ini (video dibaca dari `../public/Video/`).

Struktur: satu BARIS = satu klip transparan; baris 1/2/3 di track V2/V3/V4. Tiap klip punya filter: Text: Rich (Inter Display, tracking rapat, rata tengah), Blur Gaussian (menajam 8-11 frame), Fade In (4-5 frame), Fade Out (3 frame). Teks naik 10% lewat keyframe posisi. Kata kunci = SemiBold ukuran besar; label = Medium 0.42x.
Mulai klip = kata pertama baris itu diucapkan; ujung klip = caption hilang (sebelum frasa berikutnya).
Posisi blok tetap di y=56% layar (di bawah dagu). Geser lewat rect di filter Text: Rich bila wajah di tempat lain.
Dibuat otomatis: `python3 scripts/make-shotcut.py` (dari `src/ref.ts`).
