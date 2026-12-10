'use strict';

/* ===== DATA (edit here) ===== */
const GITHUB_URL = 'https://github.com/'; // ganti dengan profil GitHub Anda

// Proyek bertanda placeholder: true hanyalah CONTOH. Ganti dengan proyek asli.
const PROJECTS = [
  { title: 'Proyek Arduino', category: 'Elektronika', icon: 'cpu', placeholder: false,
    desc: 'Pemrograman proyek berbasis Arduino. Tambahkan nama proyek, fungsi, dan hasilnya.',
    tech: ['Arduino', 'C/C++', 'Rangkaian'], image: '',
    details: ['Ganti dengan tujuan proyek', 'Ganti dengan komponen yang dipakai', 'Ganti dengan hasil atau dokumentasi'] },
  { title: 'Simulasi Jaringan LAN', category: 'Networking', icon: 'network', placeholder: true,
    desc: 'Contoh: topologi LAN sederhana dengan router dan switch di simulator.',
    tech: ['Cisco Packet Tracer', 'Router', 'Switch'], image: '',
    details: ['Contoh data. Ganti dengan proyek asli Anda.'] },
  { title: 'Halaman Web Profil', category: 'Web Development', icon: 'code-xml', placeholder: true,
    desc: 'Contoh: halaman web statis dengan HTML, CSS, dan JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'], image: '',
    details: ['Contoh data. Ganti dengan proyek asli Anda.'] },
  { title: 'Perawatan Komputer', category: 'IT Support', icon: 'wrench', placeholder: true,
    desc: 'Contoh: dokumentasi instalasi ulang OS dan pembersihan perangkat.',
    tech: ['Windows', 'Troubleshooting'], image: '',
    details: ['Contoh data. Ganti dengan kegiatan asli Anda.'] }
];

const EXPERIENCE = [
  { date: '2023 - sekarang', title: 'SMK Yadika Tanjungsari Sumedang', role: 'Siswa Teknik Komputer dan Jaringan',
    desc: 'Mempelajari dasar jaringan komputer, elektronika, dan pemrograman. (Sesuaikan tahun masuk.)' },
  { date: 'Isi periode', title: 'Proyek Arduino', role: 'Pemrogram',
    desc: 'Memprogram proyek Arduino. Tambahkan detail kegiatan Anda.' },
  { date: 'Isi periode', title: 'Nama perusahaan PKL', role: 'Posisi PKL', placeholder: true,
    desc: 'Placeholder. Isi setelah PKL berlangsung atau hapus bagian ini.' }
];

/* ===== HELPERS ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icons = () => window.lucide && lucide.createIcons();
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ===== RENDER ===== */
function renderProjects(filter = 'Semua') {
  const grid = $('#projectGrid');
  grid.innerHTML = PROJECTS.map((p, i) => ({ p, i })).filter(({ p }) => filter === 'Semua' || p.category === filter)
    .map(({ p, i }) => `<article class="project">
      <div class="project__img">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : `<i data-lucide="${p.icon}"></i>`}
        <span class="badge">${esc(p.category)}${p.placeholder ? ' (contoh)' : ''}</span></div>
      <div class="project__body"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
        <div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <button class="btn btn--ghost" data-project="${i}">Lihat detail</button></div></article>`).join('');
  icons();
}

function renderFilters() {
  const cats = ['Semua', ...new Set(PROJECTS.map(p => p.category))];
  $('#filters').innerHTML = cats.map((c, i) => `<button class="filter${i ? '' : ' active'}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('.filter'); if (!b) return;
    $$('.filter').forEach(x => x.classList.toggle('active', x === b));
    renderProjects(b.dataset.cat);
  });
}

function renderTimeline() {
  $('#timeline').innerHTML = EXPERIENCE.map(x => `<li class="tl reveal${x.placeholder ? ' tl--placeholder' : ''}">
    <span class="tl__date">${esc(x.date)}</span><h3>${esc(x.title)}</h3><h4>${esc(x.role)}</h4><p>${esc(x.desc)}</p></li>`).join('');
}

/* ===== MODAL ===== */
const modal = $('#modal');
$('#projectGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-project]'); if (!b) return;
  const p = PROJECTS[b.dataset.project];
  $('#modalBody').innerHTML = `<span class="tags"><span>${esc(p.category)}${p.placeholder ? ' (contoh)' : ''}</span></span>
    <h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p><ul>${p.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
    <div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join('')}</div>`;
  modal.showModal();
});
$('#modalClose').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

/* ===== NAV ===== */
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger'), indicator = $('#indicator');
const links = $$('a', menu), sections = links.map(a => $(a.getAttribute('href')));

function moveIndicator(a) {
  if (!a || getComputedStyle(indicator).display === 'none') return;
  indicator.style.width = a.offsetWidth + 'px';
  indicator.style.transform = `translateX(${a.offsetLeft}px)`;
}
function setActive(id) {
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  moveIndicator($('a.active', menu));
}
const setMenu = open => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i>`; icons();
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
links.forEach(a => a.addEventListener('click', () => setMenu(false)));
window.addEventListener('resize', () => { setMenu(false); moveIndicator($('a.active', menu)); });

const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)),
  { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && spy.observe(s));

/* ===== SCROLL ===== */
const toTop = $('#toTop');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 10);
  toTop.classList.toggle('show', scrollY > 600);
}, { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

const revealer = new IntersectionObserver((es, o) => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); o.unobserve(e.target); }
}), { threshold: .12 });
const observeReveals = () => $$('.reveal:not(.visible)').forEach(el => revealer.observe(el));

/* ===== THEME ===== */
$('#themeBtn').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

/* ===== FORM ===== */
const form = $('#form'), note = $('#formNote');
const rules = {
  name: v => v.trim().length >= 2 || 'Isi nama minimal 2 karakter.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Masukkan email yang valid, contoh: nama@email.com.',
  message: v => v.trim().length >= 10 || 'Tulis pesan minimal 10 karakter.'
};
function check(f) {
  const res = rules[f.name](f.value), ok = res === true;
  f.classList.toggle('invalid', !ok);
  f.nextElementSibling.textContent = ok ? '' : res;
  return ok;
}
$$('input,textarea', form).forEach(f => f.addEventListener('input', () => f.classList.contains('invalid') && check(f)));
form.addEventListener('submit', e => {
  e.preventDefault();
  const fields = $$('input,textarea', form);
  if (!fields.map(check).every(Boolean)) return;
  const d = Object.fromEntries(new FormData(form));
  const body = `${d.message}\n\nDari: ${d.name} (${d.email})`;
  location.href = `mailto:asepevandra@gmail.com?subject=${encodeURIComponent('Pesan dari portofolio: ' + d.name)}&body=${encodeURIComponent(body)}`;
  note.textContent = 'Aplikasi email Anda dibuka. Kirim pesan dari sana untuk menyelesaikan.';
  note.classList.add('ok'); form.reset();
});

/* ===== INIT ===== */
$('#githubLink').href = GITHUB_URL;
$('#year').textContent = new Date().getFullYear();
renderFilters(); renderProjects(); renderTimeline(); icons(); observeReveals();
window.addEventListener('load', () => {
  setTimeout(() => $('#loader').classList.add('done'), 350);
  moveIndicator($('a.active', menu) || links[0]);
});
