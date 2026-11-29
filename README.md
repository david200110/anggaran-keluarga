[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/david200110/anggaran-keluarga/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/david200110/anggaran-keluarga/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# Anggaran Keluarga

Situs anggaran rumah tangga berbahasa Indonesia yang berjalan offline di
peramban desktop maupun ponsel, dari file statis tanpa build step dan tanpa
permintaan jaringan. Dibuat untuk bounty
[Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457)
di make.fun.

## Yang bisa dilakukan

- **Dasbor** — pemasukan, pengeluaran, dan sisa uang bulan November 2026,
  pengeluaran per kategori, dan peringatan kalau anggaran hampir habis.
- **Transaksi** — daftar pemasukan dan pengeluaran dengan angka nyata;
  tambah, ubah, dan hapus transaksi, serta filter per kategori. Semua angka
  di dasbor ikut berubah.
- **Anggaran** — batang pemakaian anggaran tiap kategori (Belanja Harian,
  Listrik & Air, Transport, Sekolah Anak, Hiburan, Kesehatan, Tabungan)
  dan ubah batas anggaran.
- **Tabungan** — tiga tujuan tabungan (Dana Darurat, Liburan Keluarga,
  DP Motor Baru) dengan bilah progres; tambah tabungan dan saldo tujuan
  serta daftar transaksi ikut berubah.

Data contoh satu rumah tangga tersimpan di peramban (localStorage); semua
angka dalam Rupiah (Rp).

## Menjalankan

Buka `app/index.html` di peramban, atau layani folder `app/` lewat server
statis apa pun. `main.ts` (Node 22) menyalin `app/` dan `screenshots/` ke
`/output` dan menulis `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Lisensi

MIT — lihat `LICENSE`.
