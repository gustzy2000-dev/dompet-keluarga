// DompetKeluarga — pengatur: rute, state, dan aksi.
// Satu file, satu tugas: menghubungkan tampilan, data, dan grafik.

import { HOUSEHOLD, CATEGORIES, TRANSACTIONS, BILLS, GOALS, rupiah } from './data.js';
import { dashboard, transactions, budgets, bills, goals, calculator, txTable, calcResult, spentByCategory, totals } from './views.js';
import { drawDonut, drawBars } from './charts.js';

const state = {
  household: HOUSEHOLD,
  categories: CATEGORIES.map((c) => ({ ...c })),
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  nextTxId: 100,
};

const routes = {
  '': dashboard,
  transaksi: transactions,
  anggaran: budgets,
  tagihan: bills,
  tabungan: goals,
  kalkulator: calculator,
};

const view = document.getElementById('view');
const nav = document.getElementById('nav');

function route() {
  return (location.hash || '#/').replace(/^#\/?/, '').split('/')[0];
}

function render() {
  const r = route();
  const fn = routes[r] || dashboard;
  view.innerHTML = fn(state);
  for (const a of nav.querySelectorAll('a')) {
    a.classList.toggle('active', a.dataset.route === r);
  }
  afterRender(r);
}

function afterRender(r) {
  if (r === '' || r === undefined) {
    const spent = spentByCategory(state);
    const donut = document.getElementById('donut');
    if (donut) {
      drawDonut(donut, state.categories.map((c) => ({ value: spent[c.id] || 0, color: c.color })));
    }
    const bars = document.getElementById('bars');
    if (bars) {
      const top = state.categories
        .map((c) => ({ label: c.name, value: spent[c.id] || 0, max: c.budget, color: c.color }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);
      drawBars(bars, top);
    }
  }
  if (r === 'transaksi') wireTransactions();
  if (r === 'anggaran') wireBudgets();
  if (r === 'tagihan') wireBills();
  if (r === 'tabungan') wireGoals();
  if (r === 'kalkulator') wireCalculator();
}

function wireTransactions() {
  const q = document.getElementById('q');
  const sel = document.getElementById('filter-cat');
  const table = document.getElementById('tx-table');
  const apply = () => {
    const needle = (q.value || '').toLowerCase();
    const cat = sel.value;
    const rows = state.transactions.filter((t) => {
      if (cat && t.cat !== cat && !(cat === 'pemasukan' && t.type === 'in')) return false;
      if (cat === 'pemasukan' && t.type !== 'in') return false;
      if (needle && !t.desc.toLowerCase().includes(needle)) return false;
      return true;
    });
    table.innerHTML = txTable(state, rows);
  };
  q.addEventListener('input', apply);
  sel.addEventListener('change', apply);

  const form = document.getElementById('tx-form');
  const msg = document.getElementById('tx-msg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = document.getElementById('f-desc').value.trim();
    const amount = Number(document.getElementById('f-amount').value);
    const cat = document.getElementById('f-cat').value;
    const type = document.getElementById('f-type').value;
    if (!desc || !amount || amount < 1000) {
      msg.textContent = 'Isi keterangan dan jumlah minimal Rp 1.000.';
      return;
    }
    state.transactions.push({
      id: state.nextTxId++, date: '2026-11-26', desc, cat: type === 'in' ? 'pemasukan' : cat, amount, type,
    });
    const t = totals(state);
    msg.textContent = `Tersimpan: ${desc} ${rupiah(amount)}. Sisa bulan ini sekarang ${rupiah(t.left)}.`;
    form.reset();
    apply();
  });
}

function wireBudgets() {
  for (const btn of view.querySelectorAll('[data-save-budget]')) {
    btn.addEventListener('click', () => {
      const catId = btn.dataset.saveBudget;
      const input = document.getElementById('b-' + catId);
      const value = Number(input.value);
      if (!value || value < 0) return;
      const cat = state.categories.find((c) => c.id === catId);
      cat.budget = value;
      render();
      const note = document.createElement('p');
      note.className = 'msg';
      note.textContent = `Batas ${cat.name} diubah menjadi ${rupiah(value)}.`;
      view.querySelector('.card').prepend(note);
    });
  }
}

function wireBills() {
  for (const btn of view.querySelectorAll('[data-pay-bill]')) {
    btn.addEventListener('click', () => {
      const bill = state.bills.find((b) => b.id === Number(btn.dataset.payBill));
      bill.paid = true;
      render();
    });
  }
}

function wireGoals() {
  for (const btn of view.querySelectorAll('[data-add-goal]')) {
    btn.addEventListener('click', () => {
      const goal = state.goals.find((g) => g.id === Number(btn.dataset.addGoal));
      const input = document.getElementById('g-' + goal.id);
      const amount = Number(input.value);
      if (!amount || amount < 10000) {
        input.focus();
        return;
      }
      goal.saved += amount;
      render();
    });
  }
}

function wireCalculator() {
  const run = () => {
    const income = Number(document.getElementById('calc-income').value) || 0;
    document.getElementById('calc-out').innerHTML = calcResult(income);
  };
  document.getElementById('calc-run').addEventListener('click', run);
  document.getElementById('calc-income').addEventListener('input', run);
}

window.addEventListener('hashchange', render);
render();
