/* PDF engine: pdf-lib + pdf.js, self-hosted and loaded on demand */
(function () {
  const { el, size, download, loadScript } = CW;
  const LIB = () => loadScript('/vendor/pdf-lib-1.17.1/pdf-lib.min.js').then(() => window.PDFLib);
  // pdf.js 6 (self-hosted, legacy build for older phones). isEvalSupported:false is set per document as defence in depth.
  let pdfjsP; const PDFJS = () => pdfjsP || (pdfjsP = import('/vendor/pdfjs-6.2.108/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs-6.2.108/pdf.worker.min.mjs'; return m; }).catch(e => { pdfjsP = null; throw e; }));
  const base = n => n.replace(/\.[^.]+$/, '');
  const pdfBlob = bytes => new Blob([bytes], { type: 'application/pdf' });
  const busy = (btn, on, txt) => { btn.disabled = on; if (txt) btn.textContent = txt; };
  const err = (box, e) => box.append(e.user ? el('p', { class: 'bad' }, '⚠ ' + e.message) : /encrypt|password/i.test(e.message || e.name || '') ? el('p', { class: 'bad' }, '⚠ This PDF is password-protected. ', el('a', { href: '/unlock-pdf' }, 'Unlock it first'), ' (free, on your device), then try again.') : el('p', { class: 'bad' }, '⚠ Could not process this file: ' + e.message));
  // "Next:" chips after a PDF is made (internal links week 1, 23 Dec 2026): the size pages forms ask for most, then Protect PDF.
  const nextPdf = () => el('div', { class: 'chips', style: 'justify-content:flex-start;margin-top:8px' }, [['/compress-pdf-to-100kb', 'Compress PDF to 100 KB'], ['/compress-pdf-to-200kb', 'Compress PDF to 200 KB'], ['/compress-pdf-to-300kb', 'Compress PDF to 300 KB'], ['/protect-pdf', 'Protect PDF']].map(([h, t]) => el('a', { class: 'chip', href: h }, 'Next: ' + t)));
  // qpdf (WebAssembly, self-hosted) – shared by Unlock PDF and Protect PDF, loaded only when one of them is used.
  const qo = { out: [], errs: [] };
  let qP; const QPDF = () => qP || (qP = loadScript('/vendor/qpdf-wasm-0.3.1/qpdf.js').then(() => window.Module({ locateFile: () => '/vendor/qpdf-wasm-0.3.1/qpdf.wasm', print: s => qo.out.push(s), printErr: s => qo.errs.push(s) })).catch(e => { qP = null; throw e; }));
  const qrun = (q, args) => { qo.out = []; qo.errs = []; let rc; try { rc = q.callMain(args); } catch (e) { rc = e && e.status != null ? e.status : 2; } return rc; };
  const qclean = () => { if (qP) qP.then(q => { for (const f of ['/in.pdf', '/out.pdf']) { try { q.FS.unlink(f); } catch (e) { /* not there */ } } }, () => {}); };
  addEventListener('pagehide', qclean);
  // encryption state of /in.pdf: user (needs a password to open) | owner (opens, but print/copy restricted) | none | bad
  const qstate = q => { const rc = qrun(q, ['--show-encryption', '/in.pdf']), e = qo.errs.join(' ');
    return /invalid password/i.test(e) ? 'user' : qo.out.some(l => /not encrypted/i.test(l)) ? 'none' : rc === 0 || rc === 3 ? 'owner' : 'bad'; };
  const uerr = m => Object.assign(new Error(m), { user: true });
  function parseRanges(s, max) { const out = []; for (const part of s.split(',')) { const m = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/); if (!m) continue; let a = +m[1], b = m[2] ? +m[2] : a; if (a > b) [a, b] = [b, a]; for (let i = Math.max(1, a); i <= Math.min(max, b); i++) out.push(i - 1); } return out; }

  // reorderable file list
  function sortable(onChange) {
    const wrap = el('div', { class: 'files' }); let items = [];
    const draw = () => { wrap.replaceChildren(...items.map((f, i) => el('div', { class: 'fi' }, el('span', { class: 'em', style: 'font-size:22px' }, f.type === 'application/pdf' ? '📄' : '🖼️'), el('div', { class: 'nm' }, el('b', {}, (i + 1) + '. ' + f.name), el('small', {}, size(f.size))),
      el('button', { class: 'ibtn', title: 'Move up', disabled: i === 0, onclick: () => { [items[i - 1], items[i]] = [items[i], items[i - 1]]; draw(); } }, '↑'), el('button', { class: 'ibtn', title: 'Move down', disabled: i === items.length - 1, onclick: () => { [items[i + 1], items[i]] = [items[i], items[i + 1]]; draw(); } }, '↓'), el('button', { class: 'ibtn', title: 'Remove', onclick: () => { items.splice(i, 1); draw(); } }, '✕')))); onChange(items); };
    return { wrap, add: f => { items = items.concat(f); draw(); }, get: () => items };
  }

  const T = {
    'merge-pdf'(box) {
      const btn = el('button', { class: 'btn', disabled: true }, '📑 Merge PDFs'), msg = el('div');
      const L = sortable(it => btn.disabled = it.length < 2);
      btn.onclick = async () => { msg.replaceChildren(); busy(btn, true, 'Merging…'); try { const { PDFDocument } = await LIB(); const out = await PDFDocument.create();
        for (const f of L.get()) { const src = await PDFDocument.load(await f.arrayBuffer()); (await out.copyPages(src, src.getPageIndices())).forEach(p => out.addPage(p)); }
        const b = await out.save(); download(pdfBlob(b), 'merged.pdf'); msg.append(el('p', { class: 'ok' }, '✓ Merged ' + L.get().length + ' files, ' + out.getPageCount() + ' pages, ' + size(b.length)), nextPdf()); } catch (e) { err(msg, e); } busy(btn, false, '📑 Merge PDFs'); };
      box.append(CW.drop({ accept: 'application/pdf', multiple: true, icon: '📄', label: 'Drop PDF files here or tap to choose', onFiles: L.add }), L.wrap, el('div', { class: 'btns' }, btn), msg);
    },
    'split-pdf'(box) {
      let file, n = 0; const info = el('div'), rng = el('input', { type: 'text', placeholder: 'e.g. 1-3, 5, 8-10' }), each = el('input', { type: 'checkbox' }), btn = el('button', { class: 'btn' }, '✂️ Split'), msg = el('div'), ctl = el('div', { hidden: true }, info, el('div', { class: 'row', style: 'margin-top:12px' }, el('div', {}, el('label', {}, 'Pages to extract'), rng), el('label', { style: 'align-self:end' }, each, 'Save every page as a separate PDF')), el('div', { class: 'btns' }, btn), msg);
      btn.onclick = async () => { msg.replaceChildren(); busy(btn, true, 'Working…'); try { const { PDFDocument } = await LIB(); const src = await PDFDocument.load(await file.arrayBuffer());
        const idx = each.checked ? (rng.value.trim() ? parseRanges(rng.value, n) : src.getPageIndices()) : parseRanges(rng.value, n);
        if (!idx.length) throw Object.assign(new Error('Please enter page numbers between 1 and ' + n + '.'), { user: true });
        if (each.checked) { for (const i of idx) { const d = await PDFDocument.create(); d.addPage((await d.copyPages(src, [i]))[0]); download(pdfBlob(await d.save()), base(file.name) + '-page-' + (i + 1) + '.pdf'); await new Promise(r => setTimeout(r, 350)); } }
        else { const d = await PDFDocument.create(); (await d.copyPages(src, idx)).forEach(p => d.addPage(p)); download(pdfBlob(await d.save()), base(file.name) + '-pages.pdf'); }
        msg.append(el('p', { class: 'ok' }, '✓ Done – ' + idx.length + (idx.length === 1 ? ' page extracted' : ' pages extracted'))); } catch (e) { err(msg, e); } busy(btn, false, '✂️ Split'); };
      box.append(CW.drop({ accept: 'application/pdf', icon: '✂️', label: 'Choose a PDF to split', onFiles: async f => { file = f[0]; msg.replaceChildren(); try { const { PDFDocument } = await LIB(); n = (await PDFDocument.load(await file.arrayBuffer())).getPageCount(); info.replaceChildren(el('b', {}, file.name), ' – ' + n + ' pages, ' + size(file.size)); rng.value = '1-' + Math.min(n, 3); ctl.hidden = false; } catch (e) { err(msg, e); box.append(msg); } } }), ctl);
    },
    'jpg-to-pdf'(box, png) {
      const o = { page: 'a4', m: 20 }; const btn = el('button', { class: 'btn', disabled: true }, '🖨️ Create PDF'), msg = el('div');
      const L = sortable(it => btn.disabled = !it.length);
      const ps = el('select', { 'aria-label': 'Page size' }, [['a4', 'A4 portrait'], ['a4l', 'A4 landscape'], ['fit', 'Same as image']].map(([v, l]) => el('option', { value: v }, l))); ps.onchange = () => o.page = ps.value;
      const mg = el('select', { 'aria-label': 'Margin' }, [[20, 'Small margin'], [0, 'No margin'], [40, 'Large margin']].map(([v, l]) => el('option', { value: v }, l))); mg.onchange = () => o.m = +mg.value;
      btn.onclick = async () => { msg.replaceChildren(); busy(btn, true, 'Creating…'); try { const { PDFDocument } = await LIB(); const d = await PDFDocument.create();
        for (const f of L.get()) { let bytes = await f.arrayBuffer(), im;
          if (f.type === 'image/png') im = await d.embedPng(bytes); else if (f.type === 'image/jpeg') im = await d.embedJpg(bytes);
          else { const i = new Image(); i.src = URL.createObjectURL(f); await i.decode(); const c = el('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); im = await d.embedJpg(await (await new Promise(r => c.toBlob(r, 'image/jpeg', .92))).arrayBuffer()); }
          const [pw, ph] = o.page === 'a4' ? [595.28, 841.89] : o.page === 'a4l' ? [841.89, 595.28] : [im.width, im.height];
          const pg = d.addPage([pw, ph]), m = o.page === 'fit' ? 0 : o.m, s = Math.min((pw - 2 * m) / im.width, (ph - 2 * m) / im.height, o.page === 'fit' ? 1 : Infinity);
          pg.drawImage(im, { x: (pw - im.width * s) / 2, y: (ph - im.height * s) / 2, width: im.width * s, height: im.height * s }); }
        const b = await d.save(); download(pdfBlob(b), png ? 'png-images.pdf' : 'images.pdf'); msg.append(el('p', { class: 'ok' }, '✓ PDF created – ' + d.getPageCount() + ' pages, ' + size(b.length)), nextPdf()); } catch (e) { err(msg, e); } busy(btn, false, '🖨️ Create PDF'); };
      box.append(el('div', { class: 'row', style: 'margin-bottom:14px' }, el('div', {}, el('label', {}, 'Page size'), ps), el('div', {}, el('label', {}, 'Margin'), mg)), CW.drop({ accept: png ? 'image/png,.png,image/*' : 'image/*', multiple: true, icon: '🖼️', label: png ? 'Drop PNG images here or tap to choose' : 'Drop images here or tap to choose', hint: png ? 'PNG screenshots, scans or graphics • JPG works too • files never leave your device' : undefined, onFiles: L.add }), L.wrap, el('div', { class: 'btns' }, btn), msg);
    },
    'pdf-to-jpg'(box) {
      const q = el('select', { 'aria-label': 'Image quality' }, [[2, 'Standard (144 DPI)'], [3, 'High (216 DPI)'], [1.4, 'Small file (≈100 DPI)']].map(([v, l]) => el('option', { value: v }, l))), list = el('div', { class: 'files' }), all = el('div', { class: 'btns' });
      box.append(el('div', { style: 'max-width:320px;margin-bottom:14px' }, el('label', {}, 'Image quality'), q), CW.drop({ accept: 'application/pdf', icon: '📄', label: 'Choose a PDF', onFiles: async f => {
        list.replaceChildren(el('p', { class: 'muted' }, 'Rendering pages…')); all.replaceChildren(); const outs = [];
        try { const lib = await PDFJS(); const doc = await lib.getDocument({ data: new Uint8Array(await f[0].arrayBuffer()), isEvalSupported: false }).promise; list.replaceChildren();
          for (let i = 1; i <= doc.numPages; i++) { const pg = await doc.getPage(i), vp = pg.getViewport({ scale: +q.value }), c = el('canvas'); c.width = vp.width; c.height = vp.height; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
            await pg.render({ canvas: c, canvasContext: x, viewport: vp }).promise; const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .9)), nm = base(f[0].name) + '-page-' + i + '.jpg'; outs.push([b, nm]);
            list.append(el('div', { class: 'fi' }, el('img', { src: URL.createObjectURL(b), alt: 'Page ' + i }), el('div', { class: 'nm' }, el('b', {}, 'Page ' + i), el('small', {}, Math.round(vp.width) + '×' + Math.round(vp.height) + ' • ' + size(b.size))), el('button', { class: 'btn sm', onclick: () => download(b, nm) }, '⬇'))); }
          if (outs.length > 1) all.append(el('button', { class: 'btn', onclick: async () => { for (const [b, n] of outs) { download(b, n); await new Promise(r => setTimeout(r, 400)); } } }, '⬇ Download all ' + outs.length + ' pages'));
        } catch (e) { list.replaceChildren(); err(list, e); } } }), list, all);
    },
    'rotate-pdf'(box) {
      let file; let deg = 90; const msg = el('div'), btn = el('button', { class: 'btn', disabled: true }, '🔃 Rotate & download');
      const s = el('select', { 'aria-label': 'Rotation' }, [[90, '90° clockwise'], [180, '180° (upside down)'], [270, '90° anti-clockwise']].map(([v, l]) => el('option', { value: v }, l))); s.onchange = () => deg = +s.value;
      btn.onclick = async () => { msg.replaceChildren(); busy(btn, true); try { const { PDFDocument, degrees } = await LIB(); const d = await PDFDocument.load(await file.arrayBuffer()); d.getPages().forEach(p => p.setRotation(degrees((p.getRotation().angle + deg) % 360))); download(pdfBlob(await d.save()), base(file.name) + '-rotated.pdf'); msg.append(el('p', { class: 'ok' }, '✓ Rotated ' + d.getPageCount() + ' pages')); } catch (e) { err(msg, e); } busy(btn, false); };
      box.append(el('div', { style: 'max-width:320px;margin-bottom:14px' }, el('label', {}, 'Rotation'), s), CW.drop({ accept: 'application/pdf', icon: '🔃', label: 'Choose a PDF', onFiles: f => { file = f[0]; btn.disabled = false; msg.replaceChildren(el('p', {}, '📄 ' + file.name + ' (' + size(file.size) + ')')); } }), el('div', { class: 'btns' }, btn), msg);
    },
    // Increase PDF size: forms that reject files below a minimum. Adds an unused padding object; pages, text and quality are not changed.
    'increase-pdf-size'(box) {
      let file; const msg = el('div'), btn = el('button', { class: 'btn', disabled: true }, '📈 Increase size');
      const kbIn = el('input', { type: 'number', min: 1, value: (window.CW_PRE || {}).kb || 100, inputmode: 'numeric', 'aria-label': 'Target size in KB' });
      const chips = el('div', { class: 'chips', style: 'justify-content:flex-start;margin:6px 0 0' }, [50, 100, 200, 300, 500, 1000].map(k => el('button', { type: 'button', class: 'chip', onclick: () => { kbIn.value = k; } }, k >= 1000 ? k / 1000 + ' MB' : k + ' KB')));
      btn.onclick = async () => { msg.replaceChildren(); busy(btn, true, 'Working…');
        try { const { PDFDocument } = await LIB(), src = await file.arrayBuffer(), want = Math.round(+kbIn.value * 1024) + 512;
          if (!(+kbIn.value > 0)) throw Object.assign(new Error('Enter the minimum size in KB.'), { user: true });
          if (file.size >= want) { msg.append(el('p', { class: 'ok' }, '✓ This PDF is already ' + size(file.size) + ', which is at least ' + kbIn.value + ' KB. No change needed.')); return; }
          const d = await PDFDocument.load(src), plain = await d.save({ useObjectStreams: false }), pad = Math.max(0, want - plain.length - 64);
          d.context.register(d.context.stream(new Uint8Array(pad).fill(32)));
          const out = await d.save({ useObjectStreams: false }), b = pdfBlob(out), nm = base(file.name) + '-' + Math.round(out.length / 1024) + 'kb.pdf';
          download(b, nm);
          msg.append(el('p', { class: 'ok' }, '✓ ' + size(file.size) + ' → ' + size(out.length) + ' • ' + d.getPageCount() + ' page' + (d.getPageCount() > 1 ? 's' : '') + ' unchanged • downloaded as ' + nm), el('div', { class: 'btns' }, el('button', { class: 'btn sm sec', onclick: () => download(b, nm) }, '⬇ Download again')));
        } catch (e) { err(msg, e); } finally { busy(btn, false, '📈 Increase size'); } };
      box.append(el('div', { style: 'max-width:360px;margin-bottom:14px' }, el('label', {}, 'Minimum size (KB)'), kbIn, chips),
        CW.drop({ accept: 'application/pdf', icon: '📈', label: 'Choose a PDF', onFiles: f => { file = f[0]; btn.disabled = false; msg.replaceChildren(el('p', {}, '📄 ' + file.name + ' – ' + size(file.size))); } }), el('div', { class: 'btns' }, btn), msg);
    },
    // Unlock PDF: removes a password the visitor KNOWS (or owner-only print/copy restrictions) with qpdf compiled to WebAssembly.
    // Nothing is guessed or cracked: a wrong password is simply refused. The file never leaves the device.
    'unlock-pdf'(box) {
      const P = window.CW_PRE || {};
      let file, state;
      const msg = el('div'), status = el('div', { 'aria-live': 'polite' }), btn = el('button', { class: 'btn', disabled: true }, '🔓 Unlock & download');
      const pw = el('input', { type: 'password', id: 'pdfpw', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Type the password you use to open it' });
      const showPw = el('input', { type: 'checkbox', id: 'pdfpw-show', onchange: () => { pw.type = showPw.checked ? 'text' : 'password'; } });
      const pwBox = el('div', { style: 'max-width:420px;margin:14px 0 0' }, el('label', { for: 'pdfpw' }, 'PDF password'), pw,
        el('label', { for: 'pdfpw-show', style: 'font-weight:400;margin:8px 0 0' }, showPw, 'Show password'));
      // Aadhaar helper (UIDAI rule): first 4 letters of the name in capitals (spaces skipped) + year of birth
      const nm = el('input', { type: 'text', id: 'aname', autocomplete: 'off', placeholder: 'e.g. SURESH KUMAR' }), yob = el('input', { type: 'number', id: 'ayob', inputmode: 'numeric', min: 1900, max: 2026, placeholder: 'e.g. 1990' });
      const sug = el('p', { class: 'muted', 'aria-live': 'polite', style: 'margin:10px 0 0' }, 'Type your name as printed on the Aadhaar and your year of birth.');
      const aadhaarPw = () => { const n = nm.value.replace(/\s+/g, '').toUpperCase().slice(0, 4), y = String(yob.value).trim(); return n && /^(19|20)\d\d$/.test(y) ? n + y : ''; };
      const upd = () => { const p = aadhaarPw(); sug.replaceChildren(...(p ? ['Your e-Aadhaar password is ', el('b', { class: 'mono' }, p), ' – it has been filled in above.'] : ['Type your name as printed on the Aadhaar and your 4-digit year of birth.'])); if (p) { pw.value = p; } };
      nm.oninput = upd; yob.oninput = upd;
      const helper = el('details', { style: 'margin:14px 0 0' }, el('summary', {}, 'Aadhaar PDF? Make the password from your name'),
        el('div', { class: 'row', style: 'margin-top:10px' }, el('div', {}, el('label', { for: 'aname' }, 'Name on Aadhaar'), nm), el('div', {}, el('label', { for: 'ayob' }, 'Year of birth'), yob)), sug,
        el('p', { class: 'muted small', style: 'margin:6px 0 0' }, 'UIDAI rule: first 4 letters of the name in CAPITALS + year of birth (SURESH KUMAR, 1990 → SURE1990).'));
      if (P.aadhaar) helper.open = true;

      const run = qrun;
      const label = () => state === 'owner' ? '🔓 Remove restrictions & download' : '🔓 Unlock & download';
      const user = m => Object.assign(new Error(m), { user: true });

      async function inspect() {
        status.replaceChildren(el('p', { class: 'muted' }, '📄 ' + file.name + ' – ' + size(file.size) + ' · checking…')); msg.replaceChildren(); btn.disabled = true;
        try {
          const q = await QPDF(); q.FS.writeFile('/in.pdf', new Uint8Array(await file.arrayBuffer()));
          state = qstate(q);
          const head = '📄 ' + file.name + ' – ' + size(file.size);
          status.replaceChildren(el('p', {}, head), el('p', { class: state === 'bad' ? 'bad' : state === 'none' ? 'ok' : '' }, {
            user: '🔒 This PDF needs a password to open. Type it below and tap Unlock.',
            owner: '🔐 This PDF opens without a password but blocks printing, copying or editing. Tap the button to remove those restrictions (only for your own documents).',
            none: '✓ This PDF is not password-protected – there is nothing to unlock. You can use it in any PDF tool directly.',
            bad: '⚠ This does not look like a valid PDF file, so it cannot be unlocked.' }[state]));
          pwBox.hidden = helper.hidden = state !== 'user'; btn.disabled = state === 'none' || state === 'bad'; busy(btn, btn.disabled, label());
          if (state === 'user') pw.focus({ preventScroll: true });
        } catch (e) { status.replaceChildren(); err(msg, e); }
      }

      btn.onclick = async () => {
        msg.replaceChildren(); busy(btn, true, 'Unlocking…');
        try {
          if (state === 'user' && !pw.value) throw user('Type the password first – it is the one you use to open this PDF.');
          const q = await QPDF(); run(q, ['--password=' + (state === 'user' ? pw.value : ''), '--decrypt', '/in.pdf', '/out.pdf']);
          if (/invalid password/i.test(qo.errs.join(' '))) throw user('That password is not correct. Check capital letters and spaces' + (helper.hidden ? '' : ' – for Aadhaar, use the name exactly as printed and your year of birth') + '.');
          let bytes; try { bytes = q.FS.readFile('/out.pdf'); } catch (e) { throw user('Could not unlock this file: ' + (qo.errs.filter(l => !/^WARNING/.test(l)).pop() || 'unknown error').replace(/^[^:]*:\s*\/in\.pdf:\s*/, '')); }
          try { q.FS.unlink('/out.pdf'); } catch (e) { /* ignore */ }
          const nmOut = base(file.name) + '-unlocked.pdf', b = pdfBlob(bytes);
          download(b, nmOut);
          msg.append(el('p', { class: 'ok' }, '✓ ' + (state === 'owner' ? 'Restrictions removed' : 'Password removed') + ' • ' + size(bytes.length) + ' • downloaded as ' + nmOut),
            el('div', { class: 'btns' }, el('button', { class: 'btn sm sec', onclick: () => download(b, nmOut) }, '⬇ Download again')),
            el('div', { class: 'chips', style: 'justify-content:flex-start;margin-top:8px' }, [['/compress-pdf', 'Compress PDF'], ['/merge-pdf', 'Merge PDF'], ['/pdf-to-jpg', 'PDF to JPG']].map(([h, t]) => el('a', { class: 'chip', href: h }, 'Next: ' + t))));
        } catch (e) { err(msg, e); } finally { busy(btn, false, label()); }
      };
      pw.onkeydown = e => { if (e.key === 'Enter' && !btn.disabled) btn.click(); };

      pwBox.hidden = helper.hidden = !P.aadhaar;
      box.append(CW.drop({ accept: 'application/pdf,.pdf', icon: '🔓', label: 'Choose a locked PDF', onFiles: f => { file = f[0]; inspect(); } }), status, pwBox, helper,
        el('div', { class: 'btns' }, btn), msg, el('p', { class: 'muted small', style: 'margin-top:10px' }, 'Works only with a password you know – nothing is guessed or cracked. The PDF is unlocked on your device and never uploaded.'));
    },
    // Protect PDF: adds an opening password (AES-256) with qpdf, optionally with print/copy/edit restrictions. Runs on the device.
    'protect-pdf'(box) {
      let file, state;
      const msg = el('div'), status = el('div', { 'aria-live': 'polite' }), btn = el('button', { class: 'btn', disabled: true }, '🔒 Protect & download');
      const inp = (id, ph) => el('input', { type: 'password', id, autocomplete: 'new-password', autocapitalize: 'off', spellcheck: 'false', placeholder: ph });
      const pw = inp('ppw', 'At least 8 characters'), pw2 = inp('ppw2', 'Type the same password again');
      const showPw = el('input', { type: 'checkbox', id: 'ppw-show', onchange: () => { pw.type = pw2.type = showPw.checked ? 'text' : 'password'; } });
      const lockAll = el('input', { type: 'checkbox', id: 'ppw-lock' });
      const hint = el('p', { class: 'muted small', 'aria-live': 'polite', style: 'margin:8px 0 0' }, 'Tip: tell the receiver the password by phone or SMS, not in the same email as the file.');
      const form = el('div', { style: 'max-width:420px;margin:14px 0 0' },
        el('label', { for: 'ppw' }, 'New password'), pw,
        el('label', { for: 'ppw2', style: 'margin-top:10px' }, 'Confirm password'), pw2,
        el('label', { for: 'ppw-show', style: 'font-weight:400;margin:8px 0 0' }, showPw, 'Show password'),
        el('label', { for: 'ppw-lock', style: 'font-weight:400;margin:6px 0 0' }, lockAll, 'Also block printing, copying and editing'), hint);
      const strength = () => { const p = pw.value; if (!p) return 'Tip: tell the receiver the password by phone or SMS, not in the same email as the file.';
        if (p.length < 4) return 'Too short – use at least 4 characters (8 or more is better).';
        if (p.length < 8 || !/\d/.test(p) || !/[a-z]/i.test(p)) return 'OK, but stronger with 8+ characters mixing letters and numbers.';
        return '✓ Good password. Write it down – it cannot be recovered if forgotten.'; };
      const ready = () => !!file && (state === 'none' || state === 'owner');
      pw.oninput = pw2.oninput = () => { hint.textContent = strength(); btn.disabled = !ready(); };
      // owner password: random, so the restrictions cannot be lifted with the opening password
      const ownerPw = () => { const a = new Uint8Array(18); crypto.getRandomValues(a); return Array.from(a, b => b.toString(36).padStart(2, '0')).join(''); };

      async function inspect() {
        status.replaceChildren(el('p', { class: 'muted' }, '📄 ' + file.name + ' – ' + size(file.size) + ' · checking…')); msg.replaceChildren(); btn.disabled = true;
        try {
          const q = await QPDF(); q.FS.writeFile('/in.pdf', new Uint8Array(await file.arrayBuffer())); state = qstate(q);
          status.replaceChildren(el('p', {}, '📄 ' + file.name + ' – ' + size(file.size)), ...(state === 'user'
            ? [el('p', { class: 'bad' }, '⚠ This PDF already has a password. To change it, ', el('a', { href: '/unlock-pdf' }, 'unlock it first'), ' with the current password, then protect the unlocked copy here.')]
            : state === 'bad' ? [el('p', { class: 'bad' }, '⚠ This does not look like a valid PDF file, so it cannot be protected.')]
            : [el('p', {}, state === 'owner' ? '🔐 This PDF has print/copy restrictions but no opening password. Choose a password below.' : '✓ Ready. Choose a password below.')]));
          form.hidden = !ready(); btn.disabled = !ready(); if (ready()) pw.focus({ preventScroll: true });
        } catch (e) { status.replaceChildren(); err(msg, e); }
      }

      btn.onclick = async () => {
        msg.replaceChildren(); busy(btn, true, 'Protecting…');
        try {
          if (pw.value.length < 4) throw uerr('Choose a password of at least 4 characters (8 or more is better).');
          if (pw.value !== pw2.value) throw uerr('The two passwords do not match. Type the same password in both boxes.');
          const q = await QPDF();
          const args = ['--password=', '--encrypt', '--user-password=' + pw.value, '--owner-password=' + ownerPw(), '--bits=256'];
          if (lockAll.checked) args.push('--print=none', '--modify=none', '--extract=n');
          qrun(q, args.concat(['--', '/in.pdf', '/out.pdf']));
          let bytes; try { bytes = q.FS.readFile('/out.pdf'); } catch (e) { throw uerr('Could not protect this file: ' + (qo.errs.filter(l => !/^WARNING/.test(l)).pop() || 'unknown error').replace(/^[^:]*:\s*\/in\.pdf:\s*/, '')); }
          try { q.FS.unlink('/out.pdf'); } catch (e) { /* ignore */ }
          const nmOut = base(file.name) + '-protected.pdf', b = pdfBlob(bytes);
          download(b, nmOut);
          msg.append(el('p', { class: 'ok' }, '✓ Password added (AES-256)' + (lockAll.checked ? ', printing and copying blocked' : '') + ' • ' + size(bytes.length) + ' • downloaded as ' + nmOut),
            el('p', { class: 'muted small' }, 'Open the downloaded file once to check the password works before you send it. Keep the original – a forgotten password cannot be recovered.'),
            el('div', { class: 'btns' }, el('button', { class: 'btn sm sec', onclick: () => download(b, nmOut) }, '⬇ Download again')));
        } catch (e) { err(msg, e); } finally { busy(btn, false, '🔒 Protect & download'); btn.disabled = !ready(); }
      };
      pw2.onkeydown = e => { if (e.key === 'Enter' && !btn.disabled) btn.click(); };

      form.hidden = true;
      box.append(CW.drop({ accept: 'application/pdf,.pdf', icon: '🔒', label: 'Choose a PDF to lock', onFiles: f => { file = f[0]; inspect(); } }), status, form,
        el('div', { class: 'btns' }, btn), msg, el('p', { class: 'muted small', style: 'margin-top:10px' }, 'AES-256 encryption. The PDF is locked on your device and never uploaded – we never see the file or the password.'));
    },
  };
  // ---- Compress PDF to a target size ----
  T['compress-pdf'] = function (box) {
    let file; const st = { kb: (window.CW_PRE || {}).kb || 200, gray: false };
    const kbIn = el('input', { type: 'number', min: 20, value: st.kb, inputmode: 'numeric', 'aria-label': 'Target size in KB' });
    const chips = el('div', { class: 'chips', style: 'justify-content:flex-start;margin:6px 0 0' }, [100, 200, 300, 500, 1000, 2000].map(k => el('button', { type: 'button', class: 'chip', onclick: () => { kbIn.value = k; } }, k >= 1000 ? k / 1000 + ' MB' : k + ' KB')));
    const gray = el('input', { type: 'checkbox' });
    const btn = el('button', { class: 'btn', disabled: true }, '🗜️ Compress PDF'), info = el('div'), msg = el('div');
    const opts = el('div', { class: 'row', style: 'margin-bottom:14px' },
      el('div', {}, el('label', {}, 'Target size (maximum)'), el('div', { class: 'inp-suf' }, kbIn, el('span', {}, 'KB')), chips),
      el('label', { style: 'align-self:end' }, gray, ' Black & white (smallest files for text documents)'));
    const MAXB = kb => kb * 1000; // 1 KB = 1000 bytes keeps the file under the limit on every portal
    btn.onclick = async () => {
      msg.replaceChildren(); st.kb = Math.max(20, +kbIn.value || 200); st.gray = gray.checked; busy(btn, true, 'Compressing…');
      const target = MAXB(st.kb), prog = el('p', { class: 'muted' }, 'Reading PDF…'); msg.append(prog);
      try {
        const { PDFDocument } = await LIB(); const buf = await file.arrayBuffer();
        if (file.size <= target) { msg.replaceChildren(el('p', { class: 'ok' }, '✓ This PDF is already ' + size(file.size) + ', which is under ' + st.kb + ' KB. No compression needed.')); busy(btn, false, '🗜️ Compress PDF'); return; }
        // 1) lossless pass: rebuild with object streams (keeps text selectable)
        if (!st.gray) { const d = await PDFDocument.load(buf, { ignoreEncryption: false }); const b = await d.save({ useObjectStreams: true }); if (b.length <= target) return done(b, false, null, null); }
        // 2) page-image pass: render pages, re-encode as JPEG, search quality and resolution
        const lib = await PDFJS(), doc = await lib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false }).promise, n = doc.numPages;
        const sizes = []; for (let i = 1; i <= n; i++) { const pg = await doc.getPage(i), vp = pg.getViewport({ scale: 1 }); sizes.push([vp.width, vp.height]); }
        const render = async dpi => { const out = []; for (let i = 1; i <= n; i++) { prog.textContent = 'Rendering page ' + i + ' of ' + n + ' at ' + dpi + ' DPI…'; const pg = await doc.getPage(i), vp = pg.getViewport({ scale: dpi / 72 }), c = el('canvas'); c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); await pg.render({ canvas: c, canvasContext: x, viewport: vp }).promise; if (st.gray) toGray(c); out.push(c); pg.cleanup(); } return out; };
        const enc = (cvs, q) => Promise.all(cvs.map(c => new Promise(r => c.toBlob(r, 'image/jpeg', q))));
        const overhead = 1200 + n * 400; let best = null;
        for (const dpi of [150, 120, 96, 72, 60]) {
          const cvs = await render(dpi); let lo = .3, hi = .85, ok = null;
          const tot = bl => bl.reduce((s, b) => s + b.size, 0) + overhead;
          let bl = await enc(cvs, hi); if (tot(bl) <= target) ok = { bl, q: hi };
          else for (let k = 0; k < 6; k++) { const m = (lo + hi) / 2; prog.textContent = 'Finding the best quality at ' + dpi + ' DPI…'; bl = await enc(cvs, m); if (tot(bl) <= target) { ok = { bl, q: m }; lo = m; } else hi = m; }
          if (!ok && dpi === 60) { bl = await enc(cvs, .3); ok = { bl, q: .3, over: true }; }
          if (ok) { best = { ...ok, dpi }; break; }
        }
        prog.textContent = 'Building the compressed PDF…';
        const out = await PDFDocument.create();
        for (let i = 0; i < n; i++) { const im = await out.embedJpg(new Uint8Array(await best.bl[i].arrayBuffer())), [w, h] = sizes[i], pg = out.addPage([w, h]); pg.drawImage(im, { x: 0, y: 0, width: w, height: h }); }
        const b = await out.save({ useObjectStreams: true });
        done(b, true, best.dpi, best.q);
      } catch (e) { msg.replaceChildren(); err(msg, e); busy(btn, false, '🗜️ Compress PDF'); }
      function done(b, raster, dpi, q) {
        const blob = pdfBlob(b), name = base(file.name) + '-' + Math.ceil(b.length / 1000) + 'kb.pdf', ok = b.length <= target;
        const acts = el('div', { class: 'btns' }, el('button', { class: 'btn', onclick: () => download(blob, name) }, '⬇ Download PDF'));
        if (CW.canShareFile(blob, name)) acts.append(el('button', { class: 'btn sec', onclick: () => CW.shareFile(blob, name) }, '📤 Share'));
        msg.replaceChildren(el('div', { class: 'res' }, el('div', { class: 'big' }, el('small', {}, ok ? 'Compressed PDF' : 'Smallest possible'), size(b.length)),
          el('table', { class: 'kv' }, el('tbody', {}, [['Original', size(file.size)], ['Reduced by', Math.max(0, Math.round((1 - b.length / file.size) * 100)) + '%'], ['Method', raster ? 'Pages re-saved as images at ' + dpi + ' DPI, ' + Math.round(q * 100) + '% quality' + (st.gray ? ', black & white' : '') : 'Lossless clean-up (text still selectable)']].map(([a, v]) => el('tr', {}, el('td', {}, a), el('td', {}, v))))),
          el('p', { class: ok ? 'ok small' : 'bad small' }, ok ? '✓ Under ' + st.kb + ' KB – ready to upload.' : '⚠ This is the smallest we could make it while keeping pages readable. Try black & white, split the PDF, or remove pages you do not need.'),
          raster ? el('p', { class: 'muted small' }, 'Pages were saved as images, so text can no longer be selected or searched. This is normal for scanned documents and is accepted by upload portals.') : '', acts,
          el('div', { class: 'chips', style: 'justify-content:flex-start;margin-top:8px' }, [['/protect-pdf', 'Protect PDF'], ['/merge-pdf', 'Merge PDF']].map(([h, t]) => el('a', { class: 'chip', href: h }, 'Next: ' + t)))));
        busy(btn, false, '🗜️ Compress PDF'); CW.track('compress_pdf', { raster, kb: st.kb });
      }
    };
    function toGray(c) { const x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height), a = d.data; for (let i = 0; i < a.length; i += 4) { const g = a[i] * .299 + a[i + 1] * .587 + a[i + 2] * .114; a[i] = a[i + 1] = a[i + 2] = g; } x.putImageData(d, 0, 0); }
    box.append(opts, CW.drop({ accept: 'application/pdf', icon: '🗜️', label: 'Choose a PDF to compress', onFiles: async f => { file = f[0]; btn.disabled = false; msg.replaceChildren(); info.replaceChildren(el('p', {}, '📄 ' + file.name + ' – ' + size(file.size))); } }), info, el('div', { class: 'btns' }, btn), msg);
  };
  T['png-to-pdf'] = box => T['jpg-to-pdf'](box, true); // same engine; PNG pages are embedded losslessly
  CW.tools.pdf = (box, slug) => T[slug](box);
})();
