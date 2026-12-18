# Acceptance Criteria

Kriteria berikut merujuk pada prototype yang ada. Metode **Otomatis** menunjuk nama skenario persis di `tests/smoke.js`; **Manual** berarti perlu pemeriksaan langsung, bukan hasil pengujian yang sudah diklaim.

ID UXR pada kedua tabel menaut ke bagian [Peta kebutuhan UX](UX-SPEC.md#peta-kebutuhan-ux).

## Kriteria per layar

| ID | Given | When | Then | UXR | Cara menguji |
|---|---|---|---|---|---|
| AC-01 | Prototype baru dimuat pada W1 | Pengguna mengetuk Akun Saya di navigasi bawah | W2 terbuka dan navigasi Akun Saya menjadi aktif | UXR-11 | Otomatis: “W1 → W2 lewat navigasi bawah Akun Saya”; status aktif navigasi: Manual |
| AC-02 | W2 terbuka dengan data contoh | Pengguna mengetuk menu Perangkat Login | W3 menampilkan kelompok Perangkat aktif dan Riwayat login | UXR-01, UXR-11 | Otomatis: “W2 → W3 lewat menu Perangkat Login”; “W3 menampilkan Perangkat aktif (2) dan Riwayat login” |
| AC-03 | W3 menampilkan iPhone (7) berstatus Aktif | Pengguna memilih kartu iPhone (7) | W4 menampilkan rincian perangkat dan tindakan Keluarkan akun | UXR-01, UXR-03, UXR-05 | Otomatis: “W3 → W4 lewat kartu iPhone (7)” |
| AC-04 | W4 menampilkan iPhone (7) | Pengguna memilih Keluarkan akun dari perangkat ini | W5 meminta konfirmasi dan menjelaskan dampaknya sebelum tindakan | UXR-02, UXR-04 | Otomatis: “W4 → W5 lewat tombol Keluarkan akun dari perangkat ini”; dampak tindakan: Manual |
| AC-05 | W5 menampilkan konfirmasi dan mode gagal tidak aktif | Pengguna mengonfirmasi Keluarkan | Setelah proses, W6 menunjukkan perangkat aktif berkurang, iPhone (7) masuk Riwayat login, dan snackbar keberhasilan | UXR-01, UXR-04 | Otomatis: “W5 → W6 setelah Keluarkan (proses berhasil)”; “W6 menampilkan snackbar keberhasilan”; “W6 perangkat aktif tinggal 1 dan iPhone (7) pindah ke Riwayat login” |
| AC-06 | W5 terbuka dan simulasi gagal aktif | Pengguna mengonfirmasi Keluarkan | W7 menyatakan iPhone (7) masih dapat membuka akun dan memberi pilihan Coba lagi atau Batal; status belum berubah | UXR-04 | Otomatis: “Simulasi gagal: W5 → W7 dengan pesan iPhone (7) masih dapat membuka akun”; status tetap aktif: Manual |
| AC-07 | W7 terbuka | Pengguna memilih Batal | W4 terbuka tanpa mengeluarkan perangkat | UXR-04, UXR-11 | Otomatis: “W7 Batal kembali ke W4” |
| AC-08 | W3 terbuka | Pengguna memilih tautan bantuan | W8 menampilkan arti status, langkah jika perangkat tidak dikenal, dan pilihan kanal bantuan yang masih di luar cakupan | UXR-08 | Otomatis: “W3 → W8 lewat tautan 'Tidak mengenali perangkat?'”; pemeriksaan isi W8: Manual |
| AC-09 | W3 menampilkan kartu Perangkat ini | Pengguna memilih kartu tersebut lalu Buka menu Keluar | W9 menjelaskan bahwa Keluar dilakukan dari menu Akun Saya dan W10 terbuka | UXR-05, UXR-09 | Otomatis: “W3 → W9 lewat kartu 'Perangkat ini'”; “W9 → W10 lewat tombol Buka menu Keluar” |
| AC-10 | W10 terbuka | Pengguna memilih cakupan, lalu mengetuk Keluar | Pilihan cakupan menentukan pesan simulasi; akun tidak benar-benar dikeluarkan | UXR-09 | Otomatis: “W10 Keluar disimulasikan (pilihan semua perangkat)”; uji pilihan hanya perangkat ini: Manual |

## Kriteria per UXR

| ID | Given | When | Then | Tautan UXR | Cara menguji |
|---|---|---|---|---|---|
| AC-11 | W3 menampilkan Perangkat Login dengan data contoh | Pengguna membandingkan kartu perangkat aktif dan riwayat | Status yang tampil memakai label Aktif, Perangkat ini, atau Sudah keluar sesuai state | UXR-01 | Otomatis: “W3 menampilkan Perangkat aktif (2) dan Riwayat login”; label per kartu: Manual |
| AC-12 | W3 terbuka dan iPhone (7) masih aktif | Pengguna memilih kartu, tindakan Keluarkan akun, lalu konfirmasi | Perangkat berhasil dikeluarkan dalam paling banyak 3 ketukan | UXR-02 | Otomatis: “Akun dapat dikeluarkan dari W3 dalam 3 ketukan” |
| AC-13 | W3 berisi kartu perangkat aktif dan riwayat | Pengguna memilih entri | Kartu perangkat membuka rincian yang sesuai; entri riwayat tidak menawarkan tombol keluarkan | UXR-03 | Otomatis: “W3 → W4 lewat kartu iPhone (7)”; “Entri Riwayat login membuka rincian tanpa tombol Keluarkan” |
| AC-14 | Perangkat sedang aktif dan pengguna memulai tindakan | Pengguna mengonfirmasi atau proses gagal | Ada konfirmasi sebelum tindakan serta pesan keberhasilan atau kegagalan sesudahnya | UXR-04 | Otomatis: “W4 → W5 lewat tombol Keluarkan akun dari perangkat ini”; “W5 → W6 setelah Keluarkan (proses berhasil)”; “Simulasi gagal: W5 → W7 dengan pesan iPhone (7) masih dapat membuka akun” |
| AC-15 | Perangkat ditampilkan di daftar atau rincian | Pengguna mencari identitas perangkat | Nama, jenis, status, dan waktu yang tersedia ditampilkan agar perangkat dapat dibedakan | UXR-05 | Manual: periksa kartu W3, rincian W4, dan W9 |
| AC-16 | W3 menampilkan riwayat awal atau hasil pengeluaran | Pengguna melihat Riwayat login | Entri terbaru berada sebelum entri yang lebih lama; perangkat yang baru dikeluarkan ditambahkan di awal | UXR-06 | Manual: bandingkan urutan data contoh dan hasil setelah tindakan; QA hanya memeriksa “keluar baru saja” |
| AC-17 | W3 atau W4 terbuka | Pengguna mengamati pola daftar, rincian, dan tindakan | Daftar perangkat, rincian terpisah, dan konfirmasi sebelum tindakan digunakan sebagai pola yang dimaksud | UXR-07 | Manual: inspeksi; tidak ada tolok ukur pembanding Google atau hasil validasi pola di repo |
| AC-18 | Pengguna tidak mengenali perangkat atau ragu | Pengguna memilih tautan bantuan dari W3/W4 | W8 memberikan definisi status dan langkah yang dapat dilakukan; kanal eksternal ditandai di luar cakupan | UXR-08 | Otomatis: “W3 → W8 lewat tautan 'Tidak mengenali perangkat?'”; “W4 → W8 lewat tautan 'Tidak mengenali perangkat ini?'”; isi dan kejelasan arahan: Manual |
| AC-19 | Pengguna membuka W10 | Pengguna membandingkan pilihan Keluar | Pilihan menyebut hanya perangkat ini atau semua perangkat dan menjelaskan cakupan perangkat lain | UXR-09 | Otomatis: “W10 Keluar disimulasikan (pilihan semua perangkat)”; teks dan pilihan kedua: Manual |
| AC-20 | Pengguna berada pada layar cabang atau layar utama | Pengguna memakai tombol kembali atau tautan navigasi yang disediakan | Pengguna kembali ke layar yang dituju sesuai alur, tanpa perlu mengandalkan tombol browser | UXR-11 | Otomatis: “Tombol kembali W8 → W3”, “W5 Batal kembali ke W4”, “W10 Batal kembali ke W2”; navigasi lain pada daftar skenario |

Kriteria ini adalah spesifikasi untuk diperiksa, bukan klaim bahwa semua aspek UX sudah diuji oleh peserta.
