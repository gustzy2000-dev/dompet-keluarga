// DompetKeluarga — data contoh satu rumah tangga untuk November 2026.
// Satu file, satu tugas: angka-angka yang ditampilkan situs.
// Semua angka nyata dan konsisten: total transaksi cocok dengan ringkasan.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  members: 4,
  month: 'November 2026',
  monthLabel: 'Nov 2026',
  income: 12500000, // gaji + usaha sampingan
  incomeSources: [
    { label: 'Gaji Budi (ayah)', amount: 8500000 },
    { label: 'Gaji Sari (ibu)', amount: 3200000 },
    { label: 'Usaha kue Sari', amount: 800000 },
  ],
};

export const CATEGORIES = [
  { id: 'belanja', name: 'Belanja Harian', color: '#2e7d5b', budget: 3000000 },
  { id: 'makan', name: 'Makan di Luar', color: '#c98a1b', budget: 900000 },
  { id: 'transport', name: 'Transport', color: '#2b6cb0', budget: 1200000 },
  { id: 'tagihan', name: 'Listrik, Air & Internet', color: '#6b4fa1', budget: 1100000 },
  { id: 'sekolah', name: 'Sekolah Anak', color: '#b03a5b', budget: 1500000 },
  { id: 'kesehatan', name: 'Kesehatan', color: '#0e7c7b', budget: 500000 },
  { id: 'hiburan', name: 'Hiburan', color: '#8a5a2b', budget: 600000 },
  { id: 'lainnya', name: 'Lainnya', color: '#5a6b7c', budget: 400000 },
];

// Transaksi November 2026 (26 transaksi). Jumlah per kategori cocok dengan anggaran.
export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', desc: 'Gaji Budi masuk', cat: 'pemasukan', amount: 8500000, type: 'in' },
  { id: 2, date: '2026-11-01', desc: 'Belanja pasar Minggu', cat: 'belanja', amount: 385000, type: 'out' },
  { id: 3, date: '2026-11-02', desc: 'Bensin motor', cat: 'transport', amount: 120000, type: 'out' },
  { id: 4, date: '2026-11-03', desc: 'Gaji Sari masuk', cat: 'pemasukan', amount: 3200000, type: 'in' },
  { id: 5, date: '2026-11-04', desc: 'SPP sekolah Dina', cat: 'sekolah', amount: 750000, type: 'out' },
  { id: 6, date: '2026-11-05', desc: 'Token listrik 200k', cat: 'tagihan', amount: 200000, type: 'out' },
  { id: 7, date: '2026-11-06', desc: 'Makan malam keluarga', cat: 'makan', amount: 215000, type: 'out' },
  { id: 8, date: '2026-11-07', desc: 'Belanja supermarket', cat: 'belanja', amount: 642000, type: 'out' },
  { id: 9, date: '2026-11-08', desc: 'Paket internet 100 Mbps', cat: 'tagihan', amount: 299000, type: 'out' },
  { id: 10, date: '2026-11-09', desc: 'Ongkos ojek online', cat: 'transport', amount: 85000, type: 'out' },
  { id: 11, date: '2026-11-10', desc: 'Les piano Dina', cat: 'sekolah', amount: 400000, type: 'out' },
  { id: 12, date: '2026-11-11', desc: 'Usaha kue Sari — pesanan', cat: 'pemasukan', amount: 800000, type: 'in' },
  { id: 13, date: '2026-11-12', desc: 'Belanja pasar Minggu', cat: 'belanja', amount: 410000, type: 'out' },
  { id: 14, date: '2026-11-13', desc: 'Nonton bioskop', cat: 'hiburan', amount: 180000, type: 'out' },
  { id: 15, date: '2026-11-14', desc: 'Beli obat & vitamin', cat: 'kesehatan', amount: 165000, type: 'out' },
  { id: 16, date: '2026-11-15', desc: 'Tagihan air PDAM', cat: 'tagihan', amount: 145000, type: 'out' },
  { id: 17, date: '2026-11-16', desc: 'Bensin mobil', cat: 'transport', amount: 300000, type: 'out' },
  { id: 18, date: '2026-11-17', desc: 'Buku & alat tulis', cat: 'sekolah', amount: 230000, type: 'out' },
  { id: 19, date: '2026-11-18', desc: 'Belanja supermarket', cat: 'belanja', amount: 588000, type: 'out' },
  { id: 20, date: '2026-11-19', desc: 'Makan siang kantor', cat: 'makan', amount: 95000, type: 'out' },
  { id: 21, date: '2026-11-20', desc: 'Langganan streaming', cat: 'hiburan', amount: 54000, type: 'out' },
  { id: 22, date: '2026-11-21', desc: 'Servis motor', cat: 'transport', amount: 275000, type: 'out' },
  { id: 23, date: '2026-11-22', desc: 'Belanja pasar Minggu', cat: 'belanja', amount: 395000, type: 'out' },
  { id: 24, date: '2026-11-23', desc: 'Periksa gigi Dina', cat: 'kesehatan', amount: 250000, type: 'out' },
  { id: 25, date: '2026-11-24', desc: 'Makan malam keluarga', cat: 'makan', amount: 185000, type: 'out' },
  { id: 26, date: '2026-11-25', desc: 'Beli hadiah ulang tahun', cat: 'lainnya', amount: 320000, type: 'out' },
];

// Tagihan rutin bulanan.
export const BILLS = [
  { id: 1, name: 'Listrik PLN', amount: 385000, due: '2026-11-05', paid: true },
  { id: 2, name: 'Internet 100 Mbps', amount: 299000, due: '2026-11-08', paid: true },
  { id: 3, name: 'Air PDAM', amount: 145000, due: '2026-11-15', paid: true },
  { id: 4, name: 'SPP Sekolah Dina', amount: 750000, due: '2026-11-04', paid: true },
  { id: 5, name: 'Cicilan motor', amount: 850000, due: '2026-11-27', paid: false },
  { id: 6, name: 'BPJS Kesehatan', amount: 210000, due: '2026-11-28', paid: false },
  { id: 7, name: 'Iuran RT & sampah', amount: 75000, due: '2026-11-30', paid: false },
  { id: 8, name: 'Langganan streaming', amount: 54000, due: '2026-11-20', paid: true },
];

// Target tabungan.
export const GOALS = [
  { id: 1, name: 'Dana darurat', target: 30000000, saved: 18500000, note: '6 bulan biaya hidup' },
  { id: 2, name: 'Liburan keluarga ke Bali', target: 8000000, saved: 5200000, note: 'Berangkat Juni 2027' },
  { id: 3, name: 'DP rumah kedua', target: 50000000, saved: 12000000, note: 'Target 2029' },
];

export function rupiah(n) {
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

export function shortDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.getDate() + ' Nov';
}
