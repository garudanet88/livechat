/* LiveChat Dashboard v2 */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lc = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };

/* ---------- ikon ---------- */
const ICON = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10', pulse: 'M3 12h4l3-8 4 16 3-8h4', chat: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z',
  bell: 'M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0', search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3',
  help: 'M12 22a10 10 0 100-20 10 10 0 000 20zM9.1 9a3 3 0 015.8 1c0 2-3 3-3 3M12 17h.01', inbox: 'M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.5-6.9A2 2 0 0016.8 4H7.2a2 2 0 00-1.7 1.1z',
  eye: 'M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z', contacts: 'M3 5h18v14H3zM8 11a2 2 0 100-4 2 2 0 000 4zM5 17c0-2 1.5-3 3-3s3 1 3 3M14 9h4M14 13h4',
  chart: 'M3 3v18h18M7 15v3M12 9v9M17 5v13', bolt: 'M13 2L3 14h8l-1 8 10-12h-8z', code: 'M16 18l6-6-6-6M8 6l-6 6 6 6', keyboard: 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10',
  team: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM22 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8',
  gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z',
  plus: 'M12 5v14M5 12h14', sun: 'M12 17a5 5 0 100-10 5 5 0 000 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  moon: 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z', send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z', clip: 'M21 11l-9 9a6 6 0 01-8-8l9-9a4 4 0 016 6l-9 9a2 2 0 01-3-3l8-8',
  x: 'M18 6L6 18M6 6l12 12', check: 'M20 6L9 17l-5-5', up: 'M12 19V5M5 12l7-7 7 7', down: 'M12 5v14M19 12l-7 7-7-7', tup: 'M23 6l-9.5 9.5-5-5L1 18M17 6h6v6', tdown: 'M23 18l-9.5-9.5-5 5L1 6M17 18h6v-6',
  clock: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2', globe: 'M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15 15 0 010 20 15 15 0 010-20',
  monitor: 'M2 4h20v12H2zM8 20h8M12 16v4', phone: 'M7 2h10v20H7zM12 18h.01', logout: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9',
  download: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3', trash: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6',
  tag: 'M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L2 12V2h10l8.6 8.6a2 2 0 010 2.8zM7 7h.01', edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z',
  copy: 'M9 9h11v11H9zM5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1', menu: 'M3 12h18M3 6h18M3 18h18', star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3-6.2 3.3 1.2-6.8-5-4.9 6.9-1z',
  tenant: 'M4 21V3h11v18M15 9h5v12M8 7h3M8 11h3M8 15h3', lock: 'M6 10V7a6 6 0 0112 0v3M5 10h14v11H5z', mega: 'M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a4 4 0 010 6M18 6a8 8 0 010 12',
  bot: 'M5 8h14v11H5zM12 8V4M9 13h.01M15 13h.01', user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z', back: 'M19 12H5M12 19l-7-7 7-7',
  eyeoff: 'M3 3l18 18M10.6 10.6a3 3 0 004.2 4.2M9.9 4.2A10 10 0 0112 4c6 0 10 8 10 8a17 17 0 01-3.2 4.2M6.6 6.6A17 17 0 002 12s4 8 10 8a10 10 0 005.4-1.6', refresh: 'M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0114.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0020.5 15',
  msg: 'M4 4h16v16H4zM4 6l8 7 8-7', userplus: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM19 8v6M22 11h-6'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;

/* ---------- util ---------- */
const WARNA = ['#1d4ed8', '#6d28d9', '#be185d', '#c2410c', '#0f766e', '#4d7c0f', '#b45309', '#0369a1'];
const av = (nama, cls = '', st) => { const n = String(nama || '?').trim() || '?'; let h = 0; for (const ch of n) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return `<span class="av ${cls}" style="background:${WARNA[h % 8]}">${esc(n[0])}${st ? `<i class="st ${st}"></i>` : ''}</span>`; };
const tgl = v => new Date(Number(v)).toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
const jamS = v => new Date(Number(v)).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
const hariKey = ms => new Date(Number(ms)).toLocaleDateString('sv-SE');
const tglPendek = k => new Date(k + 'T00:00:00').toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
const hariLabel = k => k === hariKey(Date.now()) ? 'Hari ini' : k === hariKey(Date.now() - 864e5) ? 'Kemarin' : new Date(k + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
const durasi = ms => { const s = Math.max(0, Math.floor(ms / 1000)); if (s < 60) return s + ' dtk'; const m = Math.floor(s / 60); if (m < 60) return m + ' mnt ' + (s % 60) + ' dtk'; return Math.floor(m / 60) + ' j ' + (m % 60) + ' mnt'; };
const seriesHari = n => Array.from({ length: n }, (_, i) => hariKey(Date.now() - (n - 1 - i) * 864e5));
const fileId = u => (String(u).match(/\/d\/([\w-]+)/) || [])[1];
const nm = c => c.nama && c.nama !== 'Pengunjung' ? c.nama : (c.vid || 'Pengunjung');
const rata = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;

/* ---------- state ---------- */
let session = lc.get('lc_s'), user = null, data = {}, live = [], stats = [], presence = {}, pref = 'online', versi = '', halaman = 'dashboard', aktif = null, pesan = [], pesanStr = '';
let timer, hbTimer, tab = 'semua', cari = '', liveSeries = [], liveTs = 0, rentang = 'live', rentangLap = 7, tabOto = 'bot', tabKontak = '', modeKirim = 'balas', acts = {}, statsStr = '', flagStats = false, riwayat = [], pwaPrompt = null;
let es = null, rtOn = false;
let tema = lc.get('lc_tema') || 'dark', suara = lc.get('lc_suara') !== '0';
document.documentElement.dataset.tema = tema;

const muat = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
async function api(action, p = {}) {
  let j;
  const body = { action, session, ...p };
  if (IS_PREVIEW) { if (!window.previewApi) await muat('preview.js'); j = await previewApi(action, body); }
  else j = await (await fetch(GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })).json();
  if (!j.ok) { if (j.error === 'SESI_HABIS') { keluar(); throw new Error('Sesi habis, silakan masuk lagi.'); } throw new Error(j.error); }
  return j.data;
}
function toast(m) { const d = document.createElement('div'); d.textContent = m; $('#toast').appendChild(d); setTimeout(() => d.remove(), 3500); }
const coba = async fn => { try { await fn(); } catch (e) { toast(e.message); } };

/* ---------- modal, popover ---------- */
const tutupModal = () => $('#modal')?.remove();
function modal(html, lebar) {
  tutupModal();
  const m = document.createElement('div'); m.id = 'modal';
  m.innerHTML = `<div class="box card ${lebar ? 'w' : ''}" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(m);
  m.addEventListener('mousedown', e => { if (e.target === m) m.remove(); });
  setTimeout(() => ($('input:not([type=hidden]),textarea,select', m) || $('button', m))?.focus(), 30);
  return m;
}
function tanya(msg, ok = 'Ya, lanjutkan') {
  return new Promise(res => {
    const m = modal(`<h1>Konfirmasi</h1><p>${esc(msg)}</p><div class="row"><button class="p" id="ya">${esc(ok)}</button><button id="tdk">Batal</button></div>`);
    $('#ya', m).onclick = () => { m.remove(); res(true); }; $('#tdk', m).onclick = () => { m.remove(); res(false); };
  });
}
const tutupPop = () => { const p = $('#pop'); p.hidden = true; p.innerHTML = ''; };
function pop(anchor, html) {
  const p = $('#pop'); p.innerHTML = html; p.hidden = false; p.dataset.a = anchor.id || '';
  const r = anchor.getBoundingClientRect(), w = p.offsetWidth, h = p.offsetHeight;
  let x = r.right + 8, y = r.top;
  if (x + w > innerWidth - 8) x = Math.max(8, r.right - w);
  if (innerWidth <= 700) { x = Math.max(8, innerWidth - w - 8); y = r.bottom + 6; }
  if (y + h > innerHeight - 8) y = Math.max(8, innerHeight - h - 8);
  p.style.left = x + 'px'; p.style.top = y + 'px';
}
document.addEventListener('mousedown', e => { const p = $('#pop'); if (!p.hidden && !e.target.closest('#pop') && !e.target.closest('[data-pop]')) tutupPop(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('#pop').hidden) tutupPop(); else if ($('#modal')) tutupModal(); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && user) { e.preventDefault(); cariModal(); }
});

/* ---------- lihat/sembunyikan password ---------- */
const tombolMata = () => `<button type="button" class="eye g" data-eye aria-label="Tampilkan password" aria-pressed="false">${ic('eye', 's')}</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-eye]'); if (!b) return;
  const i = b.parentElement.querySelector('input'), tampil = i.type === 'password';
  i.type = tampil ? 'text' : 'password'; b.innerHTML = ic(tampil ? 'eyeoff' : 'eye', 's');
  b.setAttribute('aria-label', tampil ? 'Sembunyikan password' : 'Tampilkan password'); b.setAttribute('aria-pressed', String(tampil));
});

/* ---------- login Google ---------- */
const GLOGO = '<svg class="ic s" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 010-9.4l-7.9-6.1a24 24 0 000 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
async function tombolGoogle(el, cfg, teks, onCred) {
  if (IS_PREVIEW) {
    el.innerHTML = `<button type="button" class="gbtn">${GLOGO} ${esc(teks)} (demo)</button>`;
    el.firstChild.onclick = () => form('Demo Google', [['email', 'Email Google (mode demo)', 'email', 'owner@example.com', null, 'Di server asli, jendela pilih akun Google yang muncul.']], d => onCred('demo:' + d.email.trim()), { ok: 'Lanjutkan' });
    return;
  }
  try {
    if (!window.google?.accounts?.id) await muat('https://accounts.google.com/gsi/client');
    google.accounts.id.initialize({ client_id: cfg.googleClientId, callback: r => onCred(r.credential), ux_mode: 'popup' });
    google.accounts.id.renderButton(el, { theme: tema === 'dark' ? 'filled_black' : 'outline', size: 'large', shape: 'pill', text: teks.startsWith('Masuk') ? 'signin_with' : 'continue_with', width: Math.min(320, el.clientWidth || 320), locale: 'id' });
  } catch (e) { el.innerHTML = '<span class="mu s">Tombol Google tidak dapat dimuat. Periksa koneksi atau pemblokir iklan.</span>'; }
}

/* ---------- form ---------- */
function fieldHtml([n, l, t = 'text', v = '', opt, hint]) {
  const h = hint ? `<span class="hint">${hint}</span>` : '';
  if (t === 'cek') return `<label class="cek"><input type="checkbox" name="${n}" ${v ? 'checked' : ''}>${l}</label>`;
  if (t === 'area') return `<label>${l}<textarea name="${n}" rows="3">${esc(v)}</textarea>${h}</label>`;
  if (t === 'pilih') return `<label>${l}<select name="${n}">${opt.map(([k, x]) => `<option value="${esc(k)}" ${k === v ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>${h}</label>`;
  if (t === 'multi') { const a = String(v || '').split(','); return `<fieldset style="border:0;padding:0;margin:0 0 12px"><legend class="b s" style="padding:0;margin-bottom:6px">${l}</legend>${opt.length ? opt.map(([k, x]) => `<label class="cek"><input type="checkbox" name="${n}" value="${esc(k)}" ${a.includes(k) ? 'checked' : ''}>${esc(x)}</label>`).join('') : '<span class="mu s">Belum ada pilihan.</span>'}${h}</fieldset>`; }
  if (t === 'password') return `<label>${l}<span class="pw"><input name="${n}" type="password" value="${esc(v)}" autocomplete="new-password">${tombolMata()}</span>${h}</label>`;
  return `<label>${l}<input name="${n}" type="${t}" value="${esc(v)}" ${t === 'number' ? 'inputmode="numeric"' : ''}>${h}</label>`;
}
function ambilForm(f, fields) {
  const out = {};
  fields.forEach(([n, , t]) => { out[n] = t === 'cek' ? f.elements[n].checked : t === 'multi' ? $$(`[name=${n}]:checked`, f).map(x => x.value).join(',') : f.elements[n].value; });
  return out;
}
function form(title, fields, simpan, opt = {}) {
  const m = modal(`<h1>${esc(title)}</h1><form>${fields.map(fieldHtml).join('')}<div class="row"><button class="p">${opt.ok || 'Simpan'}</button>${opt.wajib ? '' : '<button type="button" class="batal">Batal</button>'}</div></form>`);
  if (!opt.wajib) { $('.batal', m).onclick = () => m.remove(); m.onmousedown = e => { if (e.target === m) m.remove(); }; } else m.onmousedown = null;
  $('form', m).onsubmit = async e => {
    e.preventDefault(); const f = e.target, btn = $('.p', f); btn.disabled = true;
    try { await simpan(ambilForm(f, fields)); m.remove(); } catch (x) { toast(x.message); btn.disabled = false; }
  };
}
function formPassword(wajib) {
  form(wajib ? 'Ganti password awal' : 'Ganti password', [['lama', 'Password lama', 'password'], ['baru', 'Password baru (minimal 8 karakter)', 'password']], async d => {
    await api('password', d); toast('Password diganti');
    if (wajib) { user.wajibGanti = ''; await masuk(); }
  }, { wajib });
}

/* ---------- login ---------- */
/* ---------- captcha (soal teks atau reCAPTCHA) dipakai login dan lupa password ---------- */
function captchaUI(host) {
  host.innerHTML = `<div class="cs"><label><span class="between row" style="margin-bottom:0"><span class="soal">Captcha</span><button type="button" class="g tk rc">${ic('refresh', 's')} Ganti soal</button></span><input name="captcha" required autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Jawaban"></label></div><div class="cr" hidden><div class="rcbox"></div></div>`;
  let cp = null, token = '', rcId = null;
  const q = s => $(s, host);
  const baru = () => coba(async () => {
    cp = await api('captcha'); token = '';
    const rc = cp.tipe === 'recaptcha'; q('.cs').hidden = rc; q('.cr').hidden = !rc; q('[name=captcha]').required = !rc; q('[name=captcha]').value = '';
    if (!rc) { q('.soal').textContent = cp.soal; return; }
    if (IS_PREVIEW) { q('.rcbox').innerHTML = '<label class="cek rcfake"><input type="checkbox" class="rcok"> Saya bukan robot (demo reCAPTCHA)</label>'; q('.rcok').onchange = e => { token = e.target.checked ? 'demo-recaptcha-ok' : ''; }; return; }
    try {
      if (!window.grecaptcha) await muat('https://www.google.com/recaptcha/api.js?render=explicit');
      await new Promise(ok => grecaptcha.ready(ok));
      if (rcId !== null) { grecaptcha.reset(rcId); return; }
      rcId = grecaptcha.render(q('.rcbox'), { sitekey: cp.siteKey, theme: tema === 'dark' ? 'dark' : 'light', callback: t => { token = t; }, 'expired-callback': () => { token = ''; } });
    } catch (x) { q('.rcbox').innerHTML = '<span class="mu s">reCAPTCHA tidak dapat dimuat. Periksa koneksi atau pemblokir iklan.</span>'; }
  });
  q('.rc').onclick = baru; baru();
  return { baru, nilai: () => ({ captcha: cp && cp.tipe === 'recaptcha' ? token : q('[name=captcha]').value, captchaId: cp && cp.id }) };
}

/* ---------- lupa password: kode 6 digit lewat email ---------- */
function lupaPassword(username) {
  const m = modal(`<h1>Lupa password</h1><p class="mu s" style="margin-top:0">Masukkan username Anda. Kode 6 digit dikirim ke email pemulihan akun (email yang diisi di Pengaturan, email Google yang tertaut, atau email perusahaan untuk admin).</p>
    <form id="lp1"><label>Username<input name="username" required autocapitalize="none" spellcheck="false" value="${esc(username || '')}" autocomplete="username"></label><div id="lcap"></div><div class="row"><button class="p">Kirim kode</button><button type="button" class="batal">Batal</button></div></form>`);
  $('.batal', m).onclick = () => m.remove();
  const cap = captchaUI($('#lcap', m)); let nama = '';
  const langkah2 = () => {
    $('.box', m).innerHTML = `<h1>Masukkan kode</h1><p class="mu s" style="margin-top:0">Jika akun terdaftar dan punya email pemulihan, kode sudah dikirim (berlaku 15 menit). Periksa juga folder spam. Jika tidak ada email pemulihan, hubungi admin perusahaan Anda; super admin dapat mereset lewat Apps Script.</p>
      ${IS_PREVIEW && window.__lastMail ? `<p class="chip ok" style="white-space:normal">Mode preview, kode: <b id="pvk">${esc((window.__lastMail.body.match(/\d{6}/) || [''])[0])}</b></p>` : ''}
      <form id="lp2"><label>Kode 6 digit<input name="kode" inputmode="numeric" maxlength="6" required autocomplete="one-time-code" placeholder="123456"></label>${fieldHtml(['baru', 'Password baru (minimal 8 karakter)', 'password'])}${fieldHtml(['ulang', 'Ulangi password baru', 'password'])}<div class="row"><button class="p">Simpan password baru</button><button type="button" class="batal">Batal</button></div></form>`;
    $('.batal', m).onclick = () => m.remove();
    $('#lp2', m).onsubmit = e => {
      e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); if (d.baru !== d.ulang) return toast('Konfirmasi password tidak sama.');
      const b = $('.p', e.target); b.disabled = true;
      api('lupaReset', { username: nama, kode: d.kode, baru: d.baru }).then(() => { m.remove(); toast('Password diubah. Silakan masuk.'); }).catch(x => { toast(x.message); b.disabled = false; });
    };
  };
  $('#lp1', m).onsubmit = e => {
    e.preventDefault(); const b = $('.p', e.target); b.disabled = true; nama = e.target.username.value.trim();
    api('lupaKode', { username: nama, ...cap.nilai() }).then(langkah2).catch(x => { toast(x.message); b.disabled = false; cap.baru(); });
  };
}

async function layarLogin() {
  clearTimeout(timer); clearInterval(hbTimer);
  $('#app').innerHTML = `<div class="login"><div class="card"><div class="logo">${ic('chat', 'l')}</div><h1 style="text-align:center;margin-bottom:16px">Masuk ke LiveChat</h1><form>
  <label>Username<input name="username" autocomplete="username" required autocapitalize="none" spellcheck="false"></label>
  <label>Password<span class="pw"><input name="password" type="password" autocomplete="current-password" required>${tombolMata()}</span></label>
  <div class="row between" style="margin:-4px 0 10px"><span></span><button type="button" class="g tk" id="lupa">Lupa password?</button></div>
  <div id="cap"></div>
  <button class="p">Masuk</button></form>
  <div id="gwrap" hidden><div class="atau"><span>atau</span></div><div id="gbtn"></div></div>
  ${IS_PREVIEW ? '<p class="mu s">Mode preview. Super admin: admin / admin123. Admin perusahaan: owner / admin123 (tautan Google demo: owner@example.com). Agen: peserta / peserta123. <a href="demo.html" target="_blank" rel="noopener">Buka demo widget</a></p>' : ''}</div></div>`;
  const cap = captchaUI($('#cap'));
  $('#lupa').onclick = () => lupaPassword($('[name=username]').value);
  const sukses = async r => { session = r.session; lc.set('lc_s', session); user = r.user; await masuk(); };
  $('form').onsubmit = async e => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)), btn = $('.p', e.target); btn.disabled = true;
    try { await sukses(await api('login', { username: f.username, password: f.password, ...cap.nilai() })); }
    catch (x) { toast(x.message); btn.disabled = false; cap.baru(); }
  };
  try {
    const c = await api('authConfig');
    if (c.google && $('#gwrap')) {
      $('#gwrap').hidden = false;
      await tombolGoogle($('#gbtn'), c, 'Masuk dengan Google', cred => coba(async () => sukses(await api('loginGoogle', { credential: cred }))));
    }
  } catch (x) { /* login Google bersifat opsional */ }
}
function keluar() { stopRealtime(); session = null; user = null; data = {}; aktif = null; versi = ''; live = []; stats = []; lc.set('lc_s', null); tutupModal(); tutupPop(); layarLogin(); }
async function masuk() {
  if (user.wajibGanti) return formPassword(true);
  pref = user.presensi || 'online';
  await sinkron(true); kerangka();
  if (!location.hash) location.hash = '#/' + (user.role === 'superadmin' ? 'tenant' : 'dashboard');
  tampil(); jadwal(); heartbeat(); hbTimer = setInterval(heartbeat, 30000); mulaiRealtime();
}
const heartbeat = () => { if (session && user.role !== 'superadmin') api('hb', {}).catch(() => {}); };

/* ---------- sinkronisasi ---------- */
const unreadTotal = () => (data.convs || []).reduce((n, c) => n + Number(c.unread || 0), 0);
const unreadConvs = () => (data.convs || []).filter(c => Number(c.unread) > 0);
async function sinkron(paksa) {
  const r = await api('sync', { versi: paksa ? '' : versi });
  const lama = unreadTotal();
  live = r.live || []; presence = r.presence || {};
  const sj = JSON.stringify(r.stats || []); flagStats = sj !== statsStr; statsStr = sj; stats = r.stats || [];
  catatLive();
  let berubah = false;
  if (!r.sama) { versi = r.versi; data = r.data; berubah = true; }
  if (!paksa && unreadTotal() > lama) notif();
  return berubah;
}
function catatLive() {
  if (Date.now() - liveTs < 9000 && liveSeries.length) return;
  liveTs = Date.now(); liveSeries.push(live.length); if (liveSeries.length > 60) liveSeries.shift();
}
function notif() {
  const c = unreadConvs().sort((a, b) => b.diperbarui - a.diperbarui)[0];
  toast('Pesan baru' + (c ? ' dari ' + nm(c) : ''));
  if (suara) bunyi();
  if (document.hidden && window.Notification && Notification.permission === 'granted') navigator.serviceWorker?.ready.then(r => r.showNotification('LiveChat', { body: 'Pesan baru' + (c ? ' dari ' + nm(c) : ''), icon: 'icon-192.png' })).catch(() => {});
}
function bunyi() { try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); g.gain.value = .06; o.connect(g); g.connect(a.destination); o.frequency.value = 880; o.start(); o.stop(a.currentTime + .15); } catch (e) {} }
function jadwal() {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    if (!session) return;
    try { const b = await sinkron(); await perbarui(b); } catch (e) { console.warn(e.message); }
    if (session) jadwal();
  }, rtOn ? (document.hidden ? 30000 : 10000) : (document.hidden ? 20000 : 4000));
}
/* ---------- realtime: Firebase hanya mengirim "ping", data tetap diambil lewat API ---------- */
function tandaiRt() { const d = $('#rtdot'); if (!d) return; d.className = 'rtdot ' + (rtOn ? 'on' : 'off'); d.title = rtOn ? 'Realtime aktif' : 'Realtime tidak aktif (memakai polling)'; d.setAttribute('aria-label', d.title); }
function stopRealtime() { if (es) es.close(); es = null; rtOn = false; tandaiRt(); }
async function segera() { if (!session) return; try { const b = await sinkron(); await perbarui(b); } catch (e) { console.warn(e.message); } }
async function mulaiRealtime() {
  stopRealtime();
  let c; try { c = await api('authConfig'); } catch (e) { return; }
  if (!c.rt || !session || !window.EventSource) return;
  const sumber = new EventSource(c.rt + '/p/' + encodeURIComponent(user.tenantId || 'super') + '.json');
  es = sumber; let awal = true, terakhir, td;
  sumber.onopen = () => { rtOn = true; tandaiRt(); clearTimeout(timer); jadwal(); };
  sumber.onerror = () => { rtOn = false; tandaiRt(); };
  const dapat = e => {
    try { const v = JSON.parse(e.data).data; if (awal) { awal = false; terakhir = v; return; } if (v === terakhir) return; terakhir = v; } catch (x) { return; }
    clearTimeout(td); td = setTimeout(segera, 100);
  };
  sumber.addEventListener('put', dapat); sumber.addEventListener('patch', dapat);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && session) { clearTimeout(timer); jadwal(); } });
const sedangMengetik = () => { const a = document.activeElement; return a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && $('main')?.contains(a); };
async function perbarui(berubah) {
  badges();
  if (halaman === 'inbox') { if (berubah) { if (aktif) await muatPesan(); gambarInbox(); } }
  else if (halaman === 'dashboard') { if (berubah || flagStats) HAL.dashboard($('main')); else updateLive(); }
  else if (halaman === 'visitors') gambarVisitors();
  else if (berubah && !$('#modal') && !sedangMengetik() && !['widget', 'widgetedit', 'pengaturan'].includes(halaman)) tampil(true);
}

/* ---------- kerangka ---------- */
const MENU = {
  superadmin: [['tenant', 'Perusahaan', 'tenant'], ['pengaturan', 'Pengaturan', 'gear']],
  admin: [['dashboard', 'Dashboard', 'home'], ['inbox', 'Chat', 'inbox'], ['visitors', 'Pengunjung', 'eye'], ['kontak', 'Kontak', 'contacts'], ['laporan', 'Laporan', 'chart'], ['otomasi', 'Otomasi', 'bolt'], ['widget', 'Chat Widget', 'code'], ['cepat', 'Shortcut', 'keyboard'], ['tim', 'Tim', 'team'], ['pengaturan', 'Pengaturan', 'gear']],
  agen: [['dashboard', 'Dashboard', 'home'], ['inbox', 'Chat', 'inbox'], ['visitors', 'Pengunjung', 'eye'], ['kontak', 'Kontak', 'contacts'], ['laporan', 'Laporan', 'chart'], ['cepat', 'Shortcut', 'keyboard'], ['pengaturan', 'Pengaturan', 'gear']]
};
const JUDUL = Object.fromEntries(Object.values(MENU).flat().map(([k, n]) => [k, n]));
JUDUL.widgetedit = 'Chat Widget';
const aktifMenu = h => h === 'widgetedit' ? 'widget' : h;
function kerangka() {
  const sa = user.role === 'superadmin', menu = MENU[user.role];
  const bw = ['dashboard', 'inbox', 'visitors', 'kontak'];
  $('#app').innerHTML = `<div class="app">
  <aside class="railA" aria-label="Pintasan">
    ${sa ? '' : `<button class="rb" data-go="dashboard" data-tip="Dashboard" aria-label="Dashboard">${ic('home')}</button>
    <button class="rb" data-go="visitors" data-tip="Pengunjung live" aria-label="Pengunjung live">${ic('pulse')}</button>
    <button class="rb" data-go="inbox" data-tip="Chat" aria-label="Chat">${ic('chat')}<i class="badge" data-b="chat" hidden></i></button>
    <button class="rb" id="bell" data-pop data-tip="Notifikasi" aria-label="Notifikasi">${ic('bell')}<i class="badge" data-b="chat" hidden></i></button>`}
    <span class="grow"></span>
    <span id="rtdot" class="rtdot off" role="img" aria-label="Realtime tidak aktif (memakai polling)" title="Realtime tidak aktif (memakai polling)"></span>
    ${sa ? '' : `<button class="rb" id="bcari" data-tip="Cari (Ctrl+K)" aria-label="Cari">${ic('search')}</button>
    <button class="rb" id="bbantu" data-tip="Bantuan" aria-label="Bantuan">${ic('help')}</button>`}
    <button class="rb" id="bav" data-pop aria-label="Akun saya" style="width:40px;height:40px">${av(user.nama, '', sa ? '' : pref)}</button>
  </aside>
  <aside class="railB" aria-label="Menu utama">
    <div class="logo">${ic('chat')}</div>
    ${menu.map(([k, n, i]) => `<button class="rb" data-go="${k}" data-tip="${n}" aria-label="${n}">${ic(i)}</button>`).join('')}
    ${user.role === 'admin' ? `<span class="grow"></span><button class="rb" id="bplus" data-pop data-tip="Tambah cepat" aria-label="Tambah cepat">${ic('plus')}</button>` : ''}
  </aside>
  <div class="content">
    <header class="mtop"><h1 id="mjudul"></h1>${sa ? '' : `<button class="rb" id="mbell" data-pop aria-label="Notifikasi">${ic('bell')}<i class="badge" data-b="chat" hidden></i></button>`}<button class="rb" id="mav" data-pop aria-label="Akun saya">${av(user.nama, 's')}</button></header>
    <main id="main"></main>
  </div></div>
  <nav class="bottom" aria-label="Navigasi">${(sa ? menu : menu.filter(m => bw.includes(m[0]))).map(([k, n, i]) => `<button data-go="${k}" aria-label="${n}">${ic(i)}<span>${n}</span>${k === 'inbox' ? '<i class="badge" data-b="chat" hidden></i>' : ''}</button>`).join('')}${sa ? '' : `<button id="bmenu" aria-label="Menu lainnya">${ic('menu')}<span>Menu</span></button>`}</nav>`;
  document.body.onclick = e => { const g = e.target.closest('[data-go]'); if (g) { tutupPop(); go(g.dataset.go); } };
  $('#bav').onclick = $('#mav').onclick = e => menuAkun(e.currentTarget);
  $('#bell') && ($('#bell').onclick = $('#mbell').onclick = e => menuBell(e.currentTarget));
  $('#bcari') && ($('#bcari').onclick = cariModal); $('#bbantu') && ($('#bbantu').onclick = bantuan);
  $('#bplus') && ($('#bplus').onclick = e => pop(e.currentTarget, `<button data-go="widgetedit/baru">${ic('code', 's')} Widget baru</button><button data-x="agen">${ic('userplus', 's')} Tambah agen</button><button data-x="cepat">${ic('keyboard', 's')} Balasan cepat</button><button data-x="trigger">${ic('bolt', 's')} Trigger proaktif</button><button data-x="bot">${ic('bot', 's')} Aturan bot</button>`));
  $('#bmenu') && ($('#bmenu').onclick = () => { const m = modal(`<h1>Menu</h1><div class="grid" style="grid-template-columns:1fr 1fr">${menu.map(([k, n, i]) => `<button data-go="${k}" style="flex-direction:column;padding:16px">${ic(i, 'l')}${n}</button>`).join('')}</div>`); m.onclick = e => { if (e.target.closest('[data-go]')) m.remove(); }; });
  $('#pop').onclick = e => {
    const x = e.target.closest('[data-x]')?.dataset.x; if (x) { tutupPop(); aksiCepat(x); }
    const s = e.target.closest('[data-st]')?.dataset.st; if (s) { tutupPop(); ubahStatus(s); }
    const t = e.target.closest('[data-gt]'); if (t) { tutupPop(); gantiTema(); }
    const c = e.target.closest('[data-conv]')?.dataset.conv; if (c) { tutupPop(); go('inbox', c); }
    if (e.target.closest('#plogout')) { tutupPop(); coba(async () => { await api('logout'); keluar(); }); }
    if (e.target.closest('[data-go]')) tutupPop();
  };
}
function aksiCepat(x) {
  if (x === 'agen') { go('tim'); setTimeout(() => acts.agenBaru?.(), 60); }
  else if (x === 'cepat') { go('cepat'); setTimeout(() => acts.baru?.(), 60); }
  else if (x === 'trigger') { go('otomasi'); tabOto = 'trigger'; setTimeout(() => { tampil(true); acts.baru?.(); }, 60); }
  else if (x === 'bot') { go('otomasi'); tabOto = 'bot'; setTimeout(() => { tampil(true); acts.baru?.(); }, 60); }
}
function menuAkun(a) {
  const sa = user.role === 'superadmin', st = [['online', 'Online'], ['away', 'Away'], ['offline', 'Offline']];
  pop(a, `<div class="it row">${av(user.nama, '', sa ? '' : pref)}<div><div class="b">${esc(user.nama)}</div><div class="mu s">${esc(user.role)}</div></div></div>
  ${sa ? '' : st.map(([k, n]) => `<button data-st="${k}"><span class="dotl ${k}"></span>${n}${pref === k ? ' ' + ic('check', 's') : ''}</button>`).join('')}
  <button data-gt>${ic(tema === 'dark' ? 'sun' : 'moon', 's')} Tema ${tema === 'dark' ? 'terang' : 'gelap'}</button><button data-go="pengaturan">${ic('gear', 's')} Pengaturan</button><button id="plogout">${ic('logout', 's')} Keluar</button>`);
}
function menuBell(a) {
  const l = unreadConvs().sort((x, y) => y.diperbarui - x.diperbarui).slice(0, 6);
  pop(a, `<div class="it b">Notifikasi</div>${l.map(c => `<button data-conv="${esc(c.id)}">${av(nm(c), 's')}<span style="min-width:0"><span class="b">${esc(nm(c))}</span><br><span class="mu s">${esc(c.pesanAkhir)}</span></span></button>`).join('') || '<div class="it mu">Tidak ada pesan baru.</div>'}`);
}
async function ubahStatus(s) { pref = s; const a = $('#bav .st'); if (a) a.className = 'st ' + s; await coba(() => api('hb', { status: s })); toast('Status: ' + s); }
function gantiTema() { tema = tema === 'dark' ? 'light' : 'dark'; lc.set('lc_tema', tema); document.documentElement.dataset.tema = tema; $('meta[name=theme-color]').content = tema === 'dark' ? '#0f0f11' : '#f4f4f5'; if (halaman === 'pengaturan') tampil(true); }
function badges() {
  const n = unreadConvs().length;
  $$('[data-b=chat]').forEach(b => { b.hidden = !n; b.textContent = n > 9 ? '9+' : n; });
  document.title = (n ? `(${n}) ` : '') + 'LiveChat Dashboard';
  $$('.railA [data-go],.railB [data-go],.bottom [data-go]').forEach(b => b.classList.toggle('on', b.dataset.go === aktifMenu(halaman)));
  const st = $('#bav .st'); if (st) st.className = 'st ' + pref;
}

/* ---------- navigasi ---------- */
const rute = () => { const [h, a] = location.hash.replace(/^#\/?/, '').split('/'); return { h: h || '', a: a || '' }; };
const go = (h, a) => { const t = '#/' + h + (a ? '/' + a : ''); if (location.hash === t) tampil(true); else location.hash = t; };
window.addEventListener('hashchange', () => { if (user) { tutupPop(); tampil(); } });
function tampil(paksa) {
  let { h, a } = rute();
  const ok = MENU[user.role].some(m => m[0] === h) || (h === 'widgetedit' && user.role === 'admin');
  if (!ok) h = user.role === 'superadmin' ? 'tenant' : 'dashboard';
  const lama = halaman; halaman = h;
  if (h === 'inbox') { if (a && a !== aktif) { aktif = a; pesanStr = ''; muatPesan().then(() => gambarInbox()); } else if (!a && lama !== 'inbox') aktif = null; }
  $('#mjudul').textContent = JUDUL[h] || '';
  badges(); acts = {};
  HAL[h]($('main'));
  if (!paksa && lama !== h) $('.content').scrollTop = 0;
}
function bindActs(el) { el.onclick = e => { const b = e.target.closest('[data-a]'); if (b && acts[b.dataset.a]) coba(() => acts[b.dataset.a](b.dataset.id, b, e)); }; }

/* ---------- grafik ---------- */
const niceMax = v => v <= 10 ? 10 : Math.ceil(v / 5) * 5;
function gridSvg() { return Array.from({ length: 6 }, (_, i) => `<line x1="0" x2="100" y1="${i * 20}" y2="${i * 20}" stroke="var(--bd)" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>`).join(''); }
function yLabels(mx) { return Array.from({ length: 6 }, (_, i) => `<span class="gy" style="bottom:${i * 20}%">${Math.round(mx / 5 * i * 10) / 10}</span>`).join(''); }
function grafikGaris(seri, labelX, tips, judul, extra = '') {
  const mx = niceMax(Math.max(0, ...seri.flatMap(s => s.vals))), n = Math.max(...seri.map(s => s.vals.length));
  const X = i => n < 2 ? 0 : i / (n - 1) * 100, Y = v => 100 - v / mx * 100;
  const garis = seri.map(s => { const pts = s.vals.map((v, i) => `${X(i).toFixed(2)},${Y(v).toFixed(2)}`).join(' '); return `<polygon points="0,100 ${pts} ${X(s.vals.length - 1).toFixed(2)},100" fill="${s.warna}" opacity=".13"/><polyline points="${pts}" fill="none" stroke="${s.warna}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`; }).join('');
  const hit = tips ? tips.map((t, i) => `<rect x="${(X(i) - 50 / n).toFixed(2)}" y="0" width="${(100 / n).toFixed(2)}" height="100" fill="transparent"><title>${esc(t)}</title></rect>`).join('') : '';
  return `<div class="ch" role="img" aria-label="${esc(judul)}">${yLabels(mx)}<svg viewBox="0 0 100 100" preserveAspectRatio="none">${gridSvg()}${garis}${hit}</svg>${extra}<div class="gx">${labelX.map(l => `<span>${esc(l)}</span>`).join('')}</div></div>${seri.length > 1 ? `<div class="leg">${seri.map(s => `<span><i style="background:${s.warna}"></i>${esc(s.nama)}</span>`).join('')}</div>` : ''}`;
}
function grafikBar(seri, labelX, tips, judul) {
  const n = seri[0].vals.length, tot = Array.from({ length: n }, (_, i) => seri.reduce((a, s) => a + s.vals[i], 0)), mx = niceMax(Math.max(0, ...tot));
  const bars = Array.from({ length: n }, (_, i) => `<div class="bc" title="${esc(tips[i])}">${seri.map(s => `<i style="height:${s.vals[i] / mx * 100}%;background:${s.warna}"></i>`).join('')}</div>`).join('');
  return `<div class="ch" role="img" aria-label="${esc(judul)}">${yLabels(mx)}<svg viewBox="0 0 100 100" preserveAspectRatio="none">${gridSvg()}</svg><div class="bars">${bars}</div><div class="gx">${labelX.map(l => `<span>${esc(l)}</span>`).join('')}</div></div><div class="leg">${seri.map(s => `<span><i style="background:${s.warna}"></i>${esc(s.nama)}</span>`).join('')}</div>`;
}
const ujiLabel = ks => { const f = tglPendek(ks[0]), m = tglPendek(ks[Math.floor(ks.length / 2)]), l = tglPendek(ks[ks.length - 1]); return [f, m, l]; };

/* ---------- statistik ---------- */
const dijawab = c => !!c.agenId;
const terlewat = c => !c.agenId && (c.status === 'closed' || Date.now() - Number(c.dibuat) > 10 * 60000);
const statMap = () => Object.fromEntries(stats.map(s => [s.tanggal, s]));
function chatHarian() { const m = {}; (data.convs || []).forEach(c => { const k = hariKey(c.dibuat), x = m[k] = m[k] || { ans: 0, miss: 0, tot: 0 }; x.tot++; if (dijawab(c)) x.ans++; else if (terlewat(c)) x.miss++; }); return m; }
function trend(now, prev, balik) {
  const pct = prev ? (now - prev) / prev * 100 : (now ? 100 : 0), naik = balik ? pct <= 0 : pct >= 0;
  return `<span class="${naik ? 'up' : 'down'}" style="display:inline-flex;gap:4px;align-items:center">${ic(pct >= 0 ? 'tup' : 'tdown', 's')}${Math.abs(pct).toFixed(1)}%</span>`;
}
function ud(arr) { let u = 0, d = 0; for (let i = 1; i < arr.length; i++) { if (arr[i] > arr[i - 1]) u++; else if (arr[i] < arr[i - 1]) d++; } return `<div class="ud">7 hari terakhir <span class="up">${ic('up')}${u}</span><span class="down">${ic('down')}${d}</span></div>`; }

/* ---------- halaman ---------- */
const kepala = (t, aksi = '') => `<div class="head"><h1>${t}</h1><div class="row">${aksi}</div></div>`;
const kosong = (t, i = 'inbox') => `<div class="empty">${ic(i, 'l')}<p>${t}</p></div>`;
const namaWidget = id => (data.widgets.find(w => w.id === id) || {}).nama || '-';
const namaAgen = id => (data.team.find(u => u.id === id) || {}).nama || '';
async function segarkan() { await sinkron(true); }

function liveGrafikHtml() {
  if (rentang === 'live') {
    const v = liveSeries.length > 1 ? liveSeries : [live.length, live.length], ada = v.some(x => x > 0);
    return grafikGaris([{ vals: v, warna: 'var(--up)', nama: 'Live' }], ['10 mnt lalu', '5 mnt', 'Sekarang'], null, 'Pengunjung live 10 menit terakhir', ada ? '' : `<div class="vazio">${ic('pulse', 'l')}<b>Belum ada pengunjung live</b><span class="s">Pasang widget agar pengunjung muncul di sini.</span></div>`);
  }
  const n = Number(rentang), ks = seriesHari(n), sm = statMap(), v = ks.map(k => (sm[k] || {}).visitors || 0), w = ks.map(k => (sm[k] || {}).views || 0);
  return grafikGaris([{ vals: v, warna: 'var(--up)', nama: 'Pengunjung' }, { vals: w, warna: '#60a5fa', nama: 'Tampilan halaman' }], ujiLabel(ks), ks.map((k, i) => `${tglPendek(k)}: ${v[i]} pengunjung, ${w[i]} tampilan`), 'Pengunjung dan tampilan halaman', v.some(x => x) || w.some(x => x) ? '' : `<div class="vazio">${ic('chart', 'l')}<b>Belum ada data</b></div>`);
}
function updateLive() { const n = $('#liveN'); if (n) { n.textContent = live.length; $('#liveChart').innerHTML = liveGrafikHtml(); } }

const HAL = {
  dashboard(el) {
    const sm = statMap(), hk = seriesHari(8), ch = chatHarian(), hi = hk[7], kem = hk[6];
    const vv = hk.map(k => (sm[k] || {}).visitors || 0), pv = hk.map(k => (sm[k] || {}).views || 0), an = hk.map(k => (ch[k] || {}).ans || 0), ms = hk.map(k => (ch[k] || {}).miss || 0);
    const conv = data.convs, now = Date.now(), w7 = conv.filter(c => now - c.dibuat < 7 * 864e5), p7 = conv.filter(c => now - c.dibuat >= 7 * 864e5 && now - c.dibuat < 14 * 864e5);
    const pers = (a, b) => b ? Math.round(a / b * 1000) / 10 : 0;
    const senti = l => { const r = l.filter(c => c.rating); return pers(r.filter(c => Number(c.rating) >= 4).length, r.length); };
    const v7 = vv.slice(1).reduce((a, b) => a + b, 0), vp = hk.map(k => (sm[k] || {}).visitors || 0);
    const rows = [['Sentimen positif', senti(w7), senti(p7)], ['Keterlibatan', pers(w7.length, vv.slice(1).reduce((a, b) => a + b, 0)), pers(p7.length, 1)], ['Ketersediaan', pers(w7.filter(dijawab).length, w7.length), pers(p7.filter(dijawab).length, p7.length)]];
    const hist = [...conv].sort((a, b) => b.diperbarui - a.diperbarui).slice(0, 8);
    const adm = user.role === 'admin';
    const tips = [
      adm && ['linear-gradient(135deg,#7c3aed,#2563eb)', 'code', 'Pasang widget di website Anda', 'Buat widget, atur tampilan, lalu tempel satu baris kode di website mana pun.', 'Buka Widget', 'widget'],
      ['linear-gradient(135deg,#059669,#0d9488)', 'mega', 'Sapa pengunjung secara proaktif', 'Lihat siapa yang sedang membuka website Anda dan mulai chat lebih dulu.', 'Lihat pengunjung', 'visitors'],
      adm && ['linear-gradient(135deg,#d97706,#dc2626)', 'bolt', 'Otomatiskan balasan', 'Bot kata kunci menjawab pertanyaan umum, trigger menyapa pengunjung otomatis.', 'Buka Otomasi', 'otomasi'],
      ['linear-gradient(135deg,#db2777,#7c3aed)', 'phone', 'Pasang sebagai aplikasi', 'Install dashboard di HP atau desktop agar terbuka seperti aplikasi.', 'Cara pasang', 'pwa']
    ].filter(Boolean);
    el.innerHTML = `<div class="dg">
    <section class="card sc live"><div class="top"><span class="ibox">${ic('pulse')}</span><div><div class="mu">Pengunjung Live</div><div class="big" id="liveN">${live.length}</div></div><span class="grow"></span><select id="rng" aria-label="Rentang grafik"><option value="live">Live sekarang</option><option value="7">7 hari</option><option value="30">30 hari</option></select></div><div id="liveChart">${liveGrafikHtml()}</div></section>
    <section class="card sc"><header>${ic('contacts')} Pengunjung</header><div class="bd"><div class="mu">Hari ini</div><div class="big">${vv[7]}</div>${trend(vv[7], vv[6])}${ud(vv)}</div></section>
    <section class="card sc"><header>${ic('chat')} Chat</header><div class="bd"><div class="two"><div><div class="mu">Dijawab</div><div class="big">${an[7]}</div>${trend(an[7], an[6])}</div><div><div class="mu">Terlewat</div><div class="big">${ms[7]}</div>${trend(ms[7], ms[6], true)}</div></div>${ud(an)}</div></section>
    <section class="card sc"><header>${ic('eye')} Tampilan Halaman</header><div class="bd"><div class="mu">Hari ini</div><div class="big">${pv[7]}</div>${trend(pv[7], pv[6])}${ud(pv)}</div></section>
    <section class="card sc"><header>${ic('chart')} Laporan <a href="#/laporan" class="grow s" style="text-align:right">Selengkapnya</a></header><div class="bd">${rows.map(([n, a, b]) => `<div class="rep"><span>${n}</span><b class="${a >= b ? 'up' : 'down'}">${ic(a >= b ? 'tup' : 'tdown', 's')}${a.toFixed(1)}%</b></div>`).join('')}<div class="mu s">7 hari terakhir dibanding 7 hari sebelumnya</div></div></section>
    <section class="card sc hist"><header>${ic('clock')} Riwayat Chat</header>${hist.length ? `<div class="tabel stack scroll"><table><thead><tr><th>Pengunjung</th><th>Agen</th><th>Waktu</th></tr></thead><tbody>${hist.map(c => `<tr data-a="buka" data-id="${esc(c.id)}"><td data-l="Pengunjung"><div class="vis">${av(nm(c), 's')}<span>${esc(nm(c))}</span></div></td><td data-l="Agen">${dijawab(c) ? `<div class="vis">${av(namaAgen(c.agenId), 's')}<span>${esc(namaAgen(c.agenId))}</span></div>` : '<span class="mu">Belum ditangani</span>'}</td><td data-l="Waktu">${tgl(c.diperbarui)}</td></tr>`).join('')}</tbody></table></div>` : kosong('Belum ada percakapan.')}</section>
    <section class="card sc latest"><header>${ic('mega')} Yang terbaru</header><div class="scroll">${tips.map(t => `<div class="ltl"><div class="tile" style="background:${t[0]}">${ic(t[1], 'l')}</div><div><b>${t[2]}</b><p>${t[3]}</p><button data-a="tip" data-id="${t[5]}">${t[4]}</button></div></div>`).join('')}</div></section></div>`;
    $('#rng').value = rentang; $('#rng').onchange = e => { rentang = e.target.value; updateLive(); };
    acts.buka = id => go('inbox', id);
    acts.tip = id => id === 'pwa' ? infoPwa() : go(id);
    bindActs(el);
  },

  inbox(el) {
    el.innerHTML = `<div class="inbox ${aktif ? 'buka' : ''}">
    <section class="card lst"><div class="sh"><input id="cari" type="search" placeholder="Cari chat..." aria-label="Cari chat" value="${esc(cari)}"></div><div class="tabs" id="tabsI"></div><div class="items" id="list"></div></section>
    <section class="card chat"><header id="kepala"></header><div class="msgs" id="msgs" aria-live="polite"></div>
      <form class="compose" id="comp"><div class="slash" id="slash" hidden></div>
        <div class="seg" role="tablist"><button type="button" data-m="balas" class="on">Balas</button><button type="button" data-m="note">Catatan internal</button></div>
        <textarea id="isi" placeholder="Tulis balasan... (ketik / untuk balasan cepat)" aria-label="Isi pesan"></textarea>
        <div class="bar"><div class="row"><label class="g" style="margin:0"><span class="rb" style="display:inline-grid;place-items:center;cursor:pointer" title="Lampirkan file">${ic('clip')}</span><input type="file" id="file" hidden accept="image/png,image/jpeg,image/webp,image/gif,application/pdf"></label><span id="fn" class="mu s"></span></div><button class="p" id="kirim">${ic('send', 's')} Kirim</button></div></form></section>
    <aside class="card info" id="info"></aside></div>`;
    $('#cari').oninput = e => { cari = e.target.value; gambarInbox(); };
    $('#list').onclick = e => { const b = e.target.closest('.itm'); if (b) go('inbox', b.dataset.id); };
    $('#tabsI').onclick = e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.t; gambarInbox(); } };
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { modeKirim = b.dataset.m; $$('[data-m]').forEach(x => x.classList.toggle('on', x === b)); $('#comp').classList.toggle('note', modeKirim === 'note'); $('#isi').placeholder = modeKirim === 'note' ? 'Catatan hanya terlihat oleh tim...' : 'Tulis balasan... (ketik / untuk balasan cepat)'; });
    $('#file').onchange = e => { const f = e.target.files[0]; $('#fn').textContent = f ? f.name : ''; };
    $('#isi').oninput = e => slash(e.target.value);
    $('#isi').onkeydown = e => {
      if (e.key === 'Tab' && !$('#slash').hidden) { e.preventDefault(); $('#slash button')?.click(); }
      else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); $('#comp').requestSubmit(); }
    };
    $('#slash').onclick = e => { const b = e.target.closest('button'); if (b) { $('#isi').value = b.dataset.t; $('#slash').hidden = true; $('#isi').focus(); } };
    $('#comp').onsubmit = e => {
      e.preventDefault();
      const f = $('#file').files[0], isi = $('#isi').value.trim(), btn = $('#kirim');
      if (!aktif || (!isi && !f)) return;
      btn.disabled = true;
      coba(async () => {
        pesan = await api('reply', { convId: aktif, isi, internal: modeKirim === 'note', file: f ? await bacaFile(f) : null });
        $('#isi').value = ''; $('#file').value = ''; $('#fn').textContent = ''; await segarkan(); pesanStr = ''; gambarInbox();
      }).finally(() => btn.disabled = false);
    };
    $('#kepala').onclick = e => {
      const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k;
      const c = data.convs.find(x => x.id === aktif); if (!c) return;
      const ubah = async p => { await api('updateConv', { convId: aktif, ...p }); await segarkan(); gambarInbox(); };
      if (k === 'back') go('inbox');
      else if (k === 'status') coba(() => ubah({ status: c.status === 'closed' ? 'open' : 'closed' }));
      else if (k === 'ambil') coba(() => ubah({ ambil: true }));
      else if (k === 'tag') form('Tag percakapan', [['tag', 'Tag', 'text', c.tag, null, 'Contoh: pelanggan, komplain, tanya harga']], d => ubah(d));
      else if (k === 'transkrip') transkrip(c);
      else if (k === 'hapus') coba(async () => { if (!await tanya('Hapus percakapan ini beserta semua pesannya?', 'Hapus')) return; await api('deleteConv', { convId: aktif }); go('inbox'); aktif = null; await segarkan(); gambarInbox(); });
    };
    $('#kepala').onchange = e => { if (e.target.id === 'asg') coba(async () => { await api('updateConv', { convId: aktif, agenId: e.target.value }); await segarkan(); gambarInbox(); }); };
    pesanStr = ''; gambarInbox();
  },

  visitors(el) {
    el.innerHTML = kepala('Pengunjung', `<span class="chip ok" id="vc"></span>`) + `<div class="card tabel stack" id="vt"></div><div class="head" style="margin-top:22px"><h2>Riwayat pengunjung</h2><button id="rr">Muat ulang</button></div><div class="card tabel stack" id="vh"></div>`;
    acts.pro = id => { const v = live.find(x => x.id === id); if (!v) return toast('Pengunjung sudah offline.'); modalProaktif(v); };
    acts.chat = id => go('inbox', id);
    bindActs(el);
    $('#rr').onclick = () => coba(muatRiwayat);
    gambarVisitors(); coba(muatRiwayat);
  },

  kontak(el) {
    /* Kontak tersimpan (CRUD penuh) + kontak otomatis dari chat yang belum disimpan */
    const simpan = data.contacts || [], kunci = x => String(x.email || '').toLowerCase() || x.vid || '';
    const adaK = new Set(simpan.flatMap(c => [String(c.email || '').toLowerCase(), c.vid].filter(Boolean)));
    const peta = {};
    [...data.convs].sort((a, b) => a.diperbarui - b.diperbarui).forEach(c => { const k = String(c.email || '').toLowerCase() || c.vid || c.id, o = peta[k] || { n: 0 }; peta[k] = { ...c, n: o.n + 1 }; });
    const auto = Object.values(peta).filter(c => !adaK.has(String(c.email || '').toLowerCase()) && !adaK.has(c.vid)).map(c => ({ auto: true, id: c.id, nama: nm(c), email: c.email || '', vid: c.vid || '', ua: c.ua, n: c.n, diperbarui: c.diperbarui }));
    const jml = c => data.convs.filter(x => (c.email && String(x.email || '').toLowerCase() === c.email) || (c.vid && x.vid === c.vid)).length;
    const all = [...simpan.map(c => ({ ...c, n: jml(c) })), ...auto].sort((a, b) => b.diperbarui - a.diperbarui);
    el.innerHTML = kepala('Kontak', `<button id="csv">${ic('download', 's')} Ekspor CSV</button><button class="p" data-a="baru">${ic('userplus', 's')} Tambah kontak</button>`) + `<div class="mb"><input id="kq" type="search" placeholder="Cari nama, email, telepon, perusahaan, tag..." aria-label="Cari kontak" value="${esc(tabKontak)}"></div><div class="card tabel stack" id="kt"></div>`;
    const gambar = () => {
      const q = tabKontak.toLowerCase(), l = all.filter(c => [c.nama, c.email, c.telepon, c.perusahaan, c.tag, c.vid].join(' ').toLowerCase().includes(q));
      $('#kt').innerHTML = l.length ? `<table><thead><tr><th>Nama</th><th>Email</th><th>Telepon</th><th>Perusahaan</th><th>Tag</th><th>Chat</th><th>Diperbarui</th><th></th></tr></thead><tbody>${l.map(c => `<tr><td data-l="Nama"><div class="vis">${av(c.nama, 's')}<span>${esc(c.nama)}${c.auto ? ' <span class="chip">dari chat</span>' : ''}</span></div></td><td data-l="Email">${esc(c.email || '-')}</td><td data-l="Telepon">${esc(c.telepon || '-')}</td><td data-l="Perusahaan">${esc(c.perusahaan || '-')}</td><td data-l="Tag">${c.tag ? `<span class="chip">${esc(c.tag)}</span>` : '-'}</td><td data-l="Chat">${c.n || 0}</td><td data-l="Diperbarui">${tgl(c.diperbarui)}</td><td><div class="row">${c.n ? `<button data-a="chat" data-id="${esc(c.id)}" aria-label="Buka chat ${esc(c.nama)}">${ic('inbox', 's')}</button>` : ''}${c.auto ? `<button data-a="simpanAuto" data-id="${esc(c.id)}">${ic('plus', 's')} Simpan</button>` : `<button data-a="edit" data-id="${esc(c.id)}" aria-label="Edit ${esc(c.nama)}">${ic('edit', 's')}</button><button class="d" data-a="hapus" data-id="${esc(c.id)}" aria-label="Hapus ${esc(c.nama)}">${ic('trash', 's')}</button>`}</div></td></tr>`).join('')}</tbody></table>` : kosong('Belum ada kontak. Klik Tambah kontak.', 'contacts');
    };
    gambar();
    $('#kq').oninput = e => { tabKontak = e.target.value; gambar(); };
    const f = (c, awal) => form(c ? 'Edit kontak' : 'Tambah kontak', [
      ['nama', 'Nama', 'text', c?.nama || awal?.nama || ''], ['email', 'Email', 'email', c?.email || awal?.email || ''], ['telepon', 'Telepon', 'tel', c?.telepon || ''],
      ['perusahaan', 'Perusahaan', 'text', c?.perusahaan || ''], ['tag', 'Tag', 'text', c?.tag || '', null, 'Contoh: pelanggan, prospek, vip'], ['catatan', 'Catatan', 'area', c?.catatan || '']
    ], async d => { await api('saveContact', { data: { ...d, id: c?.id, vid: c?.vid || awal?.vid || '' } }); await segarkan(); tampil(true); toast('Kontak tersimpan'); });
    acts.baru = () => f(); acts.edit = id => f(simpan.find(c => c.id === id));
    acts.simpanAuto = id => f(null, auto.find(c => c.id === id));
    acts.hapus = async id => { const c = simpan.find(x => x.id === id); if (!await tanya('Hapus kontak ' + c.nama + '? Riwayat chat tidak ikut terhapus.', 'Hapus')) return; await api('remove', { jenis: 'contact', id }); await segarkan(); tampil(true); toast('Kontak dihapus'); };
    acts.chat = id => { const c = all.find(x => x.id === id), cv = data.convs.find(x => x.id === id) || data.convs.find(x => (c.email && String(x.email || '').toLowerCase() === c.email) || (c.vid && x.vid === c.vid)); if (cv) go('inbox', cv.id); }; bindActs(el);
    $('#csv').onclick = () => unduhCsv('kontak.csv', ['Nama', 'Email', 'Telepon', 'Perusahaan', 'Tag', 'Catatan', 'Jumlah chat', 'Diperbarui'], all.map(c => [c.nama, c.email, c.telepon || '', c.perusahaan || '', c.tag || '', c.catatan || '', c.n || 0, new Date(Number(c.diperbarui)).toISOString()]));
  },

  laporan(el) {
    const n = rentangLap, ks = seriesHari(n), set = new Set(ks), sm = statMap(), conv = data.convs.filter(c => set.has(hariKey(c.dibuat))), ch = chatHarian();
    const ans = conv.filter(dijawab), miss = conv.filter(terlewat), resp = ans.map(c => Number(c.responMs)).filter(x => x > 0), rt = conv.filter(c => c.rating).map(c => Number(c.rating));
    const vis = ks.reduce((a, k) => a + ((sm[k] || {}).visitors || 0), 0), vw = ks.reduce((a, k) => a + ((sm[k] || {}).views || 0), 0);
    const kpi = [['Total chat', conv.length], ['Dijawab', ans.length], ['Terlewat', miss.length], ['Respon pertama (rata-rata)', resp.length ? durasi(rata(resp)) : '-'], ['Rating (rata-rata)', rt.length ? rata(rt).toFixed(1) + ' / 5' : '-'], ['Pengunjung', vis], ['Tampilan halaman', vw]];
    const dist = [5, 4, 3, 2, 1].map(s => [s, rt.filter(x => x === s).length]), mxd = Math.max(1, ...dist.map(d => d[1]));
    const agen = data.team.map(u => { const l = conv.filter(c => c.agenId === u.id), r = l.map(c => Number(c.responMs)).filter(x => x > 0), q = l.filter(c => c.rating).map(c => Number(c.rating)); return [u, l.length, r.length ? durasi(rata(r)) : '-', q.length ? rata(q).toFixed(1) : '-']; }).filter(a => a[1]);
    const hal = {}; conv.forEach(c => { const k = c.halaman || '/'; hal[k] = (hal[k] || 0) + 1; });
    const topHal = Object.entries(hal).sort((a, b) => b[1] - a[1]).slice(0, 6);
    el.innerHTML = kepala('Laporan', `<div class="seg"><button data-r="7" class="${n === 7 ? 'on' : ''}">7 hari</button><button data-r="30" class="${n === 30 ? 'on' : ''}">30 hari</button></div><button id="csv">${ic('download', 's')} Ekspor chat</button>`) +
      `<div class="grid mb" style="grid-template-columns:repeat(auto-fill,minmax(170px,1fr))">${kpi.map(([a, b]) => `<div class="card kpi"><div class="mu s">${a}</div><div class="n">${b}</div></div>`).join('')}</div>
      <div class="two mb" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
      <section class="card sc"><header>${ic('chat')} Chat per hari</header><div style="padding-top:16px">${grafikBar([{ nama: 'Dijawab', warna: 'var(--up)', vals: ks.map(k => (ch[k] || {}).ans || 0) }, { nama: 'Terlewat', warna: 'var(--down)', vals: ks.map(k => (ch[k] || {}).miss || 0) }, { nama: 'Menunggu', warna: '#a1a1aa', vals: ks.map(k => Math.max(0, ((ch[k] || {}).tot || 0) - ((ch[k] || {}).ans || 0) - ((ch[k] || {}).miss || 0))) }], ujiLabel(ks), ks.map(k => `${tglPendek(k)}: ${(ch[k] || {}).tot || 0} chat`), 'Chat per hari')}</div></section>
      <section class="card sc"><header>${ic('eye')} Pengunjung dan tampilan halaman</header><div style="padding-top:16px">${grafikGaris([{ vals: ks.map(k => (sm[k] || {}).visitors || 0), warna: 'var(--up)', nama: 'Pengunjung' }, { vals: ks.map(k => (sm[k] || {}).views || 0), warna: '#60a5fa', nama: 'Tampilan halaman' }], ujiLabel(ks), ks.map(k => `${tglPendek(k)}: ${(sm[k] || {}).visitors || 0} pengunjung`), 'Pengunjung dan tampilan halaman')}</div></section></div>
      <div class="two mb" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
      <section class="card sc"><header>${ic('star')} Distribusi rating</header><div class="bd">${dist.map(([s, c]) => `<div class="row" style="margin:8px 0"><span style="width:72px;white-space:nowrap">${s} bintang</span><div style="flex:1;background:var(--card2);border-radius:99px;height:10px;overflow:hidden"><div style="width:${c / mxd * 100}%;height:100%;background:var(--warn)"></div></div><b style="width:28px;text-align:right">${c}</b></div>`).join('')}</div></section>
      <section class="card sc"><header>${ic('globe')} Halaman asal chat</header><div class="bd">${topHal.map(([h, c]) => `<div class="rep"><span style="overflow-wrap:anywhere">${esc(h)}</span><b>${c}</b></div>`).join('') || '<span class="mu">Belum ada data.</span>'}</div></section></div>
      <section class="card sc"><header>${ic('team')} Performa agen</header>${agen.length ? `<div class="tabel stack"><table><thead><tr><th>Agen</th><th>Chat ditangani</th><th>Respon pertama</th><th>Rating</th></tr></thead><tbody>${agen.map(([u, a, b, c]) => `<tr><td data-l="Agen"><div class="vis">${av(u.nama, 's', presence[u.id] || '')}<span>${esc(u.nama)}</span></div></td><td data-l="Chat">${a}</td><td data-l="Respon">${b}</td><td data-l="Rating">${c}</td></tr>`).join('')}</tbody></table></div>` : kosong('Belum ada chat yang ditangani pada periode ini.', 'team')}</section>
      <p class="mu s">Laporan dihitung dari ${data.convs.length} chat terbaru yang dimuat (maksimal 500). Chat "terlewat" adalah chat tanpa balasan agen yang sudah ditutup atau menunggu lebih dari 10 menit.</p>`;
    $$('[data-r]', el).forEach(b => b.onclick = () => { rentangLap = Number(b.dataset.r); tampil(true); });
    $('#csv').onclick = () => unduhCsv('chat.csv', ['ID', 'Pengunjung', 'Email', 'Halaman', 'Agen', 'Status', 'Rating', 'Respon pertama (detik)', 'Dibuat'], conv.map(c => [c.id, nm(c), c.email, c.halaman, namaAgen(c.agenId), c.status, c.rating, c.responMs > 0 ? Math.round(c.responMs / 1000) : '', new Date(Number(c.dibuat)).toISOString()]));
  },

  otomasi(el) {
    el.innerHTML = kepala('Otomasi') + `<div class="card"><div class="tabs"><button data-t="bot" class="${tabOto === 'bot' ? 'on' : ''}">Bot kata kunci</button><button data-t="trigger" class="${tabOto === 'trigger' ? 'on' : ''}">Trigger proaktif</button></div><div class="pad" id="oto"></div></div>`;
    $$('[data-t]', el).forEach(b => b.onclick = () => { tabOto = b.dataset.t; tampil(true); });
    const o = $('#oto');
    const wOpt = [['', 'Semua widget'], ...data.widgets.map(w => [w.id, w.nama])];
    if (tabOto === 'bot') {
      o.innerHTML = `<div class="head"><p class="mu" style="margin:0;max-width:640px">Bot membalas otomatis bila pesan pengunjung mengandung salah satu kata kunci. Pisahkan beberapa kata dengan koma.</p><button class="p" data-a="baru">${ic('plus', 's')} Tambah aturan</button></div>` +
        (data.bots.length ? `<div class="tabel stack"><table><thead><tr><th>Kata kunci</th><th>Balasan</th><th>Widget</th><th>Status</th><th></th></tr></thead><tbody>${data.bots.map(b => `<tr><td data-l="Kata kunci">${esc(b.kata)}</td><td data-l="Balasan">${esc(b.balasan)}</td><td data-l="Widget">${b.widgetId ? esc(namaWidget(b.widgetId)) : 'Semua'}</td><td data-l="Status"><span class="chip ${b.aktif ? 'ok' : ''}">${b.aktif ? 'Aktif' : 'Mati'}</span></td><td><button data-a="edit" data-id="${esc(b.id)}" aria-label="Edit">${ic('edit', 's')}</button> <button class="d" data-a="hapus" data-id="${esc(b.id)}" aria-label="Hapus">${ic('trash', 's')}</button></td></tr>`).join('')}</tbody></table></div>` : kosong('Belum ada aturan bot.', 'bot'));
      const f = (b = { aktif: '1' }) => form('Aturan bot', [['kata', 'Kata kunci (pisahkan koma)', 'text', b.kata], ['balasan', 'Balasan otomatis', 'area', b.balasan], ['widgetId', 'Widget', 'pilih', b.widgetId || '', wOpt], ['aktif', 'Aktif', 'cek', b.aktif]], async d => { await api('saveBot', { data: { ...d, id: b.id } }); await segarkan(); tampil(true); toast('Tersimpan'); });
      acts.baru = () => f(); acts.edit = id => f(data.bots.find(b => b.id === id)); acts.hapus = id => hapus('bot', id);
    } else {
      o.innerHTML = `<div class="head"><p class="mu" style="margin:0;max-width:640px">Trigger memunculkan sapaan di pojok widget setelah pengunjung berada di halaman tertentu selama beberapa detik. Cocok untuk halaman produk atau harga.</p><button class="p" data-a="baru">${ic('plus', 's')} Tambah trigger</button></div>` +
        (data.triggers.length ? `<div class="tabel stack"><table><thead><tr><th>Nama</th><th>URL mengandung</th><th>Jeda</th><th>Pesan</th><th>Status</th><th></th></tr></thead><tbody>${data.triggers.map(t => `<tr><td data-l="Nama">${esc(t.nama)}</td><td data-l="URL">${esc(t.url || 'Semua halaman')}</td><td data-l="Jeda">${esc(t.jeda)} dtk</td><td data-l="Pesan">${esc(t.pesan)}</td><td data-l="Status"><span class="chip ${t.aktif ? 'ok' : ''}">${t.aktif ? 'Aktif' : 'Mati'}</span></td><td><button data-a="edit" data-id="${esc(t.id)}" aria-label="Edit">${ic('edit', 's')}</button> <button class="d" data-a="hapus" data-id="${esc(t.id)}" aria-label="Hapus">${ic('trash', 's')}</button></td></tr>`).join('')}</tbody></table></div>` : kosong('Belum ada trigger.', 'mega'));
      const f = (t = { aktif: '1', jeda: 10 }) => form('Trigger proaktif', [['nama', 'Nama', 'text', t.nama], ['url', 'URL mengandung (kosong = semua halaman)', 'text', t.url, null, 'Contoh: /produk'], ['jeda', 'Muncul setelah (detik)', 'number', t.jeda], ['pesan', 'Pesan sapaan', 'area', t.pesan], ['widgetId', 'Widget', 'pilih', t.widgetId || '', wOpt], ['aktif', 'Aktif', 'cek', t.aktif]], async d => { await api('saveTrigger', { data: { ...d, id: t.id } }); await segarkan(); tampil(true); toast('Tersimpan'); });
      acts.baru = () => f(); acts.edit = id => f(data.triggers.find(t => t.id === id)); acts.hapus = id => hapus('trigger', id);
    }
    bindActs(el);
  },

  /* ---- Chat Widget: editor berseksi ala tawk.to, pratinjau langsung, kode siap salin per ID ---- */
  widgetedit() { go('widget', rute().a); },
  widget(el) {
    const ws = data.widgets, id = rute().a || (ws[0] ? ws[0].id : 'baru'), baru = id === 'baru';
    const DEF = { nama: '', judul: 'Chat dengan kami', warna: '#15803d', posisi: 'kanan', sapaan: 'Halo! Ada yang bisa kami bantu?', pesanOffline: 'Kami sedang offline. Tinggalkan pesan dan email Anda, kami akan membalas secepatnya.', jamBuka: '08:00', jamTutup: '17:00', hari: '1,2,3,4,5,6', domain: '', prechat: 'opsional', lampiran: '1', modeOnline: 'keduanya', pelacakan: '1', aktif: '1', bentuk: 'bulat', ukuran: 'sedang', jarakX: 20, jarakY: 20, tema: 'terang', gaya: 'solid', teksLauncher: '', bahasa: 'id', placeholder: '', bukaOtomatis: '', sembunyiOffline: '', sembunyiDesktop: '', sembunyiMobile: '', tanpaSuara: '', tanpaRating: '', aksiKlik: 'buka', urlTampil: '', urlSembunyi: '' };
    if (!baru && !ws.some(x => x.id === id)) return go('widget');
    const w = baru ? { ...DEF } : { ...DEF, ...ws.find(x => x.id === id) };
    const hr = String(w.hari || '').split(','), HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const pilihan = (n, arr) => `<select name="${n}">${arr.map(([k, t]) => `<option value="${k}" ${String(w[n]) === k ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    const sak = (n, t, h) => `<label class="sak"><span><b>${t}</b><span class="hint">${h}</span></span><input type="checkbox" role="switch" name="${n}" ${w[n] ? 'checked' : ''}></label>`;
    const rng = (n, t, a, b, u) => `<label>${t}: <output data-o="${n}">${esc(w[n])}${u}</output><input type="range" name="${n}" min="${a}" max="${b}" value="${esc(w[n])}" data-u="${u}"></label>`;
    const sec = (k, i, t, d, isi) => `<section class="card pad ws" id="s-${k}"><div class="wsh"><span class="wsi">${ic(i, 's')}</span><div><h2>${t}</h2><p class="mu s">${d}</p></div></div>${isi}</section>`;
    const basis = new URL('widget.js', location.href).href, api_ = IS_PREVIEW ? 'preview' : GAS_URL;
    const kodeA = () => `<script src="${basis}" data-widget-id="${w.id}" data-api="${api_}" async></script>`;
    const kodeB = () => `<!-- Start of LiveChat Script -->\n<script type="text/javascript">\n(function () {\n  var s = document.createElement("script");\n  s.async = true;\n  s.src = "${basis}";\n  s.setAttribute("data-widget-id", "${w.id}");\n  s.setAttribute("data-api", "${api_}");\n  document.body.appendChild(s);\n})();\n</script>\n<!-- End of LiveChat Script -->`;
    const linkLangsung = () => new URL('chat.html', location.href).href + '?w=' + w.id;
    const opsi = ws.map(x => `<option value="${esc(x.id)}" ${x.id === id ? 'selected' : ''}>${esc(x.nama)}${x.aktif ? '' : ' (nonaktif)'}</option>`).join('') + `<option value="baru" ${baru ? 'selected' : ''}>+ Widget baru</option>`;
    const kodeHtml = baru ? '<p class="mu">Simpan widget terlebih dahulu. ID dan kode pemasangan dibuat otomatis setelah tersimpan.</p>' : `
      <div class="row between" style="margin-bottom:6px"><div class="seg" id="kt"><button type="button" class="on" data-k="a">Script biasa</button><button type="button" data-k="b">Loader async</button></div><span class="mu s">Kode ini khusus widget <b>${esc(w.nama)}</b> (ID <code>${esc(w.id)}</code>)</span></div>
      <pre id="kode" tabindex="0" aria-label="Kode pemasangan widget"></pre>
      <div class="row"><button class="p" id="salin">${ic('copy', 's')} Salin kode</button><button type="button" id="kirimdev">${ic('msg', 's')} Kirim ke developer</button>${IS_PREVIEW ? '<a class="btn" href="demo.html" target="_blank" rel="noopener">Buka web demo</a>' : ''}</div>
      <details class="panduan"><summary>Cara memasang di platform Anda</summary>
        <p><b>Blogger:</b> Tema, tombol panah di samping Sesuaikan, Edit HTML, tempel kode tepat sebelum <code>&lt;/body&gt;</code>, lalu simpan.</p>
        <p><b>WordPress:</b> pasang plugin penyisip kode (misalnya WPCode), tambahkan snippet HTML di Footer untuk seluruh situs.</p>
        <p><b>HTML biasa:</b> tempel sebelum <code>&lt;/body&gt;</code> di setiap halaman yang ingin ada chat-nya.</p>
        <p><b>Wix, Shopify, Webflow:</b> cari menu Custom Code atau Tracking, tempel di bagian body akhir.</p></details>
      <label style="margin-top:12px">Tautan chat langsung<span class="hint">Halaman chat penuh tanpa perlu memasang kode. Bagikan lewat WhatsApp, Instagram, atau email.</span><span class="pw"><input id="lnk" readonly value="${esc(linkLangsung())}"><button type="button" class="eye g" id="salinlnk" aria-label="Salin tautan">${ic('copy', 's')}</button></span></label>`;
    el.innerHTML = kepala('Chat Widget', `<button class="p" data-a="baru">${ic('plus', 's')} Tambah widget</button>`) + `
    ${!baru && !w.aktif ? `<div class="card pad" style="border-color:var(--warn,#d97706)"><b>Widget ini nonaktif</b><p class="mu s" style="margin:4px 0 8px">Pengunjung tidak akan melihat tombol chat dan tautan chat langsung akan menampilkan "Widget tidak aktif".</p><button class="p" data-a="onoff" data-id="${esc(w.id)}">Aktifkan sekarang</button></div>` : ''}<div class="card pad wpick"><label for="wsel" class="b">Widget</label><select id="wsel">${opsi}</select>${baru ? '<span class="chip warn">Belum disimpan</span>' : `<span class="chip ${w.aktif ? 'ok' : ''}">${w.aktif ? 'Aktif' : 'Nonaktif'}</span><button class="d" data-a="hapus" data-id="${esc(w.id)}" aria-label="Hapus widget">${ic('trash', 's')} Hapus</button>`}</div>
    <div class="ed"><form id="wf" class="wcol" novalidate>
      ${sec('info', 'gear', 'Informasi widget', 'Nama internal, status, dan ID unik widget.', `<label>Nama widget<input name="nama" value="${esc(w.nama)}" required maxlength="60"></label>${sak('aktif', 'Widget aktif', 'Matikan untuk menyembunyikan widget di semua web tanpa menghapus kode.')}${baru ? '' : `<label>Widget ID<span class="pw"><input readonly value="${esc(w.id)}"><button type="button" class="eye g" id="salinid" aria-label="Salin ID">${ic('copy', 's')}</button></span></label>`}`)}
      ${sec('kode', 'code', 'Kode widget', 'Tergenerate otomatis sesuai ID widget yang dipilih. Siap salin.', kodeHtml)}
      ${sec('tampil', 'sun', 'Tampilan', 'Warna, bentuk, ukuran, dan posisi widget pada website Anda.', `
        <label>Warna utama<span class="hint">Warna teks menyesuaikan otomatis agar tetap terbaca.</span><div class="row"><input type="color" name="warna" value="${esc(w.warna)}"><span class="sw">${['#15803d', '#1d4ed8', '#6d28d9', '#be185d', '#c2410c', '#0f766e', '#111827'].map(c => `<button type="button" data-c="${c}" style="background:${c}" aria-label="Warna ${c}"></button>`).join('')}</span></div></label>
        <div class="two"><label>Gaya header${pilihan('gaya', [['solid', 'Warna solid'], ['gradasi', 'Gradasi']])}</label><label>Tema panel chat${pilihan('tema', [['terang', 'Terang'], ['gelap', 'Gelap'], ['otomatis', 'Ikut perangkat']])}</label></div>
        <div class="two"><label>Bentuk tombol${pilihan('bentuk', [['bulat', 'Bulat'], ['kotak', 'Kotak membulat']])}</label><label>Ukuran tombol${pilihan('ukuran', [['kecil', 'Kecil'], ['sedang', 'Sedang'], ['besar', 'Besar']])}</label></div>
        <div class="two"><label>Posisi${pilihan('posisi', [['kanan', 'Kanan bawah'], ['kiri', 'Kiri bawah']])}</label><label>Label di tombol<input name="teksLauncher" value="${esc(w.teksLauncher)}" maxlength="24" placeholder="Contoh: Chat dengan kami"><span class="hint">Kosong = hanya ikon.</span></label></div>
        <div class="two">${rng('jarakX', 'Jarak dari tepi samping', 0, 120, ' px')}${rng('jarakY', 'Jarak dari bawah', 0, 120, ' px')}</div>`)}
      ${sec('konten', 'msg', 'Konten', 'Bahasa dan teks yang dilihat pengunjung.', `
        <div class="two"><label>Bahasa antarmuka${pilihan('bahasa', [['id', 'Bahasa Indonesia'], ['en', 'English']])}</label><label>Form nama dan email${pilihan('prechat', [['opsional', 'Opsional'], ['wajib', 'Wajib diisi'], ['tidak', 'Tidak ditampilkan']])}</label></div>
        <label>Judul header chat<input name="judul" value="${esc(w.judul)}" maxlength="60"></label>
        <label>Sapaan saat online<textarea name="sapaan" rows="2">${esc(w.sapaan)}</textarea></label>
        <label>Pesan saat offline<textarea name="pesanOffline" rows="2">${esc(w.pesanOffline)}</textarea></label>
        <label>Teks kolom pesan<input name="placeholder" value="${esc(w.placeholder)}" maxlength="60" placeholder="Kosong = teks bawaan sesuai bahasa"></label>`)}
      ${sec('jadwal', 'clock', 'Jadwal', 'Kapan widget dinyatakan online.', `
        <div class="two"><label>Jam buka<input type="time" name="jamBuka" value="${esc(w.jamBuka)}"></label><label>Jam tutup<input type="time" name="jamTutup" value="${esc(w.jamTutup)}"></label></div>
        <fieldset style="border:0;padding:0;margin:0 0 12px"><legend class="b s" style="padding:0;margin-bottom:6px">Hari kerja</legend><div class="days">${HARI.map((h, i) => `<label class="cek"><input type="checkbox" name="hari" value="${i}" ${hr.includes(String(i)) ? 'checked' : ''}>${h}</label>`).join('')}</div></fieldset>
        <label>Status online ditentukan oleh${pilihan('modeOnline', [['keduanya', 'Jam kerja dan ada agen online (disarankan)'], ['jadwal', 'Hanya jam kerja'], ['agen', 'Hanya ada agen online']])}</label>`)}
      ${sec('perilaku', 'bolt', 'Perilaku widget', 'Interaksi, notifikasi, dan fitur yang tersedia untuk pengunjung.', `
        <label>Saat tombol diklik${pilihan('aksiKlik', [['buka', 'Buka panel chat di halaman'], ['tab', 'Buka chat di tab baru (tautan langsung)']])}</label>
        <label>Buka otomatis setelah (detik)<input type="number" name="bukaOtomatis" min="0" max="600" value="${esc(w.bukaOtomatis)}" placeholder="0 = tidak otomatis"><span class="hint">Hanya di layar lebar, satu kali per sesi, dan tidak jika pengunjung sudah punya chat.</span></label>
        ${sak('tanpaSuara', 'Matikan bunyi notifikasi', 'Tidak ada bunyi saat pesan baru masuk di widget.')}
        ${sak('tanpaRating', 'Matikan penilaian chat', 'Sembunyikan bintang penilaian setelah chat selesai.')}
        ${sak('lampiran', 'Izinkan kirim gambar dan PDF', 'Tombol klip muncul di kolom pesan (maks. 2 MB).')}
        ${sak('pelacakan', 'Lacak pengunjung live', 'Tampilkan pengunjung online dan halaman yang dibuka di dashboard.')}`)}
      ${sec('visibilitas', 'eye', 'Visibilitas', 'Kapan tombol widget disembunyikan.', `
        ${sak('sembunyiOffline', 'Sembunyikan saat offline', 'Widget tidak tampil di luar jam kerja atau tanpa agen online.')}
        ${sak('sembunyiDesktop', 'Sembunyikan di desktop', 'Hanya tampil di HP dan tablet.')}
        ${sak('sembunyiMobile', 'Sembunyikan di HP dan tablet', 'Hanya tampil di desktop.')}`)}
      ${sec('batas', 'lock', 'Pembatasan akses', 'Batasi domain dan halaman tempat widget boleh muncul.', `
        <label>Domain yang diizinkan<input name="domain" value="${esc(w.domain)}" placeholder="contoh.com, toko.contoh.com"><span class="hint">Kosong = semua domain. Subdomain ikut diizinkan. Tautan chat langsung tidak terpengaruh.</span></label>
        <label>Hanya tampil di halaman yang URL-nya mengandung<input name="urlTampil" value="${esc(w.urlTampil)}" placeholder="/produk, /kontak"><span class="hint">Pisahkan dengan koma. Kosong = semua halaman.</span></label>
        <label>Sembunyikan di halaman yang URL-nya mengandung<input name="urlSembunyi" value="${esc(w.urlSembunyi)}" placeholder="/checkout, /admin"></label>`)}
      <div class="savebar"><span id="ubah" class="mu s" aria-live="polite">${baru ? 'Widget baru' : 'Tidak ada perubahan'}</span><button type="button" id="reset">Batalkan</button><button class="p" id="simpan">${ic('check', 's')} Simpan widget</button></div>
    </form>
    <aside class="pvcol"><div class="card pad"><div class="row between"><h2>Pratinjau langsung</h2><div class="seg" id="pvd"><button type="button" class="on" data-d="desktop" aria-label="Desktop">${ic('monitor', 's')}</button><button type="button" data-d="mobile" aria-label="HP">${ic('phone', 's')}</button></div></div>
      <div class="row" style="margin:10px 0"><label class="cek" style="margin:0"><input type="checkbox" id="pvp" checked>Panel terbuka</label><label class="cek" style="margin:0"><input type="checkbox" id="pvo" checked>Online</label></div>
      <div class="pvbox" id="pvbox"><iframe id="pvf" src="preview-widget.html" title="Pratinjau widget" loading="lazy"></iframe></div>
      <p class="mu s">Pratinjau memakai kode widget asli, jadi tampilannya sama persis dengan di website.</p></div></aside></div>
    ${ws.length ? `<section class="card tabel stack" style="margin-top:16px"><div class="pad"><h2>Semua widget terdaftar</h2><p class="mu s">Setiap widget punya ID dan kode sendiri. Pilih Salin kode untuk widget mana pun.</p></div><table><thead><tr><th>Nama</th><th>ID</th><th>Status</th><th>Chat</th><th></th></tr></thead><tbody>${ws.map(x => `<tr><td data-l="Nama"><span class="row"><span style="width:12px;height:12px;border-radius:50%;background:${esc(x.warna)}"></span><b>${esc(x.nama)}</b></span></td><td data-l="ID"><code>${esc(x.id)}</code></td><td data-l="Status"><button data-a="onoff" data-id="${esc(x.id)}" aria-label="${x.aktif ? 'Nonaktifkan' : 'Aktifkan'} ${esc(x.nama)}"><span class="chip ${x.aktif ? 'ok' : ''}">${x.aktif ? 'Aktif' : 'Nonaktif'}</span> ${x.aktif ? 'Matikan' : 'Aktifkan'}</button></td><td data-l="Chat">${data.convs.filter(c => c.widgetId === x.id).length}</td><td><div class="row"><button data-a="salinx" data-id="${esc(x.id)}">${ic('copy', 's')} Salin kode</button><button data-a="pilih" data-id="${esc(x.id)}">${ic('edit', 's')} Edit</button></div></td></tr>`).join('')}</tbody></table></section>` : ''}`;

    const f = $('#wf'), awal = JSON.stringify(ambilW());
    function ambilW() {
      const cek = n => f.elements[n].checked, v = n => f.elements[n].value;
      return { nama: v('nama'), judul: v('judul'), sapaan: v('sapaan'), pesanOffline: v('pesanOffline'), warna: v('warna'), posisi: v('posisi'), prechat: v('prechat'), jamBuka: v('jamBuka'), jamTutup: v('jamTutup'), hari: $$('[name=hari]:checked', f).map(x => x.value).join(','), modeOnline: v('modeOnline'), domain: v('domain'), lampiran: cek('lampiran'), pelacakan: cek('pelacakan'), aktif: cek('aktif'), bentuk: v('bentuk'), ukuran: v('ukuran'), jarakX: v('jarakX'), jarakY: v('jarakY'), tema: v('tema'), gaya: v('gaya'), teksLauncher: v('teksLauncher'), bahasa: v('bahasa'), placeholder: v('placeholder'), bukaOtomatis: v('bukaOtomatis'), sembunyiOffline: cek('sembunyiOffline'), sembunyiDesktop: cek('sembunyiDesktop'), sembunyiMobile: cek('sembunyiMobile'), tanpaSuara: cek('tanpaSuara'), tanpaRating: cek('tanpaRating'), aksiKlik: v('aksiKlik'), urlTampil: v('urlTampil'), urlSembunyi: v('urlSembunyi') };
    }
    const pv = $('#pvf'); let pvSiap = false;
    const kirimPv = () => { if (!pvSiap || !pv.contentWindow) return; const d = ambilW(); pv.contentWindow.postMessage({ lc: 'cfg', cfg: { ...d, jarakX: Number(d.jarakX), jarakY: Number(d.jarakY), bukaOtomatis: 0, online: $('#pvo').checked, pvPanel: $('#pvp').checked } }, location.origin); };
    const onMsg = e => { if (e.origin === location.origin && e.data && e.data.lc === 'ready' && e.source === pv.contentWindow) { pvSiap = true; kirimPv(); } };
    window.removeEventListener('message', window.__wMsg || (() => {})); window.__wMsg = onMsg; window.addEventListener('message', onMsg);
    const perubahan = () => { $$('[data-o]', f).forEach(o => o.textContent = f.elements[o.dataset.o].value + f.elements[o.dataset.o].dataset.u); const b = JSON.stringify(ambilW()) !== awal || baru; $('#ubah').textContent = baru ? 'Widget baru' : b ? 'Ada perubahan yang belum disimpan' : 'Tidak ada perubahan'; kirimPv(); };
    f.oninput = f.onchange = perubahan; $('#pvp').onchange = $('#pvo').onchange = kirimPv;
    $$('[data-c]', f).forEach(b => b.onclick = () => { f.warna.value = b.dataset.c; perubahan(); });
    $('#pvd').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('button', $('#pvd')).forEach(x => x.classList.toggle('on', x === b)); $('#pvbox').className = 'pvbox ' + (b.dataset.d === 'mobile' ? 'mob' : ''); };
    $('#wsel').onchange = e => go('widget', e.target.value);
    $('#reset').onclick = () => tampil(true);
    if (!baru) {
      let mode = 'a'; const tulis = () => { $('#kode').textContent = mode === 'a' ? kodeA() : kodeB(); $$('button', $('#kt')).forEach(b => b.classList.toggle('on', b.dataset.k === mode)); };
      tulis(); $('#kt').onclick = e => { const b = e.target.closest('button'); if (b) { mode = b.dataset.k; tulis(); } };
      const salin = (t, m) => navigator.clipboard.writeText(t).then(() => toast(m), () => toast('Salin manual dari kotak'));
      $('#salin').onclick = () => salin(mode === 'a' ? kodeA() : kodeB(), 'Kode widget disalin');
      $('#salinid').onclick = () => salin(w.id, 'ID disalin'); $('#salinlnk').onclick = () => salin(linkLangsung(), 'Tautan disalin');
      $('#kirimdev').onclick = () => { location.href = 'mailto:?subject=' + encodeURIComponent('Pasang LiveChat: ' + w.nama) + '&body=' + encodeURIComponent('Mohon tempel kode berikut sebelum </body> pada website:\n\n' + (mode === 'a' ? kodeA() : kodeB())); };
    }
    f.onsubmit = e => {
      e.preventDefault(); if (!f.nama.value.trim()) { toast('Nama widget wajib diisi.'); f.nama.focus(); return; }
      const btn = $('#simpan'); btn.disabled = true;
      coba(async () => { const r = await api('saveWidget', { data: { ...ambilW(), id: baru ? undefined : id } }); await segarkan(); toast('Widget tersimpan'); if (baru) go('widget', r.id); else tampil(true); }).finally(() => btn.disabled = false);
    };
    acts.baru = () => go('widget', 'baru'); acts.hapus = async i => { await hapus('widget', i); go('widget'); };
    acts.pilih = i => { go('widget', i); $('.content').scrollTop = 0; };
    acts.onoff = i => { const x = ws.find(q => q.id === i); coba(async () => { await api('saveWidget', { data: { ...x, id: x.id, aktif: x.aktif ? '' : '1' } }); await segarkan(); tampil(true); toast(x.aktif ? 'Widget dimatikan' : 'Widget diaktifkan'); }); };
    acts.salinx = i => { const x = ws.find(q => q.id === i); navigator.clipboard.writeText(`<script src="${basis}" data-widget-id="${x.id}" data-api="${api_}" async></script>`).then(() => toast('Kode ' + x.nama + ' disalin'), () => toast('Gagal menyalin')); };
    bindActs(el);
  },

  cepat(el) {
    el.innerHTML = kepala('Balasan cepat', `<button class="p" data-a="baru">${ic('plus', 's')} Tambah</button>`) + `<p class="mu">Di kolom balasan, ketik <b>/</b> lalu nama shortcut untuk menyisipkan balasan.</p>` + `<div class="card tabel stack">${data.quick.length ? `<table><thead><tr><th>Shortcut</th><th>Isi</th><th></th></tr></thead><tbody>${data.quick.map(q => `<tr><td data-l="Shortcut"><b>/${esc(q.shortcut)}</b></td><td data-l="Isi">${esc(q.isi)}</td><td><button data-a="edit" data-id="${esc(q.id)}" aria-label="Edit">${ic('edit', 's')}</button> <button class="d" data-a="hapus" data-id="${esc(q.id)}" aria-label="Hapus">${ic('trash', 's')}</button></td></tr>`).join('')}</tbody></table>` : kosong('Belum ada balasan cepat.', 'keyboard')}</div>`;
    const f = (q = {}) => form('Balasan cepat', [['shortcut', 'Shortcut (tanpa /)', 'text', q.shortcut], ['isi', 'Isi balasan', 'area', q.isi]], async d => { await api('saveQuick', { data: { ...d, id: q.id } }); await segarkan(); tampil(true); toast('Tersimpan'); });
    acts.baru = () => f(); acts.edit = id => f(data.quick.find(q => q.id === id)); acts.hapus = id => hapus('quick', id);
    bindActs(el);
  },

  tim(el) {
    const ags = data.users;
    el.innerHTML = kepala('Tim', `<button class="p" data-a="agenBaru">${ic('userplus', 's')} Tambah agen</button>`) + `<div class="card tabel stack"><table><thead><tr><th>Nama</th><th>Username</th><th>Peran</th><th>Widget</th><th>Status</th><th></th></tr></thead><tbody>${ags.map(u => `<tr><td data-l="Nama"><div class="vis">${av(u.nama, 's', presence[u.id] || '')}<span>${esc(u.nama)}</span></div></td><td data-l="Username">${esc(u.username)}</td><td data-l="Peran">${esc(u.role)}</td><td data-l="Widget">${u.widgets ? esc(u.widgets.split(',').map(namaWidget).join(', ')) : 'Semua'}</td><td data-l="Status"><span class="chip ${u.status === 'aktif' ? 'ok' : 'bad'}">${esc(u.status)}</span> <span class="mu s">${presence[u.id] || 'offline'}</span></td><td><div class="row"><button data-a="edit" data-id="${esc(u.id)}" aria-label="Edit ${esc(u.nama)}">${ic('edit', 's')}</button>${u.role === 'admin' || u.id === user.id ? '' : `<button class="d" data-a="hapusAgen" data-id="${esc(u.id)}" aria-label="Hapus ${esc(u.nama)}">${ic('trash', 's')}</button>`}</div></td></tr>`).join('')}</tbody></table></div>`;
    const f = u => form(u ? 'Edit agen' : 'Tambah agen', [
      ...(u ? [] : [['username', 'Username']]), ['nama', 'Nama', 'text', u?.nama], ['password', u ? 'Password baru (kosongkan bila tetap)' : 'Password (minimal 8 karakter)', 'password'],
      ['widgets', 'Widget yang ditangani', 'multi', u?.widgets || '', data.widgets.map(w => [w.id, w.nama]), 'Tidak dicentang = semua widget'],
      ...(u && u.id !== user.id ? [['status', 'Status akun', 'pilih', u.status, [['aktif', 'Aktif'], ['nonaktif', 'Nonaktif']]]] : [])
    ], async d => { await api('saveUser', { data: { ...d, id: u?.id } }); await segarkan(); tampil(true); toast('Tersimpan'); });
    acts.agenBaru = () => f(); acts.edit = id => f(ags.find(u => u.id === id));
    acts.hapusAgen = async id => { const u = ags.find(x => x.id === id); if (!await tanya('Hapus agen ' + u.nama + '? Chat yang ia tangani menjadi tanpa agen.', 'Hapus')) return; await api('remove', { jenis: 'user', id }); await segarkan(); tampil(true); toast('Agen dihapus'); };
    bindActs(el);
  },

  pengaturan(el) {
    const sa = user.role === 'superadmin', t = data.tenant;
    el.innerHTML = kepala('Pengaturan') + `<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
    <section class="card pad"><h2>Profil</h2><form id="pf" style="margin-top:10px"><label>Nama<input name="nama" value="${esc(user.nama)}" required></label><label>Email pemulihan password<input name="emailPulih" type="email" value="${esc(user.emailPulih || '')}" autocomplete="email" placeholder="nama@email.com"><span class="hint">Kode reset dikirim ke sini jika Anda lupa password.</span></label><p class="mu s">Username: ${esc(user.username)} · Peran: ${esc(user.role)}</p><div class="row"><button class="p">Simpan</button><button type="button" id="pw">${ic('lock', 's')} Ganti password</button></div></form></section>
    <section class="card pad"><h2>Tampilan & notifikasi</h2><div style="margin-top:10px"><div class="row mb"><span>Tema</span><div class="seg"><button data-t="dark" class="${tema === 'dark' ? 'on' : ''}">${ic('moon', 's')} Gelap</button><button data-t="light" class="${tema === 'light' ? 'on' : ''}">${ic('sun', 's')} Terang</button></div></div>
    <label class="cek"><input type="checkbox" id="snd" ${suara ? 'checked' : ''}>Bunyi saat ada pesan baru</label><div class="row"><button id="ntf">${ic('bell', 's')} Aktifkan notifikasi desktop</button><button id="pwa">${ic('phone', 's')} Pasang aplikasi</button></div></div></section>
    <section class="card pad"><h2>Login dengan Google</h2><div id="gl" style="margin-top:10px"><span class="mu s">Memuat…</span></div></section>
    ${sa ? sistemHtml() : ''}
    ${sa ? '' : `<section class="card pad"><h2>Perusahaan</h2><form id="cf" style="margin-top:10px"><p><b>${esc(t.nama)}</b><br><span class="mu s">Paket ${esc(t.paket)} · aktif sampai ${tgl(t.aktifSampai)} · maks. ${esc(t.maxWidget)} widget, ${esc(t.maxAgen)} user</span></p>${user.role === 'admin' ? `<label>Email notifikasi chat baru<input type="email" name="email" value="${esc(t.email)}" placeholder="nama@perusahaan.com"><span class="hint">Setiap chat baru dikirim ke email ini (ada kuota harian Google).</span></label><button class="p">Simpan</button>` : ''}</form></section>`}
    <p class="mu s" style="grid-column:1/-1">Versi dashboard 6.2 (Chat Widget, captcha dinamis, realtime, login Google)</p>
    </div>`;
    $('#pf').onsubmit = e => { e.preventDefault(); coba(async () => { await api('saveProfile', { nama: e.target.nama.value, emailPulih: e.target.emailPulih.value }); user.nama = e.target.nama.value; user.emailPulih = e.target.emailPulih.value.trim().toLowerCase(); toast('Tersimpan'); }); };
    $('#pw').onclick = () => formPassword(false);
    $$('[data-t]', el).forEach(b => b.onclick = () => { if (tema !== b.dataset.t) gantiTema(); });
    $('#snd').onchange = e => { suara = e.target.checked; lc.set('lc_suara', suara ? '1' : '0'); if (suara) bunyi(); };
    $('#ntf').onclick = () => window.Notification ? Notification.requestPermission().then(p => toast(p === 'granted' ? 'Notifikasi aktif' : 'Notifikasi tidak diizinkan')) : toast('Browser tidak mendukung notifikasi');
    $('#pwa').onclick = infoPwa;
    kartuGoogle(sa);
    if (sa) bindSistem(el);
    if ($('#cf')) $('#cf').onsubmit = e => { e.preventDefault(); if (user.role !== 'admin') return; coba(async () => { await api('saveCompany', { email: e.target.email.value }); await segarkan(); toast('Tersimpan'); }); };
  },

  tenant(el) {
    const ts = data.tenants;
    el.innerHTML = kepala('Perusahaan penyewa', `<button data-a="internal">${ic('globe', 's')} Pasang di web sendiri</button><button class="p" data-a="baru">${ic('plus', 's')} Tambah perusahaan</button>`) + `<div class="card tabel stack">${ts.length ? `<table><thead><tr><th>Nama</th><th>Paket</th><th>Aktif sampai</th><th>Batas</th><th>Status</th><th></th></tr></thead><tbody>${ts.map(t => { const exp = Number(t.aktifSampai) < Date.now(); return `<tr><td data-l="Nama"><b>${esc(t.nama)}</b><br><span class="mu s">${esc(t.email)}</span></td><td data-l="Paket">${esc(t.paket)}</td><td data-l="Aktif sampai">${tgl(t.aktifSampai)}</td><td data-l="Batas">${Number(t.maxWidget) >= 999 ? 'Tanpa batas' : esc(t.maxWidget) + ' widget, ' + esc(t.maxAgen) + ' user'}</td><td data-l="Status"><span class="chip ${exp || t.status !== 'aktif' ? 'bad' : 'ok'}">${exp ? 'kedaluwarsa' : esc(t.status)}</span></td><td><button data-a="edit" data-id="${esc(t.id)}">Kelola</button></td></tr>`; }).join('')}</tbody></table>` : kosong('Belum ada perusahaan.', 'tenant')}</div>`;
    const f = (t, pre) => {
      const pk = [...(data.pakets || []), INTERNAL], p0 = pk.find(x => x.nama === (pre?.paket || t?.paket)) || (t ? null : pk[0]);
      const opsi = [...pk.map(x => [x.nama, x === INTERNAL ? 'Internal · web promosi sendiri (tanpa batas, 100 tahun)' : `${x.nama} · ${x.maxWidget} widget, ${x.maxAgen} user, ${x.hari} hari · ${rupiah(x.harga)}`]), ['Custom', 'Custom (atur manual)']];
      if (t && !opsi.some(o => o[0] === t.paket)) opsi.unshift([t.paket, t.paket + ' (paket lama)']);
      form(t ? 'Kelola perusahaan' : 'Tambah perusahaan', [
        ['nama', 'Nama perusahaan', 'text', t?.nama || pre?.nama], ['email', 'Email notifikasi', 'email', t?.email],
        ['paket', 'Paket', 'pilih', pre?.paket || t?.paket || p0?.nama || 'Custom', opsi, 'Memilih paket mengisi batas dan masa aktif otomatis. Anda masih bisa mengubahnya manual.'],
        ['maxWidget', 'Maks. widget', 'number', pre ? p0.maxWidget : t?.maxWidget || p0?.maxWidget || 2], ['maxAgen', 'Maks. user', 'number', pre ? p0.maxAgen : t?.maxAgen || p0?.maxAgen || 3],
        ['tambahHari', t ? 'Perpanjang (hari)' : 'Masa aktif (hari)', 'number', t ? 0 : (p0?.hari || 30)], ['status', 'Status', 'pilih', t?.status || 'aktif', [['aktif', 'Aktif'], ['suspend', 'Suspend']]],
        ...(t ? [] : [['username', 'Username admin perusahaan'], ['password', 'Password awal (minimal 8 karakter)', 'password']])
      ], async d => { await api('saveTenant', { data: { ...d, id: t?.id } }); await segarkan(); tampil(true); toast('Tersimpan'); });
      const sel = $('#modal select[name=paket]');
      sel.onchange = () => { const p = pk.find(x => x.nama === sel.value); if (!p) return; const fm = sel.form; fm.elements.maxWidget.value = p.maxWidget; fm.elements.maxAgen.value = p.maxAgen; if (!t) fm.elements.tambahHari.value = p.hari; };
    };
    acts.internal = () => f(null, { paket: 'Internal', nama: 'Web promosi sendiri' }); acts.baru = () => f(); acts.edit = id => f(ts.find(t => t.id === id));
    acts.hapus = id => { const t = ts.find(x => x.id === id); form('Hapus perusahaan', [['konfirmasi', `Ketik <b>${esc(t.nama)}</b> untuk konfirmasi`, 'text', '', null, 'Semua user, widget, chat, pesan, kontak, dan statistik perusahaan ini dihapus permanen dan tidak dapat dikembalikan.']], async d => { await api('hapusTenant', { id, konfirmasi: d.konfirmasi }); await segarkan(); tampil(true); toast('Perusahaan dihapus'); }, { ok: 'Hapus permanen' }); };
    bindActs(el);
  }
};

/* ---------- pengaturan: Google, sistem, paket ---------- */
const INTERNAL = { nama: 'Internal', maxWidget: 999, maxAgen: 999, hari: 36500, harga: 0 };
const rupiah = n => Number(n) ? 'Rp ' + Number(n).toLocaleString('id-ID') : 'Gratis';
async function kartuGoogle(sa) {
  const el = $('#gl'); if (!el) return;
  let c; try { c = await api('authConfig'); } catch (e) { el.innerHTML = '<span class="mu s">Gagal memuat pengaturan.</span>'; return; }
  if (!$('#gl')) return;
  if (!c.google) { el.innerHTML = `<p class="mu s">Login Google belum diaktifkan. ${sa ? 'Isi Client ID Google pada kartu Pengaturan sistem di bawah.' : 'Hubungi super admin.'}</p>`; return; }
  if (user.email) {
    el.innerHTML = `<p>${GLOGO} <b>${esc(user.email)}</b> <span class="chip ok">tertaut</span></p><p class="mu s">Anda dapat masuk dengan tombol Google di halaman login.</p><button id="gu" class="d">Lepas tautan</button>`;
    $('#gu').onclick = async () => { if (await tanya('Lepas tautan akun Google? Anda tetap bisa masuk dengan username dan password.', 'Lepas')) coba(async () => { await api('unlinkGoogle'); user.email = ''; toast('Tautan dilepas'); kartuGoogle(sa); }); };
  } else {
    el.innerHTML = '<p class="mu s" style="margin-top:0">Tautkan akun Google agar bisa masuk tanpa mengetik password. Hanya email yang terverifikasi Google yang diterima.</p><div id="gbtn"></div>';
    tombolGoogle($('#gbtn'), c, 'Tautkan akun Google', cred => coba(async () => { user.email = await api('linkGoogle', { credential: cred }); toast('Akun Google tertaut'); kartuGoogle(sa); }));
  }
}
function sistemHtml() {
  const st = data.setting || {}, pk = data.pakets || [];
  return `<section class="card pad"><h2>Pengaturan sistem</h2><form id="sf" style="margin-top:10px">
    <label>Google Client ID<input name="googleClientId" value="${esc(st.googleClientId)}" placeholder="1234567890-abc.apps.googleusercontent.com" autocomplete="off" spellcheck="false"><span class="hint">Google Cloud Console &gt; APIs &amp; Services &gt; Credentials &gt; Create OAuth client ID &gt; Web application. Tambahkan <b>${esc(location.origin)}</b> pada Authorized JavaScript origins.</span></label>
    <label class="cek"><input type="checkbox" name="googleLogin" ${st.googleLogin ? 'checked' : ''}>Aktifkan tombol "Masuk dengan Google" di halaman login</label>
    <label>Captcha halaman login<select name="captchaMode"><option value="dinamis" ${st.captchaMode === 'dinamis' ? 'selected' : ''}>Soal acak dinamis (disarankan)</option><option value="matematika" ${st.captchaMode === 'matematika' ? 'selected' : ''}>Penjumlahan sederhana</option><option value="recaptcha" ${st.captchaMode === 'recaptcha' ? 'selected' : ''}>Google reCAPTCHA v2 (kotak "Saya bukan robot")</option></select><span class="hint">Soal dinamis memilih jenis soal acak (hitung, angka terbesar, huruf ke-n, hari) dan jawabannya hanya ada di server.</span></label>
    <div id="rcf" ${st.captchaMode === 'recaptcha' ? '' : 'hidden'}>
      <label>reCAPTCHA Site key<input name="recaptchaSite" value="${esc(st.recaptchaSite)}" autocomplete="off" spellcheck="false" placeholder="6Lc..."><span class="hint">Daftar di google.com/recaptcha/admin, pilih reCAPTCHA v2 "I'm not a robot", dan tambahkan domain <b>${esc(location.hostname)}</b>.</span></label>
      <label>reCAPTCHA Secret key<span class="pw"><input name="recaptchaSecret" type="password" autocomplete="new-password" placeholder="${st.adaRahasiaRc ? 'Tersimpan. Kosongkan jika tidak diubah.' : 'Secret key dari halaman reCAPTCHA'}">${tombolMata()}</span></label>
    </div>
    <label>Firebase Database URL (realtime)<input name="firebaseUrl" value="${esc(st.firebaseUrl)}" placeholder="https://nama-default-rtdb.asia-southeast1.firebasedatabase.app" autocomplete="off" spellcheck="false"><span class="hint">Opsional. Tanpa ini, dashboard dan widget memakai polling (jeda 4 detik). Panduan ada di Docs bagian Realtime.</span></label>
    <label>Firebase Database secret<span class="pw"><input name="firebaseSecret" type="password" autocomplete="new-password" placeholder="${st.adaRahasia ? 'Tersimpan. Kosongkan jika tidak diubah.' : 'Firebase Console > Project settings > Service accounts > Database secrets'}">${tombolMata()}</span><span class="hint">Hanya dipakai server Apps Script untuk mengirim ping. Tidak pernah dikirim ke browser.</span></label>
    <button class="p">Simpan</button></form></section>
  <section class="card pad" style="grid-column:1/-1"><div class="row between"><h2>Paket langganan</h2><button id="pkb">${ic('plus', 's')} Tambah paket</button></div>
    <div class="tabel" style="margin-top:10px"><table><thead><tr><th>Paket</th><th>Widget</th><th>User</th><th>Masa aktif</th><th>Harga</th><th></th></tr></thead><tbody>${pk.map((p, i) => `<tr><td data-l="Paket"><b>${esc(p.nama)}</b></td><td data-l="Widget">${esc(p.maxWidget)}</td><td data-l="User">${esc(p.maxAgen)}</td><td data-l="Masa aktif">${esc(p.hari)} hari</td><td data-l="Harga">${rupiah(p.harga)}</td><td><div class="row"><button data-pk="${i}">Ubah</button><button class="d" data-pd="${i}" aria-label="Hapus paket ${esc(p.nama)}">${ic('trash', 's')}</button></div></td></tr>`).join('')}</tbody></table></div>
    <p class="mu s">Paket ini muncul sebagai pilihan dropdown saat menambah atau mengelola perusahaan. Mengubah paket tidak mengubah perusahaan yang sudah ada.</p></section>`;
}
function bindSistem(el) {
  const pk = data.pakets || [], kirim = async arr => { await api('savePaket', { daftar: arr }); await segarkan(); tampil(true); toast('Paket tersimpan'); };
  $('#sf').captchaMode.onchange = e => { $('#rcf').hidden = e.target.value !== 'recaptcha'; };
  $('#sf').onsubmit = e => { e.preventDefault(); coba(async () => { await api('saveSetting', { googleClientId: e.target.googleClientId.value, googleLogin: e.target.googleLogin.checked, firebaseUrl: e.target.firebaseUrl.value, firebaseSecret: e.target.firebaseSecret.value, captchaMode: e.target.captchaMode.value, recaptchaSite: e.target.recaptchaSite.value, recaptchaSecret: e.target.recaptchaSecret.value }); await segarkan(); toast('Tersimpan'); kartuGoogle(true); mulaiRealtime(); }); };
  const fp = (p, i) => form(p ? 'Ubah paket' : 'Tambah paket', [['nama', 'Nama paket', 'text', p?.nama], ['maxWidget', 'Maks. widget', 'number', p?.maxWidget ?? 2], ['maxAgen', 'Maks. user', 'number', p?.maxAgen ?? 3], ['hari', 'Masa aktif (hari)', 'number', p?.hari ?? 30], ['harga', 'Harga (Rp, 0 = gratis)', 'number', p?.harga ?? 0]],
    d => { const a = pk.map(x => ({ ...x })); if (p) a[i] = { ...a[i], ...d }; else a.push(d); return kirim(a); });
  $('#pkb').onclick = () => fp();
  $$('[data-pk]', el).forEach(b => b.onclick = () => fp(pk[b.dataset.pk], Number(b.dataset.pk)));
  $$('[data-pd]', el).forEach(b => b.onclick = async () => { if (pk.length < 2) return toast('Minimal harus ada satu paket.'); if (await tanya('Hapus paket ' + pk[b.dataset.pd].nama + '?', 'Hapus')) coba(() => kirim(pk.filter((_, i) => i !== Number(b.dataset.pd)))); });
}

/* ---------- inbox ---------- */
async function muatPesan() { if (aktif) pesan = await api('messages', { convId: aktif }); }
function labelStatus(c) { return c.status === 'closed' ? '<span class="chip">Selesai</span>' : dijawab(c) ? '<span class="chip ok">Ditangani</span>' : '<span class="chip warn">Menunggu</span>'; }
function gambarInbox() {
  if (halaman !== 'inbox' || !$('.inbox')) return;
  const q = cari.toLowerCase(), semua = data.convs;
  const T = { semua: semua, baru: semua.filter(c => !dijawab(c) && c.status !== 'closed'), saya: semua.filter(c => c.agenId === user.id && c.status !== 'closed'), selesai: semua.filter(c => c.status === 'closed') };
  $('#tabsI').innerHTML = [['semua', 'Semua'], ['baru', 'Menunggu'], ['saya', 'Saya'], ['selesai', 'Selesai']].map(([k, n]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${n} <span class="mu s">${T[k].length}</span></button>`).join('');
  const list = T[tab].filter(c => (c.nama + c.email + c.tag + c.pesanAkhir + (c.vid || '')).toLowerCase().includes(q)).sort((a, b) => b.diperbarui - a.diperbarui);
  $('#list').innerHTML = list.map(c => `<button class="itm ${c.id === aktif ? 'on' : ''}" data-id="${esc(c.id)}">${av(nm(c), '')}<div class="t"><div><b>${esc(nm(c))}</b> ${Number(c.unread) ? `<i class="badge">${esc(c.unread)}</i>` : ''}</div><div class="mu">${esc(c.pesanAkhir)}</div><div class="mu s">${esc(namaWidget(c.widgetId))} · ${tgl(c.diperbarui)} ${c.tag ? '· ' + esc(c.tag) : ''}</div></div></button>`).join('') || kosong('Tidak ada chat.');
  const c = semua.find(x => x.id === aktif);
  $('.inbox').classList.toggle('buka', !!c);
  if (!c) { $('#kepala').hidden = $('#comp').hidden = true; $('#msgs').innerHTML = kosong('Pilih percakapan untuk mulai membalas.', 'chat'); $('#info').innerHTML = ''; return; }
  $('#kepala').hidden = $('#comp').hidden = false;
  const agenOpt = data.team.filter(u => u.status === 'aktif').map(u => `<option value="${esc(u.id)}" ${c.agenId === u.id ? 'selected' : ''}>${esc(u.nama)}</option>`).join('');
  $('#kepala').innerHTML = `<button class="back g ico" data-k="back" aria-label="Kembali">${ic('back')}</button>${av(nm(c), '')}<div class="nmh"><b>${esc(nm(c))}</b><div class="mu s">${esc(c.email || 'Tanpa email')}</div></div>${labelStatus(c)}<select id="asg" aria-label="Penanggung jawab"><option value="">Belum ditugaskan</option>${agenOpt}</select>${c.agenId !== user.id ? `<button data-k="ambil" data-tip="Ambil alih">${ic('user', 's')}</button>` : ''}<button class="ico" data-k="tag" aria-label="Tag">${ic('tag', 's')}</button><button data-k="status">${ic('check', 's')} ${c.status === 'closed' ? 'Buka lagi' : 'Selesaikan'}</button><button class="ico" data-k="transkrip" aria-label="Unduh transkrip">${ic('download', 's')}</button>${user.role === 'admin' ? `<button class="ico d" data-k="hapus" aria-label="Hapus">${ic('trash', 's')}</button>` : ''}`;
  const ps = JSON.stringify(pesan) + c.id;
  if (ps !== pesanStr) {
    pesanStr = ps; const box = $('#msgs'), dekat = box.scrollHeight - box.scrollTop - box.clientHeight < 120 || !box.dataset.c || box.dataset.c !== c.id; box.dataset.c = c.id;
    let last = '', out = '';
    pesan.forEach(m => {
      const k = hariKey(m.waktu); if (k !== last) { last = k; out += `<div class="sep">${hariLabel(k)}</div>`; }
      const cls = m.internal ? 'agen note' : m.pengirim === 'visitor' ? 'visitor' : m.pengirim === 'bot' ? 'agen bot' : 'agen';
      const fl = /^https:\/\/drive\.google\.com\//.test(m.fileUrl) ? `<a href="${esc(m.fileUrl)}" target="_blank" rel="noopener">${/^image\//.test(m.fileTipe) && fileId(m.fileUrl) ? `<img loading="lazy" alt="${esc(m.fileNama)}" src="https://drive.google.com/thumbnail?id=${esc(fileId(m.fileUrl))}&sz=w480" onerror="this.replaceWith(document.createTextNode('Lampiran: ${esc(m.fileNama)}'))">` : 'Lampiran: ' + esc(m.fileNama)}</a>` : '';
      out += `<div class="mr ${cls}">${av(m.namaPengirim, 's')}<div class="bub"><small class="mu">${esc(m.namaPengirim)}${m.internal ? ' · catatan internal' : ''}</small>${esc(m.isi)}${fl}<time class="mu">${jamS(m.waktu)}</time></div></div>`;
    });
    box.innerHTML = out; if (dekat) box.scrollTop = box.scrollHeight;
  }
  $('#info').innerHTML = `<div style="text-align:center">${av(nm(c), 'l')}<h2 style="margin-top:8px">${esc(nm(c))}</h2><div class="mu s">${esc(c.email || 'Tanpa email')}</div></div><dl><dt>Status</dt><dd>${labelStatus(c)}</dd><dt>Penanggung jawab</dt><dd>${esc(namaAgen(c.agenId) || 'Belum ada')}</dd><dt>Halaman</dt><dd>${esc(c.halaman || '-')}</dd><dt>Asal</dt><dd>${esc(c.referrer || 'Langsung')}</dd><dt>Perangkat</dt><dd>${esc(c.ua || '-')}</dd><dt>Widget</dt><dd>${esc(namaWidget(c.widgetId))}</dd><dt>Dimulai</dt><dd>${tgl(c.dibuat)}</dd><dt>Respon pertama</dt><dd>${Number(c.responMs) > 0 ? durasi(Number(c.responMs)) : '-'}</dd><dt>Rating</dt><dd>${esc(c.rating ? c.rating + ' / 5' : '-')}</dd><dt>Tag</dt><dd>${esc(c.tag || '-')}</dd><dt>Chat sebelumnya</dt><dd>${data.convs.filter(x => x.id !== c.id && ((c.email && x.email === c.email) || (c.vid && x.vid === c.vid))).length}</dd></dl>`;
  if (Number(c.unread)) { c.unread = '0'; api('updateConv', { convId: c.id, baca: true }).then(() => segarkan()).catch(() => {}); }
}
function slash(v) {
  const s = $('#slash');
  if (!v.startsWith('/')) { s.hidden = true; return; }
  const q = v.slice(1).toLowerCase(), l = data.quick.filter(x => x.shortcut.toLowerCase().includes(q)).slice(0, 6);
  s.hidden = !l.length; s.innerHTML = l.map(x => `<button type="button" data-t="${esc(x.isi)}"><b>/${esc(x.shortcut)}</b> <span class="mu">${esc(x.isi.slice(0, 60))}</span></button>`).join('');
}
const bacaFile = f => new Promise((ok, no) => { if (f.size > 2 * 1024 * 1024) return no(new Error('Ukuran file maksimal 2 MB.')); const r = new FileReader(); r.onload = () => ok({ nama: f.name, tipe: f.type, data: r.result.split(',')[1] }); r.onerror = no; r.readAsDataURL(f); });
function transkrip(c) {
  const t = [`Transkrip chat: ${nm(c)} (${c.email || 'tanpa email'})`, `Dimulai: ${new Date(Number(c.dibuat)).toLocaleString('id-ID')}`, '', ...pesan.filter(m => !m.internal).map(m => `[${new Date(Number(m.waktu)).toLocaleString('id-ID')}] ${m.namaPengirim}: ${m.isi}${m.fileNama ? ' [lampiran: ' + m.fileNama + ']' : ''}`)].join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/plain' })); a.download = 'transkrip-' + c.id + '.txt'; a.click();
}
async function hapus(jenis, id) { if (!await tanya('Hapus data ini? Tindakan ini tidak dapat dibatalkan.', 'Hapus')) return; await api('remove', { jenis, id }); await segarkan(); tampil(true); toast('Dihapus'); }
function unduhCsv(nama, kepalaCsv, baris) {
  const q = v => { v = String(v ?? ''); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
  const csv = '﻿' + [kepalaCsv, ...baris].map(r => r.map(q).join(',')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = nama; a.click();
}

/* ---------- pengunjung ---------- */
const ikPerangkat = d => d === 'Mobile' ? 'phone' : 'monitor';
function gambarVisitors() {
  if (halaman !== 'visitors' || !$('#vt')) return;
  $('#vc').textContent = live.length + ' online';
  $('#vt').innerHTML = live.length ? `<table><thead><tr><th>Pengunjung</th><th>Halaman</th><th>Asal</th><th>Perangkat</th><th>Durasi</th><th>Halaman dilihat</th><th></th></tr></thead><tbody>${live.map(v => `<tr><td data-l="Pengunjung"><div class="vis">${av(v.n || v.id, 's', 'online')}<span>${esc(v.n || v.id)}</span></div></td><td data-l="Halaman"><div>${esc(v.h)}</div><div class="mu s">${esc(v.j || '')}</div></td><td data-l="Asal">${esc(v.r || 'Langsung')}</td><td data-l="Perangkat"><span class="row" style="gap:6px">${ic(ikPerangkat(v.d), 's')}${esc([v.b, v.o].filter(Boolean).join(' / '))}</span></td><td data-l="Durasi">${durasi(Date.now() - v.f)}</td><td data-l="Dilihat">${v.v}</td><td>${v.c ? `<button data-a="chat" data-id="${esc(v.c)}">${ic('chat', 's')} Buka chat</button>` : `<button class="p" data-a="pro" data-id="${esc(v.id)}">${ic('mega', 's')} Mulai chat</button>`}</td></tr>`).join('')}</tbody></table>` : kosong('Tidak ada pengunjung online saat ini. Pengunjung muncul setelah widget terpasang di website.', 'eye');
}
async function muatRiwayat() {
  riwayat = await api('visitors');
  const h = $('#vh'); if (!h) return;
  h.innerHTML = riwayat.length ? `<table><thead><tr><th>Pengunjung</th><th>Halaman terakhir</th><th>Asal</th><th>Perangkat</th><th>Kunjungan pertama</th><th>Terakhir</th><th>Dilihat</th></tr></thead><tbody>${riwayat.map(v => `<tr><td data-l="Pengunjung"><div class="vis">${av(v.nama || v.id, 's')}<span>${esc(v.nama || v.id)}</span></div></td><td data-l="Halaman">${esc(v.halaman)}</td><td data-l="Asal">${esc(v.referrer || 'Langsung')}</td><td data-l="Perangkat">${esc([v.perangkat, v.browser, v.os].filter(Boolean).join(' / '))}</td><td data-l="Pertama">${tgl(v.pertama)}</td><td data-l="Terakhir">${tgl(v.terakhir)}</td><td data-l="Dilihat">${esc(v.views)}</td></tr>`).join('')}</tbody></table>` : kosong('Belum ada riwayat pengunjung.', 'eye');
}
function modalProaktif(v) {
  const m = modal(`<h1>Mulai chat dengan ${esc(v.n || v.id)}</h1><p class="mu s">Sedang membuka ${esc(v.h)}. Pesan akan muncul di widget pengunjung.</p><form><label>Balasan cepat<select id="qq"><option value="">Pilih...</option>${data.quick.map(q => `<option value="${esc(q.isi)}">/${esc(q.shortcut)}</option>`).join('')}</select></label><label>Pesan<textarea name="isi" rows="3" required></textarea></label><div class="row"><button class="p">${ic('send', 's')} Kirim</button><button type="button" class="batal">Batal</button></div></form>`);
  $('.batal', m).onclick = () => m.remove();
  $('#qq', m).onchange = e => { if (e.target.value) $('textarea', m).value = e.target.value; };
  $('form', m).onsubmit = e => { e.preventDefault(); const b = $('.p', m); b.disabled = true; coba(async () => { const c = await api('proaktif', { vid: v.id, isi: e.target.isi.value }); m.remove(); await segarkan(); go('inbox', c.id); }).finally(() => b.disabled = false); };
}

/* ---------- pencarian, bantuan, PWA ---------- */
function cariModal() {
  if (user.role === 'superadmin') return;
  const m = modal(`<h1>Cari</h1><input id="q" type="search" placeholder="Nama, email, atau isi pesan" aria-label="Cari"><div id="hasil" style="margin-top:10px"></div>`);
  const r = () => { const q = $('#q', m).value.toLowerCase(); const l = q ? data.convs.filter(c => (c.nama + c.email + c.pesanAkhir + c.tag).toLowerCase().includes(q)).slice(0, 8) : []; $('#hasil', m).innerHTML = l.map(c => `<button class="itm" data-id="${esc(c.id)}" style="border-radius:10px">${av(nm(c), 's')}<div class="t"><div><b>${esc(nm(c))}</b></div><div class="mu s">${esc(c.pesanAkhir)}</div></div></button>`).join('') || (q ? '<p class="mu">Tidak ditemukan.</p>' : ''); };
  $('#q', m).oninput = r;
  $('#hasil', m).onclick = e => { const b = e.target.closest('.itm'); if (b) { m.remove(); go('inbox', b.dataset.id); } };
}
function bantuan() {
  modal(`<h1>Bantuan singkat</h1><ul style="padding-left:18px;line-height:1.8"><li><b>Ctrl+K</b>: cari percakapan</li><li><b>/</b> di kolom balasan: sisipkan balasan cepat (Tab memilih yang pertama)</li><li><b>Ctrl+Enter</b>: kirim balasan</li><li><b>Catatan internal</b>: pesan yang hanya terlihat oleh tim</li><li><b>Pengunjung</b>: lihat siapa yang sedang online dan mulai chat lebih dulu</li><li>Status <b>Online/Away/Offline</b> di menu avatar menentukan apakah widget tampil online</li></ul><button class="p" onclick="tutupModal()">Mengerti</button>`);
}
function infoPwa() {
  if (pwaPrompt) { pwaPrompt.prompt(); pwaPrompt = null; return; }
  modal(`<h1>Pasang sebagai aplikasi</h1><p><b>Android (Chrome):</b> menu titik tiga, lalu "Instal aplikasi" atau "Tambahkan ke layar utama".</p><p><b>iPhone (Safari):</b> tombol Bagikan, lalu "Tambah ke Layar Utama".</p><p><b>Desktop (Chrome/Edge):</b> ikon instal di ujung kanan bilah alamat.</p><p class="mu s">Dashboard harus dibuka lewat HTTPS (misalnya GitHub Pages).</p><button class="p" onclick="tutupModal()">Mengerti</button>`);
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); pwaPrompt = e; });

/* ---------- mulai ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(e => console.warn(e.message));
(async () => {
  if (!session) return layarLogin();
  try { user = await api('me'); await masuk(); } catch (e) { keluar(); }
})();
