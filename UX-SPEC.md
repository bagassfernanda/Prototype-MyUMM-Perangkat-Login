# Spesifikasi UX — MyUMM Perangkat Login

## Tujuan layar, komponen, UXR, dan User Flow

| Layar | Tujuan | Komponen bernomor | UXR yang dijawab | Kaitan User Flow |
|---|---|---|---|---|
| W1 Home | Titik awal setelah aplikasi dibuka dengan sesi aktif. | 1 Kartu informasi mahasiswa; 2 Menu cepat; 3 Jadwal Kuliah Terdekat; 4 Navigasi bawah (Akun Saya ke W2). | UXR-11 | Langkah 1 (D0: Ya) |
| W2 Akun Saya | Pintu masuk pengelolaan akun/perangkat dan pilihan Keluar. | 1 Profil; 2 Perangkat Login dengan jumlah perangkat aktif; 3 Keluar; 4 Navigasi bawah. | UXR-01, UXR-09, UXR-11 | Langkah 2 |
| W3 Perangkat Login | Membantu mengenali akses aktif dan riwayat. | 1 Kembali; 2 Info arti perangkat aktif; 3 Judul Perangkat aktif; 4 Kartu Perangkat ini; 5 Kartu iPhone (7); 6 Riwayat login; 7 Tautan bantuan. | UXR-01, UXR-03, UXR-05, UXR-06, UXR-08 | Langkah 3–4 (D1) |
| W4 Rincian Perangkat | Memastikan perangkat yang dipilih benar sebelum tindakan. | 1 Kembali; 2 Nama/status; 3 Jenis, pertama masuk, terakhir aktif; 4 Keluarkan akun dari perangkat ini; 5 Keterangan akibat; 6 Tautan bantuan. | UXR-02, UXR-03, UXR-05, UXR-08 | Langkah 5–6 (D3) |
| W5 Konfirmasi keluarkan akun | Mencegah tindakan pada perangkat yang salah dan menjelaskan akibatnya. | 1 Judul dengan nama perangkat; 2 Jenis dan waktu terakhir aktif; 3 Penjelasan akibat; 4 Batal; 5 Keluarkan. | UXR-02, UXR-04 | Langkah 7–8 (D4) |
| W6 Hasil berhasil | Menunjukkan perubahan status setelah pengeluaran berhasil. | 1 Perangkat aktif kini tinggal 1; 2 iPhone (7) di Riwayat login, “keluar baru saja”; 3 Snackbar keberhasilan. | UXR-01, UXR-04 | Langkah 9–10 (Selesai B) |
| W7 Proses gagal | Menjelaskan bahwa perangkat masih dapat membuka akun dan menyediakan pemulihan. | 1 Pesan gagal; 2 Coba lagi; 3 Batal. | UXR-04 | D5: Tidak (E6) |
| W8 Bantuan Keamanan Akun | Memberi definisi status dan arahan jika perangkat tidak dikenal. | 1 Arti status; 2 Langkah untuk perangkat tak dikenal; 3 Layanan IT; 4 Call Center UMM. | UXR-01, UXR-08 | D2/D3: Tidak atau ragu (Selesai C) |
| W9 Rincian perangkat ini | Membedakan HP yang sedang dipakai dan mencegah salah memilihnya untuk dikeluarkan. | 1 Label Perangkat ini; 2 Arahan Keluar dari Akun Saya; 3 Buka menu Keluar. | UXR-05, UXR-09 | Titik rawan E5 |
| W10 Pilihan keluar | Menjelaskan pilihan cakupan Keluar dan menyediakan jalan ke daftar perangkat lain. | 1 Radio hanya perangkat ini/semua perangkat; 2 Lihat perangkat lain yang masih masuk; 3 Batal dan Keluar. | UXR-09 | Titik masuk alternatif |

Nomor komponen mengikuti `docs/WIREFRAME.md` dan atribut nomor yang dirender saat toggle nomor komponen aktif. Beberapa nomor hanya tampil pada mode wireframe/panel; semua teks profil/jadwal merupakan placeholder.

## Peta kebutuhan UX

| UXR | Kebutuhan | Bukti yang dimaksud pada layar |
|---|---|---|
| UXR-01 | Status akses per perangkat | W3 dan W4 menunjukkan Aktif atau Perangkat ini; W6 memindahkan iPhone (7) ke Riwayat login sebagai Sudah keluar; W8 mendefinisikan status. |
| UXR-02 | Keluarkan akun dari jarak jauh, maksimal 3 ketukan dari W3 | Pilih kartu iPhone (7), pilih Keluarkan akun dari perangkat ini, lalu Keluarkan. |
| UXR-03 | Entri dapat dipilih dan merespons | Kartu aktif menuju detail; Perangkat ini ke W9; riwayat dapat dibuka tanpa aksi keluarkan. |
| UXR-04 | Konfirmasi dan umpan balik | W5 meminta konfirmasi; W6 memberi snackbar; W7 menjelaskan kegagalan dan pilihan berikutnya. |
| UXR-05 | Perangkat mudah dikenali | Nama, tipe, waktu, dan status pada kartu/detail. |
| UXR-06 | Riwayat terbaru lebih dulu | Riwayat contoh berurutan dari 13 Jul 2026 ke 8 Mei 2025; perangkat yang baru dikeluarkan ditambahkan di awal. |
| UXR-07 | Pola yang sudah dikenal, seperti kelola perangkat Google | Daftar perangkat terpisah dari rincian dan tindakan konfirmasi. Ini adalah prinsip rancangan, bukan hasil studi pembanding atau validasi pengguna. |
| UXR-08 | Arahan bantuan | Tautan dari W3/W4 ke W8; W8 memberi definisi dan langkah. Kanal Layanan IT/Call Center hanya placeholder di luar cakupan. |
| UXR-09 | Cakupan tombol Keluar jelas | W9 mengarahkan ke menu Keluar; W10 membedakan “Hanya perangkat ini” dan “Semua perangkat” dengan keterangan perangkat lain. Aksi tetap simulasi. |
| UXR-11 | Navigasi tetap mudah | Jalur utama, tombol kembali layar cabang, navigasi bawah, dan tautan antarlayar. |

Tidak ada UXR-10 pada daftar kebutuhan yang diberikan; nomor tidak diisi atau digunakan ulang.

## Konsistensi istilah

Gunakan **Perangkat Login**, **Perangkat aktif**, **Riwayat login**, **Keluarkan akun** untuk perangkat lain, dan **Keluar** untuk HP yang sedang digunakan. Label status perangkat hanya **Aktif**, **Perangkat ini**, dan **Sudah keluar**. Pesan W6 menyebut “sudah dikeluarkan”, sedangkan status entri di daftar riwayat tetap “Sudah keluar”.

## Aksesibilitas

- Ukuran yang ditentukan CSS: tombol kembali 32×32px; ikon menu cepat 44×44px; kontrol checkbox panel 18×18px; navigasi bawah tinggi 62px. Ukuran kontrol tidak otomatis sama dengan area sentuh aktual, dan tombol kembali lebih kecil dari 44×44px.
- Fokus keyboard terlihat melalui outline `:focus-visible`. Label radio terhubung dengan input; tombol kembali memiliki `aria-label="Kembali"`.
- Dialog memakai `role="dialog"`, `aria-modal="true"`, dan label; snackbar dan toast memakai `role="status"`; pesan gagal memakai `role="alert"`.
- Status memiliki teks, tidak hanya warna. Tidak ada catatan audit rasio kontras WCAG atau uji dengan pembaca layar. Dialog juga tidak memiliki pengelolaan fokus/trap yang tampak di implementasi.
- Gerak masuk layar dinonaktifkan bila `prefers-reduced-motion` aktif.

## Ringkasan usability testing 30 Oktober 2026

Pengujian dilakukan secara moderated dan think-aloud pada 30 Oktober 2026 di Kantin Teknik UMM. Peserta adalah tiga mahasiswa Informatika: P1 semester 3, P2 semester 5, dan P3 semester 7; semuanya menggunakan HP Android.

T1 berhasil diselesaikan 3/3 peserta tanpa bantuan. Nilai SEQ masing-masing 5, 4, dan 6 (rata-rata 5,0). Semua peserta yakin akun sudah keluar karena melihat status “Sudah keluar”. Waktu dan jumlah ketukan tidak dicatat. T2 dan T3 belum diuji. Tidak digunakan kuesioner.

**Batas klaim:** pengujian tersebut memakai prototype versi sebelumnya, bukan versi GitHub Pages dalam repository ini. Karena itu hasil di atas bukan validasi pengguna untuk versi saat ini. Uji otomatis yang tersedia untuk repo ini tercatat terpisah di [QA-RESULTS.md](QA-RESULTS.md).

## Rencana uji berikutnya

Bacakan skenario apa adanya; jangan menyebut nama tombol atau menu ketika membacakannya. Tujuan adalah layar yang harus dicapai, bukan petunjuk langkah.

| Tugas | Skenario yang dibacakan | Layar tujuan |
|---|---|---|
| T1 | “Kamu pernah login MyUMM di HP teman, iPhone (7), dan HP itu sudah dikembalikan. Pastikan HP tersebut tidak bisa lagi membuka akunmu.” | W6 |
| T2 | “Kamu curiga ada perangkat lain yang bisa membuka akun MyUMM-mu dan tidak tahu harus berbuat apa. Cari bantuan di aplikasi.” | W8 |
| T3 | “Kamu ingin keluar dari MyUMM hanya di HP yang sedang kamu pegang, tanpa memengaruhi perangkat lain. Lakukan sampai sebelum benar-benar keluar.” | W10 |
| T4 (opsional, mode proses gagal aktif) | “Pastikan iPhone (7) tidak bisa lagi membuka akunmu, lalu ceritakan apa yang terjadi.” | W7 |

### Pertanyaan setelah setiap tugas

1. “Seberapa mudah atau sulit tugas tadi?” (SEQ 1–7)
2. “Apa alasan kamu memberi nilai itu?”
3. “Bagian mana yang bikin kamu ragu atau berhenti sebentar?”

### Pertanyaan khusus

- T1: “Kamu yakin akun sudah keluar dari iPhone (7)?”
- T2: “Tautan bantuan gampang dilihat?”
- T3: “Menurutmu, tombol Keluar berlaku untuk HP ini saja atau semua perangkat?”
- T4: “Setelah pesan gagal, akun sudah keluar atau belum?”

### Pertanyaan penutup

- “Bagian paling membingungkan apa?”
- “Satu hal apa yang ingin kamu ubah?”
- “Bagaimana pengalaman ini dibandingkan dengan aplikasi lain yang pernah kamu pakai?”

Pengujian berikutnya memakai mode pengujian prototype. Catat waktu, ketukan, dan salah ketuk untuk setiap tugas; kode saat ini tidak mencatat metrik tersebut secara otomatis, jadi pencatatan dilakukan oleh pengamat. Mode simulasi gagal dapat diaktifkan untuk T4. Jangan menganggap catatan tugas ini sebagai hasil uji sebelum sesi benar-benar dijalankan.
