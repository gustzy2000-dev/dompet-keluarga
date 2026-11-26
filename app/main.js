// Titik masuk DompetKeluarga: router hash, state di memori, dan aksi.
// Semua perubahan hanya hidup selama halaman dibuka.

import {
  CATEGORIES,
  TRANSACTIONS,
  BILLS,
  GOALS,
  SPLIT_ACTUAL,
  totalIncome,
} from "./data.js";
import {
  renderDashboard,
  renderTransactions,
  renderBudgets,
  renderBills,
  renderGoals,
  renderCalculator,
} from "./views.js";
import { drawDonut, drawBars } from "./charts.js";

const state = {
  categories: CATEGORIES.map((c) => ({ ...c })),
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  splitActual: { ...SPLIT_ACTUAL },
  txQuery: "",
  txCat: "",
  calcIncome: totalIncome(),
};

const view = document.getElementById("view");
const nav = document.getElementById("nav");

const ROUTES = {
  "": renderDashboard,
  transaksi: (s) => renderTransactions(s, s.txQuery, s.txCat),
  anggaran: renderBudgets,
  tagihan: renderBills,
  tabungan: renderGoals,
  kalkulator: (s) => renderCalculator(s, s.calcIncome),
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return ROUTES[hash] ? hash : "";
}

function render() {
  const route = currentRoute();
  const fn = ROUTES[route];
  view.innerHTML = fn(state);
  nav.querySelectorAll("a").forEach((a) => {
    a.classList.toggle("active", (a.dataset.route || "") === route);
  });
  if (route === "") {
    const donut = document.getElementById("donut");
    const bars = document.getElementById("bars");
    if (donut) drawDonut(donut, state.categories);
    if (bars) drawBars(bars, state.categories);
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();

// ---- Aksi: klik tombol ----
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  if (btn.dataset.action === "pay-bill") {
    const idx = parseInt(btn.dataset.id, 10);
    const bill = state.bills[idx];
    if (bill && !bill.paid) {
      bill.paid = true;
      render();
    }
  }
});

// ---- Aksi: form tambah transaksi, ubah batas, tambah tabungan ----
document.addEventListener("submit", (e) => {
  const form = e.target;
  e.preventDefault();
  if (form.id === "tx-add") {
    const data = new FormData(form);
    const amount = parseInt(data.get("amount"), 10);
    const desc = String(data.get("desc") || "").trim();
    const date = String(data.get("date") || "2026-11-27");
    const category = String(data.get("category") || "lainnya");
    if (!desc || !amount || amount <= 0) return;
    state.transactions.push({ date, desc, category, amount });
    const cat = state.categories.find((c) => c.id === category);
    if (cat) cat.spent += amount;
    render();
    return;
  }
  if (form.classList.contains("limit-form")) {
    const id = form.dataset.id;
    const limit = parseInt(new FormData(form).get("limit"), 10);
    const cat = state.categories.find((c) => c.id === id);
    if (cat && !Number.isNaN(limit) && limit >= 0) {
      cat.limit = limit;
      render();
    }
    return;
  }
  if (form.classList.contains("goal-form")) {
    const idx = parseInt(form.dataset.id, 10);
    const amount = parseInt(new FormData(form).get("amount"), 10);
    const goal = state.goals[idx];
    if (goal && amount > 0) {
      goal.saved += amount;
      render();
    }
  }
});

// Merender ulang membuat kolom input kehilangan fokus, jadi setelah
// render, kembalikan fokus ke kolom yang sedang diketik dan letakkan
// kursor di akhir teks.
function rerenderKeepingFocus(id) {
  render();
  const el = document.getElementById(id);
  if (el) {
    el.focus();
    if (el.setSelectionRange) {
      const len = el.value.length;
      el.setSelectionRange(len, len);
    }
  }
}

// ---- Aksi: ketik di kolom cari, filter, dan kalkulator ----
document.addEventListener("input", (e) => {
  const el = e.target;
  if (el.id === "tx-q") {
    state.txQuery = el.value;
    rerenderKeepingFocus("tx-q");
  } else if (el.id === "tx-cat") {
    state.txCat = el.value;
    render();
  } else if (el.id === "calc-income") {
    const v = parseInt(el.value, 10);
    state.calcIncome = Number.isNaN(v) ? 0 : v;
    rerenderKeepingFocus("calc-income");
  }
});
