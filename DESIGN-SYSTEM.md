# Design System — Prototype MyUMM

Sumber token dan komponen adalah `style.css`. Antarmuka di dalam rangka HP sengaja tetap terang; tema gelap berlaku pada halaman luar.

## Token warna

| Token | Nilai | Pemakaian |
|---|---|---|
| `--bg` | `#ECEEF1` | Latar halaman, tema terang |
| `--panel` | `#FFFFFF` | Panel samping |
| `--fg` | `#1B1E24` | Teks halaman |
| `--muted` | `#5C6471` | Teks sekunder |
| `--line` | `#D4D8DF` | Garis panel |
| `--accent` | `#2C4E80` | Aksen halaman/fokus |
| `--accent-soft` | `#E3EAF4` | Latar aksen halaman |
| `--bezel` | `#1B1E24` | Rangka HP |
| `--done` | `#2F6B3F` | Langkah selesai |
| `--wf-bg` / `--wf-surface` | `#F6F7F9` / `#FFFFFF` | Latar dan permukaan wireframe |
| `--wf-line` | `#CBD1DA` | Garis komponen wireframe |
| `--wf-ink` / `--wf-muted` | `#1E2330` / `#697181` | Teks utama/sekunder wireframe |
| `--wf-fill` / `--wf-fill2` | `#E5E8ED` / `#D6DAE1` | Placeholder dan elemen isi |
| `--wf-danger` / `--wf-danger-soft` | `#A33A2C` / `#F7E7E4` | Tindakan/pesan berbahaya |
| `--wf-ok` / `--wf-ok-soft` | `#2F6B3F` / `#E3EFE5` | Status Aktif |
| `--wf-info` / `--wf-info-soft` | `#2C4E80` / `#E3EAF4` | Informasi, tautan, Perangkat ini |
| Warna tambahan | `#B9C8DF`, `#E3B9B2`, `#FFF3C4`, `#C0392B`, `#E08A00`, `#8A93A1` | Garis info/error, sorotan, nomor, penanda interaksi |

Tema gelap halaman luar menggunakan latar `#14161A`, panel `#1D2025`, teks `#E6E8EC`, teks sekunder `#9AA2AE`, garis `#343943`, aksen `#92B1E2`, aksen lembut `#233149`, bezel `#050607`, dan indikator selesai `#7FC08E`. Wireframe di dalam HP tetap terang.

## Tipografi, ukuran, dan efek

| Aspek | Aturan yang dipakai |
|---|---|
| Font utama | `"IBM Plex Sans", Inter, system-ui, -apple-system, "Segoe UI", sans-serif`; 15px dan line-height 1.5 pada body |
| Font monospace | `"IBM Plex Mono", ui-monospace, monospace`; untuk eyebrow, caption, dan nomor langkah |
| Skala yang tampak | Judul halaman 28px; judul header HP 17px; judul perangkat 20px; isi tombol utama 14.5px; label kecil mulai 10.5–13.5px |
| Spasi | Tidak ada skala token khusus; nilai langsung yang dipakai mencakup 4, 6, 8, 10, 12, 14, 16, 18, 24, 32, 40, dan 48px |
| Radius | 4px placeholder; 6px ikon perangkat; 8px tombol/elemen; 9–10px kartu; 16px dialog; 44px rangka HP; 999px label/pil |
| Bayangan | Rangka HP `0 18px 40px rgba(0,0,0,.18)`; dialog `0 10px 30px rgba(0,0,0,.25)`; nomor komponen memakai ring putih 2px |
| Fokus | `:focus-visible` memberi outline 2px warna `--accent`, offset 2px |
| Gerak | Transisi masuk layar 0.18 detik hanya bila pengguna tidak meminta reduced motion |

Halaman luar beralih menjadi satu kolom pada lebar maksimum 860px. Rangka HP memakai lebar `min(360px, calc(100vw - 32px))` dan tinggi 740px.

## Komponen dan aturan penggunaan

| Komponen | Tampilan/perilaku | Aturan |
|---|---|---|
| Kartu perangkat | Latar putih, garis `--wf-line`, radius 10px, ikon perangkat, nama/jenis/waktu, status, chevron | Gunakan untuk entri perangkat di W3 dan Riwayat login. Baris aktif dan perangkat ini dapat dipilih; status Sudah keluar juga membuka rincian tetapi tidak menampilkan tindakan keluarkan. |
| Label status | Aktif: hijau; Perangkat ini: biru; Sudah keluar: netral; semuanya berbentuk pil dengan garis | Gunakan hanya tiga label status tersebut. Jangan mengandalkan warna saja; teks status tetap ditampilkan. |
| Tombol tindakan | `.b.danger` bergaris merah untuk “Keluarkan akun dari perangkat ini”; `.b.danger.fill` merah penuh untuk konfirmasi “Keluarkan” atau simulasi “Keluar”; `.b` bergaris abu-abu gelap (`--wf-ink`) untuk aksi netral; `.b.info` bergaris biru | Tombol merah penuh hanya untuk aksi konfirmasi/simulasi yang berisiko. Jangan ubah label “Keluarkan akun” (perangkat lain) menjadi “Keluar” (HP ini). |
| Dialog | `.ovl` meredupkan layar; `.dlg` panel putih dengan radius 16px dan bayangan; konfirmasi memiliki tombol Batal dan Keluarkan | W5 menjelaskan dampak sebelum tindakan; W7 memakai blok error; W10 menjelaskan pilihan cakupan. Dialog diberi `role="dialog"`, `aria-modal="true"`, dan label. |
| Snackbar | Panel gelap di bawah dengan `role="status"` | Dipakai pada hasil berhasil W6 dengan pesan “iPhone (7) sudah dikeluarkan dari akun Anda”. |
| Toast | Pil berbentuk kapsul di bagian atas, `role="status"` | Menyampaikan respons simulasi atau elemen di luar cakupan; hilang setelah 1.8 detik. |
| Kotak info/error | Kotak biru lembut untuk arahan; kotak merah lembut untuk kegagalan | Pakai teks dan label status, bukan warna saja. Pesan W7 menyebut perangkat masih dapat membuka akun. |
| Tautan bantuan | Teks tombol biru (`--wf-info`) dan tebal | Tersedia dari W3/W4. Gunakan label yang menyebut tujuan bantuan. |
| Header dan tombol kembali | Latar permukaan putih, garis bawah, judul 17px; tombol kembali 32×32px dengan `aria-label="Kembali"` | Tujuan kembali mengikuti layar/alur yang ditentukan, bukan riwayat browser. |
| Navigasi bawah | Lima kolom dan tinggi 62px; teks Home/Akun Saya serta placeholder menu lainnya | Hanya Home dan Akun Saya memiliki tujuan dalam prototype; elemen lain merespons dengan pesan di luar cakupan. |
| Pilihan cakupan | Radio berlabel untuk “Hanya perangkat ini” dan “Semua perangkat” | Pertahankan deskripsi cakupan di samping masing-masing pilihan. Tidak melakukan logout nyata. |

## Aksesibilitas dan penggunaan

- Tombol kembali berukuran 32×32px; ikon menu cepat berukuran 44×44px; checkbox panel 18×18px. Ukuran aktual ini tidak semuanya mencapai target area sentuh 44×44px, dan belum ada pengukuran area klik penuh untuk seluruh komponen.
- Tombol dan input memiliki indikator `focus-visible`. Label radio memakai elemen `<label>` yang terkait melalui `for`; tombol kembali memiliki nama aksesibel “Kembali”; dialog, snackbar, toast, dan pesan gagal menggunakan role yang sesuai.
- Kartu perangkat adalah tombol dengan nama yang berasal dari nama, jenis, waktu, dan status. Link bantuan dibuat sebagai tombol sehingga dapat diaktifkan dengan keyboard.
- Teks status tidak dibedakan hanya dengan warna. Namun, repository tidak mencatat audit rasio kontras WCAG; kontras perlu diverifikasi sebelum mengklaim kepatuhan.
- `prefers-reduced-motion` dihormati untuk animasi masuk layar.
