# Dashboard Management Sekolah — Next.js

Port 1:1 dari preview Dashboard Management Sekolah (artifact
`dashboard-management-sekolah`) ke Next.js. Tidak ada halaman, teks,
warna, ukuran, menu, form, atau interaksi yang diubah, dikurangi, atau
ditambah. Source of truth: file export
`~/workspace/your_files/dashboard-management-sekolah/dashboard-management-sekolah.html`.

## Stack

- Next.js 16.5.0 (App Router, Turbopack), React 19.3.1, TypeScript
- Tailwind CSS 4.3.3 (terpasang & terkonfigurasi)
- Font Inter (Google Fonts, seperti di preview)

## Struktur

```
dashboard-management-sekolah-nextjs/
├── app/
│   ├── layout.tsx      # <html lang="id">, metadata, font Inter
│   ├── page.tsx        # Seluruh dashboard (JSX hasil konversi setia dari
│   │                   # HTML export: sidebar fix, Ringkasan, Informasi
│   │                   # Sekolah, SPMB, Artikel, Prestasi, Program,
│   │                   # Testimoni, Galeri, Pengaturan, Keluar)
│   └── globals.css     # CSS verbatim dari export (lihat catatan di bawah)
├── lib/
│   └── dashboard-scripts.js  # Script klien verbatim dari export:
│                          # navigasi view, CRUD in-memory, pagination
│                          # (maks 10), rich text editor, import .md,
│                          # SPMB & periode, toast, dsb.
├── public/
│   ├── hero-sekolah.jpg   # foto gedung sekolah (diekstrak dari export)
│   └── foto-kelas.jpg     # foto suasana kelas (diekstrak dari export)
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi (lolos, lihat di bawah)
npm start       # jalankan hasil build
```

Hasil `npm run build` (5 Des 2026): `✓ Compiled successfully`,
TypeScript lolos, route `/` static prerendered.

## Catatan porting (penting — jangan diubah sembarangan)

1. **Tailwind preflight sengaja TIDAK diimpor.** `globals.css` hanya
   mengimpor `tailwindcss/theme.css` + `tailwindcss/utilities.css`.
   Preflight memaksa `html { line-height: 1.5 }` sementara desain export
   mengandalkan `line-height: normal` — saat preflight aktif, layout
   mengembang (pelajaran yang sama dari port Agency Creative).
2. **Script klien dimuat lewat `useEffect` + dynamic import** di
   `app/page.tsx`, bukan `next/script afterInteractive`. Memuatnya lebih
   awal menyebabkan React hydration error yang merusak render.
3. **Form dikonversi ke React yang benar:** `<textarea>` berisi teks
   menjadi `defaultValue`, `<option selected>` menjadi `defaultValue`
   pada `<select>`, `checked` menjadi `defaultChecked`, `value` pada
   input teks/angka/warna menjadi `defaultValue` — kalau tidak, React
   menganggapnya controlled/read-only dan pengguna tidak bisa mengetik
   (mis. field tahun periode). `contenteditable` menjadi
   `contentEditable`, `animateMotion`/`repeatCount`/`inputMode` ditulis
   dengan kapitalisasi JSX yang benar, dan custom property CSS (`--pd`)
   diberi cast `as CSSProperties`.
4. **Aset gambar diekstrak dari export, bukan placeholder:**
   `hero-sekolah.jpg` (foto gedung, dipakai banner SPMB, card Visi, dan
   card cuaca) dan `foto-kelas.jpg` (foto suasana kelas di Galeri).
   Keduanya byte-identik dengan data URI di export.
5. **Data tetap in-memory selama sesi**, sama seperti preview statis:
   CRUD, periode SPMB, dan pengaturan tidak tersimpan permanen. Butuh
   backend/database untuk penyimpanan permanen.
6. Konverter yang dipakai ada di
   `~/workspace/dashboard-management-sekolah-nextjs-src/convert-dash.py`
   (beserta analisis dan script verifikasi di `verify/`).

## Verifikasi (5 Des 2026, dibanding export preview)

- `npm run build` lolos tanpa error; `npm start` jalan di port 3000.
- **Teks identik 0 baris berbeda** di semua 18 view (desktop):
  Ringkasan, Profil Sekolah, Visi & Misi, Sejarah, Guru dan Staf,
  SPMB, Daftar Periode, Buat Artikel, Daftar Artikel, Kategori Artikel,
  Daftar Prestasi, Kategori Prestasi, Bidang Prestasi, Program,
  Testimoni, Galeri, Pengaturan User, Fitur Setting.
- **Pixel-diff screenshot** (reduced-motion, posisi scroll sama):
  0,000% di 12 dari 14 titik cek (7 halaman × desktop & mobile);
  0,003% di Daftar Artikel desktop (anti-aliasing tepi 1–2 huruf tab
  "Published (2)", tidak kelihatan di zoom normal); 0,179% di Ringkasan
  desktop, seluruhnya di dalam pill kaca "4 Des – 6 Des · Pekan
  Penilaian" — lihat catatan di bawah.
- Interaktif terverifikasi di build Next.js: accordion sidebar
  membuka submenu, pindah view Visi & Misi, popup Tambah Periode SPMB
  terbuka (dengan saran periode 2028/2029), rich text editor Bold
  bekerja, halaman Daftar Periode dengan 12 toggle, toast Keluar
  muncul dengan teks yang benar.
- **Satu-satunya selisih: blur kaca pill cuaca.** Pill "4 Des – 6 Des ·
  Pekan Penilaian" memakai `backdrop-filter: blur(6px)`. Foto di
  bawahnya pixel-identik (mean abs diff 0,000 di seluruh foto, file
  byte-identik), posisi/ukuran pill identik, tapi hasil blur Chrome
  berbeda tipis (rata-rata 3,8/255) antara dokumen referensi dan
  dokumen Next.js — deterministik, tidak berubah walau di-repaint, dan
  tidak kelihatan mata di zoom normal. Ini artefak rasterisasi
  backdrop-filter di headless Chrome, bukan selisih layout/konten:
  teks, posisi, ukuran, warna, dan foto semuanya identik. Sudah dicek
  bahwa sumber gambar (data URI vs file) bukan penyebabnya.
- **Belum terverifikasi di sandbox ini:** font Inter dari Google Fonts
  gagal dimuat headless browser sandbox (`ERR_TUNNEL_CONNECTION_FAILED`)
  — gagal dengan cara yang sama di preview maupun di Next.js, dan
  `curl` dari shell berhasil (HTTP 200). Di browser normal font dimuat;
  fallback-nya (system-ui) sudah teruji bekerja. Perlu cek sekali di
  browser sungguhan.
- Tidak di-deploy ke mana pun; preview artifact tidak diubah.
