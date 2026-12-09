/* Uji asap (smoke test) prototype dengan Playwright.
   Jalankan:  npm i -D playwright && npx playwright install chromium && node tests/smoke.js
   Opsi:      --write   menulis ulang QA-RESULTS.md di root repo
              --shots   menyimpan tangkapan layar W1–W10 (dengan nomor komponen) ke docs/wireframe/ */
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

const root = path.resolve(__dirname, "..");
const URL = "file://" + path.join(root, "index.html");
const results = [];
const check = (name, ok, detail = "") => { results.push({ name, ok, detail }); console.log((ok ? "PASS " : "FAIL ") + name + (detail ? " — " + detail : "")); };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // Font Google dimuat dari internet; hanya kegagalan memuat berkas lokal yang dihitung sebagai error.
  page.on("requestfailed", (r) => { if (r.url().startsWith("file://")) errors.push("gagal memuat " + r.url()); });
  await page.goto(URL);

  const cap = () => page.textContent("#cap");
  const tap = (sel) => page.click("#phone " + sel);
  const hasText = async (t) => (await page.textContent("#phone")).includes(t);
  const doneSteps = () => page.locator("#steps li.done").count();

  // --- Jalur utama W1–W6 ---
  check("W1 Home terbuka dengan kartu mahasiswa, menu cepat, dan jadwal", (await cap()) === "W1 Home" && (await page.locator("#phone .card").count()) === 3);
  await tap('.nav [data-go="akun"]');
  check("W1 → W2 lewat navigasi bawah Akun Saya", (await cap()) === "W2 Akun Saya");
  check("W2 menampilkan label '2 perangkat aktif'", await hasText("2 perangkat aktif"));
  await tap('[data-go="perangkat"]');
  check("W2 → W3 lewat menu Perangkat Login", (await cap()) === "W3 Perangkat Login");
  check("W3 menampilkan Perangkat aktif (2) dan Riwayat login", (await hasText("Perangkat aktif (2)")) && (await hasText("Riwayat login")));
  await tap('.row[data-id="ip7"]');
  check("W3 → W4 lewat kartu iPhone (7)", (await cap()) === "W4 Rincian Perangkat" && (await hasText("iPhone (7)")));
  await tap('[data-go="dialog"]');
  check("W4 → W5 lewat tombol Keluarkan akun dari perangkat ini", (await cap()) === "W5 Konfirmasi" && (await hasText("Keluarkan akun dari iPhone (7)?")));
  await tap('[data-act="confirm"]');
  await page.waitForSelector("#phone .snack", { timeout: 3000 });
  check("W5 → W6 setelah Keluarkan (proses berhasil)", (await cap()) === "W6 Hasil berhasil");
  check("W6 menampilkan snackbar keberhasilan", await hasText("iPhone (7) sudah dikeluarkan dari akun Anda"));
  check("W6 perangkat aktif tinggal 1 dan iPhone (7) pindah ke Riwayat login", (await hasText("Perangkat aktif (1)")) && (await page.locator("#phone .row.hl").count()) === 1 && (await hasText("keluar baru saja")));
  check("Daftar Alur utama tercentang 5 dari 5 langkah", (await doneSteps()) === 5);

  // --- Riwayat: rincian tanpa tombol keluarkan ---
  await page.click("#phone .back"); // W6 → W2
  await tap('[data-go="perangkat"]'); // W2 → W3 (iPhone (7) sudah di Riwayat)
  await tap('.row[data-id="ipa"]');
  check("Entri Riwayat login membuka rincian tanpa tombol Keluarkan", (await cap()) === "W4 Rincian Perangkat" && (await page.locator('#phone [data-go="dialog"]').count()) === 0 && (await hasText("Sudah keluar")));

  // --- Tiga ketukan dari W3 (UXR-02) ---
  await page.click("#resetBtn");
  await page.click('[data-jump="perangkat"]');
  let taps = 0;
  await tap('.row[data-id="ip7"]'); taps++;
  await tap('[data-go="dialog"]'); taps++;
  await tap('[data-act="confirm"]'); taps++;
  await page.waitForSelector("#phone .snack", { timeout: 3000 });
  check("Akun dapat dikeluarkan dari W3 dalam 3 ketukan", taps === 3 && (await cap()) === "W6 Hasil berhasil");

  // --- W7 gagal, coba lagi, batal ---
  await page.click("#resetBtn");
  await page.check("#failToggle");
  await page.click('[data-jump="rincian"]');
  await tap('[data-go="dialog"]');
  await tap('[data-act="confirm"]');
  await page.waitForFunction(() => document.querySelector("#cap").textContent.startsWith("W7"), null, { timeout: 3000 });
  check("Simulasi gagal: W5 → W7 dengan pesan iPhone (7) masih dapat membuka akun", (await hasText("iPhone (7) masih dapat membuka akun Anda")) && (await page.locator("#phone .err").count()) === 1);
  await page.uncheck("#failToggle");
  await tap('[data-act="confirm"]'); // tombol "Coba lagi"
  await page.waitForSelector("#phone .snack", { timeout: 3000 });
  check("W7 Coba lagi memproses ulang dan berakhir di W6", (await cap()) === "W6 Hasil berhasil");
  await page.click("#resetBtn");
  await page.check("#failToggle");
  await page.click('[data-jump="gagal"]');
  await tap('[data-act="cancel"]');
  check("W7 Batal kembali ke W4", (await cap()) === "W4 Rincian Perangkat");
  await page.uncheck("#failToggle");
  await page.click("#resetBtn");
  await page.click('[data-jump="dialog"]');
  await tap('[data-act="cancel"]');
  check("W5 Batal kembali ke W4", (await cap()) === "W4 Rincian Perangkat");

  // --- Cabang W8, W9, W10 ---
  await page.click("#resetBtn"); await page.click('[data-jump="perangkat"]');
  await tap('[data-go="bantuan"]');
  check("W3 → W8 lewat tautan 'Tidak mengenali perangkat?'", (await cap()) === "W8 Bantuan");
  await page.click("#phone .back");
  check("Tombol kembali W8 → W3", (await cap()) === "W3 Perangkat Login");
  await page.click('[data-jump="rincian"]');
  await tap('.link[data-go="bantuan"]');
  check("W4 → W8 lewat tautan 'Tidak mengenali perangkat ini?'", (await cap()) === "W8 Bantuan");
  await tap('.menu[data-out]');
  check("Layanan IT / Call Center menampilkan 'Di luar cakupan prototype'", await hasText("Di luar cakupan prototype"));

  await page.click('[data-jump="perangkat"]');
  await tap('.row[data-id="s21"]');
  check("W3 → W9 lewat kartu 'Perangkat ini'", (await cap()) === "W9 Rincian perangkat ini" && (await hasText("Untuk keluar dari perangkat ini, gunakan menu Keluar")));
  await tap('[data-go="keluar"]');
  check("W9 → W10 lewat tombol Buka menu Keluar", (await cap()) === "W10 Pilihan keluar");
  await tap('.dlg [data-go="perangkat"]');
  check("W10 → W3 lewat tautan 'Lihat perangkat lain yang masih masuk'", (await cap()) === "W3 Perangkat Login");

  await page.click('[data-jump="akun"]');
  await tap('.menu.danger');
  check("W2 → W10 lewat menu Keluar", (await cap()) === "W10 Pilihan keluar");
  await page.check("#scopeAll", { force: true });
  await tap('[data-sim="logout"]');
  check("W10 Keluar disimulasikan (pilihan semua perangkat)", await hasText("Simulasi: keluar dari semua perangkat"));
  await page.waitForTimeout(1900);
  await tap('.dlg .two [data-go="akun"]');
  check("W10 Batal kembali ke W2", (await cap()) === "W2 Akun Saya");

  // --- Panel samping ---
  const jumpOk = [];
  for (const code of ["home", "akun", "perangkat", "rincian", "dialog", "hasil", "gagal", "bantuan", "ini", "keluar"]) {
    await page.click("#resetBtn");
    await page.click(`[data-jump="${code}"]`);
    jumpOk.push((await page.getAttribute(`[data-jump="${code}"]`, "aria-current")) === "true");
  }
  check("Tombol Lompat ke layar membuka kesepuluh layar W1–W10", jumpOk.length === 10 && jumpOk.every(Boolean));
  await page.click("#resetBtn");
  await page.click('[data-jump="hasil"]');
  check("Lompat ke layar tidak mencentang Alur utama", (await doneSteps()) === 0);
  await page.click("#resetBtn");
  await page.check("#hotToggle");
  check("Toggle 'area yang bisa diketuk' menyalakan penanda", (await page.locator("#phone .scr.hot").count()) === 1);
  await page.uncheck("#hotToggle");
  await page.check("#annoToggle");
  check("Toggle 'nomor komponen' menyalakan nomor", (await page.locator("#phone .scr.anno").count()) === 1);
  await page.uncheck("#annoToggle");
  await page.click('[data-jump="hasil"]');
  await page.click("#resetBtn");
  check("Ulangi dari awal mengembalikan W1 dan data contoh", (await cap()) === "W1 Home" && (await doneSteps()) === 0 && (await hasText("Perangkat aktif")) === false);

  // --- Responsif ---
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(100);
  const sw = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
  check("Viewport 390 px tanpa overflow horizontal", sw[0] <= sw[1], `scrollWidth ${sw[0]} / innerWidth ${sw[1]}`);
  check("Tidak ada error JavaScript di konsol", errors.length === 0, errors.join("; "));

  // --- Tangkapan layar wireframe ---
  if (process.argv.includes("--shots")) {
    await page.setViewportSize({ width: 1280, height: 860 });
    await page.check("#annoToggle");
    const names = ["home", "akun", "perangkat", "rincian", "dialog", "hasil", "gagal", "bantuan", "ini", "keluar"];
    for (let i = 0; i < names.length; i++) {
      await page.click("#resetBtn");
      await page.click(`[data-jump="${names[i]}"]`);
      await page.waitForTimeout(250);
      await page.locator("#phone").screenshot({ path: path.join(root, "docs/wireframe", `W${i + 1}-${names[i]}.png`) });
    }
  }
  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} lulus`);

  if (process.argv.includes("--write")) {
    const tgl = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
    const md = `# Hasil pengujian prototype MyUMM — Perangkat Login

Diuji otomatis dengan Playwright (Chromium) pada ${tgl} menggunakan \`node tests/smoke.js\`. Skenario mengikuti interaksi a–n pada Bagian 6.3 dokumen Worksheet 12.

| Skenario | Hasil |
|---|---|
${results.map((r) => `| ${r.name}${r.detail && r.ok ? ` (${r.detail})` : ""} | ${r.ok ? "Pass" : "**FAIL** " + r.detail} |`).join("\n")}

**Ringkasan:** ${results.length - failed.length} dari ${results.length} skenario lulus.

Pengujian dilakukan pada prototype lokal dengan data contoh. Hasil ini hanya memeriksa interaksi di browser; prototype tidak terhubung ke MyUMM produksi sehingga tidak membuktikan integrasi, autentikasi, keamanan, atau keberhasilan transaksi pada server. Pengujian usability dengan pengguna nyata bukan bagian dari Worksheet 12.
`;
    fs.writeFileSync(path.join(root, "QA-RESULTS.md"), md);
  }
  process.exit(failed.length ? 1 : 0);
})();
