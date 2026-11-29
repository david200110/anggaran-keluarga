// Data awal Anggaran Keluarga — November 2026. Semua angka dalam Rupiah.
// Transaksi dan anggaran ini contoh nyata satu rumah tangga: gaji, belanja
// harian, listrik dan air, transport, sekolah anak, hiburan, kesehatan.

export const CATEGORIES = [
  'Belanja Harian',
  'Listrik & Air',
  'Transport',
  'Sekolah Anak',
  'Hiburan',
  'Kesehatan',
  'Tabungan',
];

export const SEED = {
  month: 'November 2026',
  incomes: [
    { id: 'gaji', label: 'Gaji', amount: 12500000 },
    { id: 'freelance', label: 'Freelance', amount: 1500000 },
  ],
  budgets: [
    { category: 'Belanja Harian', limit: 2000000 },
    { category: 'Listrik & Air', limit: 600000 },
    { category: 'Transport', limit: 600000 },
    { category: 'Sekolah Anak', limit: 1200000 },
    { category: 'Hiburan', limit: 300000 },
    { category: 'Kesehatan', limit: 700000 },
    { category: 'Tabungan', limit: 1500000 },
  ],
  goals: [
    { id: 'darurat', name: 'Dana Darurat', target: 20000000, saved: 12750000 },
    { id: 'liburan', name: 'Liburan Keluarga', target: 8000000, saved: 3200000 },
    { id: 'motor', name: 'DP Motor Baru', target: 5000000, saved: 1500000 },
  ],
  transactions: [
    { id: 't01', date: '2026-11-01', type: 'income', category: 'Gaji', note: 'Gaji bulanan', amount: 12500000 },
    { id: 't02', date: '2026-11-02', type: 'expense', category: 'Belanja Harian', note: 'Pasar pagi', amount: 185000 },
    { id: 't03', date: '2026-11-03', type: 'expense', category: 'Listrik & Air', note: 'Token listrik', amount: 350000 },
    { id: 't04', date: '2026-11-04', type: 'expense', category: 'Transport', note: 'BBM motor', amount: 120000 },
    { id: 't05', date: '2026-11-05', type: 'expense', category: 'Sekolah Anak', note: 'SPP anak', amount: 750000 },
    { id: 't06', date: '2026-11-07', type: 'expense', category: 'Belanja Harian', note: 'Belanja mingguan', amount: 420000 },
    { id: 't07', date: '2026-11-08', type: 'expense', category: 'Hiburan', note: 'Nonton bioskop', amount: 150000 },
    { id: 't08', date: '2026-11-10', type: 'expense', category: 'Kesehatan', note: 'Obat dan vitamin', amount: 230000 },
    { id: 't09', date: '2026-11-12', type: 'expense', category: 'Transport', note: 'Ojek online', amount: 85000 },
    { id: 't10', date: '2026-11-14', type: 'expense', category: 'Belanja Harian', note: 'Sayur dan buah', amount: 165000 },
    { id: 't11', date: '2026-11-15', type: 'income', category: 'Gaji', note: 'Freelance desain', amount: 1500000 },
    { id: 't12', date: '2026-11-16', type: 'expense', category: 'Tabungan', note: 'Transfer dana darurat', amount: 1000000 },
    { id: 't13', date: '2026-11-18', type: 'expense', category: 'Sekolah Anak', note: 'Buku dan alat tulis', amount: 320000 },
    { id: 't14', date: '2026-11-20', type: 'expense', category: 'Listrik & Air', note: 'Air PDAM', amount: 180000 },
    { id: 't15', date: '2026-11-22', type: 'expense', category: 'Belanja Harian', note: 'Belanja bulanan', amount: 640000 },
    { id: 't16', date: '2026-11-24', type: 'expense', category: 'Hiburan', note: 'Langganan streaming', amount: 89000 },
    { id: 't17', date: '2026-11-26', type: 'expense', category: 'Kesehatan', note: 'Periksa gigi', amount: 450000 },
    { id: 't18', date: '2026-11-28', type: 'expense', category: 'Transport', note: 'Servis motor', amount: 275000 },
  ],
};

export function rupiah(n) {
  return 'Rp ' + Number(n).toLocaleString('id-ID');
}

export function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}
