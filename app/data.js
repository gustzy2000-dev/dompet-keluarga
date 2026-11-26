// Data contoh DompetKeluarga: Keluarga Santoso, November 2026.
// Semua angka berasal dari satu data set ini, jadi totalnya konsisten:
// pemasukan 12.500.000, pengeluaran 6.688.000, sisa 5.812.000,
// tagihan belum lunas 1.135.000.

export const HOUSEHOLD = {
  name: "Keluarga Santoso",
  members: 4,
  month: "November 2026",
};

export const INCOME_SOURCES = [
  { label: "Gaji bulanan", amount: 9000000 },
  { label: "Usaha sampingan", amount: 2500000 },
  { label: "Lain-lain", amount: 1000000 },
];

export const CATEGORIES = [
  { id: "belanja", name: "Belanja", spent: 2420000, limit: 3000000, color: "#2e7d5b" },
  { id: "sekolah", name: "Sekolah Anak", spent: 1380000, limit: 1500000, color: "#2a9d8f" },
  { id: "transport", name: "Transport", spent: 780000, limit: 1200000, color: "#457b9d" },
  { id: "tagihan", name: "Tagihan", spent: 644000, limit: 1100000, color: "#d4a017" },
  { id: "makan", name: "Makan", spent: 495000, limit: 900000, color: "#e76f51" },
  { id: "kesehatan", name: "Kesehatan", spent: 415000, limit: 500000, color: "#c0392b" },
  { id: "hiburan", name: "Hiburan", spent: 234000, limit: 600000, color: "#7d5ba6" },
  { id: "lainnya", name: "Lainnya", spent: 320000, limit: 400000, color: "#6c757d" },
];

// 26 transaksi; tiap kategori jumlahnya sama dengan "spent" di atas.
export const TRANSACTIONS = [
  { date: "2026-11-02", desc: "Belanja mingguan pasar", category: "belanja", amount: 650000 },
  { date: "2026-11-03", desc: "SPP sekolah anak", category: "sekolah", amount: 750000 },
  { date: "2026-11-04", desc: "Bensin motor", category: "transport", amount: 300000 },
  { date: "2026-11-05", desc: "Listrik PLN", category: "tagihan", amount: 320000 },
  { date: "2026-11-06", desc: "Makan siang keluarga", category: "makan", amount: 150000 },
  { date: "2026-11-07", desc: "Obat dan vitamin", category: "kesehatan", amount: 250000 },
  { date: "2026-11-08", desc: "Langganan streaming", category: "hiburan", amount: 150000 },
  { date: "2026-11-09", desc: "Belanja bulanan supermarket", category: "belanja", amount: 520000 },
  { date: "2026-11-10", desc: "Potong rambut", category: "lainnya", amount: 150000 },
  { date: "2026-11-11", desc: "Buku dan alat tulis", category: "sekolah", amount: 430000 },
  { date: "2026-11-12", desc: "Bensin motor", category: "transport", amount: 200000 },
  { date: "2026-11-13", desc: "Sarapan dan bekal", category: "makan", amount: 135000 },
  { date: "2026-11-14", desc: "Internet rumah", category: "tagihan", amount: 180000 },
  { date: "2026-11-16", desc: "Belanja mingguan pasar", category: "belanja", amount: 480000 },
  { date: "2026-11-17", desc: "Perawatan rumah", category: "lainnya", amount: 100000 },
  { date: "2026-11-19", desc: "Les matematika", category: "sekolah", amount: 200000 },
  { date: "2026-11-20", desc: "Tol dan parkir", category: "transport", amount: 150000 },
  { date: "2026-11-20", desc: "Makan malam di luar", category: "makan", amount: 120000 },
  { date: "2026-11-21", desc: "Air PDAM", category: "tagihan", amount: 144000 },
  { date: "2026-11-22", desc: "Periksa ke dokter", category: "kesehatan", amount: 165000 },
  { date: "2026-11-23", desc: "Belanja bulanan supermarket", category: "belanja", amount: 410000 },
  { date: "2026-11-24", desc: "Nonton bioskop", category: "hiburan", amount: 84000 },
  { date: "2026-11-25", desc: "Jajan anak sekolah", category: "makan", amount: 90000 },
  { date: "2026-11-26", desc: "Ojek online", category: "transport", amount: 130000 },
  { date: "2026-11-26", desc: "Hadiah ulang tahun", category: "lainnya", amount: 70000 },
  { date: "2026-11-27", desc: "Beras dan minyak goreng", category: "belanja", amount: 360000 },
];

// 8 tagihan; yang belum lunas berjumlah 1.135.000.
export const BILLS = [
  { name: "Cicilan motor", amount: 850000, due: "2026-11-05", paid: true },
  { name: "Asuransi kesehatan", amount: 350000, due: "2026-11-08", paid: true },
  { name: "Listrik PLN", amount: 420000, due: "2026-11-10", paid: false },
  { name: "Air PDAM", amount: 180000, due: "2026-11-12", paid: false },
  { name: "Internet rumah", amount: 299000, due: "2026-11-15", paid: false },
  { name: "Pulsa dan data", amount: 120000, due: "2026-11-18", paid: false },
  { name: "Iuran RT", amount: 50000, due: "2026-11-20", paid: false },
  { name: "TV kabel", amount: 66000, due: "2026-11-22", paid: false },
];

// 3 target tabungan. Dana darurat = 6 x kebutuhan bulanan (sekitar 5.224.000).
export const GOALS = [
  { name: "Dana Darurat", target: 31000000, saved: 12400000, note: "6 x kebutuhan bulanan" },
  { name: "Liburan Keluarga", target: 8000000, saved: 3200000, note: "Liburan akhir tahun" },
  { name: "Pendidikan Anak", target: 25000000, saved: 9750000, note: "Biaya masuk sekolah lanjutan" },
];

// Pembagian nyata keluarga ini: kebutuhan 42%, keinginan 8%, tabungan 50%.
export const SPLIT_ACTUAL = { kebutuhan: 5250000, keinginan: 1000000, tabungan: 6250000 };

export function rupiah(n) {
  return "Rp " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function shortDate(iso) {
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const parts = iso.split("-");
  return parseInt(parts[2], 10) + " " + months[parseInt(parts[1], 10) - 1] + " " + parts[0];
}

export function totalIncome() {
  return INCOME_SOURCES.reduce((sum, s) => sum + s.amount, 0);
}

export function totalSpent(categories) {
  return categories.reduce((sum, c) => sum + c.spent, 0);
}

export function unpaidBillsTotal(bills) {
  return bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
}

export function categoryById(categories, id) {
  return categories.find((c) => c.id === id) || { name: id, color: "#6c757d" };
}
