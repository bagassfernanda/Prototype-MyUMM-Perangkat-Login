# MyUMM — Perangkat Login

**Product Requirements Document (PRD)**

| | |
|---|---|
| Mahasiswa | Bagas Satria Fernanda (202310370311108) |
| Mata kuliah | Rekayasa Interaksi (UX), Universitas Muhammadiyah Malang |
| Aplikasi | MyUMM / My UMM for Student (aplikasi mobile) |
| Fitur | Akun Saya → Perangkat Login |
| Persona | Raka Pratama (Worksheet 6) |
| Website prototype | [Prototype Perangkat Login MyUMM](https://bagassfernanda.github.io/Prototype-MyUMM-Perangkat-Login/) |
| Status | Prototype low-to-mid fidelity, sudah diuji dengan 3 pengguna pada T1 |

> Ini prototype konsep untuk tugas kuliah, **bukan aplikasi resmi MyUMM**. Data perangkat dan tanggal adalah data contoh, dan tidak ada yang dikirim ke server.

## 1. Latar belakang

Mahasiswa UMM kadang login MyUMM di HP teman atau perangkat lain, lalu lupa keluar. Setelah HP dikembalikan, akunnya masih bisa dibuka dari sana. Mahasiswa tidak punya cara yang jelas untuk melihat perangkat mana saja yang masih punya akses dan mengeluarkan akun dari perangkat yang sudah tidak dipegang.

Tombol Keluar yang tersedia hanya berlaku untuk HP yang sedang dipakai. Pengguna bisa salah paham dan mengira tombol itu juga mengeluarkan akun dari perangkat lain.

## 2. Tujuan

1. Mahasiswa dapat melihat perangkat yang masih punya akses ke akunnya.
2. Mahasiswa dapat mengeluarkan akun dari perangkat lain dalam maksimal 3 ketukan dari halaman Perangkat Login.
3. Mahasiswa yakin tindakannya berhasil karena ada bukti jelas, yaitu status Sudah keluar.
4. Mahasiswa dapat membedakan Keluar untuk HP ini dengan Keluarkan akun untuk perangkat lain.
5. Mahasiswa yang ragu atau tidak mengenali perangkat tahu harus ke mana.

## 3. Persona dan target pengguna

**Raka Pratama** (Worksheet 6): mahasiswa UMM aktif yang memakai MyUMM di HP dan pernah login di HP teman.

**Skenario utama:** Raka pernah login MyUMM di HP teman, iPhone (7). Ia ingin mengeluarkan akunnya dari HP tersebut, lalu memastikan HP itu tidak lagi dapat membuka akunnya.

**Target pengguna:** mahasiswa UMM aktif yang memakai MyUMM di HP dan pernah, atau mungkin, login di perangkat lain.

## 4. Ruang lingkup

**Termasuk:**

- Home (W1) dan Akun Saya (W2) sebagai jalur masuk.
- Halaman Perangkat Login dengan Perangkat aktif dan Riwayat login (W3).
- Rincian perangkat, konfirmasi, hasil berhasil, dan proses gagal (W4–W7).
- Bantuan Keamanan Akun (W8).
- Rincian perangkat ini dan pilihan Keluar (W9–W10).

**Di luar cakupan:**

- Menu lain MyUMM, seperti jadwal, KRS, nilai, dan sebagainya.
- Layanan IT dan Call Center UMM; keduanya hanya menampilkan pesan “Di luar cakupan prototype”.
- Autentikasi, backend, dan koneksi ke sistem MyUMM. Tindakan keluar hanya disimulasikan.

## 5. Kebutuhan fungsional

| ID | Kebutuhan | Layar |
|---|---|---|
| F-01 | Menu Perangkat Login di Akun Saya dengan label jumlah perangkat aktif. | W2 |
| F-02 | Daftar Perangkat aktif dan Riwayat login dipisah, dengan kotak info arti perangkat aktif. | W3 |
| F-03 | Perangkat yang sedang dipakai diberi label Perangkat ini. | W3, W9 |
| F-04 | Setiap kartu perangkat dapat diketuk untuk membuka rincian jenis, pertama masuk, dan terakhir aktif. | W3, W4 |
| F-05 | Tombol Keluarkan akun dari perangkat ini beserta keterangan akibatnya. | W4 |
| F-06 | Dialog konfirmasi berisi nama perangkat, jenis, waktu terakhir aktif, tombol Batal, dan Keluarkan. | W5 |
| F-07 | Setelah berhasil, tampil snackbar, jumlah perangkat aktif berkurang, dan perangkat pindah ke Riwayat login dengan status Sudah keluar. | W6 |
| F-08 | Jika proses gagal, tampil pesan bahwa perangkat masih dapat membuka akun serta tombol Coba lagi dan Batal. | W7 |
| F-09 | Tautan bantuan di daftar dan rincian menuju Bantuan Keamanan Akun. | W3, W4, W8 |
| F-10 | Bantuan menjelaskan arti status Aktif, Perangkat ini, dan Sudah keluar serta langkah untuk perangkat tidak dikenal. | W8 |
| F-11 | Memilih Perangkat ini menampilkan arahan untuk keluar lewat menu Keluar, bukan tombol Keluarkan akun. | W9 |
| F-12 | Menu Keluar menampilkan pilihan cakupan, hanya perangkat ini atau semua perangkat, serta tautan ke Perangkat Login. | W10 |
| F-13 | Riwayat login diurutkan dari yang terbaru. | W3, W6 |

## 6. Kebutuhan UX

| Kode | Kebutuhan | Prioritas (WS8) | Diwujudkan melalui | Layar |
|---|---|---|---|---|
| UXR-01 | Status akses per perangkat | Tinggi | Kelompok Perangkat aktif dan Riwayat login, label status, kotak info, jumlah perangkat aktif di menu | W2, W3, W6 |
| UXR-02 | Mengeluarkan akun dari jarak jauh | Tinggi | Tombol Keluarkan akun di rincian dan dialog konfirmasi; maksimal 3 ketukan dari W3 | W4, W5 |
| UXR-03 | Entri dapat dipilih dan merespons | Tinggi | Kartu perangkat berbentuk tombol dengan panah menuju rincian | W3, W4 |
| UXR-05 | Perangkat mudah dikenali | Tinggi | Label Perangkat ini, waktu terakhir aktif, baris rincian | W3, W4, W9 |
| UXR-04 | Konfirmasi setelah tindakan | Sedang | Dialog berisi identitas perangkat, snackbar, perpindahan ke Riwayat login, pesan gagal jelas | W5, W6, W7 |
| UXR-07 | Pola yang sudah dikenal | Sedang | Pola daftar → rincian → tindakan seperti pengelolaan perangkat Google | W3–W5 |
| UXR-08 | Arahan bantuan | Sedang | Tautan bantuan di daftar dan rincian; halaman Bantuan Keamanan Akun | W3, W4, W8 |
| UXR-06 | Urutan terbaru | – | Riwayat login tersusun dari aktivitas terbaru | W3, W6 |
| UXR-09 | Kejelasan cakupan Keluar | – | Dialog pilihan cakupan dan arahan pada Perangkat ini | W9, W10 |
| UXR-11 | Navigasi tetap mudah | – | Posisi Akun Saya → Perangkat Login dan navigasi bawah tetap konsisten | W1, W2 |

## 7. Alur pengguna

Jalur utama mengikuti User Flow Worksheet 10:

| User Flow (WS10) | Aktivitas | Layar |
|---|---|---|
| Langkah 1 | Membuka MyUMM dengan sesi aktif (D0) | W1 |
| Langkah 2 | Mengetuk Akun Saya | W2 |
| Langkah 3–4 | Memilih Perangkat Login, mencari HP teman (D1) | W3 |
| Langkah 5–6 | Membuka rincian dan memastikan perangkat (D3) | W4 |
| Langkah 7–8 | Memilih Keluarkan akun dan mengonfirmasi (D4) | W5 |
| Langkah 9–10 | Membaca pesan hasil dan melihat daftar diperbarui (Selesai B) | W6 |
| D5: Tidak | Proses gagal; coba lagi | W7 |
| D2 / D3: Tidak atau ragu | Membuka Bantuan Keamanan Akun (Selesai C) | W8 |
| E5 | Memilih perangkat yang sedang dipakai | W9 |
| Titik masuk alternatif | Dari menu Keluar ke Perangkat Login | W10 |

## 8. Metrik keberhasilan

| Metrik | Target | Hasil terakhir |
|---|---|---|
| Keberhasilan T1 mengeluarkan akun dari iPhone (7) tanpa bantuan | Semua peserta berhasil | 3 dari 3 berhasil pada 30 Oktober 2026 |
| Skor kemudahan SEQ (1–7) | [perlu diisi] | Rata-rata 5,0 (5, 4, 6) |
| Jumlah ketukan dari W3 sampai W6 | Maksimal 3 | 3 ketukan pada uji otomatis 9 Desember 2026 |
| Peserta yakin akun sudah keluar | Semua peserta | 3 dari 3, karena ada status Sudah keluar |
| Keberhasilan T2 mencari bantuan | [perlu diisi] | Belum diuji |
| Keberhasilan T3 keluar hanya dari HP ini | [perlu diisi] | Belum diuji |
| Uji otomatis alur a–n | Semua lulus | 34 dari 34 skenario lulus; lihat [QA-RESULTS.md](QA-RESULTS.md) |

Usability testing 30 Oktober 2026 dilakukan dengan 3 mahasiswa Informatika di Kantin Teknik UMM menggunakan prototype versi sebelumnya. Versi di GitHub Pages baru diuji otomatis dan belum diuji dengan pengguna. Waktu serta jumlah ketukan per peserta tidak tercatat.

## 9. Asumsi dan batasan

- Data perangkat Galaxy S21 FE, iPhone (7), dan tanggal merupakan data contoh.
- Prototype tidak terhubung ke MyUMM, tidak memiliki autentikasi maupun backend. Tombol Keluarkan hanya mengubah data dalam memori browser; memuat ulang mengembalikan keadaan awal.
- Prototype merupakan wireframe abu-abu dengan tingkat low-to-mid fidelity. Warna utamanya dipakai untuk status dan tindakan berisiko.
- Peserta uji baru tiga orang dari program studi yang sama, sehingga hasil menunjukkan kecenderungan dan belum merupakan kesimpulan umum.

## 10. Rencana berikutnya

- Uji T2 (Bantuan), T3 (Keluar dari HP ini), dan T4 (proses gagal) jika waktu memungkinkan.
- Gunakan mode pengujian prototype agar waktu, ketukan, dan salah ketuk tercatat.
- Tanyakan alasan setiap nilai SEQ di bawah 5.
- Tambah peserta dari program studi selain Informatika.

## Daftar isi dokumen

- [README.md](README.md)
- [AGENTS.md](AGENTS.md)
- [ACCEPTANCE-CRITERIA.md](ACCEPTANCE-CRITERIA.md)
- [CHANGELOG.md](CHANGELOG.md)
- [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)
- [INTERACTION-SPEC.md](INTERACTION-SPEC.md)
- [UX-SPEC.md](UX-SPEC.md)
- [docs/PERBANDINGAN-PRD-VS-PRD-UX.md](docs/PERBANDINGAN-PRD-VS-PRD-UX.md)
- [docs/WIREFRAME.md](docs/WIREFRAME.md)
- [QA-RESULTS.md](QA-RESULTS.md)

---

# Prototype MyUMM — Perangkat Login

Prototype interaktif untuk **Worksheet 12 — Wireframe and Prototype** (Rekayasa Interaksi, Universitas Muhammadiyah Malang). Prototype ini merancang halaman **Perangkat Login** pada aplikasi mobile *MyUMM / My UMM for Student*: mahasiswa melihat status perangkat yang masih punya akses ke akunnya, lalu mengeluarkan akun dari HP teman.

| | |
|---|---|
| Mahasiswa | Bagas Satria Fernanda (202310370311108) |
| Mata kuliah | Rekayasa Interaksi (UX) |
| Persona | Raka Pratama (Worksheet 6) |
| Teknologi | HTML, CSS, dan JavaScript biasa — tanpa dependency dan tanpa build |

> Ini prototype konsep untuk tugas kuliah, **bukan aplikasi resmi MyUMM**. Data perangkat dan tanggal adalah data contoh, dan tidak ada yang dikirim ke server.

## Skenario tugas

Raka pernah login MyUMM di HP teman (iPhone (7)). Ia ingin mengeluarkan akunnya dari HP tersebut, lalu memastikan HP itu tidak lagi dapat membuka akunnya.

## Menjalankan

**Lokal:** buka `index.html` di browser modern.

**GitHub Pages:** di repo, buka *Settings → Pages → Source: GitHub Actions*. Workflow `.github/workflows/pages.yml` akan menerbitkan situs setiap push ke `main`.

## Cara menggunakan

1. Layar HP dimulai dari **W1 Home**. Panel samping menampilkan skenario tugas.
2. Ikuti alur dengan mengetuk elemen di layar HP. Daftar **Alur utama** tercentang setiap kali satu langkah tercapai.
3. **Tampilkan area yang bisa diketuk** menandai semua elemen interaktif (oranye putus-putus; abu-abu titik-titik untuk elemen di luar cakupan).
4. **Tampilkan nomor komponen** menampilkan nomor merah yang sama dengan wireframe di dokumen.
5. **Simulasikan proses gagal** mengaktifkan alur W7 (koneksi terputus saat mengeluarkan akun).
6. **Lompat ke layar** membuka layar W1–W10 langsung; **Ulangi dari awal** mengembalikan data contoh.

## Daftar layar

Jalur utama W1–W6 dan layar cabang W7–W10. Detail komponen tiap layar ada di [`docs/WIREFRAME.md`](docs/WIREFRAME.md).

| Kode | Layar | Peran | Tujuan | User Flow (WS10) |
|---|---|---|---|---|
| W1 | Home | Utama | Titik awal setelah aplikasi dibuka dengan sesi aktif | Langkah 1 (D0: Ya) |
| W2 | Akun Saya | Utama | Pintu masuk pengelolaan akun dan perangkat | Langkah 2 |
| W3 | Perangkat Login | Utama | Menampilkan perangkat yang masih memiliki akses dan riwayat login | Langkah 3–4 (D1) |
| W4 | Rincian Perangkat | Utama | Memastikan perangkat yang dipilih adalah HP teman sebelum bertindak | Langkah 5–6 (D3) |
| W5 | Konfirmasi keluarkan akun | Utama | Mencegah salah keluarkan perangkat sebelum tindakan dijalankan | Langkah 7–8 (D4) |
| W6 | Hasil berhasil | Utama (akhir) | Memberi bukti bahwa tujuan tercapai | Langkah 9–10 (Selesai B) |
| W7 | Proses gagal | Cabang | Menjelaskan kondisi akun ketika proses gagal dan memberi jalan keluar | D5: Tidak (E6) |
| W8 | Bantuan Keamanan Akun | Cabang | Arahan bagi pengguna yang ragu atau tidak mengenali perangkat | D2/D3: Tidak/ragu (Selesai C) |
| W9 | Rincian perangkat ini | Cabang | Mencegah kebingungan ketika pengguna memilih HP yang sedang dipakai | Titik rawan E5 |
| W10 | Pilihan keluar | Cabang | Menjelaskan cakupan tombol Keluar dan memberi jalan pintas ke pengelolaan perangkat | Titik masuk alternatif |

## Peta interaksi

```
Jalur utama   W1 ─a→ W2 ─b→ W3 ─c→ W4 ─d→ W5 ─e→ W6
                                              └─f→ W7 ─g→ W5 (proses ulang)
Cabang        W5/W7 ─h→ W4 (Batal)
              W2 ─i→ W10 ─j→ W3
              W3 ─k→ W9 ─l→ W10
              W3 ─m→ W8      W4 ─n→ W8
```

| Kode | Dari | Interaksi | Menuju |
|---|---|---|---|
| a | W1 | Ketuk "Akun Saya" di navigasi bawah | W2 |
| b | W2 | Ketuk menu "Perangkat Login" | W3 |
| c | W3 | Ketuk kartu iPhone (7) | W4 |
| d | W4 | Ketuk "Keluarkan akun dari perangkat ini" | W5 |
| e | W5 | Ketuk "Keluarkan" (proses berhasil) | W6 |
| f | W5 | Ketuk "Keluarkan" saat simulasi gagal aktif | W7 |
| g | W7 | Ketuk "Coba lagi" | W5 (diproses ulang) |
| h | W5 / W7 | Ketuk "Batal" | W4 |
| i | W2 | Ketuk menu "Keluar" | W10 |
| j | W10 | Ketuk "Lihat perangkat lain yang masih masuk" | W3 |
| k | W3 | Ketuk kartu "Perangkat ini" | W9 |
| l | W9 | Ketuk "Buka menu Keluar" | W10 |
| m | W3 | Ketuk "Tidak mengenali perangkat? Lihat bantuan" | W8 |
| n | W4 | Ketuk "Tidak mengenali perangkat ini?" | W8 |
| – | W3, W4, W8, W9 | Ketuk tombol kembali di header | Halaman sebelumnya |
| – | W3 / W6 | Ketuk entri di Riwayat login | Rincian riwayat (tanpa tombol keluarkan) |
| – | Semua | Ketuk elemen di luar cakupan (menu cepat, Layanan IT, dsb.) | Pesan "Di luar cakupan prototype" |

Dari halaman Perangkat Login, akun dapat dikeluarkan dalam **tiga ketukan** (kartu iPhone (7) → Keluarkan akun → Keluarkan), sesuai indikator UXR-02.

## Dasar dari worksheet sebelumnya

| Sumber | Yang digunakan |
|---|---|
| WS8 | Kebutuhan UX berprioritas tinggi (UXR-01, 02, 03, 05) dan sedang (UXR-04, 07, 08) beserta indikatornya |
| WS9 | Struktur Akun Saya → Perangkat Login (Perangkat Aktif & Riwayat Login) → Rincian Perangkat; Bantuan Keamanan Akun; dialog Keluar |
| WS10 | Jalur utama langkah 1–10, keputusan D1–D5, titik rawan E3–E7 |
| WS11 | Ide terpilih "daftar terpisah + rincian" dan sketch S1–S6 |

## Struktur repo

```
index.html                  Halaman prototype (panel panduan + rangka HP)
style.css                   Gaya wireframe abu-abu dan panel panduan
app.js                      Data contoh, 10 layar, dan logika interaksi
docs/WIREFRAME.md           Komponen utama tiap layar + tangkapan layar
docs/wireframe/             Tangkapan layar W1–W10 dengan nomor komponen
tests/smoke.js              Uji otomatis Playwright (34 skenario)
QA-RESULTS.md               Hasil uji terakhir
.github/workflows/pages.yml Deploy ke GitHub Pages
```

## Pengujian

```bash
npm i -D playwright && npx playwright install chromium
node tests/smoke.js --write     # jalankan uji dan perbarui QA-RESULTS.md
node tests/smoke.js --shots     # perbarui tangkapan layar di docs/wireframe/
```

Hasil terakhir ada di [`QA-RESULTS.md`](QA-RESULTS.md).

## Batasan prototype

Prototype tidak terhubung ke MyUMM produksi dan tidak memiliki autentikasi maupun backend. Tombol "Keluarkan" hanya mengubah data contoh di memori browser; memuat ulang halaman mengembalikan keadaan awal. Menu cepat, Layanan IT, dan Call Center UMM berada di luar cakupan dan hanya menampilkan pesan.
