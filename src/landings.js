// Programmatic "ready answer" pages: each one pre-fills a real tool (window.CW_PRE) and shows
// numbers computed at build time with the SAME calculator code the browser runs (static/assets/e-calc.js).
// Rule: only add a page family when every page gives a genuinely useful, specific answer.
const vm = require('vm'), fs = require('fs'), path = require('path');

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
const fmt = (n, d) => !isFinite(n) ? '—' : d != null ? new Intl.NumberFormat('en-IN', { maximumFractionDigits: d }).format(n) : inr.format(n);
const rs = n => '₹' + fmt(Math.round(n));
const lakh = n => n >= 1e7 ? fmt(n / 1e7, 2) + ' crore' : fmt(n / 1e5, 2) + ' lakh';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// an empty first heading means the first column labels each row: mark those cells as row headers (screen readers, td-has-header)
const table = (head, rows, cls = 'sched') => { const rh = head[0] === ''; return `<div class="scroll full"><table class="${cls}"><thead><tr>${head.map((h, i) => rh && i === 0 ? '<td></td>' : `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => rh && i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; };

function loadCalc() {
  const CW = { el: () => ({}), fmt, rs, tools: {} };
  const doc = { addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; } };
  const ctx = { CW, innerWidth: 1000, document: doc, location: { search: '' }, console };
  ctx.window = ctx;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'static/assets/e-calc.js'), 'utf8'), ctx);
  return CW;
}

module.exports = function landings(EXAMS) {
  const CW = loadCalc(), C = CW.calcDefs, LOANS = CW.loans;
  const defs = k => Object.fromEntries(C[k].f.map(([id, , d]) => [id, d]));
  const P = [];

  // exam upload items with real limits, for "where is this size used" lines
  const items = EXAMS.flatMap(e => e.items.filter(i => !i.live && i.max).map(i => ({ ...i, exam: e.n, page: e.s })));

  // ---------- A. compress image to N KB ----------
  const KBS = [5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 120, 150, 200, 250, 300, 400, 500, 1000, 2000];
  const KB_TOP = [10, 20, 30, 50, 100, 200, 500, 1000];
  const kbL = kb => kb >= 1000 ? `${kb / 1000} MB` : `${kb} KB`, kbS = kb => kb >= 1000 ? `${kb / 1000}mb` : `${kb}kb`;
  for (const kb of KBS) {
    const uses = items.filter(i => i.max === kb), K = kbL(kb);
    const offPx = i => i.w && i.h && !/our preset/i.test(i.spec || ''); // pixel size stated by the notification itself
    const s = `compress-image-to-${kbS(kb)}`;
    P.push({ s, fam: 'kb', tool: 'image-compressor', pre: { kb }, top: KB_TOP.includes(kb),
      title: `Compress Image to ${K} Online – JPG, Photo${kb <= 100 ? ' & Signature' : ' & PNG'}`,
      desc: `Reduce a ${kb <= 100 ? 'photo or signature' : 'photo'} to under ${K} in seconds. Works for JPG, PNG, WebP and iPhone HEIC, runs on your phone, no upload and no sign-up.`,
      h1: `Compress Image to ${K}`, nav: K,
      lead: `The target is already set to ${K}. Choose your photo and download a JPG that is ${K} or smaller – it never leaves your device.`,
      answer: `<b>Under ${K}</b> means at most ${fmt(kb * 1000)} bytes, the way most Indian application portals count it. We aim just below the limit so the portal never rejects the file.`,
      body: (uses.length ? `<h2>Where a ${K} limit is used</h2>${table(['Exam', 'Document', 'Required size'], uses.map(i => [`<a href="/${i.page}">${esc(i.exam)}</a>`, esc(i.n), `${offPx(i) ? i.w + ' × ' + i.h + ' px, ' : ''}${i.min}–${i.max} KB`]))}<p class="src">From each exam's official notification. Open the exam page for the source document.</p>` : '') +
        `<h2>Tips for a sharp ${K} photo</h2><ul>${[
          kb >= 1000 ? `Phone camera photos are usually several MB. At ${K} you keep the full resolution in most cases, so the photo stays print-quality.` : kb <= 30 ? 'Small limits work best with small images: resize to the pixel size the form asks for first (e.g. 200 × 230 for a photo, 140 × 60 for a signature).' : 'If the photo looks soft, lower the pixel size slightly instead of lowering quality – fewer pixels at good quality look better than many pixels at low quality.',
          'Crop away empty background before compressing – fewer pixels means more detail for your face or signature.',
          'If the form also has a minimum size, use the Exam Photo & Signature Resizer, which keeps the file between the minimum and maximum.',
          'PNG screenshots compress much better once converted to JPG, which this tool does automatically.'].map(t => `<li>${t}</li>`).join('')}</ul>` +
        `<h2>How the ${K} target works</h2><ol class="steps"><li>The tool first saves your photo at high quality and checks the size.</li><li>If it is over ${K}, it lowers the JPG quality step by step, keeping the highest quality that fits.</li><li>Only if even low quality is too big does it shrink the picture a little (15% at a time) and try again – so small targets are always met.</li></ol>` +
        `<h2>Why use ConvertWiz for ${K}</h2><ul><li><b>Strict limit:</b> under ${fmt(kb * 1000)} bytes, so it passes portals that count 1 KB as 1,000 or 1,024 bytes.</li><li><b>Many photos at once:</b> select several images; each one is compressed under ${K}.</li><li><b>iPhone photos work:</b> HEIC files are converted to JPG automatically.</li><li><b>Private:</b> everything happens on your device – nothing is uploaded, no sign-up, no watermark.</li></ul>`,
      faq: [[`What pixel size is a ${K} photo?`, `KB is the file size, pixels are the picture's width and height – they are separate requirements. A ${K} file can be almost any pixel size. ${(uses.find(offPx) ? (u => `For example, ${u.exam}'s notification asks for ${u.w} × ${u.h} px at ${u.min}–${u.max} KB for the ${u.n.toLowerCase()}.`)(uses.find(offPx)) : kb <= 50 ? 'Bank exams (IBPS, SBI) use 200 × 230 px photos and 140 × 60 px signatures, while many others set only a KB range – always follow your own notification.' : 'Use the pixel size your form or website asks for.')}`],
        [`How do I reduce JPG size to ${K} without losing quality?`, `Resize the photo to the pixel size the form asks for first, then compress it here. With fewer pixels the tool can keep a higher quality and still stay under ${K}.${kb <= 50 ? ' For a signature, crop away the empty paper around it first.' : ''}`],
        [`How do I reduce a photo to ${K} on mobile?`, `Open this page, tap "Choose", pick the photo from your gallery and tap Download. The ${K} target is already set and the photo is processed on your phone.`],
        kb >= 1000 ? [`Is ${K} the same as ${fmt(kb * 1024 * 1.024)} bytes?`, `Some systems count 1 MB as 1,048,576 bytes (${fmt(kb * 1024 * 1.024)} bytes for ${K}), most portals use 1,000,000. We stay under ${fmt(kb * 1000)} bytes so the file passes both checks.`] : [`Is ${kb} KB the same as ${fmt(kb * 1024)} bytes?`, `Some systems use 1 KB = 1024 bytes (${fmt(kb * 1024)} bytes), most portals use 1000. We stay under ${fmt(kb * 1000)} bytes so the file passes both checks.`],
        ...(kb <= 100 ? [[`My file is smaller than the minimum – how do I make it bigger?`, `Many forms give a range, such as 10–${K}. If your file is too small, use the Exam Photo & Signature Resizer and set the minimum and maximum: it raises the file size to the minimum without changing the picture.`]] : []),
        [`Can I compress several photos to ${K} at once?`, `Yes. Select or drop several images – each one is compressed to ${K} or less, and "Download all" saves them one after another.`],
        [`Does it work with iPhone (HEIC) photos?`, `Yes. HEIC photos are converted to JPG and compressed to ${K} in one step.`],
        [`Are my photos uploaded to a server?`, `No. Compression runs inside your browser, so your photos never leave your phone or computer.`]],
      rel: KBS.filter(x => x !== kb).map(x => [`/compress-image-to-${kbS(x)}`, kbL(x)]) });
  }

  // 300 KB information-gain section (SEO 16 Dec 2026). Test data: our own Compress PDF tool on 6 sample documents we made
  // (contents invented), Chrome on a computer, 16 Dec 2026 – raw results kept with the tracker. Official limits quoted from the linked documents.
  const IMD = 'https://internal.imd.gov.in/recruits/20251123_rec_249.pdf', GPSP = 'https://www.indembassybern.gov.in/docs/1764255613SOP%20for%20Applicant%20Portal%20GPSP2.0.pdf';
  const PDF300 = `<h2>We tested it: 6 everyday PDFs compressed to 300 KB</h2><p>We ran six typical upload documents through the tool above (target 300 KB) and checked each result at 100% zoom.</p>` +
    table(['Document', 'Before', 'After (B&amp;W)', 'Result'], [
      ['Phone photo of a mark sheet, 1 page', '1,306 KB', '162 KB (144)', '150 DPI – sharp'],
      ['Colour scan at 300 DPI, 1 page', '737 KB', '143 KB (124)', '150 DPI – sharp'],
      ['3 colour scans (10th, 12th, degree)', '1,094 KB', '298 KB (293)', '150 DPI – clear'],
      ['10-page grey scan', '1,767 KB', '296 KB (296)', '72 DPI – small print hard to read'],
      ['Typed letter from Word, 4 pages', '9 KB', 'No change needed', 'Already far below 300 KB'],
      ['Typed form + phone photo of an ID, 2 pages', '1,247 KB', '296 KB (297)', '120 DPI – readable, photo grainy']]) +
    `<p class="note">Every result was below 300,000 bytes, so it passes portals that count 1 KB as 1,000 or 1,024 bytes. Each took under 4 seconds. Tested 16 Dec 2026 on sample documents we created; your files will give different numbers.</p>
<h3>What the test shows</h3><ul><li><b>1–3 scanned pages fit easily</b> at 150 DPI with clear text.</li><li><b>Long scans lose detail:</b> at 10 pages the tool had to drop to 72 DPI. Upload only the pages the form asks for, or <a href="/split-pdf">split the PDF</a>.</li><li><b>Black &amp; white helps colour scans only</b> – it saved 11–13% on our colour pages and nothing on the grey scan.</li><li><b>Mixed files come out weakest:</b> when one page is a large photo, every page is saved as an image. Shrink the photo first (<a href="/compress-image-to-100kb">compress image to 100 KB</a>), then make the PDF.</li><li><b>Typed PDFs are usually tiny</b> – check the size before compressing.</li></ul>
<h2>Under 300 KB but still rejected? Check these</h2><ul><li><b>Each document has its own limit.</b> IMD's online application, for example, allows a category certificate PDF of max 200 KB but 10th/12th certificates of max 500 KB each. Read the limit next to each upload box.</li><li><b>The limit can be for all files together.</b> The Indian passport applicant portal SOP says “The total of all uploaded documents should be not more than 1 MB”.</li><li><b>Wrong file type.</b> Certificates usually must be PDF, while the photo and signature must be JPG/PNG (IMD: “All certificates must be in PDF format only”).</li><li><b>Password-protected PDF.</b> Bank statements and e-Aadhaar are locked; remove the password you know with <a href="/unlock-pdf">Unlock PDF</a> before uploading.</li></ul>
<p class="src">Sources: <a href="${IMD}" rel="nofollow noopener" target="_blank">IMD – Instructions for filling the online application form (Nov 2025)</a> · <a href="${GPSP}" rel="nofollow noopener" target="_blank">Embassy of India, Bern – SOP for document uploading in Applicant Portal</a>. Checked 16 Dec 2026.</p>`;

  // 100 KB / 200 KB tested-results sections (23 Dec 2026). Our own Compress PDF tool (this build, Chrome headless) on 6 sample documents we made
  // (contents invented); sizes in KB = bytes / 1000, as the tool counts; DPI read from the output images. Raw results kept in the session log.
  const PT = { 100: { rows: [
      ['Phone photo of a mark sheet, 1 page', '958 KB', '98 KB (96)', '150 DPI – sharp'],
      ['Colour scan at 300 DPI, 1 page', '408 KB', '85 KB (80)', '150 DPI – sharp'],
      ['3 colour certificates (10th, 12th, degree)', '649 KB', '99 KB (99)', '96 DPI – readable, fine print soft'],
      ['Typed letter from Word, 4 pages', '4 KB', 'No change needed', 'Already far below 100 KB'],
      ['Typed form + phone photo of an ID, 2 pages', '458 KB', '98 KB (99)', '96 DPI – readable, photo grainy'],
      ['5-page grey bank statement scan', '1,388 KB', '98 KB (98)', '60 DPI – large print readable, small print blurs']],
    take: ['<b>One scanned page fits 100 KB comfortably</b> at 150 DPI, the same clarity as the 200 KB and 300 KB results.', '<b>Three pages is the practical limit:</b> the tool drops to 96 DPI to fit them, which is fine for certificates but softens small print.', '<b>Five pages at 100 KB costs real detail</b> (60 DPI). If a form allows 100 KB for one document, upload only the page it asks for – <a href="/split-pdf">split the PDF</a> first.'] },
    200: { rows: [
      ['Phone photo of a mark sheet, 1 page', '958 KB', '143 KB (136)', '150 DPI – sharp, room to spare'],
      ['Colour scan at 300 DPI, 1 page', '408 KB', '85 KB (80)', '150 DPI – sharp'],
      ['3 colour certificates (10th, 12th, degree)', '649 KB', '199 KB (199)', '150 DPI – clear'],
      ['Typed letter from Word, 4 pages', '4 KB', 'No change needed', 'Already far below 200 KB'],
      ['Typed form + phone photo of an ID, 2 pages', '458 KB', '196 KB (199)', '150 DPI – clear'],
      ['5-page grey bank statement scan', '1,388 KB', '198 KB (198)', '96 DPI – readable']],
    take: ['<b>Up to three scanned pages stay at full 150 DPI</b> under 200 KB – twice the detail the same files get at 100 KB.', '<b>Five pages still fit</b> at 96 DPI, enough for statements and multi-page certificates.', '<b>The tool never goes bigger than it needs to:</b> a single colour scan came out at 85 KB even with a 200 KB target, because 150 DPI is the sharpest setting it uses.'] } };
  const pdfTest = kb => `<h2>We tested it: 6 everyday PDFs compressed to ${kb} KB</h2><p>We ran six typical upload documents through the tool above with the target set to ${kb} KB, once in colour and once with Black &amp; white ticked, and checked every page at 100% zoom.</p>` +
    table(['Document', 'Before', `After (B&amp;W)`, 'Result'], PT[kb].rows) +
    `<p class="note">Every result stayed below ${fmt(kb * 1000)} bytes, so it passes portals that count 1 KB as 1,000 or 1,024 bytes. Each file took under 3 seconds on a laptop. Tested 23 December 2026 on sample documents we created; your own files will give different numbers.</p><h3>What the test shows</h3><ul>${PT[kb].take.map(t => `<li>${t}</li>`).join('')}<li><b>Black &amp; white helps a little on colour pages only</b> (about 5% smaller here) – tick it when the result is just over the limit.</li></ul>`;

  // ---------- A2. compress PDF to N KB (the PDF engine searches for the best quality under the limit) ----------
  const PKBS = [50, 100, 150, 200, 250, 300, 500, 1000, 2000], PKB_TOP = [100, 200, 250, 500, 1000];
  for (const kb of PKBS) {
    const K = kbL(kb), s = `compress-pdf-to-${kbS(kb)}`;
    const tips = kb <= 100 ? [
      `${K} is tight for a scanned document. Tick “Black &amp; white” – removing colour usually halves the size of scanned text.`,
      'Upload only the pages the form needs. Use <a href="/split-pdf">Split PDF</a> to keep, say, just the first page of a certificate.',
      'If the result still looks blurry, scan again at a lower resolution (150–200 DPI) rather than compressing a 600 DPI scan.'
    ] : kb <= 500 ? [
      `A ${K} limit usually fits a few scanned pages at good clarity. Try colour first; switch to black &amp; white only if the result is too large.`,
      'Combine several certificates into one file with <a href="/merge-pdf">Merge PDF</a> first, then compress the merged file once.',
      'PDFs made from Word or other apps often shrink losslessly, so the text stays selectable.'
    ] : [
      `At ${K} most documents keep sharp text and selectable pages – often only a lossless clean-up is needed.`,
      'Photos inside the PDF take most of the space. If it is still too big, the tool re-saves pages as images at the best quality that fits.',
      'For email attachments, a smaller file opens faster on phones – try 500 KB if the recipient only needs to read it.'];
    const whenUsed = kb <= 100 ? `Limits as small as ${K} usually come from older portals, job-application forms and scholarship sites that store every upload on a small server. They expect a single page or a short statement, not a full scan of a booklet. If your document has many pages, send only the ones the form names.`
      : kb <= 500 ? `A ${K} limit is common on exam registrations, bank KYC forms, college admission portals and job sites. It is enough for a few clear scanned pages if the scan was made sensibly. Photos taken straight from a phone camera are often several MB per page, which is why a document that looks small on screen can still be rejected.`
      : `A ${K} limit is typical for email attachments, tender and visa applications, and uploads that accept a full multi-page document. At this size the aim is to keep the pages sharp, so only a light clean-up is normally needed.`;
    const checkFirst = `<h2>Before you upload the ${K} file</h2><p>${whenUsed}</p><ol><li><b>Open the result once.</b> Zoom in on a signature, a stamp and a small-print line to be sure they are still readable.</li><li><b>Check the file size on your phone.</b> It should show below ${K}. If a portal counts in binary units it will still pass, because the tool stays under ${fmt(kb * 1000)} bytes.</li><li><b>Check the file name.</b> Some portals reject spaces and special characters; use letters, numbers and a hyphen.</li><li><b>Keep the original.</b> If a reviewer asks for a clearer copy, you still have it.</li></ol><h2>If it still does not fit</h2><p>Remove pages you do not need with <a href="/split-pdf">Split PDF</a>, or rotate a sideways scan with <a href="/rotate-pdf">Rotate PDF</a> before compressing. A scan made at 150–200 DPI shrinks far better than a 600 DPI one. If the form wants an image instead of a PDF, use <a href="/pdf-to-jpg">PDF to JPG</a>.</p>`;
    P.push({ s, fam: 'pdfkb', tool: 'compress-pdf', pre: { kb }, top: PKB_TOP.includes(kb),
      title: `Compress PDF to ${K} – Reduce PDF Size to ${K} Online Free`,
      desc: `PDF resize to ${K}: compress a PDF to under ${K} for exam, job and government forms. Free, private and works on your phone – the file never leaves your device.`,
      h1: `Compress PDF to ${K}`, nav: K,
      lead: `The target is already set to ${K}. Choose your PDF and download a file that is ${K} or smaller.`,
      answer: `<b>Under ${K}</b> means at most ${fmt(kb * 1000)} bytes. The tool first tries a lossless clean-up and only re-saves pages as images if that is not enough, choosing the highest quality that still fits.`,
      body: `<h2>Tips for a clear ${K} PDF</h2><ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>` + (kb === 300 ? PDF300 : (PT[kb] ? pdfTest(kb) : '') + checkFirst),
      ...(kb === 300 ? { upd: '2026-12-16' } : PT[kb] ? { upd: '2026-12-23' } : {}),
      faq: [[`How do I reduce PDF size to ${K}?`, `Choose your PDF above – the ${K} target is already set – and tap Compress PDF. The tool tries a lossless clean-up first and re-saves pages as images only if needed, so you get the sharpest file under ${K}. No upload and no watermark.`],
        [`How do I compress a PDF to ${K} on mobile?`, `Open this page, tap "Choose", pick the PDF from your files and tap Compress PDF. The ${K} target is preset and the file is processed on your phone.`],
        ...(kb <= 500 ? [[`The form says “less than ${K}” – will the file pass?`, `Yes. The tool keeps the file below ${fmt(kb * 1000)} bytes (for example ${kb - 1} KB or less), so it passes portals that say “up to ${K}”, “below ${K}” or “less than ${K}”, whether they count 1 KB as 1,000 or 1,024 bytes.`]] : []),
        [`Will the text stay readable at ${K}?`, kb <= 100 ? `For one or two scanned pages, yes – especially with black & white. Long documents may not fit in ${K}; upload only the pages you need.` : `Usually yes. If the lossless clean-up is enough, the text even stays selectable.`],
        ...(PT[kb] ? [[`How many pages fit in a ${K} PDF?`, kb === 100 ? 'In our test, one scanned page stayed sharp (150 DPI), three pages were readable (96 DPI) and five pages lost small print (60 DPI). Typed PDFs from Word are tiny, so dozens of pages fit.' : 'In our test, up to three scanned pages stayed at full 150 DPI and five pages fit at 96 DPI. Typed PDFs from Word are tiny, so dozens of pages fit.'],
          [`Can I compress a PDF to ${K} without losing quality?`, 'A typed PDF (from Word, a bank or a government site) usually shrinks with a lossless clean-up, so nothing changes. A scan or phone photo always loses a little detail; the tool keeps the highest resolution and quality that still fits.'],
          [`Why is my PDF blurry after compressing to ${K}?`, `Too many pages or a very large photo for the limit. Remove pages the form does not need, crop or shrink a big photo first, or ask whether the form accepts a larger file${kb === 100 ? ' such as 200 KB' : ''}.`]] : [])],
      rel: PKBS.filter(x => x !== kb).map(x => [`/compress-pdf-to-${kbS(x)}`, kbL(x)]) });
  }

  // ---------- A2b. e-Aadhaar PDF password (15 Dec 2026): the Unlock PDF tool with the UIDAI password helper open ----------
  // Rule from UIDAI's own FAQ "What is the password of e-Aadhaar?" (checked 15 Dec 2026). Never a cracking tool: the visitor types or builds their own password.
  const UIDAI_PW = 'https://uidai.gov.in/283-faqs/aadhaar-online-services/e-aadhaar/1891-what-is-the-password-of-e-aadhaar.html';
  P.push({ s: 'aadhaar-pdf-password', fam: 'pdfpw', tool: 'unlock-pdf', pre: { aadhaar: 1 },
    title: 'Aadhaar PDF Password – Format, Example & Remove It Free',
    desc: 'e-Aadhaar PDF password = first 4 letters of your name in CAPITALS + year of birth (e.g. SURE1990). Make it here and save an Aadhaar PDF that opens without a password.',
    h1: 'Aadhaar PDF Password', nav: 'Aadhaar PDF password',
    lead: 'Type your name and year of birth to get your e-Aadhaar password, then remove it once so the PDF opens directly. Your Aadhaar never leaves your device.',
    answer: '<b>The e-Aadhaar password is the first 4 letters of your name in CAPITAL letters + your year of birth (YYYY).</b> Example: SURESH KUMAR, born 1990 → <b>SURE1990</b>.',
    body: `<h2>Aadhaar password examples (UIDAI)</h2>${table(['Name on Aadhaar', 'Year of birth', 'Password', 'Why'], [['SURESH KUMAR', '1990', '<b class="mono">SURE1990</b>', 'First 4 letters + year'], ['SAI KUMAR', '1990', '<b class="mono">SAIK1990</b>', 'The space is skipped'], ['P. KUMAR', '1990', '<b class="mono">P.KU1990</b>', 'The dot counts as a character'], ['RIA', '1990', '<b class="mono">RIA1990</b>', 'Short name – use all letters']])}
<p class="src">Source: <a href="${UIDAI_PW}" rel="nofollow noopener" target="_blank">UIDAI FAQ – What is the password of e-Aadhaar?</a> · Last checked: 15 December 2026</p>
<h2>Password still not working?</h2><ul><li>Use <b>capital letters</b> – sure1990 will not open the file, SURE1990 will.</li><li>Use the name <b>exactly as printed</b> on your Aadhaar (in English), including initials and dots, not a nickname or the Hindi spelling.</li><li>Use only the <b>year</b> of birth, all 4 digits – not the full date.</li><li>If your name or date of birth was updated recently, use the new details – the password follows the details in the downloaded copy.</li><li>Still stuck? Download the e-Aadhaar again from the official myAadhaar portal and try the new file.</li></ul>
<h2>Why remove the password?</h2><p>Many forms, loan apps and offices ask you to upload or email your Aadhaar as a PDF, and some reject locked files. An unlocked copy also works in other PDF tools. Keep it safe – anyone with the file can now open it without a password. To email it, lock the copy with a password of your own choice first.</p><div class="chips" style="justify-content:flex-start"><a class="chip" href="/compress-pdf-to-200kb">Compress PDF to 200 KB</a><a class="chip" href="/merge-pdf">Merge PDF</a><a class="chip" href="/aadhaar-pan-print">Aadhaar &amp; PAN print layout</a><a class="chip" href="/protect-pdf">Protect PDF with your own password</a></div>`,
    faq: [['What is the password of an e-Aadhaar PDF?', 'The first four letters of your name in capital letters followed by your year of birth in YYYY format, for example SURE1990 for SURESH KUMAR born in 1990.'],
      ['What if my name has fewer than 4 letters?', 'Use all the letters of the name and then the year of birth. For RIA born in 1990 the password is RIA1990.'],
      ['Does the space in my name count?', 'No. Spaces are skipped, so SAI KUMAR becomes SAIK. A dot in an initial does count: P. KUMAR becomes P.KU.'],
      ['Is the password in capital letters or small letters?', 'Capital letters. The password is case-sensitive, so small letters will not open the file.'],
      ['How do I open the Aadhaar PDF without a password every time?', 'Make the password above, tap Unlock & download, and use the unlocked copy. It opens in any PDF reader without asking for a password.'],
      ['Is it safe to unlock my Aadhaar here?', 'Yes. The PDF is unlocked inside your browser – it is not uploaded anywhere and we never see your Aadhaar or password. Store the unlocked copy carefully, because it no longer needs a password.']],
    rel: [['/unlock-pdf', 'Unlock any PDF'], ['/aadhaar-pan-print', 'Aadhaar print layout'], ['/compress-pdf-to-200kb', 'PDF to 200 KB'], ['/merge-pdf', 'Merge PDF']] });

  // ---------- A3. photo size hubs (3 Dec 2026): reduce / increase image size in KB, signature resizer ----------
  // Search demand seen on big tool sites: "reduce image size in kb", "signature resize", "increase image size in kb".
  const kbChips = l => `<div class="chips" style="justify-content:flex-start">${l.map(kb => `<a class="chip" href="/compress-image-to-${kbS(kb)}">${kbL(kb)}</a>`).join('')}</div>`;
  const sizeRel = me => [['/reduce-image-size-in-kb', 'Reduce size in KB'], ['/increase-image-size-in-kb', 'Increase size in KB'], ['/signature-resizer', 'Signature resizer'], ['/compress-image-to-20kb', '20 KB'], ['/compress-image-to-50kb', '50 KB'], ['/compress-image-to-100kb', '100 KB']].filter(x => x[0] !== '/' + me);
  // every exam's photo and signature limits, merged where exams share the same values
  const byLimits = re => { const m = new Map(); for (const i of items.filter(x => re.test(x.n) && x.w)) { const k = [i.w, i.h, i.min, i.max].join('|'); m.has(k) ? m.get(k).exams.push(i) : m.set(k, { ...i, exams: [i] }); } return [...m.values()]; };
  const sigs = byLimits(/^Signature/), photos = byLimits(/^Photograph/);
  const examLinks = g => g.exams.map(i => `<a href="/${i.page}">${esc(i.exam)}</a>`).join(', ');
  const limitsTable = (gs, what) => table(['Exam', `${what} size`, 'File size'], gs.map(g => [examLinks(g), /our preset/i.test(g.spec || '') ? `${g.w} × ${g.h} px <small>(our preset)</small>` : `${g.w} × ${g.h} px`, `${g.min}–${g.max}&nbsp;KB`]));

  P.push({ s: 'reduce-image-size-in-kb', fam: 'size', tool: 'image-compressor', pre: { kb: 50 },
    title: 'Reduce Image Size in KB – Photo Size Reducer (20, 50, 100 KB)',
    desc: 'Reduce photo size in KB online: type any limit such as 20, 50 or 100 KB and get a JPG under it. Works for exam forms, iPhone HEIC and batches. Free, nothing uploaded.',
    h1: 'Reduce Image Size in KB', nav: 'Reduce in KB',
    lead: 'Type the KB limit your form asks for (50 KB is filled in), choose your photos and download JPGs that fit. Everything runs on your device.',
    answer: '<b>Enter the maximum size in KB</b> in the "Target max size" box. The tool keeps the highest JPG quality that stays under that limit and only shrinks the picture if quality alone is not enough.',
    body: `<h2>Pick a size</h2><p>Each page below has the target already set:</p>${kbChips([10, 20, 30, 50, 100, 200, 500, 1000])}<details class="more-chips"><summary>All sizes</summary>${kbChips(KBS)}</details>
<h2>Common photo limits in Indian exam forms</h2>${limitsTable(photos, 'Photo')}<p class="src">From each exam's official notification. Where a notification gives only centimetres or a KB range, the pixel size is the one our resizer uses. For a size range (minimum and maximum), use the <a href="/exam-photo-resizer">Exam Photo &amp; Signature Resizer</a>.</p>
<h2>KB, MB and pixels – what is the difference?</h2><ul><li><b>KB and MB are file size.</b> 1 MB = 1,000 KB (<a href="/mb-to-kb">or 1,024</a>). A phone photo is usually 2–5 MB, so a 50 KB limit means making it about 50–100 times smaller.</li><li><b>Pixels are picture size</b> (width × height). A form may ask for both, such as 200 × 230 px and 20–50 KB.</li><li>Fewer pixels make small KB limits easy: resize first, then compress, and the photo stays sharp.</li></ul>
<h2>How to reduce image size in KB on your phone</h2><ol class="steps"><li>Open this page and type your limit in KB, for example 20.</li><li>Tap "Drop images here" and pick the photo from your gallery. HEIC photos from iPhone are converted automatically.</li><li>Check the new size shown under the file and tap Download.</li></ol>`,
    faq: [['How do I reduce a photo from MB to KB?', 'Type the KB limit, such as 100, in the "Target max size" box and add the photo. A 3 MB phone photo comes out under 100 KB, usually without any visible change at normal viewing size.'],
      ['How do I reduce image size in KB without losing quality?', 'Use the largest KB limit your form allows, and resize to the pixel size the form asks for before compressing. Fewer pixels at good quality look better than many pixels at low quality.'],
      ['My form needs a minimum KB too. What should I use?', 'Use the Exam Photo & Signature Resizer. It keeps the file between the minimum and maximum, and raises the size if it falls below the minimum.'],
      ['Can I reduce the size of many photos at once?', 'Yes. Select several photos – each is reduced to the same KB limit, and "Download all" saves them one after another.'],
      ['Is there a limit on file size or number of photos?', 'No limit is set by us. Very large photos may take a few seconds on older phones because the work happens on your device.'],
      ['Are my photos uploaded?', 'No. Everything runs inside your browser, so your photos never leave your phone or computer.']],
    rel: sizeRel('reduce-image-size-in-kb') });

  // signature presets for every exam, offered in the resizer's dropdown (official values; pixel size is our preset where the notice gives cm)
  const sigItems = sigs.map(g => ({ id: g.exams[0].page.replace('-photo-signature-size', '') + '-signature', n: [...new Set(g.exams.map(i => i.exam))].join(' / ') + ' signature', w: g.w, h: g.h, min: g.min, max: g.max }));
  P.push({ s: 'signature-resizer', fam: 'size', tool: 'exam-photo-resizer', pre: {}, exam: sigItems,
    title: 'Signature Resizer – Resize Signature to 10–20 KB, 140×60 px & More',
    desc: 'Resize a scanned signature to the exact pixel size and KB range for SSC, IBPS, SBI, UPSC, NEET, JEE, CTET and RRB forms. Whitens grey paper. Free, nothing uploaded.',
    h1: 'Signature Resizer for Exam Forms', nav: 'Signature resizer',
    lead: 'Choose your exam, add a photo of your signature and download a JPG at the exact size and KB range. It never leaves your device.',
    answer: '<b>Most bank exams ask for 140 × 60 px, 10–20 KB.</b> SSC asks for 10–20 KB at about 6 × 2 cm. Pick your exam in the list below – the size and KB range are filled in from its notification.',
    body: `<h2>Signature size for each exam</h2>${limitsTable(sigs, 'Signature')}<p class="src">From each exam's official notification (open the exam page for the source). "Our preset" means the notification gives centimetres or only a KB range and this is the pixel size we produce.</p>
<h2>How to get a clean signature photo</h2><ul><li>Sign with a black (or dark blue) pen on plain white paper. Bank exams require black ink and no capital letters.</li><li>Take the photo in daylight, straight from above, so the paper fills most of the frame.</li><li>Tick <b>Clean up signature</b> above to turn grey paper and shadows white – the ink stays dark.</li><li>Do not sign on lined or coloured paper, and do not use a digital or typed signature unless the form allows it.</li></ul>`,
    faq: [['What is the signature size for SSC?', 'SSC CGL and CHSL ask for a JPG of 10–20 KB, about 6 cm wide and 2 cm high. Choose "SSC CGL / SSC CHSL signature" above – it outputs 472 × 157 px (6 × 2 cm at 200 DPI).'],
      ['What is the signature size for IBPS and SBI?', '140 × 60 pixels (preferred), 10–20 KB, JPG, signed in black ink and not in capital letters.'],
      ['My signature is below 10 KB. How do I increase it?', 'The resizer raises the quality first. If the file is still under the minimum, it adds harmless padding so the file reaches the minimum size. The signature image itself does not change.'],
      ['How do I remove the grey background from my signature?', 'Tick "Clean up signature". It whitens the paper and shadows; raise the strength if grey remains, lower it if thin strokes fade.'],
      ['Can I resize my signature on mobile?', 'Yes. Take a photo of your signature, open this page, choose your exam and add the photo. The JPG downloads to your phone.'],
      ['Is my signature uploaded anywhere?', 'No. Everything runs in your browser, so your signature never leaves your device.']],
    rel: sizeRel('signature-resizer') });

  P.push({ s: 'increase-image-size-in-kb', fam: 'size', tool: 'exam-photo-resizer', pre: { ex: ['custom', 'Custom size', 2000, 2000, 50, 100, true] },
    title: 'Increase Image Size in KB – Make a Photo 20, 50 or 100 KB',
    desc: 'Increase photo or signature size in KB when a form says "file too small". Set the minimum and maximum KB and get a JPG inside the range. Free, nothing uploaded.',
    h1: 'Increase Image Size in KB', nav: 'Increase in KB',
    lead: 'Forms often reject files below a minimum, such as 10 KB or 20 KB. Type the minimum and maximum (50–100 KB is filled in), add your image and download a JPG inside that range.',
    answer: '<b>Set "Min size" to the minimum your form asks for.</b> The tool first saves the image at higher quality; if it is still too small, it adds harmless padding data to reach the minimum. The picture itself is not changed or stretched.',
    body: `<h2>When you need a bigger file</h2><ul><li><b>Signatures</b> are mostly white paper, so they compress to 3–8 KB – below the 10 KB many forms require.</li><li><b>Small or old photos</b> (for example from WhatsApp) can be under the 20 KB minimum for exam photos.</li><li>Some portals check only the file size, not the pixels. Raising the KB is enough there.</li></ul>
<h2>Minimum sizes in Indian exam forms</h2>${table(['Exam', 'Document', 'Allowed size'], items.filter(i => i.min >= 10 && /^(Photograph|Signature)/.test(i.n)).map(i => [`<a href="/${i.page}">${esc(i.exam)}</a>`, esc(i.n), `${i.min}–${i.max} KB`]))}<p class="src">From each exam's official notification.</p>
<h2>How it works</h2><ol class="steps"><li>Your image keeps its own size (up to 2000 px on the longest side) – change Width and Height if your form also fixes the pixels.</li><li>The tool saves the JPG at the highest quality that stays under the maximum.</li><li>If that is still below the minimum, padding is added inside the file until it reaches the minimum. The file stays a normal JPG that opens everywhere.</li></ol>`,
    faq: [['How do I increase a photo from 5 KB to 20 KB?', 'Type 20 in "Min size (KB)" and a higher number such as 50 in "Max size (KB)", then add the photo. The downloaded JPG will be between 20 and 50 KB.'],
      ['Does increasing the KB improve photo quality?', 'No. Extra KB cannot add detail that is not in the photo. It only makes the file meet the minimum size. For a clearer picture, take a new photo or scan.'],
      ['Will the exam portal accept a padded file?', 'Yes. It is a standard JPG; padding sits in a comment section that every viewer ignores, and portals only check the type and size.'],
      ['How do I increase the signature size to 10 KB?', 'Use the Signature Resizer and pick your exam – it already uses the right minimum and maximum, such as 10–20 KB.'],
      ['Are my files uploaded?', 'No. Everything runs inside your browser, so your images never leave your device.']],
    rel: sizeRel('increase-image-size-in-kb') });

  // ---------- A4. Batch B (3 Dec 2026): MB to KB, JPEG to JPG ----------
  const mbRows = [0.1, 0.2, 0.5, 1, 1.5, 2, 3, 5, 10, 20, 50, 100].map(mb => [`${fmt(mb, 1).replace(/\.0$/, '')} MB`, `${fmt(mb * 1000, 0)} KB`, `${fmt(mb * 1024, 0)} KB`]);
  P.push({ s: 'mb-to-kb', fam: 'size', tool: 'data-storage-converter', pre: { def: ['MB', 'KB'], val: 1 },
    title: 'MB to KB Converter – 1 MB = 1,000 or 1,024 KB?',
    desc: 'Convert MB to KB instantly. 1 MB = 1,000 KB (decimal, used by most upload forms) or 1,024 KB (binary, used by Windows). Table for 0.1–100 MB, free.',
    h1: 'MB to KB Converter', nav: 'MB to KB',
    lead: 'Type a size in MB to see it in KB, bytes and GB. The table below gives both answers – 1,000 and 1,024 – so you can stay under any upload limit.',
    answer: '<b>1 MB = 1,000 KB</b> in decimal units (phones, Mac and most websites) and <b>1,024 KB</b> in binary units (Windows). To be safe with an upload limit, use the smaller number: a "2 MB" limit means staying under 2,000 KB.',
    body: `<h2>MB to KB table</h2>${table(['MB', 'KB (× 1,000)', 'KB (× 1,024)'], mbRows)}
<h2>Why are there two answers?</h2><ul><li><b>Decimal (SI):</b> kilo means 1,000, so 1 MB = 1,000 KB = 10,00,000 bytes. Phones, macOS and most upload checks count this way.</li><li><b>Binary:</b> computers work in powers of 2, so 1 MB = 1,024 KB = 10,48,576 bytes. Windows Explorer shows sizes this way (strictly these are MiB and KiB).</li><li>The gap is small (2.4%) but matters at a limit: a 2,040 KB file is "1.99 MB" in Windows but more than 2 MB on a form.</li></ul>
<h2>File too big for the form?</h2><p>Compress it to the exact KB limit – nothing is uploaded:</p>${kbChips([20, 50, 100, 200, 500, 1000])}<p><a href="/reduce-image-size-in-kb">Reduce image size in KB</a> · <a href="/compress-pdf">Compress PDF</a></p>`,
    faq: [['How many KB is 1 MB?', '1,000 KB in decimal units, which most websites and phones use, or 1,024 KB in binary units, which Windows uses.'], ['How many KB is 2 MB?', '2,000 KB (decimal) or 2,048 KB (binary). For a 2 MB upload limit, keep the file under 2,000 KB.'], ['How do I convert KB to MB?', 'Divide by 1,000 (or by 1,024 for binary units). For example, 500 KB = 0.5 MB, and 1,500 KB = 1.5 MB.'], ['Is 500 KB bigger than 1 MB?', 'No. 500 KB is half of 1 MB.'], ['How do I make a 3 MB photo 100 KB?', 'Use the Compress Image to 100 KB tool: the target is already set, and the photo is reduced on your device without uploading.']],
    rel: [['/data-storage-converter', 'Data storage converter'], ['/reduce-image-size-in-kb', 'Reduce size in KB'], ['/compress-image-to-100kb', '100 KB'], ['/compress-pdf-to-1mb', 'PDF to 1 MB']] });

  P.push({ s: 'jpeg-to-jpg', fam: 'size', tool: 'png-to-jpg', pre: { rename: true, q: 0.92 },
    title: 'JPEG to JPG Converter – Change .jpeg to .jpg Without Quality Loss',
    desc: 'Form says "only .jpg allowed"? Change JPEG files to .jpg in one tap – same picture, no quality loss. PNG, WebP and HEIC are converted to JPG too. Free, no upload.',
    h1: 'JPEG to JPG Converter', nav: 'JPEG to JPG',
    lead: 'Add .jpeg files and download them as .jpg – the picture data is kept exactly as it is. Other formats (PNG, WebP, HEIC) are converted to JPG.',
    answer: '<b>JPEG and JPG are the same format</b> – only the file extension differs. Some forms check the name and reject ".jpeg", so this tool saves a copy named ".jpg" without re-compressing it.',
    body: `<h2>JPEG vs JPG</h2>${table(['', 'JPEG', 'JPG'], [['Format', 'Joint Photographic Experts Group', 'Same format'], ['Extension', '.jpeg / .JPEG', '.jpg / .JPG'], ['Quality', 'Identical', 'Identical'], ['Why both exist', 'The full name', 'Old Windows allowed only 3-letter extensions']])}
<h2>Can I just rename the file?</h2><p>Yes – on a computer, renaming <code>photo.jpeg</code> to <code>photo.jpg</code> works. On a phone, the gallery often does not let you change extensions, and a few portals also check the file's inside. This tool does both safely: JPEG files are kept byte for byte, other images are properly converted.</p>
<h2>How to do it on your phone</h2><ol><li>Open this page in Chrome or Safari and tap the file box.</li><li>Choose your photos from the gallery or files. You can pick several at once.</li><li>Download the result. On Android it lands in Downloads; on iPhone, tap the download icon in Safari and open Files.</li><li>Upload the new .jpg to the form.</li></ol>
<h2>Why a form says "invalid file type"</h2><p>Upload checks usually look at one of three things: the extension (.jpg vs .jpeg), the type your browser reports (image/jpeg), or the first bytes of the file. A real JPEG passes all three once it carries a .jpg name. If the form still refuses the file, the cause is nearly always something else: the file is a PNG or HEIC picture that someone renamed, it is over the size limit, or its pixel size is wrong. Those need a real conversion or a resize, not a new name, and this tool handles the first of them for you. Files ending in .jfif are JPEGs too: <a href="/jfif-to-jpg">JFIF to JPG</a> renames them the same way, and the <a href="/image-converter">Image Converter</a> handles every other format.</p>
<h2>Also need a smaller file?</h2><p>Exam forms often want a KB limit too: <a href="/reduce-image-size-in-kb">reduce image size in KB</a>, or use the <a href="/exam-photo-resizer">exam photo resizer</a> for size and KB together. Do the format step first, then the size step, so the picture is compressed only once.</p>`,
    faq: [['Is JPEG the same as JPG?', 'Yes. Both are the same image format; .jpg is the shorter extension from the days when Windows allowed only three letters.'], ['Will converting JPEG to JPG reduce quality?', 'Not here. JPEG files are only given the .jpg name – the image data is not re-compressed.'], ['Why does my form reject .jpeg files?', 'Some upload checks look only at the extension and accept ".jpg" but not ".jpeg". Saving the file as .jpg fixes it.'], ['Can I convert PNG or iPhone HEIC photos to JPG here?', 'Yes. Any image you add is converted to JPG; only files that are already JPEG are kept unchanged.'], ['Are my photos uploaded?', 'No. Everything happens in your browser, so your photos never leave your device.'], ['My iPhone photos are .heic. Will this work?', 'Yes. HEIC photos are converted to JPG properly. For many photos, the HEIC to JPG page is set up for exactly that.'], ['Does the file size change?', 'A .jpeg file renamed to .jpg keeps exactly the same size. Converted PNG, WebP or HEIC files can be smaller or larger depending on the picture.']],
    upd: '2026-12-23',
    rel: [['/png-to-jpg', 'PNG to JPG'], ['/heic-to-jpg', 'HEIC to JPG'], ['/reduce-image-size-in-kb', 'Reduce size in KB'], ['/exam-photo-resizer', 'Exam photo resizer']] });

  // ---------- B. resize image to W × H ----------
  const SIZES = [[200, 230], [140, 60], [240, 240], [800, 400], [413, 531], [630, 810], [472, 157], [350, 200], [276, 354], [600, 600], [1080, 1080], [1080, 1350], [1080, 1920], [1920, 1080], [1200, 630], [500, 500], [300, 300], [3508, 2480].reverse()];
  const ratio = (w, h) => { const g = (a, b) => b ? g(b, a % b) : a, d = g(w, h); return `${w / d}:${h / d}`; };
  const KNOWN = { '1080x1080': 'Instagram square post and WhatsApp/Instagram profile photo', '1080x1350': 'Instagram portrait post (4:5)', '1080x1920': 'Instagram/WhatsApp story and reels (9:16)', '1920x1080': 'Full HD wallpaper, YouTube thumbnail source and presentations (16:9)', '1200x630': 'Link preview image for Facebook, LinkedIn and WhatsApp', '600x600': 'Common square size for passport-style and profile uploads', '500x500': 'Square product or profile image', '300x300': 'Small square thumbnail or logo', '630x810': 'Indian passport photo (Passport Seva digital photo)', '2480x3508': 'A4 page at 300 DPI' };
  for (const [w, h] of SIZES) {
    const key = w + 'x' + h, s = `resize-image-to-${key}`;
    const uses = items.filter(i => i.w === w && i.h === h);
    const isOff = i => !/our preset/i.test(i.spec || ''), offU = uses.filter(isOff), preU = uses.filter(i => !isOff(i)); // official pixel size vs our preset
    const exList = l => [...new Set(l.map(u => u.exam))].join(', ');
    const mm = v => fmt(v / 300 * 25.4, 1);
    P.push({ s, fam: 'px', tool: 'image-resizer', pre: { w, h, lock: false, mode: 'px' }, top: ['200x230', '140x60', '630x810', '600x600', '1080x1080', '1080x1920', '1920x1080', '1200x630'].includes(key),
      title: `Resize Image to ${w}×${h} Pixels Online – Free | ConvertWiz`,
      desc: `Resize any photo to exactly ${w} × ${h} px${offU.length ? ' for ' + exList(offU) : KNOWN[key] ? ' – ' + KNOWN[key].toLowerCase() : preU.length ? ', the size our exam presets use for ' + exList(preU) : ''}. Free, private and instant on your phone.`,
      h1: `Resize Image to ${w} × ${h} Pixels`, nav: `${w}×${h}`,
      lead: `Width ${w} px and height ${h} px are already filled in. Choose your image and download it at exactly this size.`,
      answer: `<b>${w} × ${h} px</b> is an aspect ratio of ${ratio(w, h)}. Printed at 300 DPI it measures ${mm(w)} × ${mm(h)} mm.${KNOWN[key] ? ' Commonly used for: ' + KNOWN[key] + '.' : ''}`,
      body: (offU.length ? `<h2>Exams that ask for ${w} × ${h} px</h2>${table(['Exam', 'Document', 'Requirement'], offU.map(i => [`<a href="/${i.page}">${esc(i.exam)}</a>`, esc(i.n), esc(i.spec)]))}<p class="src">From each exam's official notification. For exam uploads, the <a href="/exam-photo-resizer">Exam Photo &amp; Signature Resizer</a> also meets the KB limits.</p>` : '') +
        (preU.length ? `<h2>Exams where we use ${w} × ${h} px</h2><p>These notifications set the size in centimetres or only a KB range, not in pixels. ${w} × ${h} px is the size our Exam Photo &amp; Signature Resizer produces for them.</p>${table(['Exam', 'Document', 'What the notification says'], preU.map(i => [`<a href="/${i.page}">${esc(i.exam)}</a>`, esc(i.n), esc(i.spec)]))}` : '') +
        `<h2>Good to know</h2><ul><li>If your photo has a different shape, it is stretched to fill ${w} × ${h}. To avoid that, crop it to ${ratio(w, h)} first, or tick "Lock aspect ratio" to keep the shape.</li><li>Need a file size limit too? Compress the result with the <a href="/image-compressor">Image Compressor</a>.</li></ul>`,
      faq: [[`How do I resize a photo to ${w}×${h} on my phone?`, `Open this page, tap "Choose", select the photo and tap Download. The ${w} × ${h} size is preset and nothing is uploaded.`],
        [`What is ${w}×${h} in cm?`, `At 300 DPI it is ${fmt(w / 300 * 2.54, 2)} × ${fmt(h / 300 * 2.54, 2)} cm; at 200 DPI it is ${fmt(w / 200 * 2.54, 2)} × ${fmt(h / 200 * 2.54, 2)} cm.`]],
      rel: SIZES.filter(x => x[0] + 'x' + x[1] !== key).map(([a, b]) => [`/resize-image-to-${a}x${b}`, `${a}×${b}`]) });
  }

  // ---------- C. CTC → in-hand salary ----------
  // whole lakhs 3–50, common fresher offers in half lakhs, and senior packages up to ₹1 crore
  // (none sits close enough to the ₹50 L / ₹1 Cr surcharge thresholds to need marginal relief)
  // 3.2, 4.2 and 4.8 LPA added 2 Dec 2026: Search Console showed these fresher packages landing on the 32/42/48 lakh pages
  const CTCS = [2.5, 3, 3.2, 3.5, 4, 4.2, 4.5, 4.8, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5];
  for (let x = 10; x <= 50; x++) CTCS.push(x);
  CTCS.push(55, 60, 65, 70, 75, 80, 90, 100);
  const CTC_TOP = [3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 50];
  const ctcSlug = L => L >= 100 ? `${L / 100}-crore` : `${String(L).replace('.', '-')}-lakh`;
  const ctcName = L => L >= 100 ? `${L / 100} Crore` : `${L} Lakh`, ctcShort = L => L >= 100 ? `${L / 100} Cr` : `${L} L`;
  const sd = defs('salary-calculator');
  for (const L of CTCS) {
    const ctc = L * 1e5, s = `${ctcSlug(L)}-ctc-in-hand-salary`;
    const n = C['salary-calculator'].c({ ...sd, ctc, reg: 'new' }), o = C['salary-calculator'].c({ ...sd, ctc, reg: 'old' });
    const row = (r, k) => (r.rows.find(x => x[0] === k) || [, '—'])[1];
    // Depth 23 Dec 2026 (AdSense content + sprint): every figure below comes from the same calculator code, so each page's numbers are its own.
    const num = t => +String(t).replace(/[^\d.-]/g, '') || 0, sal = o2 => C['salary-calculator'].c({ ...sd, ctc, ...o2 });
    const nIn = num(n.main[1]), nTax = num(row(n, 'Yearly income tax'));
    const yr = k => num(row(n, k)), pfY = Math.round(num(row(n, 'Your PF (12%)')) * 12), ptY = Math.round(num(row(n, 'Professional tax')) * 12), grossY = Math.round(num(row(n, 'Monthly gross salary')) * 12);
    let beL = 0, beH = ctc; const oldIn = d => num(sal({ reg: 'old', ded: d }).main[1]);
    const oldWins = oldIn(ctc) > nIn; if (oldWins) { for (let k = 0; k < 40; k++) { const m = (beL + beH) / 2; oldIn(m) > nIn ? beH = m : beL = m; } }
    const beD = Math.ceil(beH / 5000) * 5000;
    const hikes = [10, 20, 30].map(h => { const r = C['salary-calculator'].c({ ...sd, ctc: ctc * (1 + h / 100), reg: 'new' }), m = num(r.main[1]); return [`+${h}% → ${rs(ctc * (1 + h / 100))}`, r.main[1], `+${rs(m - nIn)} a month`]; });
    const pct = x => fmt(x / ctc * 100, 1) + '%', hikeOK = ctc * 1.3 < 50e5; // surcharge (no marginal relief in our calc) starts at ₹50 L
    const where = [['Employer PF (paid into your EPF account)', rs(yr('Employer PF (in CTC, yearly)')), pct(yr('Employer PF (in CTC, yearly)'))], ['Gratuity (paid after 5 years of service)', rs(yr('Gratuity (in CTC, yearly)')), pct(yr('Gratuity (in CTC, yearly)'))], ['Your PF (12%, also yours, in EPF)', rs(pfY), pct(pfY)], ['Professional tax', rs(ptY), pct(ptY)], ['Income tax (new regime)', rs(nTax), pct(nTax)], ['<b>Reaches your bank account</b>', `<b>${rs(nIn * 12)}</b>`, `<b>${pct(nIn * 12)}</b>`]];
    const depth = `<h2>Where your ${rs(ctc)} CTC goes in a year</h2><p>CTC is what the company spends on you, not what you receive. For ${L >= 100 ? '1 crore' : L + ' LPA'}, this is how the money splits in FY 2026-27 (new regime, our default settings):</p>${table(['Part of CTC', 'Per year', 'Share of CTC'], where)}<p>So about <b>${pct(nIn * 12)}</b> of the CTC arrives as monthly salary. The two PF amounts (${rs(pfY + yr('Employer PF (in CTC, yearly)'))} a year together) are still your money: they collect interest in your EPF account and can be withdrawn under EPFO rules.</p>
<h2>New or old tax regime at ${L >= 100 ? '1 crore' : L + ' LPA'}?</h2><p>${nTax === 0 ? `At this CTC the new regime tax is nil: taxable salary stays within the ₹12 lakh rebate limit (₹12.75 lakh with the ₹75,000 standard deduction), so the new regime is the better choice unless your employer says otherwise.` : oldWins ? `The old regime gives more in hand only if your yearly deductions (80C including your own PF, 80D, HRA exemption, home-loan interest and so on) are more than about <b>${rs(beD)}</b>. Below that, stay in the new regime.` : `The new regime wins at this CTC even with very large deductions, so the old regime rarely makes sense here.`} You choose the regime each year: tell your employer at the start of the year for TDS, and you can still change it when you file your return (salaried employees without business income).</p>
${hikeOK ? `<h2>In-hand salary after a hike</h2>${table(['If your CTC rises by…', 'New monthly in-hand', 'Change'], hikes)}<p>A hike adds a little less to your monthly pay than the percentage suggests, because part of it goes into PF, gratuity and tax.</p>` : ''}
<h2>How to take home more from the same CTC</h2><ul><li><b>Check the PF basis.</b> PF on the ₹25,000 wage ceiling instead of the full basic can add ${rs(Math.max(0, nIn - num(sal({ reg: 'new', pf: 'full' }).main[1])))} a month (but saves less for retirement).</li><li><b>Ask about employer NPS.</b> An employer contribution to NPS under Section 80CCD(2) is deductible in the new regime too.</li><li><b>Compare both regimes every April.</b> Use the switch in the calculator above with your real deductions.</li><li><b>Read the variable-pay line.</b> Variable pay is paid only if targets are met, and usually once or twice a year, so it is not part of the monthly figure.</li></ul>`;
    P.push({ s, fam: 'ctc', tool: 'salary-calculator', pre: { ctc }, top: CTC_TOP.includes(L),
      // SEO 16 Dec 2026 (sprint Group A): fresher packages are searched as "4.2 lpa in hand salary (per month)" / "4.2 lakh per annum in month"
      title: L >= 100 ? `${ctcName(L)} CTC In-Hand Salary: ${n.main[1]}/Month (FY 2026-27)` : L < 10 ? `${L} LPA In-Hand Salary per Month: ${n.main[1]} (FY 2026-27)` : `${L} LPA In-Hand Salary: ${n.main[1]}/Month (${L} Lakh CTC)`,
      desc: L < 10 ? `${L} LPA in hand salary is about ${n.main[1]} per month (new regime) or ${o.main[1]} (old regime). ${L} lakh per annum in month, with PF, tax and gratuity for FY 2026-27.` : `${L >= 100 ? '1 crore CTC' : L + ' LPA'} in hand = about ${n.main[1]} per month under the new regime (${o.main[1]} in the old regime). Monthly breakdown with PF, tax and gratuity for FY 2026-27.`,
      h1: L < 10 ? `${L} LPA In-Hand Salary per Month` : `₹${ctcName(L)} CTC – In-Hand Salary per Month`, nav: ctcShort(L),
      lead: L < 10 ? `${L} LPA in hand salary: about ${n.main[1]} a month from a ${rs(ctc)} CTC in FY 2026-27. Change any setting below to match your offer letter.` : `Estimated take-home pay for a ${rs(ctc)} CTC in FY 2026-27. Change any setting below to match your offer letter.`,
      upd: '2026-12-23',
      answer: `<b>About ${n.main[1]} per month</b> in hand under the new regime (${o.main[1]} under the old regime with ₹1.5 lakh of deductions).` + (L >= 10 && L < 100 && CTCS.includes(L / 10) ? ` Looking for <a href="/${ctcSlug(L / 10)}-ctc-in-hand-salary">${L / 10} LPA (₹${L / 10} lakh)</a> instead?` : ''),
      body: `<h2>Monthly breakdown (new regime)</h2>${table(['Component', 'Amount'], n.rows.slice(0, 7), 'kv')}
<h2>New vs old regime</h2>${table(['', 'New regime', 'Old regime'], [['Monthly in-hand', n.main[1], o.main[1]], ['Yearly income tax', row(n, 'Yearly income tax'), row(o, 'Yearly income tax')], ['Yearly take-home', row(n, 'Yearly take-home (excluding variable)'), row(o, 'Yearly take-home (excluding variable)')]])}
<p class="note">Assumptions: basic = 50% of CTC (labour code minimum for basic + DA), HRA 50% of basic, PF 12% on the ₹25,000 wage ceiling, gratuity 4.81% of basic inside CTC, no variable pay, professional tax ₹200/month, FY 2026-27 slabs with standard deduction (₹75,000 new, ₹50,000 old). Your payslip may differ.</p>
<h2>Why other calculators show a different figure</h2><p>Take-home pay depends on how your employer structures the CTC. Here is how the monthly in-hand for ${rs(ctc)} changes under the most common differences (new regime):</p>${table(['If your offer has…', 'Monthly in-hand'], [
        ['Our default (PF on the ₹25,000 wage ceiling)', n.main[1]],
        ['PF at 12% of full basic (no ceiling)', C['salary-calculator'].c({ ...sd, ctc, reg: 'new', pf: 'full' }).main[1]],
        ['Gratuity paid outside CTC', C['salary-calculator'].c({ ...sd, ctc, reg: 'new', gr: 'out' }).main[1]],
        ['10% variable pay (paid separately)', C['salary-calculator'].c({ ...sd, ctc, reg: 'new', vp: 10 }).main[1]],
        ['No professional tax (e.g. Delhi)', C['salary-calculator'].c({ ...sd, ctc, reg: 'new', pt: 0 }).main[1]]], 'kv')}<p>Many websites assume PF on the full basic salary. Since the EPF wage ceiling rose to ₹25,000 (September 2026), many employers deduct PF only up to that ceiling, which leaves more in hand. Check the PF line in your offer letter and set it in the calculator above.</p>${depth}`,
      faq: [[`Why is my ${L >= 100 ? '1 crore' : L + ' LPA'} in-hand different on other sites?`, `Usually because of PF: some calculators take 12% of your full basic, while we use the ₹25,000 wage ceiling many employers follow. With PF on the full basic, ${rs(ctc)} gives about ${C['salary-calculator'].c({ ...sd, ctc, reg: 'new', pf: 'full' }).main[1]} a month. Variable pay and gratuity also change the figure.`],
        [`What is the in-hand salary for ${L} LPA?`, `About ${n.main[1]} a month under the new regime with the assumptions above. Variable pay, a different basic percentage or full-basic PF will change it.`],
        [`How much tax is paid on ${L} lakh CTC?`, `About ${row(n, 'Yearly income tax')} a year in the new regime and ${row(o, 'Yearly income tax')} in the old regime with ₹1.5 lakh of deductions.`],
        [`What is the gross monthly salary for ${L >= 100 ? '1 crore' : L + ' LPA'}?`, `About ${rs(grossY / 12)} a month before your PF, professional tax and income tax are deducted. The employer's PF and gratuity are part of the CTC but are not paid to you each month.`],
        [`How much of ${L >= 100 ? '1 crore' : L + ' LPA'} reaches my bank account?`, `About ${pct(nIn * 12)} – ${rs(nIn * 12)} a year, or ${n.main[1]} a month – with our default settings in the new regime.`],
        [`Should I choose the old regime at ${L >= 100 ? '1 crore' : L + ' LPA'}?`, nTax === 0 ? 'Usually not: the new regime tax is already nil at this CTC.' : oldWins ? `Only if your yearly deductions are above about ${rs(beD)}. Otherwise the new regime leaves more in hand.` : 'Usually not: at this CTC the new regime leaves more in hand even with large deductions.'],
        ...(hikeOK ? [[`What will my in-hand be after a 10% hike?`, `About ${hikes[0][1]} a month on a CTC of ${rs(ctc * 1.1)}, which is ${hikes[0][2].replace('+', '')} more than now.`]] : [])],
      rel: CTCS.filter(x => x !== L).map(x => [`/${ctcSlug(x)}-ctc-in-hand-salary`, `₹${ctcShort(x)}`]) });
  }

  // ---------- D. EMI for common loan amounts ----------
  const emiOf = (p, r, n) => { const i = r / 1200; return i ? p * i * Math.pow(1 + i, n) / (Math.pow(1 + i, n) - 1) : p / n; };
  const LN = { home: { a: [10, 15, 20, 25, 30, 40, 50, 60, 75, 100], t: [10, 15, 20, 25, 30] }, car: { a: [3, 5, 7, 8, 10, 12, 15], t: [3, 5, 7] }, personal: { a: [1, 2, 3, 5, 7, 10, 15], t: [1, 2, 3, 4, 5] } };
  const amtLabel = a => a >= 100 ? `${a / 100} Crore` : `${a} Lakh`, amtSlug = a => a >= 100 ? `${a / 100}-crore` : `${a}-lakh`;
  for (const [type, cfg] of Object.entries(LN)) {
    const name = LOANS[type][0], rate = LOANS[type][1].rate, defY = LOANS[type][1].yrs[0];
    for (const a of cfg.a) {
      const p = a * 1e5, s = `${type}-loan-emi-for-${amtSlug(a)}`;
      const rates = [rate - 0.5, rate, rate + 0.5, rate + 1];
      const e0 = emiOf(p, rate, defY * 12), int0 = e0 * defY * 12 - p;
      P.push({ s, fam: 'emi-' + type, tool: 'emi-calculator', pre: { type, p, rate, yrs: defY },
        title: `₹${amtLabel(a)} ${name.replace(/\b\w/g, c => c.toUpperCase())} EMI: ${rs(e0)}/Month (${defY} Yrs) – All Tenures`,
        desc: `EMI on a ₹${amtLabel(a)} ${name.toLowerCase()} is about ${rs(e0)} a month for ${defY} years at ${rate}%. Compare EMIs for every tenure and rate, with total interest.`,
        h1: `EMI for ₹${amtLabel(a)} ${name}`, nav: `₹${amtLabel(a)}`,
        lead: `Monthly EMI, total interest and the true cost of a ₹${lakh(p)} ${name.toLowerCase()}. The calculator below is pre-filled – change the rate to your bank's offer.`,
        answer: `<b>${rs(e0)} per month</b> for ${defY} years at ${rate}% p.a. – total interest ${rs(int0)} on ₹${lakh(p)}.`,
        body: `<h2>EMI by tenure and interest rate</h2>${table(['Tenure', ...rates.map(r => r + '%')], cfg.t.map(y => [y + (y > 1 ? ' years' : ' year'), ...rates.map(r => rs(emiOf(p, r, y * 12)))]))}
<h2>Total interest you pay</h2>${table(['Tenure', ...rates.map(r => r + '%')], cfg.t.map(y => [y + (y > 1 ? ' years' : ' year'), ...rates.map(r => rs(emiOf(p, r, y * 12) * y * 12 - p))]))}
<p class="note">EMI uses the standard reducing-balance formula. ${rate}% is the typical starting rate our calculator uses for a ${name.toLowerCase()}; your rate depends on the lender, your credit score and income. Processing fees are not included in the tables – the calculator below adds them.</p>`,
        faq: [[`What is the EMI for ₹${amtLabel(a)} ${name.toLowerCase()}?`, `About ${rs(e0)} a month for ${defY} years at ${rate}% p.a. A longer tenure lowers the EMI but raises the total interest – see the tables above.`],
          [`How can I reduce the interest on this loan?`, `Choose the shortest tenure you can afford, compare lenders' rates, and make part-prepayments – the calculator's prepayment fields show how much you save.`]],
        rel: cfg.a.filter(x => x !== a).map(x => [`/${type}-loan-emi-for-${amtSlug(x)}`, `₹${amtLabel(x)}`]) });
    }
  }

  // ---------- E. CGPA → percentage ----------
  const F = [['CBSE (Class 10)', 9.5, 0], ['VTU 2015/2017/2018 schemes', 10, -7.5], ['VTU 2022 scheme', 10, 0], ['Anna University', 10, 0]];
  const cgs = []; for (let x = 50; x <= 100; x++) cgs.push(x / 10);
  const cgS = x => `${String(x.toFixed(1)).replace('.', '-')}-cgpa-to-percentage`;
  for (const g of cgs) {
    const near = cgs.filter(x => Math.abs(x - g) <= 0.55 && x !== g);
    P.push({ s: cgS(g), fam: 'cgpa', tool: 'cgpa-to-percentage', pre: { cg: g }, top: Math.round(g * 10) % 5 === 0,
      title: `${g.toFixed(1)} CGPA in Percentage: ${fmt(9.5 * g, 2)}% (CBSE Class 10), VTU & Anna`,
      desc: `${g.toFixed(1)} CGPA is ${fmt(9.5 * g, 2)}% in CBSE. VTU and Anna University use other formulas – see each value, a nearby-CGPA table and a converter.`,
      h1: `${g.toFixed(1)} CGPA to Percentage`, nav: g.toFixed(1),
      lead: `${g.toFixed(1)} CGPA converted with each board's or university's own published formula. Pick yours in the converter below.`,
      answer: `<b>${g.toFixed(1)} CGPA = ${fmt(9.5 * g, 2)}%</b> in CBSE (9.5 × CGPA). For universities it depends on the regulations – see the table.`,
      body: `<h2>${g.toFixed(1)} CGPA by board and university</h2>${table(['Board / university', 'Formula', 'Percentage'], F.map(([n, a, b]) => [n, b ? `(CGPA − ${-b / a}) × ${a}` : `${a} × CGPA`, fmt(Math.max(a * g + b, 0), 2) + '%']))}
<h2>Nearby CGPA values (CBSE)</h2>${table(['CGPA', 'Percentage'], near.map(x => [`<a href="/${cgS(x)}">${x.toFixed(1)}</a>`, fmt(9.5 * x, 2) + '%']))}
<p class="note">If your grade sheet or university prints a different conversion formula, use that one – choose "Custom" in the converter. Mumbai University and other universities publish their own rules.</p>`,
      faq: [[`What is ${g.toFixed(1)} CGPA in percentage?`, `${fmt(9.5 * g, 2)}% using CBSE's 9.5 × CGPA rule, ${fmt(10 * g, 2)}% where the rule is CGPA × 10 (VTU 2022 scheme, Anna University).`],
        [`How do I convert ${g.toFixed(1)} CGPA for my university?`, `Use the formula printed on your grade sheet or in your university's regulations. Choose your board or university in the converter above, or pick “Custom” and enter the formula.`]],
      rel: cgs.filter(x => x !== g && (x * 10) % 5 === 0).map(x => [`/${cgS(x)}`, x.toFixed(1)]) });
  }

  // ---------- F. Height: cm → feet & inches, and feet+inches → cm ----------
  const CM0 = 135, CM1 = 210, TI0 = 54, TI1 = 80;
  const ftin = cm => { const inch = cm / 2.54, ft = Math.floor(inch / 12), r = inch - ft * 12; return r >= 11.95 ? [ft + 1, 0] : [ft, Math.round(r * 10) / 10]; };
  for (let cm = CM0; cm <= CM1; cm++) {
    const [ft, inch] = ftin(cm), s = `${cm}-cm-in-feet`;
    const near = []; for (let x = cm - 8; x <= cm + 8; x++) near.push(x);
    P.push({ s, fam: 'cm', tool: 'height-converter', pre: { val: cm, def: ['cm', 'ft'], ft, inch: Math.round(inch) }, top: cm >= 150 && cm <= 190 && cm % 5 === 0,
      title: `${cm} cm in Feet and Inches (${ft}′${fmt(inch, 1)}″) – Height Chart & Converter`,
      desc: `${cm} cm is ${ft} feet ${fmt(inch, 1)} inches. See a height chart from ${cm - 8} to ${cm + 8} cm in feet, inches and metres, and convert any height instantly.`,
      h1: `${cm} cm in Feet and Inches`, nav: `${cm} cm`,
      lead: `${cm} centimetres converted to feet and inches, with nearby heights.`,
      answer: `<b>${cm} cm = ${ft} ft ${fmt(inch, 1)} in</b> (${fmt(cm / 30.48, 2)} feet, ${fmt(cm / 2.54, 1)} inches, ${fmt(cm / 100, 2)} m).`,
      body: `<h2>Height chart: ${cm - 8}–${cm + 8} cm</h2>${table(['Centimetres', 'Feet and inches', 'Metres'], near.map(x => { const [f, i] = ftin(x); const c = x === cm ? `<b>${x} cm</b>` : x >= CM0 && x <= CM1 ? `<a href="/${x}-cm-in-feet">${x} cm</a>` : x + ' cm'; return [c, x === cm ? `<b>${f} ft ${fmt(i, 1)} in</b>` : `${f} ft ${fmt(i, 1)} in`, (x / 100).toFixed(2)]; }))}
<p class="note">1 inch = 2.54 cm exactly, and 1 foot = 12 inches = 30.48 cm.</p>`,
      faq: [[`How tall is ${cm} cm in feet?`, `${cm} cm is ${ft} feet ${fmt(inch, 1)} inches, or ${fmt(cm / 30.48, 2)} feet.`], [`How do I convert cm to feet?`, `Divide by 2.54 to get inches, then divide by 12: the whole number is feet and the remainder is inches.`]],
      rel: [150, 155, 160, 165, 170, 175, 180, 185, 190].filter(x => x !== cm).map(x => [`/${x}-cm-in-feet`, `${x} cm`]) });
  }
  for (let ti = TI0; ti <= TI1; ti++) {
    const ft = Math.floor(ti / 12), inch = ti % 12, cm = ti * 2.54, s = `${ft}-feet-${inch}-inches-in-cm`;
    P.push({ s, fam: 'ftin', tool: 'height-converter', pre: { ft, inch, val: Math.round(cm * 10) / 10 }, top: ti >= 58 && ti <= 72 && ti % 2 === 0,
      title: `${ft} Feet ${inch} Inches in cm (${fmt(cm, 1)} cm) – Height Chart & Converter`,
      desc: `${ft}′${inch}″ is ${fmt(cm, 2)} cm (${fmt(cm / 100, 2)} m). See a height chart of nearby heights in cm and metres, and convert any height instantly.`,
      h1: `${ft} Feet ${inch} Inches in cm`, nav: `${ft}′${inch}″`,
      lead: `${ft}′${inch}″ converted to centimetres and metres.`,
      answer: `<b>${ft} ft ${inch} in = ${fmt(cm, 2)} cm</b> (${ti} inches, ${fmt(cm / 100, 2)} m).`,
      body: `<h2>Height chart in cm</h2>${table(['Feet and inches', 'Centimetres', 'Metres'], [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(d => ti + d).filter(x => x >= TI0 && x <= TI1).map(x => { const lbl = `${Math.floor(x / 12)} ft ${x % 12} in`; return [x === ti ? `<b>${lbl}</b>` : `<a href="/${Math.floor(x / 12)}-feet-${x % 12}-inches-in-cm">${lbl}</a>`, x === ti ? `<b>${fmt(x * 2.54, 2)} cm</b>` : fmt(x * 2.54, 2) + ' cm', (x * 0.0254).toFixed(2)]; }))}
<p class="note">Formula: (feet × 12 + inches) × 2.54 = centimetres.</p>`,
      faq: [[`What is ${ft} feet ${inch} inches in cm?`, `${fmt(cm, 2)} cm.`], [`How do I convert feet and inches to cm?`, `Multiply the feet by 12, add the inches, then multiply by 2.54. For ${ft}′${inch}″: (${ft} × 12 + ${inch}) × 2.54 = ${fmt(cm, 2)} cm.`]],
      rel: [58, 60, 62, 64, 66, 68, 70, 72].filter(x => x !== ti).map(x => [`/${Math.floor(x / 12)}-feet-${x % 12}-inches-in-cm`, `${Math.floor(x / 12)}′${x % 12}″`]) });
  }
  return P;
};
