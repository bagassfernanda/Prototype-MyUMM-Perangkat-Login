/* Prototype MyUMM — Perangkat Login (Worksheet 12, Rekayasa Interaksi)
   Satu file, tanpa dependency. Data perangkat hanya contoh dan tidak dikirim ke mana pun. */

const START = () => ({
  screen: "home", dev: null, dlg: "idle", snack: false, toast: "", scope: "this", helpFrom: "perangkat",
  active: [
    { id: "s21", name: "Galaxy S21 FE", type: "Android", first: "27 Agu 2026, 16.18", last: "Aktif sekarang", current: true },
    { id: "ip7", name: "iPhone (7)", type: "iOS (iPhone)", first: "20 Sep 2026, 08.15", last: "23 Sep 2026, 11.49" }
  ],
  history: [
    { id: "ipa", name: "iPhone", type: "iOS (iPhone)", first: "13 Jul 2026, 15.52", ended: "13 Jul 2026, 18.05" },
    { id: "ipb", name: "iPhone", type: "iOS (iPhone)", first: "8 Mei 2025, 09.34", ended: "8 Mei 2025, 12.10" }
  ],
  reached: new Set(["home"])
});
let S = START();
const hot = { on: false }, fail = { on: false }, anno = { on: false };

// Kode layar W1–W10 mengikuti Bagian 4 dokumen Worksheet 12; perubahan v2 dari Worksheet 14.
const SCREENS = [
  ["home", "W1 Home"], ["akun", "W2 Akun Saya"], ["perangkat", "W3 Perangkat Login"], ["rincian", "W4 Rincian Perangkat"],
  ["dialog", "W5 Konfirmasi"], ["hasil", "W6 Hasil berhasil"], ["gagal", "W7 Proses gagal"], ["bantuan", "W8 Bantuan"],
  ["ini", "W9 Rincian perangkat ini"], ["keluar", "W10 Pilihan keluar"]
];
// Alur utama = langkah 1–10 pada User Flow Worksheet 10, diringkas menjadi lima penanda.
const STEPS = [
  ["akun", "Buka Akun Saya dari navigasi bawah"], ["perangkat", "Pilih menu Perangkat Login"],
  ["rincian", "Buka rincian iPhone (7)"], ["dialog", "Ketuk Keluarkan akun dan konfirmasi"], ["hasil", "Lihat iPhone (7) pindah ke Riwayat login"]
];
const $ = (s) => document.querySelector(s);
const find = (id) => S.active.find(d => d.id === id) || S.history.find(d => d.id === id);

/* ---------- komponen kecil ---------- */
const sbar = () => `<div class="sbar"><span>09.41</span><i></i></div>`;
const hdr = (title, back, n) => `<div class="hdr">${back ? `<button class="back" type="button" data-go="${back}" aria-label="Kembali" ${n ? `data-n="${n}"` : ""}>‹</button>` : ""}<h3>${title}</h3></div>`;
const nav = (on, n) => `<div class="nav" ${n ? `data-n="${n}"` : ""}>${["Home", "Pengumuman", "•", "Informasi", "Akun Saya"].map((l, i) => {
  const key = ["home", null, null, null, "akun"][i];
  return `<button type="button" class="${l === on ? "on" : ""}" ${key ? `data-go="${key}"` : `data-out="1"`}>${l}</button>`; }).join("")}</div>`;
const pillFor = (d) => d.ended ? `<span class="pill mut">Sudah keluar</span>` : d.current ? `<span class="pill blu">Perangkat ini</span>` : `<span class="pill ok">Aktif</span>`;
const devRow = (d, n, opts = {}) => `<button class="row ${opts.hl ? "hl" : ""}" type="button" data-go="${d.current ? "ini" : "rincian"}" data-id="${d.id}" ${n ? `data-n="${n}"` : ""}>
  <span class="ic"></span><span class="tx"><b>${d.name}</b><small>${d.type.split(" ")[0]} · ${d.ended ? (d.just ? "keluar baru saja" : "keluar " + d.ended.split(",")[0]) : (d.current ? "aktif sekarang" : "terakhir aktif " + d.last)}</small>
  ${pillFor(d)}</span>
  <span class="chev">›</span></button>`;

/* ---------- layar ---------- */
function vHome() { // W1
  return `${sbar()}<div class="body" style="padding-top:8px">
    <div class="card" data-n="1" style="display:grid;gap:10px"><div style="display:flex;gap:12px;align-items:center"><div style="width:46px;height:46px;border-radius:50%;background:var(--wf-fill)"></div>
      <div style="flex:1;display:grid;gap:6px"><div class="ph" style="width:70%"></div><div class="ph" style="width:45%"></div></div></div>
      <div class="ph" style="width:90%"></div><div class="ph" style="width:60%"></div></div>
    <div class="card grid4" data-n="2">${["Keuangan", "Jadwal Kuliah", "KHS", "Transkrip", "Dosen Wali", "Tugas Akhir", "Training Maba", "Lainnya"].map(l => `<button type="button" class="qm" data-out="1"><span></span>${l}</button>`).join("")}</div>
    <div class="card" data-n="3" style="display:grid;gap:8px"><b>Jadwal Kuliah Terdekat</b><div class="ph" style="width:55%"></div><div class="ph" style="width:80%"></div></div>
  </div>${nav("Home", 4)}`;
}
function vAkun() { // W2
  const n = S.active.length;
  return `${sbar()}${hdr("Akun Saya")}<div class="body">
    <div class="card" data-n="1" style="display:flex;gap:12px;align-items:center"><div style="width:52px;height:52px;border-radius:50%;background:var(--wf-fill)"></div>
      <div style="flex:1;display:grid;gap:6px"><div class="ph" style="width:75%"></div><div class="ph" style="width:50%"></div></div></div>
    <button class="menu dim" type="button" data-out="1"><span><b style="font-weight:500">Menu akun lainnya</b></span><span class="chev">›</span></button>
    <button class="menu" type="button" data-go="perangkat" data-n="2"><span><b>Perangkat Login</b><span class="pill ok" style="margin-top:6px">${n} perangkat aktif</span></span><span class="chev">›</span></button>
    <button class="menu" type="button" data-go="bantuan" data-n="5"><span><b>Bantuan Keamanan Akun</b><small>Arti status perangkat dan cara mengeluarkan akun</small></span><span class="chev">›</span></button>
    <button class="menu danger" type="button" data-go="keluar" data-n="3"><span><b>Keluar</b></span><span class="chev">›</span></button>
  </div>${nav("Akun Saya", 4)}`;
}
function vPerangkat(mode) { // W3 (dan W6 bila mode === "hasil")
  const H = mode === "hasil";
  return `${sbar()}${hdr("Perangkat Login", "akun", H ? 0 : 1)}<div class="body">
    <div class="info" ${H ? "" : 'data-n="2"'}>ⓘ Perangkat aktif masih dapat membuka akun Anda. Keluarkan perangkat yang tidak Anda kenali.</div>
    <div class="sec" data-n="${H ? 1 : 3}">Perangkat aktif (${S.active.length})</div>
    ${S.active.map((d) => devRow(d, H ? null : (d.current ? 4 : 5))).join("")}
    <div class="sec" ${H ? "" : 'data-n="6"'}>Riwayat login</div>
    ${S.history.map((d) => devRow(d, H && d.just ? 2 : null, { hl: d.just && H })).join("")}
    <button class="b help-btn" type="button" data-go="bantuan" ${H ? "" : 'data-n="7"'} style="margin-top:4px">Tidak mengenali perangkat? Lihat bantuan</button>
  </div>${S.snack ? `<div class="snack" data-n="3" role="status">✓ iPhone (7) sudah dikeluarkan dari akun Anda</div>` : ""}`;
}
function devDetail(d, extra) {
  const ended = !!d.ended;
  return `<div class="dev" data-n="2"><div class="big"></div><h4>${d.name}</h4>${pillFor(d)}</div>
    <div class="kv" data-n="3"><div><span>Jenis</span><b>${d.type}</b></div><div><span>Pertama masuk</span><b>${d.first}</b></div>
    <div><span>${ended ? "Keluar pada" : "Terakhir aktif"}</span><b>${ended ? (d.just ? "Baru saja" : d.ended) : d.last}</b></div></div>${extra}`;
}
function vRincian() { // W4 (untuk entri riwayat: tanpa tombol keluarkan)
  const d = find(S.dev || "ip7");
  const act = d.ended ? `<p class="help" style="margin-top:0">Perangkat ini sudah tidak dapat membuka akun Anda.</p>` :
    `<button class="b danger" type="button" data-go="dialog" data-n="4">Keluarkan akun dari perangkat ini</button>
     <p class="help" data-n="5">Perangkat ini harus login ulang untuk membuka akun Anda.</p>
     <button class="link" type="button" data-go="bantuan" data-n="6">Tidak mengenali perangkat ini? ›</button>`;
  return `${sbar()}${hdr("Rincian Perangkat", "perangkat", 1)}<div class="body">${devDetail(d, act)}</div>`;
}
function vIni() { // W9
  const d = S.active.find(x => x.current);
  return `${sbar()}${hdr("Rincian Perangkat", "perangkat")}<div class="body">
    <div class="dev"><div class="big"></div><h4>${d.name}</h4><span class="pill blu" data-n="1">Perangkat ini</span></div>
    <div class="kv"><div><span>Jenis</span><b>${d.type}</b></div><div><span>Pertama masuk</span><b>${d.first}</b></div><div><span>Terakhir aktif</span><b>${d.last}</b></div></div>
    <div class="info" data-n="2">Ini perangkat yang sedang Anda pakai. Untuk keluar dari perangkat ini, gunakan menu Keluar di Akun Saya.</div>
    <button class="b info" type="button" data-go="keluar" data-n="3">Buka menu Keluar</button></div>`;
}
function vDialog() { // W5 (dan W7 bila S.dlg === "error")
  const d = find("ip7");
  const err = S.dlg === "error";
  const loading = S.dlg === "loading";
  return `<div class="noanno" style="display:contents">${vRincian()}</div><div class="ovl"><div class="dlg" role="dialog" aria-modal="true" aria-label="${err ? "Proses gagal" : "Konfirmasi keluarkan akun"}">
    ${err ? `<h4 class="err-title" data-n="4">✕ Akun belum dikeluarkan</h4>
    <p class="meta">${d.name} · status <span class="pill ok">Masih aktif</span></p>`
          : `<h4 data-n="1">Keluarkan akun dari ${d.name}?</h4>
    <p class="meta" data-n="2">${d.type} · terakhir aktif ${d.last}</p>`}
    ${err ? `<div class="err" data-n="1" role="alert">Proses gagal karena koneksi terputus. ${d.name} masih dapat membuka akun Anda. Periksa koneksi internet, lalu ketuk <b>Coba lagi</b>.</div>`
          : `<p data-n="3">Akun Anda akan keluar dari perangkat ini. Pemilik perangkat harus login ulang untuk membukanya.</p>`}
    <div class="two"><button class="b" type="button" data-act="cancel" data-n="${err ? 3 : 4}" ${loading ? "disabled" : ""}>Batal</button>
      <button class="b danger fill" type="button" data-act="confirm" data-n="${err ? 2 : 5}" ${loading ? "disabled" : ""}>${loading ? "Memproses…" : err ? "Coba lagi" : "Keluarkan"}</button></div>
  </div></div>`;
}
function vBantuan() { // W8
  return `${sbar()}${hdr("Bantuan Keamanan Akun", S.helpFrom)}<div class="body">
    <div class="card def" data-n="1"><b>Arti status perangkat</b>
      <div><span class="pill ok">Aktif</span><span>Perangkat masih dapat membuka akun Anda tanpa login ulang.</span></div>
      <div><span class="pill blu">Perangkat ini</span><span>HP yang sedang Anda pakai sekarang.</span></div>
      <div><span class="pill mut">Sudah keluar</span><span>Perangkat harus login ulang untuk membuka akun Anda.</span></div></div>
    <div class="card" data-n="2" style="display:grid;gap:8px"><b>Jika ada perangkat yang tidak Anda kenali</b>
      <ol class="steps-list"><li>Buka rinciannya di halaman Perangkat Login.</li><li>Ketuk <b>Keluarkan akun dari perangkat ini</b>.</li><li>Jika masih ragu, hubungi layanan bantuan di bawah.</li></ol></div>
    <button class="menu" type="button" data-out="1" data-n="3"><span><b>Layanan IT</b><small>Menu Lainnya di Home</small></span><span class="chev">›</span></button>
    <button class="menu" type="button" data-out="1" data-n="4"><span><b>Call Center UMM</b><small>Kanal bantuan kampus</small></span><span class="chev">›</span></button>
  </div>`;
}
function vKeluar() { // W10
  const others = S.active.filter(d => !d.current).length;
  return `<div class="noanno" style="display:contents">${vAkun()}</div><div class="ovl"><div class="dlg" role="dialog" aria-modal="true" aria-label="Pilihan keluar">
    <h4>Keluar dari akun?</h4>
    <div data-n="1" style="display:grid;gap:8px">
      <label class="radio" for="scopeThis"><input type="radio" name="scope" id="scopeThis" value="this" ${S.scope === "this" ? "checked" : ""}><span><b>Hanya perangkat ini</b><small>HP yang sedang Anda pegang. ${others} perangkat lain tetap masuk.</small></span></label>
      <label class="radio" for="scopeAll"><input type="radio" name="scope" id="scopeAll" value="all" ${S.scope === "all" ? "checked" : ""}><span><b>Semua perangkat</b><small>HP ini dan ${others} perangkat lain harus login ulang.</small></span></label></div>
    <button class="link" type="button" data-go="perangkat" data-n="2">Lihat perangkat lain yang masih masuk ›</button>
    <div class="two" data-n="3"><button class="b" type="button" data-go="akun">Batal</button><button class="b danger fill" type="button" data-sim="logout" id="logoutBtn">${S.scope === "all" ? "Keluar dari semua perangkat" : "Keluar dari perangkat ini"}</button></div>
  </div></div>`;
}

const VIEWS = { home: vHome, akun: vAkun, perangkat: () => vPerangkat(), hasil: () => vPerangkat("hasil"), rincian: vRincian, ini: vIni, dialog: vDialog, gagal: vDialog, bantuan: vBantuan, keluar: vKeluar };

/* ---------- render & navigasi ---------- */
function render() {
  $("#phone").innerHTML = `<div class="scr ${hot.on ? "hot" : ""} ${anno.on ? "anno" : ""}">${VIEWS[S.screen]()}${S.toast ? `<div class="toast" role="status">${S.toast}</div>` : ""}</div>`;
  const label = SCREENS.find(s => s[0] === S.screen);
  $("#cap").textContent = label ? label[1] : "";
  $("#steps").innerHTML = STEPS.map(([k, t], i) => `<li class="${S.reached.has(k) ? "done" : ""}"><span class="dot">${S.reached.has(k) ? "✓" : i + 1}</span><span>${t}</span></li>`).join("");
  $("#jump").innerHTML = SCREENS.map(([k, t]) => `<button type="button" data-jump="${k}" aria-current="${S.screen === k}">${t}</button>`).join("");
}
function go(screen, id, silent) {
  S.toast = "";
  if (screen !== "hasil") S.snack = false;
  if (screen === "rincian") S.dev = id || "ip7";
  if (screen === "dialog") S.dlg = "idle";
  if (screen === "bantuan" && ["akun", "perangkat", "rincian"].includes(S.screen)) S.helpFrom = S.screen;
  S.screen = screen;
  // Penanda alur utama hanya bertambah lewat ketukan, bukan lewat "Lompat ke layar".
  // Membuka rincian entri riwayat (bukan iPhone (7)) tidak dihitung sebagai langkah alur.
  if (!silent && !(screen === "rincian" && S.dev !== "ip7")) S.reached.add(screen);
  render();
}
function toast(msg) { S.toast = msg; render(); setTimeout(() => { if (S.toast === msg) { S.toast = ""; render(); } }, 1800); }

function endIphone7() {
  const i = S.active.findIndex(d => d.id === "ip7");
  if (i < 0) return;
  const d = S.active.splice(i, 1)[0];
  d.ended = "baru saja"; d.just = true; S.history.unshift(d);
}
function confirmRemove() { // W5 → proses → W6, atau W7 bila "Simulasikan proses gagal" aktif
  S.dlg = "loading"; S.screen = "dialog"; render();
  setTimeout(() => {
    if (fail.on) { S.dlg = "error"; S.screen = "gagal"; render(); return; }
    endIphone7();
    S.dlg = "idle"; S.snack = true; S.screen = "hasil"; S.reached.add("hasil"); render();
  }, 900);
}
function jump(k) { // "Lompat ke layar": menyiapkan keadaan data yang sesuai untuk layar tujuan
  if (["rincian", "dialog", "gagal"].includes(k) && find("ip7").ended) S = START();
  if (k === "hasil") {
    endIphone7(); S.snack = true; S.screen = "hasil"; S.toast = ""; render(); return;
  }
  if (k === "gagal") { S.dev = "ip7"; S.dlg = "error"; S.screen = "gagal"; S.snack = false; S.toast = ""; render(); return; }
  go(k, "ip7", true);
}

/* ---------- event ---------- */
document.addEventListener("click", (e) => {
  const j = e.target.closest("[data-jump]"); if (j) { jump(j.dataset.jump); return; }
  if (!$("#phone").contains(e.target)) return;
  const a = e.target.closest("[data-act]");
  if (a) { if (a.dataset.act === "cancel") { S.dlg = "idle"; go("rincian", "ip7"); } else confirmRemove(); return; }
  const g = e.target.closest("[data-go]"); if (g) { go(g.dataset.go, g.dataset.id); return; }
  if (e.target.closest("[data-sim]")) { toast(S.scope === "all" ? "Simulasi: keluar dari semua perangkat" : "Simulasi: keluar dari perangkat ini"); return; }
  if (e.target.closest("[data-out]")) toast("Di luar cakupan prototype");
});
document.addEventListener("change", (e) => {
  if (e.target.id === "hotToggle") { hot.on = e.target.checked; render(); }
  if (e.target.id === "annoToggle") { anno.on = e.target.checked; render(); }
  if (e.target.id === "failToggle") { fail.on = e.target.checked; }
  if (e.target.name === "scope") { S.scope = e.target.value; const b = document.getElementById("logoutBtn"); if (b) b.textContent = S.scope === "all" ? "Keluar dari semua perangkat" : "Keluar dari perangkat ini"; }
});
$("#resetBtn").addEventListener("click", () => { S = START(); render(); });
render();
