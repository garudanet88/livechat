/* Mode preview: menjalankan Code.gs ASLI di browser dengan tiruan layanan Google (data tersimpan di localStorage). */
(function () {
  const KEY = 'lc_preview_v3';
  let db;
  const baca = () => { try { return JSON.parse(localStorage.getItem(KEY)) || db; } catch (e) { return db; } };
  const tulis = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  const sheet = n => ({
    getLastRow: () => db.s[n].length, getMaxRows: () => 1000, getMaxColumns: () => 100, insertColumnsAfter: () => {},
    appendRow: r => db.s[n].push(r.slice()),
    getDataRange: () => ({ getValues: () => db.s[n].map(r => r.slice()) }),
    deleteRow: i => db.s[n].splice(i - 1, 1),
    getRange: (row, col, nr, nc) => {
      const q = {
        setNumberFormat: () => q,
        setValues: v => { v.forEach((r, i) => { db.s[n][row - 1 + i] = r.slice(); }); return q; },
        getValues: () => Array.from({ length: nr || 1 }, (_, i) => { const r = db.s[n][row - 1 + i] || []; return Array.from({ length: nc || r.length }, (_, j) => r[(col || 1) - 1 + j] === undefined ? '' : r[(col || 1) - 1 + j]); }),
        clearContent: () => { db.s[n].splice(row - 1, nr || 1); return q; }
      };
      return q;
    }
  });
  const ss = { getId: () => 'preview', getSheetByName: n => db.s[n] ? sheet(n) : null, insertSheet: n => { db.s[n] = []; return sheet(n); } };
  const props = { getProperty: k => db.p[k] || null, setProperty: (k, v) => { db.p[k] = v; } };
  const cache = { get: k => db.c[k] && db.c[k][1] > Date.now() ? db.c[k][0] : null, put: (k, v, s) => { db.c[k] = [v, Date.now() + s * 1000]; }, remove: k => { delete db.c[k]; } };
  const fmt = (d, f) => f === 'u' ? String(d.getDay() || 7) : f === 'yyyy-MM-dd' ? d.toLocaleDateString('sv-SE') : String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  const env = {
    SpreadsheetApp: { getActiveSpreadsheet: () => ss, openById: () => ss },
    PropertiesService: { getScriptProperties: () => props },
    CacheService: { getScriptCache: () => cache },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    Session: { getScriptTimeZone: () => 'local' },
    MailApp: { sendEmail(to, sub, body) { window.__lastMail = { to, sub, body }; } }, ContentService: {},
    /* tiruan verifikasi token Google: kredensial demo berbentuk "demo:email" */
    UrlFetchApp: { fetchAll: rs => { /* ditunda sebentar agar data preview sudah tersimpan sebelum klien lain mengambilnya */ setTimeout(() => rs.forEach(r => fetch(r.url, { method: String(r.method || 'get').toUpperCase(), headers: r.contentType ? { 'Content-Type': r.contentType } : {}, body: r.payload }).catch(() => {})), 80); return rs.map(() => ({ getResponseCode: () => 200, getContentText: () => '' })); }, fetch: (url, o) => { if (/recaptcha\/api\/siteverify/.test(url)) { const ok = o && o.payload && o.payload.response === 'demo-recaptcha-ok'; return { getResponseCode: () => 200, getContentText: () => JSON.stringify({ success: ok }) }; } const c = decodeURIComponent(String(url).split('id_token=')[1] || ''), ok = /^demo:[^@\s]+@[^@\s]+$/.test(c); return { getResponseCode: () => ok ? 200 : 400, getContentText: () => JSON.stringify(ok ? { aud: 'demo.apps.googleusercontent.com', email: c.slice(5), email_verified: 'true', exp: String(Date.now() / 1000 + 3600) } : { error: 'invalid_token' }) }; } },
    Utilities: {
      getUuid: () => crypto.randomUUID(),
      DigestAlgorithm: { SHA_256: 1 },
      /* hash ringan khusus preview; di server dipakai SHA-256 asli */
      computeDigest: (a, s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0; return String(h); },
      base64Encode: s => String(s), base64Decode: s => s, newBlob: (d, t, n) => ({ d, t, n }), formatDate: (d, z, f) => fmt(d, f)
    },
    DriveApp: {
      Access: {}, Permission: {},
      createFolder: () => env.DriveApp.getFolderById(),
      getFolderById: () => ({ getId: () => 'f', createFile: () => ({ getId: () => 'F' + Date.now(), setSharing() {} }) })
    }
  };
  const base = new URL('.', document.currentScript.src).href;
  const siap = fetch(base + 'Code.gs').then(r => r.text()).then(code => {
    const names = Object.keys(env);
    const api = new Function(...names, code + '\nreturn {setupDatabase, route_, buatUser_, insert_, save_, now_};')(...names.map(n => env[n]));
    db = { s: {}, p: {}, c: {} };
    const lama = baca();
    if (lama && lama.s.Users) db = lama; else { seed(api); tulis(); }
    return api;
  });
  function seed(api) {
    api.setupDatabase();
    db.s.Users[1][9] = ''; db.s.Users[1][11] = 'super@example.com';
    const H = 36e5, D = 864e5, t = Date.now(), I = api.insert_;
    I('Tenants', { id: 'T1', nama: 'Toko Contoh', email: '', paket: 'Pro', aktifSampai: String(t + 90 * D), status: 'aktif', maxWidget: '5', maxAgen: '10', dibuat: String(t) });
    db.p.SETTING = JSON.stringify({ googleClientId: 'demo.apps.googleusercontent.com', googleLogin: true });
    const owner = api.buatUser_('T1', 'owner', 'admin123', 'Owner Toko', 'admin');
    owner.email = 'owner@example.com'; api.save_('Users', owner);
    const rina = api.buatUser_('T1', 'peserta', 'peserta123', 'Rina Agen', 'agen');
    const dewi = api.buatUser_('T1', 'dewi', 'admin123', 'Dewi Support', 'agen');
    I('Widgets', { id: 'WDEMO', tenantId: 'T1', nama: 'CS Toko Contoh', warna: '#15803d', posisi: 'kanan', sapaan: 'Halo! Ada yang bisa kami bantu?', pesanOffline: 'Kami sedang offline, tinggalkan pesan dan email Anda.', jamBuka: '00:00', jamTutup: '23:59', hari: '0,1,2,3,4,5,6', domain: '', aktif: '1', judul: 'Chat dengan kami', prechat: 'opsional', lampiran: '1', modeOnline: 'jadwal', pelacakan: '1' });
    I('QuickReplies', { id: 'Q1', tenantId: 'T1', shortcut: 'salam', isi: 'Halo kak, terima kasih sudah menghubungi kami. Ada yang bisa dibantu?' });
    I('QuickReplies', { id: 'Q2', tenantId: 'T1', shortcut: 'terimakasih', isi: 'Terima kasih sudah berbelanja, semoga harimu menyenangkan!' });
    I('BotRules', { id: 'B1', tenantId: 'T1', widgetId: '', kata: 'harga,biaya', balasan: 'Daftar harga ada di halaman Produk. Admin kami akan bantu detailnya.', aktif: '1' });
    I('Triggers', { id: 'G1', tenantId: 'T1', widgetId: '', nama: 'Sapa di halaman produk', url: 'produk', jeda: '5', pesan: 'Bingung memilih produk? Tanya kami di sini.', aktif: '1' });
    /* statistik 14 hari */
    for (let i = 13; i >= 0; i--) {
      const v = 20 + ((i * 37) % 23) + (i < 4 ? 15 : 0), tg = new Date(t - i * D).toLocaleDateString('sv-SE');
      I('Stats', { id: 'T1_' + tg, tenantId: 'T1', tanggal: tg, views: String(v * 3 + 11), visitors: String(v) });
    }
    /* percakapan contoh */
    const nama = ['Budi', 'Sari', 'Andi', 'Citra', 'Dimas', 'Eka', 'Fajar', 'Gita', 'Hendra', 'Intan', 'Joko', 'Kiki'];
    const pesan = ['Apakah stok masih ada?', 'Bisa kirim ke luar kota?', 'Cara pembayarannya bagaimana?', 'Ada diskon untuk pembelian banyak?', 'Barang belum sampai kak', 'Boleh minta katalog?'];
    const agen = [rina, owner, dewi, null];
    nama.forEach((n, i) => {
      const w = t - (i * 11 + 2) * H, a = agen[i % 4], dijawab = !!a, tutup = i % 3 === 0;
      const c = I('Conversations', { id: 'C' + (i + 1), tenantId: 'T1', widgetId: 'WDEMO', token: 'x' + i, nama: n, email: i % 2 ? n.toLowerCase() + '@example.com' : '', halaman: i % 2 ? '/produk' : '/kontak', agenId: a ? a.id : '', status: tutup && dijawab ? 'closed' : 'open', tag: i % 4 === 1 ? 'pelanggan' : '', rating: tutup && dijawab ? String(3 + (i % 3)) : '', unread: dijawab ? '0' : '1', pesanAkhir: pesan[i % 6], dibuat: String(w), diperbarui: String(w + 5 * 6e4), vid: 'V16168316805' + (10000 + i), responMs: dijawab ? String((60 + i * 25) * 1000) : '', ua: i % 3 ? 'Desktop / Chrome / Windows' : 'Mobile / Safari / iOS', referrer: i % 2 ? 'google.com' : '' });
      I('Messages', { id: 'MM' + i, tenantId: 'T1', convId: c.id, pengirim: 'visitor', namaPengirim: n, isi: pesan[i % 6], fileUrl: '', fileNama: '', fileTipe: '', internal: '', waktu: String(w) });
      if (dijawab) I('Messages', { id: 'MR' + i, tenantId: 'T1', convId: c.id, pengirim: 'agen', namaPengirim: a.nama, isi: 'Halo ' + n + ', baik, kami cek dulu ya.', fileUrl: '', fileNama: '', fileTipe: '', internal: '', waktu: String(w + 4 * 6e4) });
    });
    for (let i = 0; i < 10; i++) I('Visitors', { id: 'V16168316805' + (20000 + i), tenantId: 'T1', widgetId: 'WDEMO', halaman: ['/', '/produk', '/kontak', '/blog'][i % 4], referrer: i % 3 ? 'google.com' : 'instagram.com', perangkat: i % 3 ? 'Desktop' : 'Mobile', browser: ['Chrome', 'Safari', 'Firefox'][i % 3], os: ['Windows', 'Android', 'iOS'][i % 3], pertama: String(t - (i + 1) * 3 * H), terakhir: String(t - (i + 1) * 2 * H), views: String(1 + i % 5), convId: '', nama: '' });
  }
  window.previewApi = async (action, payload) => {
    const api = await siap;
    db = baca();
    if (action === 'login' && payload.username === 'admin' && payload.password === 'admin123') payload = { ...payload, password: 'admin2026' };
    try { const out = api.route_(action, JSON.parse(JSON.stringify(payload))); tulis(); return { ok: true, data: out === undefined ? null : out }; }
    catch (e) { tulis(); return { ok: false, error: e.message }; }
  };
})();
