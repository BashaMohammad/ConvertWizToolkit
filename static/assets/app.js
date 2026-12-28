/* ConvertWiz app shell: theme, search (Ctrl+K), favorites/recent, helpers, PWA */
(function () {
  const W = window, D = document;
  const store = {
    get(k, d) { try { const v = localStorage.getItem('cw_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('cw_' + k, JSON.stringify(v)); } catch (e) {} },
  };
  const $ = (s, r) => (r || D).querySelector(s);
  function el(tag, attrs, ...kids) {
    const e = D.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
    }
    kids.flat().forEach(c => c != null && e.append(c.nodeType ? c : String(c)));
    return e;
  }
  const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
  function fmt(n, d) { if (!isFinite(n)) return '—'; return d != null ? new Intl.NumberFormat('en-IN', { maximumFractionDigits: d }).format(n) : inr.format(n); }
  function rs(n) { return '₹' + fmt(Math.round(n)); }
  function size(b) { return b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(1) + ' KB' : (b / 1048576).toFixed(2) + ' MB'; }
  function download(blob, name) {
    const a = el('a', { href: URL.createObjectURL(blob), download: name });
    D.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    const ext = (String(name).split('.').pop() || '').toLowerCase();
    track('file_download', { tool: tool(), file_extension: ext, method: 'save' }); resultUsed(); askResult();
  }
  // PWA install: keep the browser's prompt and offer it from a small button (footer + after a download)
  let installEvt = null;
  W.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; D.querySelectorAll('.cw-install').forEach(b => b.hidden = false); });
  W.addEventListener('appinstalled', () => { installEvt = null; D.querySelectorAll('.cw-install').forEach(b => b.hidden = true); track('app_installed'); });
  async function install() { if (!installEvt) return; installEvt.prompt(); const r = await installEvt.userChoice.catch(() => ({})); track('install_prompt', { outcome: r.outcome || 'unknown' }); installEvt = null; D.querySelectorAll('.cw-install').forEach(b => b.hidden = true); }
  D.addEventListener('click', e => { if (e.target.closest && e.target.closest('.cw-install')) install(); });
  // related_tool_click: from a tool page to another page of the site (from → to, and which block the link sat in) – health day 28 Dec 2026
  D.addEventListener('click', e => { const a = e.target.closest && e.target.closest('main a[href^="/"]'); if (!a || !tool()) return; const to = a.getAttribute('href').split(/[?#]/)[0]; if (!to || to === location.pathname) return; const area = a.closest('#tool') ? 'tool' : a.closest('.size-picks') ? 'size_picks' : a.closest('.grid') ? 'related_grid' : a.closest('.chips,.more-chips') ? 'chips' : a.closest('.crumb') ? 'breadcrumb' : a.closest('.answer') ? 'answer' : 'text'; track('related_tool_click', { from_tool: tool(), to_page: to, link_area: area, transport_type: 'beacon' }); });
  const fb = D.querySelector('footer .cols > div'); if (fb) fb.append(el('div', { style: 'margin-top:10px' }, el('button', { class: 'btn sm sec cw-install', hidden: !installEvt }, '📲 Install app')));
  const installBtn = cls => { const b = el('button', { class: 'btn sm sec cw-install ' + (cls || ''), hidden: !installEvt }, '📲 Install app'); return b; };
  // After the first download of the day: "Did the form accept it?" – counted anonymously, no data leaves except the yes/no event
  function askResult() {
    if (D.querySelector('.cw-ask') || store.get('askDay') === new Date().toDateString()) return; store.set('askDay', new Date().toDateString());
    setTimeout(() => {
      const close = () => card.remove();
      const body = el('div', { class: 'cw-ask-b' }, el('b', {}, 'Did the form accept your file?'),
        el('div', { class: 'btns' }, el('button', { class: 'btn sm', onclick: () => { track('form_result', { tool: tool(), accepted: 'yes' }); body.replaceChildren(el('b', {}, 'Great – good luck! 🎉'), el('small', {}, 'Install ConvertWiz to use it offline next time.'), el('div', { class: 'btns' }, installBtn(), el('button', { class: 'btn sm sec', onclick: close }, 'Close'))); if (!installEvt) setTimeout(close, 2500); } }, '👍 Yes'),
          el('button', { class: 'btn sm sec', onclick: () => { track('form_result', { tool: tool(), accepted: 'no' }); body.replaceChildren(el('b', {}, 'Sorry! Things to check:'), el('ul', {}, el('li', {}, 'The exact KB range and pixel size in your notice – many forms have a minimum too.'), el('li', {}, 'The file type (JPG vs PDF) and the file name rules.'), el('li', {}, el('a', { href: '/exam-photo-resizer' }, 'Exam Photo & Signature Resizer'), ' sets size and KB together.')), el('small', {}, 'Still stuck? Mail support@convertwiz.in with the form name.'), el('div', { class: 'btns' }, el('button', { class: 'btn sm sec', onclick: close }, 'Close'))); } }, '👎 No'),
          el('button', { class: 'btn sm sec', onclick: () => { track('form_result', { tool: tool(), accepted: 'not_yet' }); close(); } }, 'Not uploaded yet')));
      const card = el('div', { class: 'cw-ask', role: 'dialog', 'aria-label': 'Quick question' }, el('button', { class: 'ibtn cw-x', title: 'Close', onclick: close }, '✕'), body);
      D.body.append(card);
    }, 4000);
  }


  const loaded = {};
  function loadScript(src) {
    return loaded[src] || (loaded[src] = new Promise((ok, no) => { const s = el('script', { src, async: true }); s.onload = ok; s.onerror = () => no(new Error('Could not load ' + src)); D.head.append(s); }));
  }
  let tt;
  function toast(msg) { let t = $('.toast'); if (!t) { t = el('div', { class: 'toast' }); D.body.append(t); } t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 1800); }
  async function copy(text) { try { await navigator.clipboard.writeText(text); toast('Copied ✓'); track('copy_result', { tool: tool() }); resultUsed(); } catch (e) { toast('Copy failed'); } }
  function tool() { return D.body.dataset.tool || ''; }
  let used = false;
  function track(name, params) { try { if (!W.gtag) return; const p = Object.assign({}, params || {}); const box = D.getElementById('tool'); if (box && box.dataset.engine && !p.tool_category) p.tool_category = box.dataset.engine; p.page_location = location.origin + location.pathname; W.gtag('event', name, p); } catch (e) {} }
  // size of the chosen file, in buckets only (never names or contents) – health day 28 Dec 2026
  let sizeBucket = '';
  const bucket = b => b < 102400 ? 'under_100kb' : b < 1048576 ? '100kb_1mb' : b < 5242880 ? '1_5mb' : b < 20971520 ? '5_20mb' : 'over_20mb';
  function markUsed() { if (!used && tool()) { used = true; track('tool_use', sizeBucket ? { tool: tool(), file_size_bucket: sizeBucket } : { tool: tool() }); watchResult(); watchErrors(); } }
  // tool_error: an error message (.bad) appeared in the tool – sent once per error kind per page, as a category only (messages can contain file names)
  const errSent = {};
  function errKind(t) { return /password|encrypt/i.test(t) ? 'password' : /could not load|network|offline|fetch/i.test(t) ? 'load_failed' : /too (large|big)|over the|exceeds|limit/i.test(t) ? 'too_large' : /not (a|look like)|valid|unsupported|cannot (open|read)|could not (read|process|open)/i.test(t) ? 'unreadable_file' : 'other'; }
  function watchErrors() { const box = D.getElementById('tool'); if (!box || !W.MutationObserver) return; new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) { if (n.nodeType !== 1) continue; const b = n.matches('.bad') ? n : n.querySelector('.bad'); if (!b) continue; const k = errKind(b.textContent || ''); if (errSent[k]) continue; errSent[k] = 1; track('tool_error', { tool: tool(), error_type: k }); } }).observe(box, { childList: true, subtree: true }); }
  // tool_used: the tool produced a result after the visitor interacted (first change inside the tool area, a copy or a download) – once per page
  let resulted = false, mo;
  function resultUsed() { if (resulted || !tool()) return; resulted = true; if (mo) mo.disconnect(); track('tool_used', sizeBucket ? { tool: tool(), file_size_bucket: sizeBucket } : { tool: tool() }); }
  function watchResult() { const box = D.getElementById('tool'); if (!box || resulted || !W.MutationObserver) return; let t; const R = '.res,.ok,.kv,.stats,.big,.btns,img,canvas'; const inR = n => { const e = n && (n.nodeType === 1 ? n : n.parentElement); return !!(e && e.closest(R) && !e.closest('.bad')); }; const has = n => n && n.nodeType === 1 && !n.closest('.bad') && (n.matches(R) || !!n.querySelector(R)); mo = new MutationObserver(ms => { if (ms.some(m => inR(m.target) || [...m.addedNodes].some(has))) { clearTimeout(t); t = setTimeout(resultUsed, 400); } }); mo.observe(box, { childList: true, subtree: true, characterData: true }); }
  // generic file drop zone
  function drop(opts) {
    const inp = el('input', { type: 'file', accept: opts.accept || '*/*', multiple: !!opts.multiple, hidden: true });
    const z = el('div', { class: 'drop', tabindex: 0, role: 'button' }, el('div', { style: 'font-size:34px' }, opts.icon || '📂'), el('b', {}, opts.label || 'Drop files here or tap to choose'), el('small', {}, opts.hint || 'Files stay on your device'), inp);
    const go = files => { files = [...files]; if (files.length) { sizeBucket = bucket(files.reduce((a, f) => a + (f.size || 0), 0)); markUsed(); opts.onFiles(opts.multiple ? files : [files[0]]); } inp.value = ''; };
    z.onclick = () => inp.click(); z.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } };
    inp.onchange = () => go(inp.files);
    z.ondragover = e => { e.preventDefault(); z.classList.add('on'); };
    z.ondragleave = () => z.classList.remove('on');
    z.ondrop = e => { e.preventDefault(); z.classList.remove('on'); go(e.dataTransfer.files); };
    z._take = files => go(files); // used for files shared from other apps
    return z;
  }
  // Sharing: native share sheet where available (Android/iOS), otherwise WhatsApp
  const wa = text => { W.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener'); track('share', { tool: tool(), method: 'whatsapp' }); };
  async function shareText(text, url) {
    if (navigator.share) { try { await navigator.share({ text, url }); track('share', { tool: tool(), method: 'native' }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    wa(text + (url ? '\n' + url : ''));
  }
  const canShareFile = (blob, name) => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File([blob], name, { type: blob.type })] })); } catch (e) { return false; } };
  async function shareFile(blob, name) {
    try { await navigator.share({ files: [new File([blob], name, { type: blob.type })], title: name }); track('share', { tool: tool(), method: 'file' }); track('file_download', { tool: tool(), file_extension: (String(name).split('.').pop() || '').toLowerCase(), method: 'share' }); resultUsed(); } catch (e) { if (!e || e.name !== 'AbortError') download(blob, name); }
  }
  W.CW = { el, $, fmt, rs, size, download, loadScript, toast, copy, store, drop, track, markUsed, wa, shareText, canShareFile, shareFile, tools: {} };

  // theme
  const root = D.documentElement;
  const btnT = $('#themeBtn');
  const setTheme = t => { root.dataset.theme = t; store.set('theme', t); if (btnT) btnT.textContent = t === 'dark' ? '☀️' : '🌙'; };
  setTheme(root.dataset.theme || 'light');
  btnT && (btnT.onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  // search index
  let IDX = null;
  async function index() { if (!IDX) { const r = await fetch('/search-index.json'); IDX = await r.json(); } return IDX; }
  function match(q, list) {
    q = q.trim().toLowerCase(); if (!q) return list.filter(t => t.p).slice(0, 12);
    const w = q.split(/\s+/);
    return list.map(t => { const h = (t.n + ' ' + t.k + ' ' + t.c).toLowerCase(); let sc = 0; for (const x of w) { if (!h.includes(x)) return null; sc += t.n.toLowerCase().includes(x) ? 2 : 1; } return [sc + (t.p ? .5 : 0), t]; })
      .filter(Boolean).sort((a, b) => b[0] - a[0]).map(x => x[1]).slice(0, 20);
  }
  const dlg = $('#sd');
  async function openSearch(q) {
    if (!dlg) return; const list = await index();
    const inp = $('input', dlg), ul = $('ul', dlg); let sel = 0, res = [];
    const draw = () => { res = match(inp.value, list); sel = Math.min(sel, res.length - 1); ul.replaceChildren(...res.map((t, i) => el('li', {}, el('a', { href: '/' + t.s, class: i === sel ? 'on' : '' }, t.e + ' ', t.n, el('small', {}, t.c))))); if (!res.length) ul.append(el('li', { class: 'muted', style: 'padding:12px' }, 'No tools found. Try "pdf", "gst" or "resize".')); };
    inp.value = q || ''; inp.oninput = () => { sel = 0; draw(); };
    inp.onkeydown = e => { if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, res.length - 1); draw(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); } else if (e.key === 'Enter' && res[sel]) { location.href = '/' + res[sel].s; } };
    draw(); dlg.showModal(); inp.focus();
    dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
  }
  $('#searchBtn') && ($('#searchBtn').onclick = () => openSearch());
  D.addEventListener('keydown', e => { if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(D.activeElement.tagName))) { e.preventDefault(); openSearch(); } });

  // home: live filter + favourites/recent
  const q = $('#q');
  if (q) {
    q.addEventListener('input', () => { const v = q.value.trim().toLowerCase(); D.querySelectorAll('[data-k]').forEach(c => c.hidden = v && !c.dataset.k.includes(v)); D.querySelectorAll('section[data-cat]').forEach(s => s.hidden = v && !s.querySelector('[data-k]:not([hidden])')); });
    q.addEventListener('keydown', e => { if (e.key === 'Enter') { const f = $('[data-k]:not([hidden])'); f && (location.href = f.getAttribute('href')); } });
  }
  async function personal() {
    const box = $('#mine'); if (!box) return;
    const fav = store.get('fav', []), rec = store.get('recent', []);
    if (!fav.length && !rec.length) return;
    const list = await index(), by = Object.fromEntries(list.map(t => [t.s, t]));
    const card = t => el('a', { class: 'tc', href: '/' + t.s }, el('span', { class: 'em' }, t.e), el('span', {}, el('b', {}, t.n)));
    const sec = (title, arr) => arr.length ? [el('h2', {}, title), el('div', { class: 'grid' }, arr.map(s => by[s]).filter(Boolean).map(card))] : [];
    box.append(...sec('⭐ Your favourites', fav), ...sec('🕘 Recently used', rec.filter(s => !fav.includes(s)).slice(0, 8)));
  }
  personal();

  // tool page: recent + favourite star
  const slug = tool();
  if (slug) {
    store.set('recent', [slug, ...store.get('recent', []).filter(s => s !== slug)].slice(0, 12));
    const star = $('#favBtn');
    if (star) {
      const upd = () => { const on = store.get('fav', []).includes(slug); star.classList.toggle('on', on); star.textContent = on ? '★' : '☆'; star.title = on ? 'Remove from favourites' : 'Add to favourites'; };
      star.onclick = () => { const f = store.get('fav', []); store.set('fav', f.includes(slug) ? f.filter(s => s !== slug) : [slug, ...f]); upd(); toast(f.includes(slug) ? 'Removed from favourites' : 'Added to favourites ⭐'); };
      upd();
    }
    D.addEventListener('input', markUsed, { once: true });
  }
  // start the tool once its engine has loaded
  W.addEventListener('DOMContentLoaded', () => {
    const box = $('#tool'); if (!box) return;
    const fn = CW.tools[box.dataset.engine];
    if (fn) { box.replaceChildren(); try { fn(box, box.dataset.tool); } catch (e) { box.textContent = 'Sorry, this tool failed to load. Please refresh.'; console.error(e); } }
    // files shared from the Android share sheet (stored by the service worker)
    if (/[?&]shared=1/.test(location.search) && W.caches) (async () => { try { const c = await caches.open('cw-share'), ks = await c.keys(), files = [];
      for (const k of ks) { const r = await c.match(k), b = await r.blob(); files.push(new File([b], decodeURIComponent(r.headers.get('x-name') || 'shared'), { type: b.type })); }
      const z = box.querySelector('.drop'); if (files.length && z && z._take) { z._take(files); toast('Shared file loaded ✓'); }
      for (const k of ks) await c.delete(k); history.replaceState(null, '', location.pathname); } catch (e) {} })();
  });
  // "Copy code" buttons for embed snippets
  D.addEventListener('click', e => { const b = e.target.closest('[data-copy-prev]'); if (b) { const t = b.previousElementSibling; copy(t.value || t.textContent); } });
  // PWA
  if ('serviceWorker' in navigator && location.protocol === 'https:') W.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
})();
