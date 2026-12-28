// ConvertWiz static site generator (no dependencies). Run: node build.js  -> ./dist
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { CATS, TOOLS } = require('./src/registry');
const HUBS = require('./src/hubs');
const { EXAMS, CHECKED } = require('./src/exams');
// latest per-exam check date, for the hub page
const LAST_CHECKED = EXAMS.map(e => e.checked || CHECKED).sort((a, b) => new Date(b) - new Date(a))[0];
const LANDINGS = require('./src/landings')(EXAMS);
const GUIDES = require('./src/guides');
// AdSense review (Dec 2026): pages that only swap a number in one template look like "low value content".
// These families stay on the site and keep working for visitors, but are noindex and left out of the sitemap.
// To bring a family back to Google later, remove it from this list (best after giving its pages more unique text).
// 21 Dec 2026 (Basha's go): kb, pdfkb and ctc are back in the index – they earned 45% of Google clicks (GSC 12–18 Dec).
// 28 Dec 2026 (Basha's "go merge"): height, CGPA and EMI-by-amount pages no longer exist; they 301 to their calculator (src/merged.js).
const NOINDEX_FAMS = new Set(['px']);
const indexed = l => !NOINDEX_FAMS.has(l.fam);
const ABOUT = require('./src/about');
const MERGED = require('./src/merged');
const SLUGS = new Set([...LANDINGS.map(l => l.s), ...EXAMS.map(e => e.s)]);
// Official ConvertWiz social profiles (shown in the footer and in Organization sameAs). Add new ones here.
const SOCIAL = [['YouTube', 'https://www.youtube.com/@Convertwiz'], ['X (Twitter)', 'https://x.com/ConvertwizApp']];
const SAME_AS = [...SOCIAL.map(x => x[1]), 'https://www.youtube.com/channel/UCIafUVZJxpRnLB7EGJeXl7w'];
const SITE = 'https://www.convertwiz.in', OUT = path.join(__dirname, 'dist');
// Production = Vercel's production environment, or a Cloudflare build (Pages or Workers) of the main branch.
const ENV = process.env;
const PROD = ENV.VERCEL_ENV ? ENV.VERCEL_ENV === 'production' : (ENV.CF_PAGES_BRANCH || ENV.WORKERS_CI_BRANCH) === 'main';
// GA4 runs only on www.convertwiz.in, and not for the owner: open any page with ?notrack=1 once per device/browser (?notrack=0 undoes it).
const GA = `<script data-cw-ga>(function(){try{var q=location.search;if(/[?&]notrack=1/.test(q))localStorage.setItem('cw_notrack','1');if(/[?&]notrack=0/.test(q))localStorage.removeItem('cw_notrack');if(location.hostname!=='www.convertwiz.in'||localStorage.getItem('cw_notrack'))return}catch(e){}var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-Q4L9FZPVPZ';document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','G-Q4L9FZPVPZ')})();</script>`;
// the hash for sitemap lastmod treats this block as the old GA snippet, so this change does not mark every page as updated
const GA_OLD = `<script async src="https://www.googletagmanager.com/gtag/js?id=G-Q4L9FZPVPZ"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-Q4L9FZPVPZ');</script>`;
const ON_VERCEL = !!ENV.VERCEL, COMMIT = ENV.VERCEL_GIT_COMMIT_SHA || ENV.CF_PAGES_COMMIT_SHA || ENV.WORKERS_CI_COMMIT_SHA || '';
const YEAR = new Date().getFullYear(), TODAY = new Date().toISOString().slice(0, 10);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// copy static and fingerprint assets
const H = require('./src/toolbox-heights.json');
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(__dirname, 'static'), OUT, { recursive: true });
// Reserve each tool's space before its script fills the box, so the text below does not jump (CLS).
// Heights were measured after load at 390 px and 1280 px (floor = 95%); re-measure when a tool's layout changes a lot.
{
  // keys "land:<slug>" reserve space on one landing page whose pre-filled tool is taller than the base tool (e.g. a helper shown open)
  const sel = t => t.startsWith('land:') ? `body:not(.embed) .toolbox[data-tool][data-land="${t.slice(5)}"]` : `body:not(.embed) .toolbox[data-tool="${t}"]`;
  const rules = (i, q) => `@media ${q}{${Object.entries(H).map(([t, h]) => `${sel(t)}{min-height:${Math.max(220, h[i])}px}`).join('')}}`;
  fs.appendFileSync(path.join(OUT, 'assets', 'app.css'), '\n' + rules(0, '(max-width:420px)') + rules(1, '(min-width:421px)') + '\n');
}
const V = {};
for (const f of fs.readdirSync(path.join(OUT, 'assets'))) V[f] = crypto.createHash('md5').update(fs.readFileSync(path.join(OUT, 'assets', f))).digest('hex').slice(0, 8);
const A = f => `/assets/${f}?v=${V[f]}`;
const write = (p, html) => { const f = path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
const OG = fs.existsSync(path.join(OUT, 'og.png'));
const bySlug = Object.fromEntries(TOOLS.map(t => [t.s, t]));

function head({ title, desc, url, ld = [], noindex, embed }) {
  // Google shows about 60 characters: drop the brand suffix when it would push the useful words out of view
  if (title.length > 60 && title.endsWith(' | ConvertWiz')) title = title.slice(0, -13);
  return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}">
${noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index,follow,max-image-preview:large">'}
<meta property="og:type" content="website"><meta property="og:site_name" content="ConvertWiz"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}">${OG ? `<meta property="og:image" content="${SITE}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">` : ''}<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#4f46e5">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/icon-192.png"><link rel="manifest" href="/manifest.webmanifest">
<script>try{var t=localStorage.getItem('cw_theme');document.documentElement.dataset.theme=t?JSON.parse(t):(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}</script>
<link rel="stylesheet" href="${A('app.css')}">
${ld.map(o => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o })}</script>`).join('')}
${PROD ? `${GA}
${embed ? '' : '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2287734666559045" crossorigin="anonymous"></script>'}` : ''}
${ON_VERCEL ? '<script defer src="/_vercel/insights/script.js"></script><script defer src="/_vercel/speed-insights/script.js"></script>' : ''}
</head>`;
}
const SHORT = { image: 'Image', pdf: 'PDF', finance: 'Finance', calc: 'Calculators', units: 'Converters', text: 'Text', dev: 'Dev tools' };
const navM = Object.entries(CATS).map(([k, c]) => `<a href="/${c.slug}" data-c="${k}">${c.e} ${SHORT[k]}</a>`).join('');
const nav = Object.entries(CATS).map(([k, c]) => `<a href="/${c.slug}">${SHORT[k]}</a>`).join('');
function shell(bodyAttr, main) {
  return `<body${bodyAttr}><a href="#main" style="position:absolute;left:-999px">Skip to content</a>
<header class="top"><div class="wrap"><a class="logo" href="/" aria-label="ConvertWiz home"><svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lg)"/><path d="M9 12h12l-3-3M23 20H11l3 3" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Convert<b>Wiz</b></span></a><nav class="cats" aria-label="Categories">${nav}</nav><span class="sp"></span>
<button class="ibtn" id="searchBtn" aria-label="Search tools">🔎 <span class="lbl">Search</span> <kbd>Ctrl K</kbd></button><button class="ibtn" id="themeBtn" aria-label="Toggle dark mode">🌙</button></div></header>
<nav class="cats-m" aria-label="Categories">${navM}</nav>
<main id="main"><div class="wrap">${main}</div></main>
<footer><div class="wrap"><div class="cols">
<div><b>ConvertWiz</b>Free, fast and private online tools. Files are processed on your device.<br><br>© ${YEAR} ConvertWiz</div>
${Object.values(CATS).slice(0, 3).map(c => `<div><b>${c.name}</b>${TOOLS.filter(t => CATS[t.c] === c).slice(0, 6).map(t => `<a href="/${t.s}">${t.n}</a>`).join('')}</div>`).join('')}
<div><b>Company</b><a href="/about">About</a><a href="/blog">Guides</a><a href="/contact">Contact</a><a href="/privacy">Privacy Policy</a><a href="/privacy-security">Privacy &amp; security</a><a href="/terms">Terms &amp; Disclaimer</a>${SOCIAL.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener me">${n}</a>`).join('')}</div>
</div></div></footer>
<dialog id="sd" aria-label="Search tools"><input type="search" placeholder="Search ${TOOLS.length} tools… e.g. compress, GST, PDF" aria-label="Search"><ul></ul></dialog>
<script src="${A('app.js')}" defer></script>`;
}
const card = t => `<a class="tc" data-c="${t.c}" href="/${t.s}" data-k="${esc((t.n + ' ' + t.d).toLowerCase())}"><span class="em">${t.e}</span><span><b>${esc(t.n)}${t.india ? '<span class="badge">India</span>' : ''}</b><small>${esc(t.sd || t.i.split('. ')[0].replace(/\.$/, '') + '.')}</small></span></a>`;
// Google's Rich Results test labels a list without its own name "Unnamed item", so the list carries the trail as its name.
const crumb = items => ({ '@type': 'BreadcrumbList', name: items.map(([n]) => n).join(' › '), itemListElement: items.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) });
const faqLd = f => ({ '@type': 'FAQPage', mainEntity: f.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

const FAM = { kb: 'Compress image to a size', pdfkb: 'Compress PDF to a size', px: 'Resize to a size', ctc: 'In-hand salary by CTC', 'emi-home': 'Home loan EMI by amount', 'emi-car': 'Car loan EMI by amount', 'emi-personal': 'Personal loan EMI by amount', cgpa: 'CGPA to percentage', cm: 'Height in cm', ftin: 'Height in feet and inches', size: 'Photo size in KB', pdfpw: 'Unlock PDF' };
// Chip lists stay short: a few useful values in view, the rest behind one "Show all" link (still crawlable HTML).
const chipRow = ls => `<div class="chips" style="justify-content:flex-start">${ls.map(([h, n]) => `<a class="chip" href="${h}">${esc(n)}</a>`).join('')}</div>`;
const chipSet = (show, all) => show.length >= all.length ? chipRow(all) : chipRow(show) + (rest => `<details class="more-chips"><summary>${rest.length} more</summary>${chipRow(rest)}</details>`)(all.filter(x => !show.includes(x)));
const FAMLIST = {}; LANDINGS.forEach(l => (FAMLIST[l.fam] = FAMLIST[l.fam] || []).push('/' + l.s));
const popular = slug => { const byF = {}; LANDINGS.filter(l => l.tool === slug).forEach(l => (byF[l.fam] = byF[l.fam] || []).push(l)); return Object.entries(byF).map(([f, ls]) => { const all = ls.map(l => ['/' + l.s, l.nav]), top = ls.length > 12 ? ls.filter(l => l.top) : ls; return `<h2>${FAM[f]}</h2>` + chipSet(all.filter((x, i) => top.includes(ls[i])), all); }).join(''); };
const nearChips = l => { const F = FAMLIST[l.fam], me = F.indexOf('/' + l.s), pos = h => { const i = F.indexOf(h); return i < 0 ? 1e9 : i; };
  if (l.rel.length <= 10) return chipRow(l.rel);
  const show = [...l.rel].sort((a, b) => Math.abs(pos(a[0]) - me) - Math.abs(pos(b[0]) - me)).slice(0, 8).sort((a, b) => pos(a[0]) - pos(b[0]));
  return chipSet(show, l.rel); };
// "Need an exact size?" links above the tool on base pages that have size presets (SEO 9 Dec 2026):
// Google showed /image-compressor for "compress image to 50kb" and /compress-pdf for "compress pdf to 100kb";
// a short, crawlable row near the top points both visitors and Google to the page with that size preset.
const sizePicks = slug => { const ls = LANDINGS.filter(l => l.tool === slug && (l.fam === 'kb' || l.fam === 'pdfkb') && l.top);
  return ls.length ? `<p class="size-picks"><span class="muted">Need an exact size?</span> ${ls.map(l => `<a class="chip" href="/${l.s}">${esc(l.nav)}</a>`).join(' ')}</p>\n` : ''; };
// ---------- tool pages ----------
for (const t of TOOLS) {
  const cat = CATS[t.c], url = '/' + t.s;
  const rel = [...TOOLS.filter(x => x.c === t.c && x.s !== t.s), ...TOOLS.filter(x => x.pop && x.c !== t.c)].slice(0, 9);
  const ld = [{ '@type': 'WebApplication', name: t.n, url: SITE + url, description: t.d, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, ...(t.upd ? { dateModified: t.upd } : {}), offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, publisher: { '@type': 'Organization', name: 'ConvertWiz', url: SITE }, ...(t.upd ? { dateModified: t.upd } : {}) },
    crumb([['Home', '/'], [cat.name, '/' + cat.slug], [t.n, url]]), faqLd(t.f)];
  const main = `<div class="crumb"><a href="/">Home</a> › <a href="/${cat.slug}">${cat.name}</a></div>
<div class="tool-head"><span class="tool-ico" data-c="${t.c}">${t.e}</span><div class="th-txt"><h1>${esc(t.n)}</h1><p class="lead">${esc(t.i)}</p></div><div class="head-btns"><a class="ibtn" href="https://wa.me/?text=${encodeURIComponent(t.n + ' – free on ConvertWiz: ' + SITE + url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp" title="Share on WhatsApp">💬</a><button class="ibtn star" id="favBtn" aria-label="Favourite">☆</button></div></div>${t.s === 'exam-photo-resizer' ? examLinks() : ''}
${sizePicks(t.s)}<section class="card toolbox" id="tool" data-tool="${t.s}" data-engine="${t.g}"><noscript>Please enable JavaScript to use this tool.</noscript><p class="muted">Loading tool…</p></section>
${ABOUT[t.s] ? `<section class="prose about-tool">${(MERGED.html[t.s] || '') + ABOUT[t.s]}</section>\n` : ''}<h2>How to use the ${esc(t.n)}</h2><ol class="steps">${t.st.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
<h2>Frequently asked questions</h2>${t.f.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
${popular(t.s)}<h2>Related tools</h2><div class="grid">${rel.map(card).join('')}</div>${t.g === 'calc' ? embedBox(t) : ''}`;
  write(t.s + '.html', head({ title: t.t, desc: t.d, url, ld }) + shell(` data-tool="${t.s}"`, main) + `<script src="${A('e-' + t.g + '.js')}" defer></script></body></html>`);
}

// ---------- ready-answer landing pages (src/landings.js) ----------
for (const l of LANDINGS) {
  const t = bySlug[l.tool], cat = CATS[t.c], url = '/' + l.s;
  const ld = [{ '@type': 'WebApplication', name: l.h1, url: SITE + url, description: l.desc, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, ...(l.upd ? { dateModified: l.upd } : {}) },
    crumb([['Home', '/'], [cat.name, '/' + cat.slug], [t.n, '/' + t.s], [l.h1, url]]), faqLd(l.faq)];
  const main = `<div class="crumb"><a href="/">Home</a> › <a href="/${cat.slug}">${cat.name}</a> › <a href="/${t.s}">${esc(t.n)}</a></div>
<div class="tool-head"><span class="tool-ico" data-c="${t.c}">${t.e}</span><div class="th-txt"><h1>${esc(l.h1)}</h1><p class="lead">${esc(l.lead)}</p></div><div class="head-btns"><a class="ibtn" href="https://wa.me/?text=${encodeURIComponent(l.h1 + ' – free on ConvertWiz: ' + SITE + url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp" title="Share on WhatsApp">💬</a></div></div>
<div class="answer">${l.answer}</div>
<section class="card toolbox" id="tool" data-tool="${t.s}" data-engine="${t.g}"${H['land:' + l.s] ? ` data-land="${l.s}"` : ''}><noscript>Please enable JavaScript to use this tool.</noscript><p class="muted">Loading tool…</p></section>
${l.body}
<h2>Frequently asked questions</h2>${l.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
<h2>${esc(FAM[l.fam])}</h2>${nearChips(l)}
<p style="margin-top:22px"><a class="btn sec" href="/${t.s}">Open the full ${esc(t.n)} →</a></p>${l.upd ? `\n<p class="src">Last updated: ${new Date(l.upd + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</p>` : ''}`;
  write(l.s + '.html', head({ title: l.title, desc: l.desc, url, ld, noindex: !indexed(l) }) + shell(` data-tool="${t.s}"`, main) + `<script>window.CW_PRE=${JSON.stringify(l.pre)}${l.exam ? ';window.CW_EXAM=' + JSON.stringify({ items: l.exam }) : ''}</script><script src="${A('e-' + t.g + '.js')}" defer></script></body></html>`);
}

// ---------- embeddable calculators ----------
function embedSnippet(t) { const id = 'cw-' + t.s; return `<iframe id="${id}" src="${SITE}/embed/${t.s}" title="${esc(t.n)} by ConvertWiz" loading="lazy" style="width:100%;height:760px;border:0"></iframe><p style="font-size:12px;margin:4px 0">${esc(t.n)} by <a href="${SITE}/${t.s}">ConvertWiz</a></p><script>addEventListener('message',function(e){if(e.origin==='${SITE}'&&e.data&&e.data.cwH&&e.data.id==='${t.s}'){var f=document.getElementById('${id}');if(f)f.style.height=e.data.cwH+'px'}})</script>`; }
function embedBox(t) { return `<details class="embed-box"><summary>📎 Add this calculator to your website (free)</summary><p class="muted small">Paste this code into your blog or website. It is free to use and resizes itself automatically.</p><textarea class="mono" readonly rows="5" style="width:100%">${esc(embedSnippet(t))}</textarea><button class="btn sm" type="button" data-copy-prev>📋 Copy code</button></details>`; }
for (const t of TOOLS.filter(x => x.g === 'calc')) {
  const url = '/' + t.s;
  write('embed/' + t.s + '.html', head({ title: t.n + ' | ConvertWiz', desc: t.d, url, noindex: true, embed: true }) + `<body class="embed" data-tool="${t.s}"><main><section class="card toolbox" id="tool" data-tool="${t.s}" data-engine="calc"><p class="muted">Loading…</p></section>
<p class="embed-foot"><a href="${SITE}${url}" target="_blank" rel="noopener">See charts and full details on <b>ConvertWiz</b> →</a></p></main>
<script src="${A('app.js')}" defer></script><script src="${A('e-calc.js')}" defer></script><script>(function(){function s(){parent.postMessage({cwH:document.documentElement.scrollHeight,id:'${t.s}'},'*')}addEventListener('load',s);if(window.ResizeObserver)new ResizeObserver(s).observe(document.body)})()</script></body></html>`);
}

// ---------- share target landing ----------
write('shared.html', head({ title: 'Shared files | ConvertWiz', desc: 'Choose what to do with the files you shared to ConvertWiz.', url: '/shared', noindex: true }) + shell('', `<h1>What would you like to do?</h1><p class="lead" id="sh-info">Loading your shared files…</p>
<div class="grid" id="sh-img" hidden>${['image-compressor', 'exam-photo-resizer', 'image-resizer', 'passport-photo-maker', 'jpg-to-pdf', 'png-to-jpg'].map(x => card(bySlug[x]).replace('href="/' + x + '"', 'href="/' + x + '?shared=1"')).join('')}</div>
<div class="grid" id="sh-pdf" hidden>${['compress-pdf', 'merge-pdf', 'split-pdf', 'pdf-to-jpg', 'rotate-pdf', 'unlock-pdf', 'protect-pdf'].map(x => card(bySlug[x]).replace('href="/' + x + '"', 'href="/' + x + '?shared=1"')).join('')}</div>
<script>(async function(){try{var c=await caches.open('cw-share'),k=await c.keys(),t=[];for(var i=0;i<k.length;i++){var r=await c.match(k[i]);t.push(r.headers.get('content-type')||'')}var info=document.getElementById('sh-info');if(!t.length){info.textContent='No shared files found. Open a tool and choose your file.';return}var pdf=t.every(function(x){return x==='application/pdf'});info.textContent=t.length+(t.length>1?' files':' file')+' ready. Choose a tool – your files stay on this device.';document.getElementById(pdf?'sh-pdf':'sh-img').hidden=false}catch(e){document.getElementById('sh-info').textContent='Open a tool and choose your file.'}})()</script>`) + '</body></html>');

// ---------- exam pages ----------
function examLinks() { return `<div class="note" style="margin:0 0 16px"><b>Exact sizes for your exam:</b> ${EXAMS.map(e => `<a href="/${e.s}">${esc(e.n)}</a>`).join(' · ')} · <a href="/exam-photo-size">all exams</a></div>`; }
const examTool = bySlug['exam-photo-resizer'];
for (const e of EXAMS) {
  const url = '/' + e.s, files = e.items.filter(i => !i.live);
  const title = e.t || `${e.n} Photo & Signature Size ${e.year} (Official) + Free Resizer`;
  const desc = `${e.n} ${e.year} photo & signature size (official notice): ${e.items.map(i => i.live ? (/live/i.test(i.n) ? 'live photo capture' : i.n.toLowerCase() + ' captured live') : `${i.n.toLowerCase()} ${i.min}–${i.max} KB`).join(', ')}.`;
  // keep the official sizes; add the tagline only when the description still fits in about 160 characters
  const descFull = desc.length <= 110 ? desc + ' Resize yours to fit in seconds, free and private.' : desc;
  const faq = [
    ...e.items.map(i => [`What is the ${e.n} ${i.n.toLowerCase()} size?`, `${i.spec} (Source: ${e.notice}.)`]),
    [`Is this the latest ${e.n} requirement?`, `These values were checked against the official document on ${e.checked || CHECKED}: ${e.notice}. Requirements can change with each notification, so always compare with the notice you are applying under.`],
    [`Are my photos uploaded to ConvertWiz?`, `No. Resizing happens inside your browser, so your photo and signature never leave your phone or computer.`]];
  const ld = [crumb([['Home', '/'], ['Exam photo sizes', '/exam-photo-size'], [e.n, url]]), faqLd(faq),
    { '@type': 'WebApplication', name: `${e.n} Photo & Signature Resizer`, url: SITE + url, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }];
  const table = `<table class="kv spec"><tbody>${e.items.map(i => `<tr><td>${esc(i.n)}${i.live ? '<span class="live">live capture</span>' : ''}</td><td>${esc(i.spec)}</td></tr>`).join('')}</tbody></table>`;
  const main = `<div class="crumb"><a href="/">Home</a> › <a href="/exam-photo-size">Exam photo sizes</a></div>
<div class="tool-head"><div><h1>${esc(e.n)} Photo & Signature Size ${esc(e.year)}</h1><p class="lead">Official upload requirements for ${esc(e.full)}, set by the ${esc(e.body)}. ${files.length ? 'Choose a document below and get a file that meets the limits.' : ''}</p></div><div class="head-btns"><a class="ibtn" href="https://wa.me/?text=${encodeURIComponent(e.n + ' photo & signature size ' + e.year + ' + free resizer: ' + SITE + url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp" title="Share on WhatsApp">💬</a></div></div>
<section class="card"><h2 style="margin-top:0">Official requirements</h2>${table}
<p class="src">Source: <a href="${esc(e.src)}" rel="nofollow noopener" target="_blank">${esc(e.notice)}</a> · Last checked: ${e.checked || CHECKED}</p></section>
${files.length ? `<section class="card toolbox" id="tool" data-tool="exam-photo-resizer" data-engine="image" style="margin-top:16px"><noscript>Please enable JavaScript to use this tool.</noscript><p class="muted">Loading tool…</p></section>` : ''}
${e.decl ? `<h2>Text for the hand-written declaration</h2><p class="note" style="font-size:15px">“${esc(e.decl)}”</p><p class="muted small">Write it in English, in your own handwriting, in black ink on white paper – not in capital letters.</p>` : ''}
<h2>Important rules</h2><ul>${e.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
<h2>Frequently asked questions</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
<h2>Other exams</h2><div class="chips" style="justify-content:flex-start">${EXAMS.filter(x => x !== e).map(x => `<a class="chip" href="/${x.s}">${esc(x.n)}</a>`).join('')}</div>
<h2>Related tools</h2><div class="grid">${['image-compressor', 'compress-pdf', 'jpg-to-pdf', 'dpi-checker', 'age-calculator', 'percentage-calculator'].map(x => card(bySlug[x])).join('')}</div>`;
  const pre = files.length ? `<script>window.CW_EXAM=${JSON.stringify({ items: e.items })}</script><script src="${A('e-image.js')}" defer></script>` : '';
  write(e.s + '.html', head({ title, desc: descFull, url, ld }) + shell(' data-tool="' + e.s + '"', main) + pre + '</body></html>');
}
{ // hub
  const url = '/exam-photo-size';
  const rows = EXAMS.map(e => `<tr><td><a href="/${e.s}"><b>${esc(e.n)}</b></a><br><small class="muted">${esc(e.year)}</small></td><td>${e.items.map(i => `${esc(i.n)}: ${i.live ? 'live capture' : i.min + '–' + i.max + ' KB'}`).join('<br>')}</td></tr>`).join('');
  const main = `<div class="crumb"><a href="/">Home</a> › <a href="/image-tools">Image Tools</a></div><h1>🎓 Exam Photo & Signature Sizes (${CHECKED.split(' ').pop()})</h1>
<p class="lead">Photo, signature, thumb impression and declaration sizes for India's major exams, taken from each exam's latest official notification. Open your exam to resize your files to fit.</p>
<div class="scroll"><table class="sched"><thead><tr><th>Exam</th><th>Uploads (file size)</th></tr></thead><tbody>${rows}</tbody></table></div>
<p class="src">All values checked against the official documents (${CHECKED} – ${LAST_CHECKED}). Each exam page links to its source and shows its own last-checked date.</p>
<h2>Exam not listed?</h2><p>Use the <a href="/exam-photo-resizer">Exam Photo & Signature Resizer</a> and type the width, height and KB limits from your notification.</p>`;
  write('exam-photo-size.html', head({ title: `Exam Photo & Signature Size ${CHECKED.split(' ').pop()} – SSC, UPSC, NEET, JEE, IBPS, SBI, RRB | ConvertWiz`, desc: 'Official photo and signature sizes for SSC, UPSC, JEE Main, NEET, CUET, UGC NET, CTET, IBPS, SBI and RRB, from the latest notifications, with a free resizer for each.', url, ld: [crumb([['Home', '/'], ['Exam photo sizes', url]])] }) + shell('', main) + '</body></html>');
}

// ---------- category pages ----------
for (const [k, c] of Object.entries(CATS)) {
  const list = TOOLS.filter(t => t.c === k), url = '/' + c.slug;
  const ld = [crumb([['Home', '/'], [c.name, url]]), { '@type': 'CollectionPage', name: c.name, url: SITE + url, hasPart: list.map(t => ({ '@type': 'WebApplication', name: t.n, url: SITE + '/' + t.s, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (web browser)', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } })) }];
  write(c.slug + '.html', head({ title: `${c.name} – ${list.length} Free Online Tools | ConvertWiz`, desc: c.d, url, ld }) + shell('', `<div class="crumb"><a href="/">Home</a></div><h1>${c.e} ${c.name}</h1><p class="lead">${esc(c.d)}</p>${k === 'image' ? examLinks() : ''}<div class="grid">${list.map(card).join('')}</div>
${HUBS[k] ? `<section class="prose about-tool">${HUBS[k]}</section>` : ''}
<h2>Other categories</h2><div class="chips" style="justify-content:flex-start">${Object.values(CATS).filter(x => x !== c).map(x => `<a class="chip" href="/${x.slug}">${x.e} ${x.name}</a>`).join('')}</div>`) + '</body></html>');
}

// ---------- home ----------
{
  const pop = TOOLS.filter(t => t.pop);
  const main = `<section class="hero"><p class="pill"><b>${TOOLS.length}</b> free tools · Made for India 🇮🇳</p><h1>All your everyday tools,<br><span>free, fast &amp; private</span></h1>
<p class="lead">Images, PDFs, GST, EMI, income tax, exam photos and more. Everything runs in your browser, so your files never leave your device.</p>
<div class="bigsearch"><input id="q" type="search" placeholder="Try &quot;compress to 50 KB&quot;" aria-label="Filter tools" autocomplete="off"></div>
<div class="chips"><a class="chip" href="/exam-photo-size">🎓 Exam photo sizes</a>${['image-compressor', 'compress-pdf', 'merge-pdf', 'gst-calculator', 'emi-calculator', 'qr-code-generator'].map(s => `<a class="chip" href="/${s}">${bySlug[s].e} ${bySlug[s].n.replace(/ \(.*|FY.*$/, '').trim()}</a>`).join('')}</div>
<ul class="trust"><li>🔒 No uploads</li><li>⚡ Works offline</li><li>🚫 No sign-up</li><li>💯 Free forever</li></ul></section>
<section class="cat-tiles" aria-label="Browse by category">${Object.entries(CATS).map(([k, c]) => `<a class="ct" data-c="${k}" href="/${c.slug}"><span class="em">${c.e}</span><b>${SHORT[k] === 'Calculators' ? 'Everyday' : SHORT[k]}</b><small>${TOOLS.filter(t => t.c === k).length} tools</small></a>`).join('')}</section>
<div id="mine"></div>
<section data-cat="pop"><h2>🔥 Most popular</h2><div class="grid">${pop.map(card).join('')}</div></section>
${Object.entries(CATS).map(([k, c]) => `<section data-cat="${k}"><div class="sec-h"><h2>${c.e} ${c.name}</h2><a href="/${c.slug}">View all →</a></div><div class="grid">${TOOLS.filter(t => t.c === k).map(card).join('')}</div></section>`).join('')}
<section class="quick" aria-label="Popular sizes and answers"><h2>⚡ Popular sizes &amp; answers</h2><div class="qa-grid">${[
  ['📝 Exam photo & signature size', EXAMS.map(e => [`/${e.s}`, e.n]), 8],
  ['🗜️ Compress photo to KB', [10, 20, 30, 50, 100, 200].map(k => [`/compress-image-to-${k}kb`, `${k} KB`]), 6],
  ['📄 Compress PDF to KB', [100, 200, 300, 500, 1000].map(k => [`/compress-pdf-to-${k >= 1000 ? k / 1000 + 'mb' : k + 'kb'}`, k >= 1000 ? k / 1000 + ' MB' : k + ' KB']), 5],
  ['💼 CTC to in-hand salary', [5, 8, 10, 12, 15, 20, 25, 30].map(L => [`/${L}-lakh-ctc-in-hand-salary`, `₹${L} LPA`]), 8],
].map(([h, ls, n]) => { const all = ls.filter(([u]) => SLUGS.has(u.slice(1))); return `<div class="qa"><h3>${h}</h3>${chipSet(all.slice(0, n), all)}</div>`; }).join('')}</div></section>
<section class="prose about-tool" style="margin-top:40px">${ABOUT._home}</section>
<section style="margin-top:40px" class="two"><div class="card"><h2 style="margin-top:0">🔒 Private by design</h2><p class="muted">Images, PDFs and text are processed with your browser's own engine. Nothing is uploaded to our servers, which also makes ConvertWiz fast even on mobile data.</p></div>
<div class="card"><h2 style="margin-top:0">📱 Install as an app</h2><p class="muted">Add ConvertWiz to your home screen from your browser menu for one-tap access. Many tools also work offline after your first visit.</p></div></section>`;
  const ld = [{ '@type': 'WebSite', name: 'ConvertWiz', url: SITE + '/', description: 'Free online converters and calculators for India' }, { '@type': 'Organization', name: 'ConvertWiz', url: SITE, logo: SITE + '/icon-192.png', email: 'support@convertwiz.in', sameAs: SAME_AS }];
  write('index.html', head({ title: 'ConvertWiz – Free Online Tools for Images, PDF, GST & EMI', desc: `${TOOLS.length} free tools: compress images to any KB, resize exam photos, merge PDFs, GST, EMI and tax calculators, unit converters. Private, no sign-up.`, url: '/', ld }) + shell('', main) + '</body></html>');
}

// ---------- guides (/blog/<slug>, src/guides.js) ----------
const fmtDate = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const mins = h => Math.max(2, Math.round(h.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
for (const g of GUIDES) {
  const url = '/blog/' + g.s, tools = g.tools.map(x => bySlug[x]).filter(Boolean);
  const ld = [{ '@type': 'Article', headline: g.h1, description: g.desc, url: SITE + url, datePublished: g.upd, dateModified: g.upd, inLanguage: 'en-IN', author: { '@type': 'Organization', name: 'ConvertWiz', url: SITE }, publisher: { '@type': 'Organization', name: 'ConvertWiz', url: SITE } },
    crumb([['Home', '/'], ['Guides', '/blog'], [g.h1, url]]), ...(g.faq ? [faqLd(g.faq)] : [])];
  const main = `<div class="crumb"><a href="/">Home</a> › <a href="/blog">Guides</a></div>
<article class="prose guide"><h1>${esc(g.h1)}</h1><p class="meta">Updated ${fmtDate(g.upd)} · ${mins(g.body)} min read</p><p class="lead">${esc(g.lead)}</p>
${g.body}
${g.faq ? `<h2>Frequently asked questions</h2>${g.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}` : ''}</article>
<h2>Tools in this guide</h2><div class="grid">${tools.map(card).join('')}</div>
<h2>More guides</h2><ul class="guide-list">${GUIDES.filter(x => x !== g).slice(0, 5).map(x => `<li><a href="/blog/${x.s}">${esc(x.h1)}</a></li>`).join('')}</ul>`;
  write('blog/' + g.s + '.html', head({ title: g.title + ' | ConvertWiz', desc: g.desc, url, ld }) + shell('', main) + '</body></html>');
}
write('blog.html', head({ title: 'Guides – Images, PDFs, Forms & Money | ConvertWiz', desc: 'Practical, India-focused guides: compressing photos for forms, DPI for printing, Instagram sizes, land units, currency charges, QR codes and more.', url: '/blog', ld: [crumb([['Home', '/'], ['Guides', '/blog']])] }) + shell('', `<div class="crumb"><a href="/">Home</a></div><h1>Guides</h1><p class="lead">Short, practical explanations of the things our tools help with. No fluff – each guide links straight to the tool you need.</p>
<div class="guide-cards">${GUIDES.map(g => `<a class="gcard" href="/blog/${g.s}"><b>${esc(g.h1)}</b><span>${esc(g.desc)}</span><small>${mins(g.body)} min read</small></a>`).join('')}</div>`) + '</body></html>');

// ---------- info pages ----------
const page = (slug, title, desc, body, noindex) => write(slug + '.html', head({ title: title + ' | ConvertWiz', desc, url: '/' + slug, noindex }) + shell('', `<div class="crumb"><a href="/">Home</a></div><article class="prose"><h1>${title}</h1>${body}</article>`) + '</body></html>');
page('about', 'About ConvertWiz', 'Who runs ConvertWiz, why it exists and how it keeps your files private: free image, PDF, exam-photo and money tools made for India.', `
<p>ConvertWiz is a free collection of ${TOOLS.length} online tools that solve everyday problems in seconds: resizing a photo for an exam form, compressing a PDF to a KB limit, working out in-hand salary or EMI, converting units and much more.</p>
<h2>Who runs ConvertWiz</h2><p>ConvertWiz is built and maintained by <b>Iqbal Basha</b>, a software and cloud professional based in Bangalore, India. I have worked in IT for more than 15 years, starting as a .NET developer, then leading development teams, and today as an architect for Microsoft 365, SharePoint and Power Platform, designing and delivering large enterprise migrations and automation for organisations in several countries.</p>
<p>Day to day that work is about moving large amounts of business data safely, checking that every file arrived intact, and automating repetitive tasks. ConvertWiz comes from the same habits, applied to problems that ordinary people face: exact file sizes, document formats and everyday calculations.</p>
<p>It started when someone close to me needed a photo for an exam form at the last minute, and every site we tried wanted a sign-up, stamped a watermark on the result, or uploaded the document to a server we knew nothing about. Government, exam and job forms keep asking for files of an exact size – "photo 20–50 KB", "PDF under 300 KB" – so I built tools that do the job on your own phone or computer, for free.</p>
<h2>My background</h2><ul><li><b>Experience:</b> 15+ years in software and cloud, from application development to team leadership and architecture.</li><li><b>Focus areas:</b> SharePoint Online, OneDrive, Power Platform, Microsoft Teams, Copilot, Azure, and migration planning and validation.</li><li><b>Credentials:</b> Microsoft-certified in Power Platform and SharePoint Online administration; B.Sc. in Computer Science.</li><li><b>Languages:</b> English, Hindi and Telugu, which is why the tools are written in plain language.</li></ul>
<p>I add tools based on what people ask for, and I test each one myself with real files before it goes live. For tax, salary and savings calculators I follow the published rules, and I say plainly on each page that results are estimates. If something is wrong, I want to know, and I will fix it.</p>
<h2>Your files stay on your device</h2><ul><li><b>Private:</b> images, PDFs and text are processed inside your browser and are never uploaded to our servers – we cannot see them.</li><li><b>Fast:</b> pages are lightweight and work well on mobile data; many tools also work offline after your first visit.</li><li><b>Made for India:</b> official exam photo and signature sizes, FY 2026-27 income tax, labour-code salary rules, Indian loan rates and land units.</li><li><b>Free:</b> no sign-up and no watermarks. The site is supported by advertising.</li></ul>
<h2>How we keep the numbers right</h2><p>Exam sizes come only from the official notification or bulletin, and each exam page links to it with the date it was last checked. Tax, PF and gratuity rules are checked against government sources and updated when the rules change. Calculators give estimates, so please confirm important figures with a qualified professional. See our <a href="/privacy">privacy policy</a>, <a href="/privacy-security">how your files stay on your device</a> and <a href="/terms">terms</a>.</p>
<h2>How the site pays for itself</h2><p>ConvertWiz is free to use. We plan to show Google AdSense ads to cover hosting and the time it takes to keep the tools accurate. Ads never change a calculation or a result, and we do not sell your data, because we never receive your files in the first place.</p>
<h2>Contact</h2><p>Found a mistake, or need a tool we don't have yet? Email <a href="mailto:support@convertwiz.in">support@convertwiz.in</a> or use the <a href="/contact">contact page</a>.</p>`);
page('contact', 'Contact Us', 'Contact the ConvertWiz team for feedback, bug reports, corrections or tool requests.', `<p>ConvertWiz is run by one person, so your message goes straight to me. Whether it is a bug, a wrong number, a tool you would like built, or a business enquiry, I read everything.</p><p>📧 Email: <a href="mailto:support@convertwiz.in">support@convertwiz.in</a></p><p>I usually reply within 2 working days.</p>
<h2>What to include so I can help quickly</h2><ul><li><b>The page link</b> where you saw the problem.</li><li><b>What you expected and what happened.</b> For a calculator, the numbers you typed and the result you got.</li><li><b>Your device and browser,</b> for example "Android phone, Chrome". It helps me reproduce the problem.</li><li><b>Please do not email your documents.</b> The tools run in your browser and we never receive your files, so a description or a screenshot with personal details hidden is enough.</li></ul>
<h2>Other things you can write about</h2><ul><li><b>Corrections.</b> If an exam size, tax rule or rate is out of date, send the official notification link and I will check and update the page.</li><li><b>New tool requests.</b> Tell me what form or task you are stuck on.</li><li><b>Business or advertising enquiries,</b> and privacy questions about this site, which are covered in the <a href="/privacy">privacy policy</a>.</li></ul>
<p>I cannot help with applications to exam boards or government portals, and I cannot recover a file you processed, since it never leaves your device. For those, please contact the official helpdesk listed on the notification.</p>`);
page('pro', 'ConvertWiz Pro (coming soon)', 'ConvertWiz Pro: an ad-free experience, bigger batches and advanced document tools. Join the waitlist.', `
<div class="pro"><h2 style="margin-top:0">✨ ConvertWiz Pro is coming</h2><p>Everything on ConvertWiz stays free. Pro will add extras for people who use our tools every day.</p></div>
<h2>Planned Pro features</h2><ul><li>Ad-free experience on every device</li><li>Unlimited batch processing and ZIP downloads</li><li>PDF to Word, Excel and PowerPoint conversion with accurate layouts</li><li>PDF compression, OCR and e-signature</li><li>Background remover and passport photo maker with print sheets</li><li>Saved presets, history and priority support</li></ul>
<h2>Join the waitlist</h2><p>Be the first to know when Pro launches and get an early-bird discount: <a class="btn" href="mailto:support@convertwiz.in?subject=ConvertWiz%20Pro%20waitlist&body=Please%20add%20me%20to%20the%20ConvertWiz%20Pro%20waitlist.%20The%20feature%20I%20want%20most%20is%3A%20">📩 Join the waitlist</a></p>`, true); // hidden until Pro launches: noindex, not linked, not in the sitemap
// Policy dates are fixed: change them only when the policy text changes (health day 28 Dec 2026 – they used to show the build date)
const PRIVACY_UPD = '28 December 2026', TERMS_UPD = '23 December 2026';
page('privacy', 'Privacy Policy', 'How ConvertWiz handles your data: files are processed locally in your browser; we use cookies for analytics and advertising.', `
<p><i>Last updated: ${PRIVACY_UPD}</i></p>
<p>In short: your files are processed on your own device. For a plain-language walk-through with our own offline test, see <a href="/privacy-security">Privacy &amp; security – your files never leave your phone</a>.</p>
<h2>Files and text you use with our tools</h2><p>Our tools run inside your web browser. Images, PDFs and text you process are <b>not uploaded</b> to our servers, and we cannot see them. The currency converter requests exchange rates from a third-party rate service, and no personal data is sent with that request.</p>
<h2>Information stored on your device</h2><p>We store small preferences in your browser's local storage, such as dark mode, favourite tools and recently used tools. You can clear these at any time from your browser settings.</p>
<h2>Analytics</h2><p>We use Google Analytics to understand which tools are popular and how the site performs. It collects anonymised usage data such as pages visited, device type and approximate location.</p>
<h2>Advertising</h2><p>We use Google AdSense to show ads. Google and its partners use cookies to serve ads based on your visits to this and other websites. You can opt out of personalised advertising at <a href="https://adssettings.google.com" rel="nofollow">Google Ads Settings</a>. Learn more about <a href="https://policies.google.com/technologies/ads" rel="nofollow">how Google uses data</a>.</p>
<h2>Information we do not collect</h2><p>We do not ask you to create an account, and we do not collect your name, phone number, address or the content of the files you process. If you email us, we receive your email address and message, and we use them only to reply.</p>
<h2>Hosting and server logs</h2><p>The site is hosted on Cloudflare. Like any website, the hosting service may record technical details of a visit, such as the IP address, browser type and the page requested, for security and to keep the site running. We do not use these logs to identify individual visitors.</p>
<h2>Third parties</h2><p>The services that may receive information from your browser are Google Analytics (usage statistics), Google AdSense (advertising) and the exchange-rate service used by the currency converter. Each has its own privacy policy, and we do not control what they collect. Our tools and files are never shared with them.</p>
<h2>Your choices</h2><ul><li>You can clear the preferences stored by the site in your browser settings at any time.</li><li>You can block or delete cookies in your browser, though some features may then work less well.</li><li>You can manage personalised advertising from Google's ad settings, and you can use the opt-out tools on the sites of the advertising industry.</li></ul>
<h2>How long we keep data</h2><p>Files and text you process are never stored by us. Emails sent to us are kept only as long as needed to answer them and to keep a record of corrections. Analytics data is kept for the period set in our analytics account.</p>
<h2>Changes to this policy</h2><p>If we change how the site handles data, we will update this page and the date at the top.</p>
<h2>Children</h2><p>ConvertWiz is not directed at children under 13, and we do not knowingly collect their personal information.</p>
<h2>Contact</h2><p>Questions about this policy: <a href="mailto:support@convertwiz.in">support@convertwiz.in</a></p>`);
page('terms', 'Terms of Use & Disclaimer', 'Terms of use and disclaimer for ConvertWiz online tools.', `
<p><i>Last updated: ${TERMS_UPD}</i></p>
<h2>Use of the tools</h2><p>ConvertWiz tools are provided free of charge, "as is", for personal and commercial use. Do not use them for unlawful purposes or to process content you do not have the right to use.</p>
<h2>No professional advice</h2><p>Financial, tax and health calculators give estimates for general information only. They are not financial, tax, legal or medical advice. Rates and rules change, so verify important figures with official sources or a qualified professional before making decisions.</p>
<h2>Exam and document requirements</h2><p>Photo and signature presets reflect common requirements. Always follow the exact specifications in your official notification.</p>
<h2>Limitation of liability</h2><p>We are not liable for any loss arising from the use of these tools or reliance on their results. Keep a copy of your original files.</p>
<h2>Accuracy and corrections</h2><p>We work to keep calculators and presets accurate and say where a rule comes from, but rates, tax rules and exam requirements change. If you find a mistake, please write to <a href="mailto:support@convertwiz.in">support@convertwiz.in</a> and we will check it.</p>
<h2>Your files and content</h2><p>You keep all rights to the files you process. Because processing happens in your browser, we do not receive, store or review them.</p>
<h2>Our content</h2><p>The text, design and code of ConvertWiz belong to us unless stated otherwise. You may link to any page. Please do not copy large parts of the site and republish them as your own.</p>
<h2>Advertising and links</h2><p>The site may show advertisements, and pages may link to other websites. We do not control those sites and are not responsible for their content or practices.</p>
<h2>Availability</h2><p>We aim to keep the site available but do not promise uninterrupted service, and tools may change or be withdrawn.</p>
<h2>Governing law</h2><p>These terms are governed by the laws of India.</p>
<h2>Changes</h2><p>We may update these terms. Continued use of the site means you accept the current version.</p>`);
// Privacy & security explainer (growth-research row 6a, health day 28 Dec 2026). Facts checked against the code: engines in static/assets, self-hosted
// libraries in static/vendor, _headers, sw.js; offline test run on 28 Dec 2026 (Playwright, network switched off after the page loaded).
page('privacy-security', 'Privacy & Security – Your Files Never Leave Your Phone', 'How ConvertWiz keeps your photos, PDFs and passwords on your own device: what runs in your browser, what the site does send, and an offline test you can repeat.', `
<p><i>Last updated: 28 December 2026</i></p>
<p><b>Short answer:</b> the photo, PDF and text tools run inside your browser, so your files are never uploaded to ConvertWiz or anyone else. This page explains how that works, what the site does send over the internet, and how you can check it yourself.</p>
<h2>How the tools work without uploading</h2>
<p>When you open a tool, your browser downloads the tool's code from www.convertwiz.in. After that, the work happens on your phone or computer:</p>
<ul><li><b>Photos</b> (compress, resize, convert, exam photo and signature) are redrawn and re-saved with your browser's own image functions.</li>
<li><b>PDFs</b> use open-source libraries that we host on our own site: pdf-lib for merging, splitting, rotating and compressing, pdf.js for turning pages into images, and qpdf (compiled to WebAssembly) for adding and removing passwords.</li>
<li><b>iPhone HEIC photos</b> are decoded by the heic-to library, also hosted on our site and loaded only on the pages that need it.</li>
<li><b>Calculators</b> (salary, tax, EMI, CGPA and the others) do their maths in the page. After you change a value, the page address is updated with your inputs so that you can copy or share the result link.</li></ul>
<h2>Our offline test</h2>
<p>On 28 December 2026 we opened two tools, waited for the page to load, then <b>switched the network off</b> and used them:</p>
<ul><li><b>Compress Image to 20 KB:</b> a 5.04 MB photo came out at 19.5 KB with no network at all. The only "requests" the page made were to blob: addresses, which are files held in your browser's own memory.</li>
<li><b>Compress PDF to 200 KB:</b> the PDF tools download their PDF library from our site the first time you choose a file, so offline it stopped with "Could not load" the library. That request asks only for the library file – it carries no part of your PDF. Once the library has loaded, the compression itself runs on your device.</li></ul>
<p>You can repeat this on your phone: open an image tool, let it load, turn on airplane mode, then choose a photo. For a PDF tool, choose a file once while online so the library loads, then try again in airplane mode.</p>
<h2>Passwords in Unlock PDF and Protect PDF</h2>
<p>The password you type into <a href="/unlock-pdf">Unlock PDF</a>, <a href="/aadhaar-pdf-password">Aadhaar PDF password</a> or <a href="/protect-pdf">Protect PDF</a> is used only by the qpdf engine running in your browser. It is not stored and not sent to us. A wrong password is simply refused; the tools never try to guess or crack a password.</p>
<h2>What the site does send</h2>
<p>Being honest about this matters as much as the files staying local:</p>
<ul><li><b>Page requests</b> go to our host, Cloudflare, like on any website.</li>
<li><b>Google Analytics</b> receives usage events such as the page, the tool name, the file type you saved (for example "jpg") and the answer if you tap "Did the form accept your file?". It never receives file names, file contents or passwords. The tool events we send carry the page address without the calculator values; only when you open a calculator link that already contains values (for example one a friend shared) is that address recorded as the page visited.</li>
<li><b>Google AdSense</b> may load ads, which use cookies as described in our <a href="/privacy">privacy policy</a>.</li>
<li><b>The currency converter</b> asks a public exchange-rate service for today's rates. No personal data is sent with that request.</li>
<li><b>Sharing</b> to WhatsApp happens only when you tap a share button.</li></ul>
<h2>What stays on your device</h2>
<ul><li>Your theme (light or dark), favourite tools, recently used tools, the last exchange rates and the date we last asked "Did the form accept your file?" are kept in your browser's local storage. Clearing site data removes them.</li>
<li>If you share a photo or PDF to ConvertWiz from another app (Android), the file is kept in the browser's cache on your phone only until you share the next one.</li>
<li>Files you download go to your own Downloads folder. On a shared or cyber-café computer, delete them when you are done.</li></ul>
<h2>Security of the site itself</h2>
<ul><li>Every page is served over HTTPS, and convertwiz.in redirects to https://www.convertwiz.in.</li>
<li>Pages are sent with security headers that stop browsers from guessing file types and block access to the camera, microphone and location.</li>
<li>We need no account, so there is no password of yours stored with us and nothing to leak.</li></ul>
<h2>Is it safe for Aadhaar, PAN or salary slips?</h2>
<p>Because the file is processed on your device, ConvertWiz never has a copy. The usual care still applies: download only from www.convertwiz.in, keep your original, and do not share sensitive documents on public groups after converting them.</p>
<h2>Found a problem?</h2>
<p>If you think something on the site sends more than this page says, or you find a security issue, please write to <a href="mailto:support@convertwiz.in">support@convertwiz.in</a>. We will check it and update this page.</p>`);
write('404.html', head({ title: 'Page not found | ConvertWiz', desc: 'Page not found', url: '/404', noindex: true }) + shell('', `<section class="hero"><h1>404 – Page not found</h1><p class="lead">The page you're looking for doesn't exist or has moved. Try searching for the tool you need:</p><div class="bigsearch"><input id="q" type="search" placeholder="Search tools…" aria-label="Filter tools"></div></section><div class="grid">${TOOLS.map(card).join('')}</div>`) + '</body></html>');

// ---------- machine files ----------
const urls = [['/', '1.0'], ...Object.values(CATS).map(c => ['/' + c.slug, '0.8']), ...TOOLS.map(t => ['/' + t.s, t.pop ? '0.9' : '0.7']), ['/exam-photo-size', '0.9'], ...EXAMS.map(e => ['/' + e.s, '0.8']), ...LANDINGS.filter(indexed).map(l => ['/' + l.s, '0.6']), ['/blog', '0.5'], ...GUIDES.map(g => ['/blog/' + g.s, '0.6']), ['/about', '0.3'], ['/contact', '0.3'], ['/privacy', '0.2'], ['/privacy-security', '0.3'], ['/terms', '0.2']];
// llms.txt: a short plain-text map of the site for AI assistants (https://llmstxt.org)
write('llms.txt', `# ConvertWiz\n\n> Free, private online tools made for India: compress images and PDFs to an exact KB size, resize photos and signatures for exam forms (SSC, UPSC, NEET, JEE, IBPS, SBI, RRB), and calculate in-hand salary, EMI, GST and income tax. Files are processed in the browser and never uploaded. No sign-up.\n\n` +
  Object.entries(CATS).map(([k, c]) => `## ${c.name}\n\n` + TOOLS.filter(t => t.c === k).map(t => `- [${t.n}](${SITE}/${t.s}): ${t.d}`).join('\n')).join('\n\n') +
  `\n\n## Exam photo and signature sizes\n\n- [All exams](${SITE}/exam-photo-size): official sizes for every exam, with links to each notification\n` + EXAMS.map(e => `- [${e.n}](${SITE}/${e.s})`).join('\n') +
  `\n\n## About\n\n- [About ConvertWiz](${SITE}/about)\n- [Guides](${SITE}/blog)\n- [Privacy policy](${SITE}/privacy)\n- [Privacy & security – how files stay on your device](${SITE}/privacy-security)\n- Contact: support@convertwiz.in\n`);
write('robots.txt', PROD ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n` : `User-agent: *\nDisallow: /\n`);
// Cloudflare Pages reads _redirects and _headers; generate them from vercel.json so both hosts behave the same.
{
  const vc = require('./vercel.json');
  // Search Console verification files must answer at their exact .html URL (no clean-URL redirect).
  const gsc = fs.readdirSync(OUT).filter(f => /^google[0-9a-f]+\.html$/.test(f)).map(f => `/${f} /${f.slice(0, -5)} 200`);
  write('_redirects', [...gsc, ...vc.redirects.map(r => `${r.source} ${r.destination} ${r.permanent ? 301 : 302}`), ...MERGED.redirects.map(([from, to]) => `${from} ${to} 301`)].join('\n') + '\n');
  const pat = s => s.replace(/\(\.\*\)\\\.(\w+)/, '*.$1').replace('(.*)', '*');
  write('_headers', vc.headers.map(h => pat(h.source) + '\n' + h.headers.map(x => `  ${x.key}: ${x.value}`).join('\n')).join('\n') + '\n');
}
write('ads.txt', 'google.com, pub-2287734666559045, DIRECT, f08c47fec0942fa0\n');
write('search-index.json', JSON.stringify([...TOOLS.map(t => ({ s: t.s, n: t.n, e: t.e, c: CATS[t.c].name, k: t.t + ' ' + t.d, p: t.pop ? 1 : 0 })), ...EXAMS.map(e => ({ s: e.s, n: e.n + ' photo & signature size', e: '🎓', c: 'Exam photo sizes', k: e.full + ' ' + e.n + ' photo signature size exam form', p: 0 }))]));
write('manifest.webmanifest', JSON.stringify({ name: 'ConvertWiz – Free Online Tools', short_name: 'ConvertWiz', start_url: '/?source=pwa', display: 'standalone', background_color: '#f7f8fb', theme_color: '#4f46e5', description: 'Free image, PDF, finance and unit tools that work on your device.', share_target: { action: '/share-target', method: 'POST', enctype: 'multipart/form-data', params: { title: 'title', text: 'text', files: [{ name: 'file', accept: ['image/*', 'application/pdf'] }] } }, icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }, ...(fs.existsSync(path.join(OUT, 'icon-512.png')) ? [{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }] : [])],
  shortcuts: ['image-compressor', 'merge-pdf', 'gst-calculator'].map(s => ({ name: bySlug[s].n, url: '/' + s })) }));
const ver = crypto.createHash('md5').update(Object.values(V).join('')).digest('hex').slice(0, 8);
write('sw.js', `const C='cw-${ver}',PRE=['/','${A('app.css')}','${A('app.js')}','/search-index.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='cw-share').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method==='POST'&&u.pathname==='/share-target'){e.respondWith((async()=>{const fd=await r.formData(),fs=fd.getAll('file').filter(f=>f&&f.size),c=await caches.open('cw-share');for(const k of await c.keys())await c.delete(k);for(let i=0;i<fs.length;i++)await c.put('/shared-file/'+i,new Response(fs[i],{headers:{'content-type':fs[i].type||'application/octet-stream','x-name':encodeURIComponent(fs[i].name||('file-'+i))}}));return Response.redirect('/shared',303)})());return}if(r.method!=='GET')return;
if(u.origin===location.origin&&u.pathname.startsWith('/_vercel'))return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('/'))));return}
if(u.origin===location.origin){e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res});return m||f}))}});
`);
// ---------- sitemap with real lastmod + IndexNow (Bing, Yandex, Seznam, Naver) ----------
const INDEXNOW_KEY = 'da08b51e196569c1c4a5117adcade186';
(async () => {
  // Ignore fingerprints, today's date and host-only scripts, so Vercel and Cloudflare builds hash the same.
  const norm = h => h.replace(/\?v=[0-9a-f]{8}/g, '').replace(/<script defer src="\/_vercel\/[^"]*"><\/script>/g, '').split(GA).join(GA_OLD).split(TODAY).join('');
  const fileOf = u => path.join(OUT, u === '/' ? 'index.html' : u.slice(1) + '.html');
  const now = {};
  for (const [u] of urls) now[u] = crypto.createHash('md5').update(norm(fs.readFileSync(fileOf(u), 'utf8'))).digest('hex').slice(0, 12);
  let prev = null, reachable = false;
  if (PROD) {
    try {
      const r = await fetch(SITE + '/pages.json', { signal: AbortSignal.timeout(8000) });
      reachable = true; if (r.ok) prev = await r.json();
    } catch (e) { console.log('Previous page manifest not reachable:', e.message); }
  }
  // New or rotated key (or first run): submit every URL once.
  let liveKey = null;
  if (PROD && reachable) { try { const r = await fetch(SITE + '/indexnow.json', { signal: AbortSignal.timeout(8000) }); if (r.ok) liveKey = (await r.json()).key; } catch (e) {} }
  const all = liveKey !== INDEXNOW_KEY;
  const man = {}, changed = [];
  for (const [u] of urls) {
    const p = prev && prev[u];
    if (p && p[0] === now[u]) man[u] = p; else { man[u] = [now[u], TODAY]; changed.push(SITE + u); }
  }
  write('pages.json', JSON.stringify(man));
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, p]) => `<url><loc>${SITE}${u}</loc><lastmod>${man[u][1]}</lastmod><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`);
  console.log(`Sitemap: ${urls.length} URLs, ${changed.length} new or changed since last deploy`);
  // The ping itself runs after the deployment is live (.github/workflows/indexnow.yml reads this file),
  // so search engines always find the key file and the new content.
  const sub = all ? urls.map(([u]) => SITE + u) : changed;
  write('indexnow.json', JSON.stringify({ host: 'www.convertwiz.in', key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList: PROD && reachable ? sub.slice(0, 10000) : [], build: COMMIT }));
  console.log(`IndexNow queued: ${PROD && reachable ? sub.length : 0} URLs${all ? ' (full resubmit: new key)' : ''} (sent after deploy by GitHub Actions)`);
})();
console.log(`Built ${TOOLS.length} tools, ${Object.keys(CATS).length} categories, ${urls.length} URLs in sitemap (production=${PROD})`);
