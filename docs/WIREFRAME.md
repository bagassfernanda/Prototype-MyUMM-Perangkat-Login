# Wireframe setiap layar

Tangkapan layar diambil langsung dari prototype (`node tests/smoke.js --shots`). Nomor merah sesuai dengan daftar komponen di bawahnya. UXR mengacu pada kebutuhan UX Worksheet 8.

## W1 · Home
![W1](wireframe/W1-home.png)

Peran: Utama · User Flow: Langkah 1 (D0: Ya) · Tujuan: titik awal setelah aplikasi dibuka dengan sesi aktif.

1. Kartu informasi mahasiswa (placeholder)
2. Menu cepat (di luar cakupan; ketukan menampilkan pesan)
3. Jadwal kuliah terdekat (placeholder)
4. Navigasi bawah: "Akun Saya" menuju W2

Kebutuhan UX: UXR-11

## W2 · Akun Saya
![W2](wireframe/W2-akun.png)

Peran: Utama · User Flow: Langkah 2 · Tujuan: pintu masuk pengelolaan akun dan perangkat.

1. Profil (placeholder)
2. Menu "Perangkat Login" dengan label jumlah perangkat aktif → W3
3. Menu "Keluar" → W10
4. Navigasi bawah dengan Akun Saya aktif

Kebutuhan UX: UXR-01, 09, 11

## W3 · Perangkat Login
![W3](wireframe/W3-perangkat.png)

Peran: Utama · User Flow: Langkah 3–4 (D1) · Tujuan: menampilkan perangkat yang masih memiliki akses dan riwayat login.

1. Tombol kembali → W2
2. Kotak info arti "perangkat aktif"
3. Judul kelompok Perangkat aktif (2)
4. Kartu perangkat yang sedang dipakai dengan label "Perangkat ini" → W9
5. Kartu iPhone (7): status Aktif, waktu terakhir aktif, panah → W4
6. Kelompok Riwayat login berstatus "Sudah keluar", terbaru di atas
7. Tautan "Tidak mengenali perangkat? Lihat bantuan" → W8

Kebutuhan UX: UXR-01, 03, 05, 06, 08

## W4 · Rincian Perangkat
![W4](wireframe/W4-rincian.png)

Peran: Utama · User Flow: Langkah 5–6 (D3) · Tujuan: memastikan perangkat yang dipilih adalah HP teman sebelum bertindak.

1. Tombol kembali → W3
2. Nama perangkat dan status Aktif
3. Baris rincian: jenis, pertama masuk, terakhir aktif
4. Tombol "Keluarkan akun dari perangkat ini" → W5
5. Keterangan akibat tindakan
6. Tautan "Tidak mengenali perangkat ini?" → W8

Kebutuhan UX: UXR-02, 03, 05, 08

## W5 · Konfirmasi keluarkan akun
![W5](wireframe/W5-dialog.png)

Peran: Utama · User Flow: Langkah 7–8 (D4) · Tujuan: mencegah salah keluarkan perangkat sebelum tindakan dijalankan.

1. Judul dialog dengan nama perangkat
2. Identitas perangkat: jenis dan waktu terakhir aktif
3. Penjelasan akibat tindakan
4. Tombol "Batal" → W4
5. Tombol "Keluarkan" → proses → W6 (atau W7 jika gagal)

Kebutuhan UX: UXR-02, 04

## W6 · Hasil berhasil
![W6](wireframe/W6-hasil.png)

Peran: Utama (akhir) · User Flow: Langkah 9–10 (Selesai B) · Tujuan: memberi bukti bahwa tujuan tercapai.

1. Perangkat aktif kini tinggal 1
2. iPhone (7) pindah ke Riwayat login, "keluar baru saja" (disorot)
3. Snackbar "iPhone (7) sudah dikeluarkan dari akun Anda"

Kebutuhan UX: UXR-01, 04

## W7 · Proses gagal
![W7](wireframe/W7-gagal.png)

Peran: Cabang · User Flow: D5: Tidak (E6) · Tujuan: menjelaskan kondisi akun ketika proses gagal dan memberi jalan keluar.

1. Pesan gagal: iPhone (7) masih dapat membuka akun dan cara mengatasinya
2. Tombol "Coba lagi" → proses ulang
3. Tombol "Batal" → W4

Kebutuhan UX: UXR-04

## W8 · Bantuan Keamanan Akun
![W8](wireframe/W8-bantuan.png)

Peran: Cabang · User Flow: D2/D3: Tidak/ragu (Selesai C) · Tujuan: arahan bagi pengguna yang ragu atau tidak mengenali perangkat.

1. Arti status Aktif, Perangkat ini, dan Sudah keluar
2. Langkah jika ada perangkat yang tidak dikenal
3. Layanan IT (di luar cakupan prototype)
4. Call Center UMM (di luar cakupan prototype)

Kebutuhan UX: UXR-08, 01

## W9 · Rincian perangkat ini
![W9](wireframe/W9-ini.png)

Peran: Cabang · User Flow: Titik rawan E5 · Tujuan: mencegah kebingungan ketika pengguna memilih HP yang sedang dipakai.

1. Label "Perangkat ini"
2. Info arahan untuk keluar lewat menu Keluar
3. Tombol "Buka menu Keluar" → W10

Kebutuhan UX: UXR-05, 09

## W10 · Pilihan keluar
![W10](wireframe/W10-keluar.png)

Peran: Cabang · User Flow: Titik masuk alternatif · Tujuan: menjelaskan cakupan tombol Keluar dan memberi jalan pintas ke pengelolaan perangkat.

1. Input pilihan cakupan: hanya perangkat ini atau semua perangkat
2. Tautan "Lihat perangkat lain yang masih masuk" → W3
3. Tombol "Batal" → W2 dan "Keluar" (disimulasikan)

Kebutuhan UX: UXR-09
