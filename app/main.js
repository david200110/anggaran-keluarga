// Anggaran Keluarga — logika situs. Semua data tersimpan di localStorage;
// tanpa data tersimpan, situs memakai data awal dari data.js.
import { SEED, CATEGORIES, rupiah, fmtDate } from './data.js';

const KEY = 'anggaran-keluarga-v1';
let state = load();
let editingId = null;
let filterCat = 'Semua';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* abaikan, pakai data awal */ }
  return JSON.parse(JSON.stringify(SEED));
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* abaikan */ }
}

function uid() {
  return 't' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function totals() {
  const income = state.transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = state.transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expense, balance: income - expense };
}

function spentByCat() {
  const m = {};
  for (const t of state.transactions) {
    if (t.type === 'expense') m[t.category] = (m[t.category] || 0) + t.amount;
  }
  return m;
}

const app = document.getElementById('app');

window.addEventListener('hashchange', render);
render();

function render() {
  const parts = (location.hash || '#/').replace(/^#\//, '').split('/');
  const page = parts[0] || 'dashboard';
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === page);
  });
  if (page === 'transaksi') viewTransaksi();
  else if (page === 'anggaran') viewAnggaran();
  else if (page === 'tabungan') viewTabungan();
  else viewDashboard();
}

function txRow(t) {
  const sign = t.type === 'income' ? '+' : '−';
  const cls = t.type === 'income' ? 'pos' : 'neg';
  return `<tr><td>${fmtDate(t.date)}</td><td>${esc(t.note)}</td><td>${esc(t.category)}</td>` +
    `<td class="num ${cls}">${sign} ${rupiah(t.amount)}</td>` +
    `<td><button class="small ghost" data-edit="${t.id}">Ubah</button> ` +
    `<button class="small danger" data-del="${t.id}">Hapus</button></td></tr>`;
}

function bindTableActions() {
  app.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', () => {
      const t = state.transactions.find((x) => x.id === b.dataset.del);
      if (t && confirm(`Hapus transaksi "${t.note}" (${rupiah(t.amount)})?`)) {
        state.transactions = state.transactions.filter((x) => x.id !== t.id);
        save();
        render();
      }
    });
  });
  app.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => {
      editingId = b.dataset.edit;
      render();
      const form = document.getElementById('tx-form');
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

function viewDashboard() {
  const { income, expense, balance } = totals();
  const spent = spentByCat();
  const totalBudget = state.budgets.reduce((s, b) => s + b.limit, 0);
  const alerts = state.budgets
    .filter((b) => (spent[b.category] || 0) / b.limit >= 0.8)
    .map((b) => `${b.category} sudah terpakai ${Math.round(((spent[b.category] || 0) / b.limit) * 100)}% dari anggaran`);
  const maxSpent = Math.max(1, ...Object.values(spent));
  const bars = state.budgets.map((b) => {
    const s = spent[b.category] || 0;
    const pct = Math.min(100, Math.round((s / b.limit) * 100));
    const cls = pct >= 100 ? 'over' : pct >= 80 ? 'warn' : '';
    return `<div class="bar-row"><div class="bar-head"><span>${b.category}</span><span>${rupiah(s)} / ${rupiah(b.limit)} · ${pct}%</span></div>` +
      `<div class="bar ${cls}"><span style="width:${pct}%"></span></div></div>`;
  }).join('');
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  app.innerHTML =
    `<h1>Dasbor November 2026</h1>` +
    `<p class="lede">Uang masuk, uang keluar, dan sisa anggaran keluarga bulan ini.</p>` +
    (alerts.length ? `<div class="alert"><b>Perhatian:</b> ${alerts.join(' · ')}.</div>` : '') +
    `<div class="cards">` +
    `<div class="card income"><div class="label">Pemasukan</div><div class="value">${rupiah(income)}</div><div class="sub">Gaji + freelance</div></div>` +
    `<div class="card expense"><div class="label">Pengeluaran</div><div class="value">${rupiah(expense)}</div><div class="sub">${Math.round((expense / totalBudget) * 100)}% dari total anggaran ${rupiah(totalBudget)}</div></div>` +
    `<div class="card balance"><div class="label">Sisa Uang</div><div class="value">${rupiah(balance)}</div><div class="sub">Pemasukan dikurangi pengeluaran</div></div>` +
    `</div>` +
    `<div class="grid2">` +
    `<div class="panel"><h2>Pengeluaran per Kategori</h2>${bars}</div>` +
    `<div class="panel"><h2>Transaksi Terakhir</h2><table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="num">Jumlah</th></tr></thead><tbody>` +
    recent.map((t) => `<tr><td>${fmtDate(t.date)}</td><td>${esc(t.note)}</td><td class="num ${t.type === 'income' ? 'pos' : 'neg'}">${t.type === 'income' ? '+' : '−'} ${rupiah(t.amount)}</td></tr>`).join('') +
    `</tbody></table><p><a href="#/transaksi">Lihat semua transaksi →</a></p></div>` +
    `</div>`;
}

function viewTransaksi() {
  const sorted = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
  const shown = filterCat === 'Semua' ? sorted : sorted.filter((t) => t.category === filterCat);
  const ed = editingId ? state.transactions.find((t) => t.id === editingId) : null;
  const opts = ['Semua', ...CATEGORIES].map((c) => `<option ${c === filterCat ? 'selected' : ''}>${c}</option>`).join('');
  const catOpts = CATEGORIES.map((c) => `<option ${ed && ed.category === c ? 'selected' : ''}>${c}</option>`).join('');
  app.innerHTML =
    `<h1>Transaksi</h1>` +
    `<p class="lede">Semua pemasukan dan pengeluaran bulan ini. Tambah, ubah, atau hapus — angka di dasbor ikut berubah.</p>` +
    `<div class="panel"><h2>${ed ? 'Ubah Transaksi' : 'Tambah Transaksi'}</h2>` +
    `<form id="tx-form">` +
    `<label>Tanggal<input type="date" name="date" value="${ed ? ed.date : '2026-11-28'}" required></label>` +
    `<label>Jenis<select name="type"><option value="expense" ${!ed || ed.type === 'expense' ? 'selected' : ''}>Pengeluaran</option><option value="income" ${ed && ed.type === 'income' ? 'selected' : ''}>Pemasukan</option></select></label>` +
    `<label>Kategori<select name="category">${catOpts}</select></label>` +
    `<label>Keterangan<input name="note" value="${ed ? esc(ed.note) : ''}" placeholder="cth. Belanja pasar" required></label>` +
    `<label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="1000" value="${ed ? ed.amount : ''}" placeholder="150000" required></label>` +
    `<button type="submit">${ed ? 'Simpan Perubahan' : 'Tambah'}</button>` +
    (ed ? `<button type="button" class="ghost" id="cancel-edit">Batal</button>` : '') +
    `</form></div>` +
    `<div class="panel"><div class="toolbar"><label>Filter kategori <select id="filter">${opts}</select></label>` +
    `<span class="muted">${shown.length} dari ${sorted.length} transaksi</span></div>` +
    `<table><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th>Aksi</th></tr></thead><tbody>` +
    (shown.length ? shown.map(txRow).join('') : `<tr><td colspan="5">Tidak ada transaksi untuk kategori ini.</td></tr>`) +
    `</tbody></table></div>`;
  document.getElementById('filter').addEventListener('change', (e) => {
    filterCat = e.target.value;
    render();
  });
  const form = document.getElementById('tx-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const amount = Number(fd.get('amount'));
    if (!amount || amount <= 0) { alert('Jumlah harus lebih dari 0.'); return; }
    const data = {
      date: String(fd.get('date')),
      type: String(fd.get('type')),
      category: String(fd.get('category')),
      note: String(fd.get('note')).trim(),
      amount,
    };
    if (ed) Object.assign(ed, data);
    else state.transactions.push({ id: uid(), ...data });
    editingId = null;
    save();
    render();
  });
  const cancel = document.getElementById('cancel-edit');
  if (cancel) cancel.addEventListener('click', () => { editingId = null; render(); });
  bindTableActions();
}

function viewAnggaran() {
  const spent = spentByCat();
  const rows = state.budgets.map((b) => {
    const s = spent[b.category] || 0;
    const pct = Math.min(100, Math.round((s / b.limit) * 100));
    const cls = pct >= 100 ? 'over' : pct >= 80 ? 'warn' : '';
    const left = b.limit - s;
    return `<div class="bar-row"><div class="bar-head"><span><b>${b.category}</b></span><span>${rupiah(s)} dari ${rupiah(b.limit)} · sisa ${rupiah(left)}</span></div>` +
      `<div class="bar ${cls}"><span style="width:${pct}%"></span></div></div>`;
  }).join('');
  app.innerHTML =
    `<h1>Anggaran Bulanan</h1>` +
    `<p class="lede">Batas belanja tiap kategori untuk November 2026. Ubah batasnya kalau kebutuhan berubah — batang dan dasbor ikut berubah.</p>` +
    `<div class="panel"><h2>Pemakaian Anggaran</h2>${rows}</div>` +
    `<div class="panel"><h2>Ubah Batas Anggaran</h2>` +
    `<form id="budget-form">` +
    `<label>Kategori<select name="category">${CATEGORIES.map((c) => `<option>${c}</option>`).join('')}</select></label>` +
    `<label>Batas baru (Rp)<input type="number" name="limit" min="10000" step="10000" placeholder="500000" required></label>` +
    `<button type="submit">Simpan Batas</button></form></div>`;
  document.getElementById('budget-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const limit = Number(fd.get('limit'));
    if (!limit || limit <= 0) { alert('Batas harus lebih dari 0.'); return; }
    const b = state.budgets.find((x) => x.category === String(fd.get('category')));
    if (b) { b.limit = limit; save(); render(); }
  });
}

function viewTabungan() {
  const cards = state.goals.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    return `<div class="panel"><div class="goal"><b>${esc(g.name)}</b><span>${pct}%</span></div>` +
      `<div class="goal-bar"><span style="width:${pct}%"></span></div>` +
      `<div>${rupiah(g.saved)} dari target ${rupiah(g.target)}</div>` +
      `<div class="muted">Kurang ${rupiah(Math.max(0, g.target - g.saved))} lagi</div></div>`;
  }).join('');
  app.innerHTML =
    `<h1>Tabungan &amp; Tujuan</h1>` +
    `<p class="lede">Tiga tujuan tabungan keluarga. Tambah tabungan kapan pun ada sisa uang — saldo tujuan dan daftar transaksi ikut berubah.</p>` +
    cards +
    `<div class="panel"><h2>Tambah Tabungan</h2>` +
    `<form id="save-form">` +
    `<label>Tujuan<select name="goal">${state.goals.map((g) => `<option value="${g.id}">${esc(g.name)}</option>`).join('')}</select></label>` +
    `<label>Jumlah (Rp)<input type="number" name="amount" min="10000" step="10000" placeholder="250000" required></label>` +
    `<button type="submit">Simpan ke Tujuan</button></form></div>`;
  document.getElementById('save-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const amount = Number(fd.get('amount'));
    if (!amount || amount <= 0) { alert('Jumlah harus lebih dari 0.'); return; }
    const g = state.goals.find((x) => x.id === String(fd.get('goal')));
    if (!g) return;
    g.saved += amount;
    state.transactions.push({ id: uid(), date: '2026-11-28', type: 'expense', category: 'Tabungan', note: `Tabungan — ${g.name}`, amount });
    save();
    render();
  });
}
