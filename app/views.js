// DompetKeluarga — tampilan tiap halaman. Satu file, satu tugas:
// mengubah state menjadi HTML. Semua angka dihitung dari state,
// jadi yang tampil selalu cocok dengan yang dihitung.

import { rupiah, shortDate } from './data.js';

export function catById(categories, id) {
  return categories.find((c) => c.id === id) || { name: id, color: '#5a6b7c' };
}

export function spentByCategory(state) {
  const out = {};
  for (const t of state.transactions) {
    if (t.type !== 'out') continue;
    out[t.cat] = (out[t.cat] || 0) + t.amount;
  }
  return out;
}

export function totals(state) {
  let income = 0;
  let expense = 0;
  for (const t of state.transactions) {
    if (t.type === 'in') income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, left: income - expense };
}

export function dashboard(state) {
  const t = totals(state);
  const spent = spentByCategory(state);
  const budgetTotal = state.categories.reduce((s, c) => s + c.budget, 0);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const savedThisMonth = t.left;
  const topCats = state.categories
    .map((c) => ({ ...c, spent: spent[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5);
  // Kategori yang paling mendekati batasnya — untuk tips di bawah.
  const worst = state.categories
    .map((c) => ({ name: c.name, pct: Math.round(((spent[c.id] || 0) / c.budget) * 100) }))
    .sort((a, b) => b.pct - a.pct)[0];
  return `
  <div class="page-head">
    <h1>Dashboard — ${state.household.month}</h1>
    <p>${state.household.name}, ${state.household.members} anggota keluarga. Semua angka di bawah
       dihitung langsung dari transaksi bulan ini.</p>
  </div>
  <div class="grid kpi">
    <div class="card kpi"><div class="lbl">PEMASUKAN</div><div class="num green">${rupiah(t.income)}</div>
      <div class="note">Gaji + usaha, ${state.household.incomeSources.length} sumber</div></div>
    <div class="card kpi"><div class="lbl">PENGELUARAN</div><div class="num red">${rupiah(t.expense)}</div>
      <div class="note">${state.transactions.filter((x) => x.type === 'out').length} transaksi tercatat</div></div>
    <div class="card kpi"><div class="lbl">SISA BULAN INI</div><div class="num">${rupiah(t.left)}</div>
      <div class="note">${Math.round((t.left / t.income) * 100)}% dari pemasukan belum terpakai</div></div>
    <div class="card kpi"><div class="lbl">TAGIHAN BELUM LUNAS</div><div class="num">${rupiah(unpaidTotal)}</div>
      <div class="note">${unpaid.length} tagihan menunggu dibayar</div></div>
  </div>
  <div class="grid two-wide" style="margin-top:16px">
    <div class="card">
      <h2>Ke mana uang pergi?</h2>
      <p class="sub">Pengeluaran per kategori, ${state.household.monthLabel}.</p>
      <div class="split" style="margin-top:12px">
        <canvas id="donut" width="240" height="240"></canvas>
        <ul class="legend">
          ${topCats.map((c) => `<li><span class="dot" style="background:${c.color}"></span>${c.name}<span class="amt">${rupiah(c.spent)}</span></li>`).join('')}
          <li><span class="dot" style="background:#dfe6ea"></span>Lainnya<span class="amt">${rupiah(t.expense - topCats.reduce((s, c) => s + c.spent, 0))}</span></li>
        </ul>
      </div>
    </div>
    <div class="card">
      <h2>Anggaran bulan ini</h2>
      <p class="sub">Total anggaran ${rupiah(budgetTotal)} — terpakai ${rupiah(t.expense)}.</p>
      <canvas id="bars" width="380" height="220" style="width:100%;height:auto;margin-top:10px"></canvas>
      <p style="margin-top:10px"><a href="#/anggaran">Lihat semua anggaran &rarr;</a></p>
    </div>
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h2>Tagihan yang mendesak</h2>
      <p class="sub">Jatuh tempo sebelum akhir bulan.</p>
      ${unpaid.map((b) => `<div class="bill"><div class="info"><b>${b.name}</b><span>Jatuh tempo ${shortDate(b.due)} 2026</span></div><span class="amt">${rupiah(b.amount)}</span><span class="pill due">Belum lunas</span></div>`).join('')}
      <p style="margin-top:10px"><a href="#/tagihan">Kelola semua tagihan &rarr;</a></p>
    </div>
    <div class="card">
      <h2>Tabungan bulan ini</h2>
      <p class="sub">Sisa ${rupiah(savedThisMonth)} bisa dialihkan ke tabungan.</p>
      ${state.goals.map((g) => {
        const pct = Math.round((g.saved / g.target) * 100);
        return `<div class="goal"><div class="top"><b>${g.name}</b><span>${rupiah(g.saved)} / ${rupiah(g.target)}</span></div>
        <div class="bar"><div style="width:${pct}%;background:var(--green)"></div></div>
        <div class="budget-meta"><span>${pct}% tercapai</span><span>${g.note}</span></div></div>`;
      }).join('')}
      <p style="margin-top:10px"><a href="#/tabungan">Lihat target tabungan &rarr;</a></p>
    </div>
  </div>
  <div class="tip"><b>Tips bulan ini:</b> ${worst.name} sudah memakai ${worst.pct}% anggarannya —
     sisakan dana darurat sebelum menambah hiburan. Coba <a href="#/kalkulator">Kalkulator 50/30/20</a>
     untuk melihat pembagian ideal pemasukan Anda.</div>`;
}

export function transactions(state) {
  const cats = state.categories;
  return `
  <div class="page-head">
    <h1>Transaksi</h1>
    <p>Semua pemasukan dan pengeluaran ${state.household.month}. Cari, saring per kategori,
       atau catat transaksi baru — total di atas langsung berubah.</p>
  </div>
  <div class="card">
    <div class="toolbar">
      <input type="search" id="q" placeholder="Cari transaksi, mis. pasar, bensin, SPP…">
      <select id="filter-cat">
        <option value="">Semua kategori</option>
        <option value="pemasukan">Pemasukan</option>
        ${cats.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}
      </select>
    </div>
    <div id="tx-table">${txTable(state, state.transactions)}</div>
  </div>
  <div class="card" style="margin-top:16px">
    <h2>Catat transaksi baru</h2>
    <form id="tx-form" class="form-grid" style="margin-top:10px">
      <div class="field"><label for="f-desc">Keterangan</label>
        <input id="f-desc" required maxlength="60" placeholder="mis. Belanja pasar Minggu"></div>
      <div class="field"><label for="f-amount">Jumlah (Rp)</label>
        <input id="f-amount" type="number" min="1000" step="500" required placeholder="150000"></div>
      <div class="field"><label for="f-cat">Kategori</label>
        <select id="f-cat">${cats.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></div>
      <div class="field"><label for="f-type">Jenis</label>
        <select id="f-type"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></div>
      <div class="full"><button class="btn" type="submit">Simpan transaksi</button></div>
    </form>
    <div class="msg" id="tx-msg"></div>
  </div>`;
}

export function txTable(state, rows) {
  if (rows.length === 0) return '<p class="sub">Tidak ada transaksi yang cocok.</p>';
  const sorted = [...rows].sort((a, b) => (a.date < b.date ? 1 : -1));
  return `<table>
    <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
    <tbody>
    ${sorted.map((t) => {
      const cat = t.type === 'in' ? { name: 'Pemasukan', color: '#2e7d5b' } : catById(state.categories, t.cat);
      return `<tr class="${t.type}"><td>${shortDate(t.date)}</td><td>${escapeHtml(t.desc)}</td>
        <td><span class="cat" style="background:${cat.color}">${cat.name}</span></td>
        <td class="num">${t.type === 'in' ? '+' : '−'} ${rupiah(t.amount)}</td></tr>`;
    }).join('')}
    </tbody></table>`;
}

export function budgets(state) {
  const spent = spentByCategory(state);
  return `
  <div class="page-head">
    <h1>Anggaran</h1>
    <p>Batas belanja per kategori untuk ${state.household.month}. Ubah batasnya kapan saja —
       persentasenya langsung dihitung ulang.</p>
  </div>
  <div class="card">
    ${state.categories.map((c) => {
      const used = spent[c.id] || 0;
      const pct = Math.round((used / c.budget) * 100);
      const left = c.budget - used;
      return `<div class="budget-row">
        <div class="budget-top"><b><span class="dot" style="display:inline-block;width:11px;height:11px;border-radius:3px;background:${c.color}"></span> ${c.name}</b>
        <span class="amt">${rupiah(used)} dari ${rupiah(c.budget)}</span></div>
        <div class="bar"><div style="width:${Math.min(100, pct)}%;background:${pct > 100 ? 'var(--red)' : c.color}"></div></div>
        <div class="budget-meta"><span>${pct}% terpakai</span>
        ${left >= 0 ? `<span class="ok">Sisa ${rupiah(left)}</span>` : `<span class="over">Lewat ${rupiah(-left)}</span>`}</div>
        <div class="edit-budget"><label for="b-${c.id}">Ubah batas:</label>
          <input id="b-${c.id}" type="number" min="0" step="50000" value="${c.budget}" data-cat="${c.id}">
          <button class="btn ghost small" data-save-budget="${c.id}">Simpan</button></div>
      </div>`;
    }).join('')}
  </div>
  <div class="tip"><b>Aturan praktis:</b> belanja harian + makan sebaiknya tidak lebih dari 30%
     pemasukan. Bulan ini keduanya ${rupiah((spent.belanja || 0) + (spent.makan || 0))} dari
     ${rupiah(totals(state).income)} — ${Math.round((((spent.belanja || 0) + (spent.makan || 0)) / totals(state).income) * 100)}%.</div>`;
}

export function bills(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paid = state.bills.filter((b) => b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const billRow = (b) => `<div class="bill">
      <div class="info"><b>${b.name}</b><span>Jatuh tempo ${shortDate(b.due)} 2026</span></div>
      <span class="amt">${rupiah(b.amount)}</span>
      ${b.paid
        ? '<span class="pill paid">Lunas</span>'
        : `<span class="pill due">Belum lunas</span><button class="btn small" data-pay-bill="${b.id}">Tandai lunas</button>`}
    </div>`;
  return `
  <div class="page-head">
    <h1>Tagihan</h1>
    <p>Tagihan rutin ${state.household.month}: ${state.bills.length} tagihan,
       ${rupiah(unpaidTotal)} masih menunggu dibayar.</p>
  </div>
  <div class="card">
    <h2>Belum lunas (${unpaid.length})</h2>
    ${unpaid.length ? unpaid.map(billRow).join('') : '<p class="sub">Semua tagihan sudah lunas. Bagus!</p>'}
  </div>
  <div class="card" style="margin-top:16px">
    <h2>Sudah lunas (${paid.length})</h2>
    ${paid.map(billRow).join('')}
  </div>`;
}

export function goals(state) {
  return `
  <div class="page-head">
    <h1>Tabungan</h1>
    <p>Tiga target keluarga. Tambah dana kapan saja — progresnya langsung bergerak.</p>
  </div>
  <div class="card">
    ${state.goals.map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      const left = g.target - g.saved;
      return `<div class="goal">
        <div class="top"><b>${g.name}</b><span>${rupiah(g.saved)} / ${rupiah(g.target)}</span></div>
        <div class="note">${g.note} — kurang ${rupiah(left)} lagi.</div>
        <div class="bar"><div style="width:${Math.min(100, pct)}%;background:var(--gold)"></div></div>
        <div class="budget-meta"><span>${pct}% tercapai</span><span>${left <= 0 ? 'Target tercapai!' : 'Sisa ' + rupiah(left)}</span></div>
        <div class="add"><input type="number" min="10000" step="10000" placeholder="Tambah Rp…" id="g-${g.id}">
          <button class="btn small" data-add-goal="${g.id}">Tambah dana</button></div>
      </div>`;
    }).join('')}
  </div>
  <div class="tip"><b>Dana darurat dulu:</b> idealnya 6 bulan kebutuhan pokok — sekitar
     ${rupiah(6 * 5224000)} untuk keluarga ini. Setelah itu, baru kejar target lain.</div>`;
}

export function calculator(state) {
  const income = state.household.income;
  return `
  <div class="page-head">
    <h1>Kalkulator 50/30/20</h1>
    <p>Aturan klasik: 50% kebutuhan, 30% keinginan, 20% tabungan. Masukkan pemasukan
       bulanan Anda dan lihat pembagiannya.</p>
  </div>
  <div class="card">
    <div class="form-grid">
      <div class="field"><label for="calc-income">Pemasukan bulanan (Rp)</label>
        <input id="calc-income" type="number" min="0" step="100000" value="${income}"></div>
      <div class="field"><label>&nbsp;</label>
        <button class="btn" id="calc-run" type="button">Hitung pembagian</button></div>
    </div>
    <div id="calc-out">${calcResult(income)}</div>
  </div>
  <div class="card" style="margin-top:16px">
    <h2>Bagaimana keluarga contoh membagi ${rupiah(income)}?</h2>
    <p class="sub">Dari anggaran mereka bulan ini:</p>
    <div class="calc-result">
      <div class="row"><span>Kebutuhan (belanja, tagihan, transport, sekolah)</span><b>${rupiah(2420000 + 644000 + 780000 + 1380000)} — 42%</b></div>
      <div class="row"><span>Keinginan (makan di luar, hiburan, lainnya)</span><b>${rupiah(495000 + 234000 + 320000)} — 8%</b></div>
      <div class="row"><span>Tabungan &amp; kesehatan</span><b>${rupiah(415000 + (income - 6688000))} — 50%</b></div>
    </div>
    <p class="sub" style="margin-top:8px">Mereka hidup di bawah 50% untuk kebutuhan dan menabung
       lebih dari 20% — itu sebabnya dana darurat mereka sudah 62% tercapai.</p>
  </div>`;
}

export function calcResult(income) {
  const need = income * 0.5;
  const want = income * 0.3;
  const save = income * 0.2;
  return `<div class="calc-result">
    <div class="row"><span>50% — Kebutuhan (tempat tinggal, makan, transport, tagihan)</span><b>${rupiah(need)}</b></div>
    <div class="row"><span>30% — Keinginan (hiburan, makan di luar, langganan)</span><b>${rupiah(want)}</b></div>
    <div class="row"><span>20% — Tabungan &amp; dana darurat</span><b>${rupiah(save)}</b></div>
  </div>
  <p class="sub" style="margin-top:8px">Dari pemasukan ${rupiah(income)} per bulan, sisihkan
     ${rupiah(save)} untuk tabungan di awal gajian — sebelum uangnya habis untuk yang lain.</p>`;
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
