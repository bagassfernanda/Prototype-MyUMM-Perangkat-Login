# Spesifikasi Interaksi

## Interaksi a–n

| Kode | Pemicu | Layar asal | Layar tujuan | Umpan balik dan state |
|---|---|---|---|---|
| a | Ketuk Akun Saya di navigasi bawah | W1 Home | W2 Akun Saya | Halaman Akun Saya terbuka; item navigasi aktif. |
| b | Ketuk menu Perangkat Login | W2 Akun Saya | W3 Perangkat Login | Daftar Perangkat aktif dan Riwayat login ditampilkan. |
| c | Ketuk kartu iPhone (7) | W3 Perangkat Login | W4 Rincian Perangkat | Rincian iPhone (7), status Aktif, waktu, dan tindakan tersedia. |
| d | Ketuk Keluarkan akun dari perangkat ini | W4 Rincian Perangkat | W5 Konfirmasi | Dialog menampilkan nama perangkat, jenis, waktu, dampak, Batal, dan Keluarkan. |
| e | Ketuk Keluarkan saat simulasi gagal tidak aktif | W5 Konfirmasi | Memuat → W6 Hasil berhasil | Tombol berubah menjadi “Memproses…” selama kira-kira 900 ms. Setelah itu iPhone (7) pindah ke Riwayat login dan snackbar tampil. |
| f | Ketuk Keluarkan saat simulasi gagal aktif | W5 Konfirmasi | Memuat → W7 Proses gagal | Setelah kira-kira 900 ms muncul pesan bahwa iPhone (7) masih dapat membuka akun. Status perangkat tidak berubah. |
| g | Ketuk Coba lagi | W7 Proses gagal | W5 diproses ulang; hasil W6 atau W7 | Proses yang sama dijalankan lagi. Selama mode gagal masih aktif, hasilnya tetap W7; matikan toggle Simulasikan proses gagal untuk mencoba jalur berhasil. |
| h | Ketuk Batal | W5 atau W7 | W4 Rincian Perangkat | Dialog ditutup, perangkat tetap seperti semula, dan rincian terbuka. |
| i | Ketuk Keluar di W2 | W2 Akun Saya | W10 Pilihan keluar | Dialog pilihan cakupan terbuka; pilihan awal “Hanya perangkat ini”. |
| j | Ketuk Lihat perangkat lain yang masih masuk | W10 Pilihan keluar | W3 Perangkat Login | Daftar perangkat terbuka; dialog W10 digantikan. |
| k | Ketuk kartu Perangkat ini | W3 Perangkat Login | W9 Rincian perangkat ini | Rincian perangkat yang sedang dipakai dan arahan menu Keluar ditampilkan. |
| l | Ketuk Buka menu Keluar | W9 Rincian perangkat ini | W10 Pilihan keluar | Dialog pilihan cakupan Keluar terbuka. |
| m | Ketuk Tidak mengenali perangkat? Lihat bantuan | W3 Perangkat Login | W8 Bantuan Keamanan Akun | Definisi status dan langkah bantuan ditampilkan. |
| n | Ketuk Tidak mengenali perangkat ini? | W4 Rincian Perangkat | W8 Bantuan Keamanan Akun | Bantuan keamanan dibuka tanpa mengubah status perangkat. |

## Navigasi dan state tambahan

- Tombol kembali di W3 menuju W2; W4 menuju W3; W8 dan W9 menuju W3; W6 menuju W2. W5/W7 memakai Batal untuk kembali ke W4. W10 memakai Batal untuk kembali ke W2. Tombol ini bukan riwayat kembali generik.
- Entri Riwayat login dapat dipilih untuk membuka W4 dengan detail riwayat, tetapi tidak menampilkan tombol Keluarkan akun.
- Saat berhasil, perangkat dipindahkan dari `active` ke awal `history` dengan waktu “baru saja”; jumlah Perangkat aktif berkurang. Perubahan hanya di state memori halaman.
- Memuat ulang halaman mengembalikan data awal. Tidak ada penyimpanan server.
- W8 menyebut Layanan IT dan Call Center UMM; keduanya tidak terhubung ke kanal eksternal.

## State memuat, berhasil, gagal, dan kosong

| State | Implementasi |
|---|---|
| Memuat | Sesudah konfirmasi, tombol aksi menjadi “Memproses…” dan tombol dialog dinonaktifkan selama jeda 900 ms. |
| Berhasil | W6 menunjukkan daftar dengan satu perangkat aktif, iPhone (7) di Riwayat login, dan snackbar keberhasilan. |
| Gagal | W7 menyatakan perangkat masih dapat membuka akun, menyarankan memeriksa koneksi, dan memberi Coba lagi/Batal. Tidak ada perubahan daftar. |
| Kosong | Tidak ada state kosong khusus. Data contoh selalu mengisi daftar awal; bila daftar kosong, kode tidak menampilkan pesan pengganti yang dirancang khusus. |

## Simulasi gagal

Toggle “Simulasikan proses gagal (koneksi terputus)” di panel mengatur jalur W5→W7. Saat aktif, tiap Coba lagi juga gagal. Jika toggle dimatikan sebelum mencoba lagi, proses berikutnya dapat menuju W6. Pesan koneksi adalah simulasi, bukan pemeriksaan koneksi sungguhan.

## Elemen dan perilaku di luar cakupan

Ketukan pada menu cepat Home, menu akun lainnya, menu navigasi selain Home/Akun Saya, Layanan IT, dan Call Center UMM menampilkan “Di luar cakupan prototype”. Keluar di W10 menampilkan toast “Simulasi: keluar dari perangkat ini” atau “Simulasi: keluar dari semua perangkat” menurut radio terpilih. Toast hilang setelah 1.8 detik; state sesi tidak diakhiri dan perangkat lain tidak diubah. Tidak ada perilaku yang dapat mengeluarkan akun dari MyUMM produksi.
