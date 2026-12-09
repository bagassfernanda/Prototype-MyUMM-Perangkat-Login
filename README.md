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
