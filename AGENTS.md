# Panduan AI agent

## Struktur repository

- `index.html` — kerangka halaman prototype dan panel panduan.
- `style.css` — token dan gaya panel, rangka HP, serta komponen wireframe.
- `app.js` — state contoh, render W1–W10, navigasi, dan simulasi interaksi.
- `docs/WIREFRAME.md` dan `docs/wireframe/` — daftar komponen dan tangkapan layar.
- `tests/smoke.js` — uji otomatis Playwright.
- `QA-RESULTS.md` — hasil smoke test terakhir yang disimpan.
- `README.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, dan `ACCEPTANCE-CRITERIA.md` — kebutuhan serta spesifikasi produk/UX.
- `CHANGELOG.md` — catatan versi dan perubahan.
- `docs/PERBANDINGAN-PRD-VS-PRD-UX.md` — perbandingan berbasis bukti repository.

## Dokumen yang dibaca sebelum mengubah kode

Baca berurutan: `README.md` → `docs/WIREFRAME.md` → `UX-SPEC.md` → `DESIGN-SYSTEM.md` → `INTERACTION-SPEC.md` → `ACCEPTANCE-CRITERIA.md` → `docs/PERBANDINGAN-PRD-VS-PRD-UX.md` → `CHANGELOG.md` → `index.html` → `style.css` → `app.js` → `tests/smoke.js` → `QA-RESULTS.md` → `git log`.

Pastikan spesifikasi dan keadaan Git terkini diperiksa, bukan hanya mengandalkan ringkasan dokumen.

## Cara menjalankan dan menguji

- Buka `index.html` di browser modern untuk menjalankan prototype.
- Jalankan `node tests/smoke.js` untuk uji otomatis. Skrip memerlukan Playwright dan Chromium yang tersedia di lingkungan; jangan menambah dependency atau build system untuk pekerjaan dokumentasi.
- `node tests/smoke.js --write` memperbarui `QA-RESULTS.md`; `node tests/smoke.js --shots` memperbarui gambar wireframe.
- Jangan menyatakan hasil yang tidak benar-benar dijalankan. Uji otomatis bukan uji usability.

## Istilah wajib

Gunakan secara konsisten:

- **Perangkat Login** — nama fitur/layar W3.
- **Perangkat aktif** — perangkat lain yang masih dapat membuka akun tanpa login ulang.
- **Riwayat login** — perangkat yang sudah keluar.
- **Keluarkan akun** — tindakan untuk perangkat lain.
- **Keluar** — tindakan dari HP yang sedang digunakan atau pilihan cakupan di W10.
- Status perangkat hanya **Aktif**, **Perangkat ini**, dan **Sudah keluar**.

Jangan menyamakan “Keluarkan akun” dengan “Keluar”.

## Larangan dan batas kerja

- Jangan menambah dependency, package manager, atau proses build.
- Jangan mengubah perilaku `index.html`, `style.css`, atau `app.js` pada pekerjaan dokumentasi.
- Jangan mengubah alur W1–W10 tanpa memperbarui README, UX-SPEC, INTERACTION-SPEC, DESIGN-SYSTEM bila relevan, ACCEPTANCE-CRITERIA, dan pengujian terkait.
- Jangan mengklaim prototype terhubung ke MyUMM produksi atau bahwa uji pengguna dilakukan pada versi situs saat ini.
- Jangan mengarang hasil, angka, waktu, jumlah ketukan, aksesibilitas terukur, atau data versi. Jika bukti tidak tersedia, tulis `[perlu diisi]` atau nyatakan belum diukur.
- Pertahankan perubahan pengguna yang sudah ada; jangan membuang atau menimpa perubahan di luar cakupan.
