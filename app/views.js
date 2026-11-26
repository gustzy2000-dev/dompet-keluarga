// Semua tampilan halaman: setiap render mengembalikan string HTML
// yang dipasang main.js ke #view. Data dan aksi hidup di main.js.

import { rupiah, shortDate, totalIncome, totalSpent, unpaidBillsTotal, categoryById } from "./data.js";

export function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function usageClass(pct) {
  if (pct >= 0.9) return "hot";
  if (pct >= 0.75) return "warm";
  return "";
}

export function renderDashboard(state) {
  const income = totalIncome();
  const spent = totalSpent(state.categories);
  const rest = income - spent;
  const unpaid = unpaidBillsTotal(state.bills);
  const unpaidCount = state.bills.filter((b) => !b.paid).length;
  const recent = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 5);
  const dueSoon = state.bills
    .filter((b) => !b.paid)
    .sort((a, b) => (a.due < b.due ? -1 : 1))
    .slice(0, 4);
  const legend = state.categories
    .map(
      (c) =>
        `<li><span><i class="dot" style="background:${c.color}"></i>${esc(c.name)}</span><b>${rupiah(c.spent)}</b></li>`
    )
    .join("");
  const worst = [...state.categories]
    .map((c) => ({ ...c, pct: c.limit ? c.spent / c.limit : 0 }))
    .sort((a, b) => b.pct - a.pct)[0];
  const worstTip = worst
    ? `<div class="tip"><b>Perhatian:</b> ${esc(worst.name)} ${Math.round(worst.pct * 100)}% &mdash; paling mendekati batas. Sisakan ${rupiah(
        Math.max(0, worst.limit - worst.spent)
      )} lagi untuk bulan ini.</div>`
    : "";
  return `
<h1>Dashboard</h1>
<p class="lede">Keluarga Santoso &bull; November 2026 &bull; 4 anggota keluarga</p>
<div class="grid4">
  <div class="stat"><div class="label">Pemasukan</div><div class="value">${rupiah(income)}</div><div class="sub">3 sumber pemasukan</div></div>
  <div class="stat"><div class="label">Pengeluaran</div><div class="value">${rupiah(spent)}</div><div class="sub">26 transaksi</div></div>
  <div class="stat gold"><div class="label">Sisa</div><div class="value">${rupiah(rest)}</div><div class="sub">${Math.round((rest / income) * 100)}% dari pemasukan</div></div>
  <div class="stat"><div class="label">Tagihan belum lunas</div><div class="value">${rupiah(unpaid)}</div><div class="sub">${unpaidCount} dari 8 tagihan</div></div>
</div>
${worstTip}
<div class="grid2">
  <section class="card">
    <h2>Pengeluaran per kategori</h2>
    <canvas class="chart" id="donut" height="260"></canvas>
    <ul class="legend">${legend}</ul>
  </section>
  <section class="card">
    <h2>Anggaran vs terpakai</h2>
    <canvas class="chart" id="bars" height="260"></canvas>
    <p class="pct">Batang hijau = terpakai, batang abu-abu = batas. Merah berarti sudah 90% ke atas.</p>
  </section>
</div>
<div class="grid2">
  <section class="card">
    <h2>Transaksi terbaru</h2>
    <table>
      <thead><tr><th>Tanggal</th><th>Keterangan</th><th class="num">Jumlah</th></tr></thead>
      <tbody>
        ${recent
          .map(
            (t) =>
              `<tr><td>${shortDate(t.date)}</td><td>${esc(t.desc)}</td><td class="num">${rupiah(t.amount)}</td></tr>`
          )
          .join("")}
      </tbody>
    </table>
    <p><a href="#/transaksi">Lihat semua transaksi &rarr;</a></p>
  </section>
  <section class="card">
    <h2>Tagihan segera jatuh tempo</h2>
    ${dueSoon
      .map(
        (b) =>
          `<div class="bill"><div><div class="name">${esc(b.name)}</div><div class="meta">Jatuh tempo ${shortDate(b.due)}</div></div><b>${rupiah(b.amount)}</b></div>`
      )
      .join("")}
    <p><a href="#/tagihan">Lihat semua tagihan &rarr;</a></p>
  </section>
</div>`;
}

export function renderTransactions(state, query, filterCat) {
  const q = (query || "").toLowerCase();
  const rows = state.transactions
    .filter((t) => {
      const matchQ = !q || t.desc.toLowerCase().includes(q);
      const matchC = !filterCat || t.category === filterCat;
      return matchQ && matchC;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const total = rows.reduce((s, t) => s + t.amount, 0);
  const options = state.categories
    .map(
      (c) =>
        `<option value="${c.id}"${c.id === filterCat ? " selected" : ""}>${esc(c.name)}</option>`
    )
    .join("");
  return `
<h1>Transaksi</h1>
<p class="lede">${state.transactions.length} transaksi bulan ini &bull; total ${rupiah(totalSpent(state.categories))}</p>
<section class="card">
  <h2>Tambah transaksi</h2>
  <form id="tx-add">
    <div class="formrow">
      <div><label for="tx-date">Tanggal</label><input id="tx-date" name="date" type="date" value="2026-11-27" required></div>
      <div class="grow"><label for="tx-desc">Keterangan</label><input id="tx-desc" name="desc" type="text" placeholder="cth. Belanja mingguan pasar" required></div>
      <div><label for="tx-cat-new">Kategori</label><select id="tx-cat-new" name="category">${state.categories
        .map((c) => `<option value="${c.id}">${esc(c.name)}</option>`)
        .join("")}</select></div>
      <div><label for="tx-amount">Jumlah (Rp)</label><input id="tx-amount" name="amount" type="number" min="1000" step="1000" placeholder="100000" required></div>
      <div><button type="submit">Tambah</button></div>
    </div>
  </form>
</section>
<section class="card">
  <div class="toolbar">
    <input id="tx-q" type="search" placeholder="Cari keterangan..." value="${esc(query || "")}">
    <select id="tx-cat"><option value="">Semua kategori</option>${options}</select>
  </div>
  <p class="pct">Menampilkan <b>${rows.length}</b> transaksi &bull; total <b>${rupiah(total)}</b></p>
  <table>
    <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
    <tbody>
      ${rows
        .map(
          (t) =>
            `<tr><td>${shortDate(t.date)}</td><td>${esc(t.desc)}</td><td>${esc(
              categoryById(state.categories, t.category).name
            )}</td><td class="num">${rupiah(t.amount)}</td></tr>`
        )
        .join("") || `<tr><td colspan="4">Tidak ada transaksi yang cocok.</td></tr>`}
    </tbody>
  </table>
</section>`;
}

export function renderBudgets(state) {
  return `
<h1>Anggaran</h1>
<p class="lede">Batas bulanan per kategori. Ubah batasnya kapan saja — angkanya langsung diperbarui.</p>
<div class="grid2">
  ${state.categories
    .map((c) => {
      const pct = c.limit ? c.spent / c.limit : 0;
      return `<section class="card">
    <h2>${esc(c.name)}</h2>
    <div><b>${rupiah(c.spent)}</b> dari ${rupiah(c.limit)}</div>
    <div class="bar ${usageClass(pct)}"><i style="width:${Math.min(100, Math.round(pct * 100))}%"></i></div>
    <p class="pct">Terpakai <b>${Math.round(pct * 100)}%</b> &bull; sisa ${rupiah(Math.max(0, c.limit - c.spent))}</p>
    <form class="limit-form" data-id="${c.id}">
      <label for="limit-${c.id}">Ubah batas (Rp)</label>
      <div class="toolbar">
        <input id="limit-${c.id}" name="limit" type="number" min="0" step="10000" value="${c.limit}">
        <button type="submit" class="small">Simpan batas</button>
      </div>
    </form>
  </section>`;
    })
    .join("")}
</div>`;
}

export function renderBills(state) {
  const unpaid = unpaidBillsTotal(state.bills);
  const unpaidCount = state.bills.filter((b) => !b.paid).length;
  const sorted = state.bills
    .map((b, idx) => ({ ...b, idx }))
    .sort((a, b) => (a.due < b.due ? -1 : 1));
  return `
<h1>Tagihan</h1>
<p class="lede">Belum lunas <b>${rupiah(unpaid)}</b> dari ${unpaidCount} tagihan &bull; total 8 tagihan bulan ini.</p>
<section class="card">
  ${sorted
    .map(
      (b) =>
        `<div class="bill">
      <div>
        <div class="name">${esc(b.name)}</div>
        <div class="meta">Jatuh tempo ${shortDate(b.due)} &bull; ${rupiah(b.amount)}</div>
      </div>
      ${b.paid
        ? `<span class="badge paid">Lunas</span>`
        : `<span class="badge due">Belum lunas</span> <button class="small" data-action="pay-bill" data-id="${b.idx}">Tandai lunas</button>`}
    </div>`
    )
    .join("")}
</section>`;
}

export function renderGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
<h1>Tabungan</h1>
<p class="lede">Terkumpul <b>${rupiah(totalSaved)}</b> dari target ${rupiah(totalTarget)} di 3 tujuan.</p>
<div class="grid2">
  ${state.goals
    .map((g, i) => {
      const pct = g.target ? g.saved / g.target : 0;
      return `<section class="card">
    <h2>${esc(g.name)}</h2>
    <p class="lede">${esc(g.note || "")}</p>
    <div><b>${rupiah(g.saved)}</b> dari ${rupiah(g.target)}</div>
    <div class="bar ${usageClass(pct)}"><i style="width:${Math.min(100, Math.round(pct * 100))}%"></i></div>
    <p class="pct">Tercapai <b>${Math.round(pct * 100)}%</b> &bull; kurang ${rupiah(Math.max(0, g.target - g.saved))}</p>
    <form class="goal-form" data-id="${i}">
      <label for="goal-${i}">Tambah tabungan (Rp)</label>
      <div class="toolbar">
        <input id="goal-${i}" name="amount" type="number" min="1000" step="1000" placeholder="100000">
        <button type="submit" class="small">Tambah</button>
      </div>
    </form>
  </section>`;
    })
    .join("")}
</div>`;
}

export function calcResult(income) {
  const n = Math.max(0, Math.round(income) || 0);
  return { needs: Math.round(n * 0.5), wants: Math.round(n * 0.3), savings: Math.round(n * 0.2) };
}

export function renderCalculator(state, income) {
  const r = calcResult(income);
  const actual = state.splitActual;
  const actualTotal = actual.kebutuhan + actual.keinginan + actual.tabungan;
  return `
<h1>Kalkulator 50/30/20</h1>
<p class="lede">Aturan sederhana: 50% untuk kebutuhan, 30% untuk keinginan, 20% untuk tabungan. Masukkan pemasukan bulanan dan lihat pembagiannya.</p>
<section class="card">
  <label for="calc-income">Pemasukan bulanan (Rp)</label>
  <input id="calc-income" type="number" min="0" step="10000" value="${income}">
  <div class="calc-result">
    <div class="calc-box"><div class="big">${rupiah(r.needs)}</div><div class="cap">Kebutuhan &bull; 50%</div></div>
    <div class="calc-box"><div class="big">${rupiah(r.wants)}</div><div class="cap">Keinginan &bull; 30%</div></div>
    <div class="calc-box"><div class="big">${rupiah(r.savings)}</div><div class="cap">Tabungan &bull; 20%</div></div>
  </div>
</section>
<section class="card">
  <h2>Bandingkan dengan Keluarga Santoso</h2>
  <p>Pemasukan ${rupiah(totalIncome())} &bull; pembagian nyatanya bulan ini:</p>
  <table>
    <thead><tr><th>Pos</th><th class="num">Jumlah</th><th class="num">Persen</th></tr></thead>
    <tbody>
      <tr><td>Kebutuhan</td><td class="num">${rupiah(actual.kebutuhan)}</td><td class="num">${Math.round((actual.kebutuhan / actualTotal) * 100)}%</td></tr>
      <tr><td>Keinginan</td><td class="num">${rupiah(actual.keinginan)}</td><td class="num">${Math.round((actual.keinginan / actualTotal) * 100)}%</td></tr>
      <tr><td>Tabungan</td><td class="num">${rupiah(actual.tabungan)}</td><td class="num">${Math.round((actual.tabungan / actualTotal) * 100)}%</td></tr>
    </tbody>
  </table>
  <p class="pct">Keluarga ini menabung 50% dari pemasukan — jauh di atas aturan 20%. Kuncinya: kebutuhan ditekan ke 42% dan keinginan hanya 8%.</p>
</section>
<section class="card">
  <h2>Tips dana darurat</h2>
  <p>Siapkan dana darurat sebesar 6 kali kebutuhan bulanan. Kebutuhan keluarga ini sekitar Rp 5.224.000 per bulan, jadi target dana daruratnya sekitar <b>Rp 31.000.000</b>. Lihat perkembangannya di halaman <a href="#/tabungan">Tabungan</a>.</p>
</section>`;
}
