[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/gustzy2000-dev/dompet-keluarga/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/gustzy2000-dev/dompet-keluarga/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# DompetKeluarga

Situs anggaran rumah tangga untuk keluarga Indonesia. Satu tempat untuk melihat
pemasukan, pengeluaran, tagihan, dan tabungan — dengan angka yang semuanya
berasal dari satu data set yang sama, jadi totalnya selalu cocok.

Contoh datanya adalah Keluarga Santoso (4 anggota), November 2026:
pemasukan Rp 12.500.000 dari 3 sumber, pengeluaran Rp 6.688.000 dari
26 transaksi, sisa Rp 5.812.000, dan tagihan belum lunas Rp 1.135.000.

## Halaman

- **Dashboard** — ringkasan pemasukan, pengeluaran, sisa, dan tagihan; grafik
  donat pengeluaran per kategori, grafik batang anggaran vs terpakai, transaksi
  terbaru, dan tagihan yang segera jatuh tempo.
- **Transaksi** — daftar 26 transaksi dengan pencarian dan filter kategori,
  plus form untuk menambah transaksi baru.
- **Anggaran** — 8 kategori dengan batas bulanannya; batasnya bisa diubah dan
  persentase pemakaian langsung diperbarui.
- **Tagihan** — 8 tagihan dengan tanggal jatuh tempo; yang belum lunas bisa
  ditandai lunas dengan satu klik.
- **Tabungan** — 3 tujuan (Dana Darurat, Liburan Keluarga, Pendidikan Anak)
  dengan bilah kemajuan dan form tambah tabungan.
- **Kalkulator 50/30/20** — masukkan pemasukan bulanan dan lihat pembagian
  50% kebutuhan, 30% keinginan, 20% tabungan, dibandingkan dengan pembagian
  nyata keluarga ini (42% / 8% / 50%).

Semua perubahan tersimpan di memori selama halaman dibuka. Situs ini statis:
tanpa jaringan, tanpa kerangka berat, dan tampil rapi di layar ponsel.

## Struktur berkas

- `app/index.html` — kerangka halaman: header, navigasi enam halaman, dan footer.
- `app/style.css` — gaya situs: palet hijau uang, aksen emas, responsif di bawah 720px.
- `app/data.js` — satu-satunya sumber data: rumah tangga, pemasukan, kategori,
  transaksi, tagihan, tujuan tabungan, dan pemformat angka.
- `app/charts.js` — grafik donat dan grafik batang yang digambar di kanvas.
- `app/views.js` — tampilan keenam halaman dan logika hasil kalkulator.
- `app/main.js` — router hash, state di memori, dan semua aksi pengguna.
- `main.ts` — program serah: menyalin `app/` dan `screenshots/` ke direktori
  keluaran lalu menulis `dossier.json`.
