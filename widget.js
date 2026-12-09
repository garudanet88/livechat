/* Widget LiveChat v2.
   Pasang: <script src=".../widget.js" data-widget-id="ID" data-api="URL_GAS" async></script>
   Opsional: data-track="off" untuk mematikan pelacakan pengunjung. */
(function () {
  const el = document.currentScript;
  if (!el || window.__lcWidget) return;
  window.__lcWidget = 1;
  const WID = el.dataset.widgetId, API = el.dataset.api, base = new URL('.', el.src).href, KEY = 'lc_chat_' + WID;
  const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  let rtEs = null, rtOn = false, rtKey = '', aktifTs = 0, pertama = false, chat = null, cfg, versi = '', buka = false, timer, diam = 0, jumlahAgen = 0, sibuk = false, belum = 0, vid = null, beat = null, halamanTerakhir = '', pesanCache = [], teaserPesan = '';
  try { chat = JSON.parse(lsGet(KEY)); } catch (e) {}
  const simpan = () => lsSet(KEY, chat ? JSON.stringify(chat) : null);
  const muatPreview = () => new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + 'preview.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  async function api(action, data) {
    let j;
    if (API === 'preview') { if (!window.previewApi) await muatPreview(); j = await window.previewApi(action, data || {}); }
    else j = await (await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, ...data }) })).json();
    if (!j.ok) throw new Error(j.error);
    return j.data;
  }
  /* info perangkat sederhana tanpa fingerprint */
  function klien() {
    const u = navigator.userAgent;
    const perangkat = /iPad|Tablet/i.test(u) ? 'Tablet' : /Mobi|Android|iPhone/i.test(u) ? 'Mobile' : 'Desktop';
    const browser = /Edg\//.test(u) ? 'Edge' : /OPR\//.test(u) ? 'Opera' : /Firefox\//.test(u) ? 'Firefox' : /Chrome\//.test(u) ? 'Chrome' : /Safari\//.test(u) ? 'Safari' : 'Lainnya';
    const os = /Windows/.test(u) ? 'Windows' : /Android/.test(u) ? 'Android' : /iPhone|iPad|iOS/.test(u) ? 'iOS' : /Mac OS/.test(u) ? 'macOS' : /Linux/.test(u) ? 'Linux' : 'Lainnya';
    let ref = ''; try { ref = document.referrer && new URL(document.referrer).hostname !== location.hostname ? document.referrer : ''; } catch (e) {}
    return { halaman: location.pathname + location.search.slice(0, 60), judul: document.title, referrer: ref, perangkat, browser, os, host: location.hostname, widgetId: WID, vid, punyaChat: !!chat };
  }
  const host = document.createElement('div'), root = host.attachShadow({ mode: 'open' });
  host.style.cssText = 'all:initial';
  const $ = s => root.querySelector(s);
  const fileId = u => (String(u).match(/\/d\/([\w-]+)/) || [])[1];
  const jam = ms => new Date(Number(ms)).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  function ink(hex) { const n = parseInt(hex.slice(1), 16), l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; return l > 0.62 ? '#111827' : '#ffffff'; }
  function bacaFile(f) {
    return new Promise((ok, no) => {
      if (f.size > 2 * 1024 * 1024) return no(new Error('Ukuran file maksimal 2 MB.'));
      const r = new FileReader(); r.onload = () => ok({ nama: f.name, tipe: f.type, data: r.result.split(',')[1] }); r.onerror = no; r.readAsDataURL(f);
    });
  }
  function bunyi() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); g.gain.value = .05; o.connect(g); g.connect(a.destination); o.frequency.value = 740; o.start(); o.stop(a.currentTime + .12); } catch (e) {} }
  function bubble(m) {
    const d = document.createElement('div'), saya = m.pengirim === 'visitor';
    d.className = 'm ' + (saya ? 'saya' : 'dia');
    if (!saya) { const n = document.createElement('small'); n.textContent = m.namaPengirim; d.appendChild(n); }
    if (m.isi) { const t = document.createElement('div'); t.textContent = m.isi; d.appendChild(t); }
    if (/^https:\/\/drive\.google\.com\//.test(m.fileUrl)) {
      const a = document.createElement('a'); a.href = m.fileUrl; a.target = '_blank'; a.rel = 'noopener';
      if (/^image\//.test(m.fileTipe) && fileId(m.fileUrl)) {
        const im = document.createElement('img'); im.loading = 'lazy'; im.alt = m.fileNama; im.src = 'https://drive.google.com/thumbnail?id=' + fileId(m.fileUrl) + '&sz=w480';
        im.onerror = () => { im.remove(); a.textContent = 'Lampiran: ' + m.fileNama; }; a.appendChild(im);
      } else a.textContent = 'Lampiran: ' + m.fileNama;
      d.appendChild(a);
    }
    const w = document.createElement('time'); w.textContent = jam(m.waktu); d.appendChild(w);
    return d;
  }
  function render(list) {
    pesanCache = list;
    const box = $('.isi'), dekat = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    box.textContent = '';
    const sapa = teaserPesan || (cfg.online ? cfg.sapaan : cfg.pesanOffline);
    if (sapa) box.appendChild(bubble({ pengirim: 'bot', namaPengirim: cfg.nama, isi: sapa, waktu: Date.now() }));
    list.forEach(m => box.appendChild(bubble(m)));
    const agen = list.filter(m => m.pengirim !== 'visitor').length;
    if (pertama) pertama = false;
    else if (agen > jumlahAgen && !buka) { belum += agen - jumlahAgen; tampilBadge(); bunyi(); }
    jumlahAgen = agen;
    if (dekat || buka) box.scrollTop = box.scrollHeight;
  }
  function tampilBadge() { const b = $('.titik'); b.hidden = !belum; b.textContent = belum > 9 ? '9+' : belum; }
  /* realtime: Firebase hanya mengirim ping; pesan tetap diambil lewat API */
  function rtTutup() { if (rtEs) rtEs.close(); rtEs = null; rtOn = false; rtKey = ''; }
  function rtAtur() {
    const perlu = !!(cfg && cfg.rt && chat && window.EventSource && (buka || Date.now() - aktifTs < 300000));
    if (rtEs && (!perlu || rtKey !== chat.convId)) rtTutup();
    if (!perlu || rtEs) return;
    let awal = true, terakhir; rtKey = chat.convId;
    rtEs = new EventSource(cfg.rt + '/p/' + encodeURIComponent(rtKey) + '.json');
    rtEs.onopen = () => { rtOn = true; }; rtEs.onerror = () => { rtOn = false; };
    const dapat = e => {
      try { const v = JSON.parse(e.data).data; if (awal) { awal = false; terakhir = v; return; } if (v === terakhir) return; terakhir = v; } catch (x) { return; }
      aktifTs = Date.now(); poll();
    };
    rtEs.addEventListener('put', dapat); rtEs.addEventListener('patch', dapat);
  }
  async function poll() {
    clearTimeout(timer);
    if (chat && !document.hidden && !sibuk) {
      try {
        const r = await api('wPoll', { convId: chat.convId, token: chat.token, versi });
        if (r.sama) diam++; else { diam = 0; aktifTs = Date.now(); versi = r.versi; render(r.pesan); $('.nilai').hidden = !(r.status === 'closed' && !r.rating); $('.terima').hidden = !(r.rating); }
      } catch (e) {
        if (e.message === 'CHAT_HILANG') { chat = null; simpan(); jumlahAgen = 0; render([]); $('.identitas').hidden = !perluForm(); }
        diam++;
      }
    }
    rtAtur();
    timer = setTimeout(poll, rtOn ? (buka ? 20000 : 30000) : buka ? (diam > 10 ? 10000 : 4000) : 30000);
  }
  const perluForm = () => cfg.prechat !== 'tidak' && !chat;
  async function kirim(isi, file) {
    sibuk = true; $('.galat').textContent = ''; $('.kirim').disabled = true;
    try {
      if (!chat) {
        if (file) throw new Error('Kirim pesan teks dulu, lalu lampirkan file.');
        const r = await api('wStart', { ...klien(), nama: $('.nama').value, email: $('.email').value, isi });
        chat = { convId: r.convId, token: r.token }; simpan(); $('.identitas').hidden = true; versi = ''; render(r.pesan);
      } else render((await api('wSend', { convId: chat.convId, token: chat.token, isi, file })).pesan);
      $('textarea').value = ''; $('textarea').style.height = ''; diam = 0; aktifTs = Date.now(); rtAtur();
    } catch (e) { $('.galat').textContent = e.message; }
    sibuk = false; $('.kirim').disabled = false; poll();
  }
  /* pelacakan pengunjung: tampilan halaman + heartbeat */
  function kunjungan() {
    if (!cfg.pelacakan || el.dataset.track === 'off') return;
    const a = klien();
    halamanTerakhir = a.halaman;
    api('wView', a).then(ambilPro).catch(() => {});
    clearInterval(beat);
    beat = setInterval(() => {
      if (document.hidden) return;
      const k = klien();
      if (k.halaman !== halamanTerakhir) { halamanTerakhir = k.halaman; api('wView', k).then(ambilPro).catch(() => {}); return; }
      api('wBeat', k).then(r => { if (r) { ambilPro(r); if (r.online !== undefined && r.online !== cfg.online) { cfg.online = r.online; status(); } } }).catch(() => {});
    }, 30000);
  }
  function ambilPro(r) {
    if (!r || !r.pro || chat) return;
    chat = { convId: r.pro.convId, token: r.pro.token }; simpan(); versi = ''; jumlahAgen = 0; pertama = false; $('.identitas').hidden = true; poll();
  }
  function status() { $('header small span').textContent = cfg.online ? 'Online' : 'Offline, tinggalkan pesan'; $('.dot').className = 'dot ' + (cfg.online ? 'on' : ''); }
  function jalankanTrigger() {
    if (chat) return;
    (cfg.triggers || []).forEach(t => {
      const k = 'lc_tr_' + t.id;
      let sudah = false; try { sudah = sessionStorage.getItem(k); } catch (e) {}
      if (sudah || (t.url && !location.pathname.includes(t.url) && !location.href.includes(t.url))) return;
      setTimeout(() => {
        if (chat || buka || $('.teaser:not([hidden])')) return;
        try { sessionStorage.setItem(k, '1'); } catch (e) {}
        teaserPesan = t.pesan; $('.teaser span').textContent = t.pesan; $('.teaser').hidden = false; belum = 0;
      }, Math.max(0, t.jeda) * 1000);
    });
  }
  async function mulai() {
    try { cfg = await api('wConfig', { widgetId: WID, host: location.hostname }); } catch (e) { console.warn('LiveChat:', e.message); return; }
    try { vid = lsGet('lc_vid'); if (!/^V\d{10,20}$/.test(vid || '')) { vid = 'V' + Date.now() + String(Math.floor(Math.random() * 1e4)).padStart(4, '0'); lsSet('lc_vid', vid); } } catch (e) {}
    if (!vid) vid = 'V' + Date.now() + '0000';
    const sisi = cfg.posisi === 'kiri' ? 'left' : 'right';
    const warna = /^#[0-9a-f]{6}$/i.test(cfg.warna) ? cfg.warna : '#15803d', teks = ink(warna);
    root.innerHTML = `<style>
    *{box-sizing:border-box;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}[hidden]{display:none!important}
    button{font:inherit;cursor:pointer;min-height:44px}
    .fab{position:fixed;bottom:20px;${sisi}:20px;width:60px;height:60px;border-radius:50%;border:0;background:${warna};color:${teks};box-shadow:0 8px 24px #0005;z-index:2147483000;display:grid;place-items:center;transition:transform .15s}
    .fab:hover{transform:scale(1.06)}.fab:focus-visible,button:focus-visible,textarea:focus-visible,input:focus-visible{outline:3px solid #60a5fa;outline-offset:2px}
    .titik{position:absolute;top:-2px;right:-2px;min-width:20px;height:20px;border-radius:99px;background:#dc2626;border:2px solid #fff;color:#fff;font-size:11px;font-weight:700;display:grid;place-items:center;padding:0 4px}
    .teaser{position:fixed;bottom:92px;${sisi}:20px;max-width:260px;background:#fff;color:#111827;border-radius:14px;padding:12px 34px 12px 14px;box-shadow:0 10px 30px #0004;z-index:2147483000;font-size:14px;line-height:1.4;cursor:pointer;animation:naik .3s}
    .teaser b{position:absolute;top:2px;right:2px;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;font-size:18px;color:#4b5563}
    @keyframes naik{from{opacity:0;transform:translateY(8px)}}
    .panel{position:fixed;bottom:92px;${sisi}:20px;width:370px;height:560px;max-height:calc(100vh - 112px);display:flex;flex-direction:column;background:#fff;color:#111827;border-radius:18px;overflow:hidden;box-shadow:0 20px 60px #0005;z-index:2147483000;font-size:14px;animation:naik .2s}
    header{background:${warna};color:${teks};padding:14px 14px 14px 16px;display:flex;gap:12px;align-items:center}
    .ava{width:40px;height:40px;border-radius:50%;background:${teks}22;display:grid;place-items:center;font-weight:700;flex:none}
    header div.t{flex:1;min-width:0}header b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}header small{display:flex;align-items:center;gap:6px;opacity:.9}
    .dot{width:8px;height:8px;border-radius:50%;background:#9ca3af}.dot.on{background:#4ade80}
    header button{background:none;border:0;color:inherit;width:44px;border-radius:50%;display:grid;place-items:center}header button:hover{background:#00000022}
    .isi{flex:1;overflow:auto;padding:14px;background:#f3f4f6;display:flex;flex-direction:column;gap:8px}
    .m{max-width:84%;padding:9px 12px;border-radius:16px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.4}
    .m small{display:block;color:#4b5563;font-size:12px;margin-bottom:2px}.m time{display:block;font-size:11px;opacity:.7;margin-top:3px;text-align:right}
    .m a{display:block;color:inherit;margin-top:4px}.m img{max-width:100%;border-radius:10px;display:block}
    .saya{align-self:flex-end;background:${warna};color:${teks};border-bottom-right-radius:4px}.dia{align-self:flex-start;background:#fff;border:1px solid #e5e7eb;border-bottom-left-radius:4px}
    .identitas,.nilai,.terima{padding:8px 12px;display:flex;gap:6px;flex-wrap:wrap;border-top:1px solid #e5e7eb;background:#fff;align-items:center}
    input,textarea{border:1px solid #9ca3af;border-radius:10px;padding:10px;font-size:16px;color:#111827;background:#fff;min-width:0;font-family:inherit}.identitas input{flex:1;min-width:120px}
    .nilai button{width:44px;border:1px solid #9ca3af;border-radius:10px;background:#fff;color:#111827;font-size:16px}.nilai button:hover{background:#fef3c7}
    footer{display:flex;gap:6px;padding:10px;border-top:1px solid #e5e7eb;background:#fff;align-items:flex-end}textarea{flex:1;resize:none;height:44px;max-height:120px;line-height:1.3}
    .kirim{background:${warna};color:${teks};border:0;border-radius:10px;width:46px;display:grid;place-items:center}.kirim:disabled{opacity:.5}
    .klip{width:44px;height:44px;display:grid;place-items:center;border-radius:10px;cursor:pointer;color:#4b5563;flex:none}.klip:hover{background:#f3f4f6}
    .galat{color:#b91c1c;padding:0 12px 6px;font-size:13px;background:#fff}.galat:empty{display:none}
    .powered{text-align:center;font-size:11px;color:#6b7280;background:#fff;padding-bottom:6px}
    @media(max-width:480px){.panel{inset:0;width:100%;height:100%;max-height:none;border-radius:0}}
    @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
    </style>
    <div class="teaser" hidden role="button" tabindex="0" aria-label="Buka chat"><span></span><b aria-label="Tutup sapaan">&times;</b></div>
    <section class="panel" hidden role="dialog" aria-label="Live chat">
      <header><div class="ava"></div><div class="t"><b></b><small><i class="dot"></i><span></span></small></div><button class="tutup" aria-label="Tutup chat"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg></button></header>
      <div class="isi" aria-live="polite"></div>
      <div class="nilai" hidden><span>Nilai layanan kami:</span>${[1, 2, 3, 4, 5].map(n => `<button data-n="${n}" aria-label="${n} bintang">${n}</button>`).join('')}</div>
      <div class="terima" hidden>Terima kasih atas penilaian Anda.</div>
      <div class="identitas" hidden><input class="nama" placeholder="Nama${cfg.prechat === 'wajib' ? '' : ' (opsional)'}" aria-label="Nama"><input class="email" type="email" placeholder="Email${cfg.prechat === 'wajib' || !cfg.online ? '' : ' (opsional)'}" aria-label="Email"></div>
      <div class="galat" role="alert"></div>
      <footer>${cfg.lampiran ? `<label class="klip" title="Lampirkan gambar atau PDF"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 11l-9 9a6 6 0 01-8-8l9-9a4 4 0 016 6l-9 9a2 2 0 01-3-3l8-8"/></svg><input type="file" hidden accept="image/png,image/jpeg,image/webp,image/gif,application/pdf"></label>` : ''}
      <textarea placeholder="Tulis pesan..." aria-label="Pesan" rows="1"></textarea><button class="kirim" aria-label="Kirim"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button></footer>
    </section>
    <button class="fab" aria-label="Buka live chat"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg><span class="titik" hidden></span></button>`;
    document.body.appendChild(host);
    $('header b').textContent = cfg.judul || cfg.nama; $('.ava').textContent = (cfg.nama || 'C')[0].toUpperCase(); status();
    $('.identitas').hidden = !perluForm(); render([]); jumlahAgen = 0; pertama = !!chat;
    const toggle = v => {
      buka = v; $('.panel').hidden = !v; $('.teaser').hidden = true; if (v) { belum = 0; tampilBadge(); diam = 0; $('.isi').scrollTop = 1e9; setTimeout(() => $('textarea').focus(), 50); if (teaserPesan && !chat) render([]); } else $('.fab').focus();
      poll();
    };
    $('.fab').onclick = () => toggle(!buka); $('.tutup').onclick = () => toggle(false);
    $('.teaser').onclick = e => { if (e.target.tagName === 'B') { $('.teaser').hidden = true; } else toggle(true); };
    $('.teaser').onkeydown = e => { if (e.key === 'Enter') toggle(true); };
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && buka) toggle(false); });
    $('.kirim').onclick = () => { const t = $('textarea').value.trim(); if (t && !sibuk) kirim(t); };
    $('textarea').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('.kirim').click(); } };
    $('textarea').oninput = e => { e.target.style.height = '44px'; e.target.style.height = Math.min(120, e.target.scrollHeight) + 'px'; };
    const fi = $('input[type=file]');
    if (fi) fi.onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { await kirim('', await bacaFile(f)); } catch (x) { $('.galat').textContent = x.message; } };
    $('.nilai').onclick = async e => { const b = e.target.closest('button'); if (!b) return; try { await api('wRate', { convId: chat.convId, token: chat.token, rating: b.dataset.n }); $('.nilai').hidden = true; $('.terima').hidden = false; } catch (x) { $('.galat').textContent = x.message; } };
    kunjungan(); jalankanTrigger(); poll();
    window.addEventListener('beforeunload', () => clearInterval(beat));
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mulai) : mulai();
})();
