# Hasil pengujian prototype MyUMM — Perangkat Login

Diuji otomatis dengan Playwright (Chromium) pada 19 Desember 2026 menggunakan `node tests/smoke.js`. Skenario mengikuti interaksi a–n pada Bagian 6.3 dokumen Worksheet 12.

| Skenario | Hasil |
|---|---|
| W1 Home terbuka dengan kartu mahasiswa, menu cepat, dan jadwal | Pass |
| W1 → W2 lewat navigasi bawah Akun Saya | Pass |
| W2 menampilkan label '2 perangkat aktif' | Pass |
| W2 → W3 lewat menu Perangkat Login | Pass |
| W3 menampilkan Perangkat aktif (2) dan Riwayat login | Pass |
| W3 → W4 lewat kartu iPhone (7) | Pass |
| W4 → W5 lewat tombol Keluarkan akun dari perangkat ini | Pass |
| W5 → W6 setelah Keluarkan (proses berhasil) | Pass |
| W6 menampilkan snackbar keberhasilan | Pass |
| W6 perangkat aktif tinggal 1 dan iPhone (7) pindah ke Riwayat login | Pass |
| Daftar Alur utama tercentang 5 dari 5 langkah | Pass |
| Entri Riwayat login membuka rincian tanpa tombol Keluarkan | Pass |
| Akun dapat dikeluarkan dari W3 dalam 3 ketukan | Pass |
| Simulasi gagal: W5 → W7 dengan pesan iPhone (7) masih dapat membuka akun | Pass |
| W7 Coba lagi memproses ulang dan berakhir di W6 | Pass |
| W7 Batal kembali ke W4 | Pass |
| W5 Batal kembali ke W4 | Pass |
| W3 → W8 lewat tautan 'Tidak mengenali perangkat?' | Pass |
| Tombol kembali W8 → W3 | Pass |
| W4 → W8 lewat tautan 'Tidak mengenali perangkat ini?' | Pass |
| Layanan IT / Call Center menampilkan 'Di luar cakupan prototype' | Pass |
| W3 → W9 lewat kartu 'Perangkat ini' | Pass |
| W9 → W10 lewat tombol Buka menu Keluar | Pass |
| W10 → W3 lewat tautan 'Lihat perangkat lain yang masih masuk' | Pass |
| W2 → W10 lewat menu Keluar | Pass |
| W10 Keluar disimulasikan (pilihan semua perangkat) | Pass |
| W10 Batal kembali ke W2 | Pass |
| Tombol Lompat ke layar membuka kesepuluh layar W1–W10 | Pass |
| Lompat ke layar tidak mencentang Alur utama | Pass |
| Toggle 'area yang bisa diketuk' menyalakan penanda | Pass |
| Toggle 'nomor komponen' menyalakan nomor | Pass |
| Ulangi dari awal mengembalikan W1 dan data contoh | Pass |
| Viewport 390 px tanpa overflow horizontal (scrollWidth 390 / innerWidth 390) | Pass |
| Tidak ada error JavaScript di konsol | Pass |

**Ringkasan:** 34 dari 34 skenario lulus.

Pengujian dilakukan pada prototype lokal dengan data contoh. Hasil ini hanya memeriksa interaksi di browser; prototype tidak terhubung ke MyUMM produksi sehingga tidak membuktikan integrasi, autentikasi, keamanan, atau keberhasilan transaksi pada server. Pengujian usability dengan pengguna nyata bukan bagian dari Worksheet 12.
