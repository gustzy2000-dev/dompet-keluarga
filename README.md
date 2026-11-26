[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/gustzy2000-dev/dompet-keluarga/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/gustzy2000-dev/dompet-keluarga/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# DompetKeluarga

Situs anggaran rumah tangga yang berjalan dari file statis, di desktop dan di
ponsel, tanpa jaringan. Data contohnya satu keluarga Indonesia di November 2026:
gaji Rp 12.500.000, 26 transaksi, 8 anggaran kategori, 8 tagihan, dan 3 target
tabungan — semua angka saling cocok karena dihitung dari data yang sama.

## Halaman

- **Dashboard** — pemasukan, pengeluaran, sisa, dan tagihan belum lunas; grafik
  donat pengeluaran per kategori dan batang anggaran.
- **Transaksi** — cari dan saring 26 transaksi; form tambah transaksi yang
  benar-benar menambah baris dan mengubah total.
- **Anggaran** — batas per kategori dengan progress bar; batasnya bisa diubah
  dan persentasenya dihitung ulang.
- **Tagihan** — tagihan rutin dengan jatuh tempo; tombol "Tandai lunas" memindahkan
  tagihan ke daftar lunas.
- **Tabungan** — tiga target (dana darurat, liburan, DP rumah) dengan progress
  dan tombol tambah dana.
- **Kalkulator 50/30/20** — masukkan pemasukan, lihat pembagian kebutuhan,
  keinginan, dan tabungan.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

## Struktur

- `app/index.html` — kerangka, navigasi, dan footer
- `app/style.css` — desain: hijau uang, kartu putih, aksen emas, responsif
- `app/data.js` — data contoh: rumah tangga, kategori, transaksi, tagihan, target
- `app/charts.js` — grafik donat dan batang di canvas
- `app/views.js` — tampilan tiap halaman, semua angka dihitung dari state
- `app/main.js` — rute (hash), state, dan aksi (tambah, ubah, tandai lunas)
- `main.ts` — program penyerahan: menyalin app/ dan screenshots/ lalu menulis dossier.json
- `screenshots/` — 4 tangkapan layar asli dari situs ini (termasuk 1 tampilan ponsel)

Entry untuk [make.fun — Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457).
