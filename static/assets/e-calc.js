/* Calculator engine: declarative inputs -> live results */
(function () {
  const { el, fmt, rs } = CW;
  const pct = n => fmt(n, 2) + '%';
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }; // local date (IST), not UTC
  const locDate = k => { const d = new Date(Date.now() + k * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  // Amount in words: Indian (lakh/crore) and international (million/billion) systems, with paise
  const AW = (() => {
    const O = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const T = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const two = n => n < 20 ? O[n] : T[Math.floor(n / 10)] + (n % 10 ? '-' + O[n % 10] : '');
    const three = n => { const h = Math.floor(n / 100), r = n % 100; return [h ? O[h] + ' Hundred' : '', r ? two(r) : ''].filter(Boolean).join(' '); };
    const ind = n => { if (!n) return ''; const cr = Math.floor(n / 1e7), r = n % 1e7, l = Math.floor(r / 1e5), th = Math.floor(r % 1e5 / 1000), h = r % 1000;
      return [cr ? ind(cr) + ' Crore' : '', l ? two(l) + ' Lakh' : '', th ? two(th) + ' Thousand' : '', h ? three(h) : ''].filter(Boolean).join(' '); };
    const intl = n => { const S = ['', ' Thousand', ' Million', ' Billion', ' Trillion'], out = []; let i = 0; while (n > 0) { const g = n % 1000; if (g) out.unshift(three(g) + S[i]); n = Math.floor(n / 1000); i++; } return out.join(' '); };
    return { words(amt, sys) { if (!isFinite(amt) || amt < 0 || amt >= 1e13) return ''; const c = Math.round(amt * 100), r = Math.floor(c / 100), p = c % 100;
      return ((sys === 'intl' ? intl(r) : ind(r)) || 'Zero') + (p ? ' and ' + two(p) + ' Paise' : ''); } };
  })();
  const L = n => { const a = Math.abs(n), s = n < 0 ? '-' : ''; return a >= 1e7 ? s + '₹' + fmt(a / 1e7, a >= 1e9 ? 0 : 2) + ' Cr' : a >= 1e5 ? s + '₹' + fmt(a / 1e5, 2) + ' L' : a >= 1e3 ? s + '₹' + fmt(a / 1e3, 1) + 'K' : s + '₹' + fmt(a, 0); };
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) { const v = String(a[k]); if ((k === 'stroke' || k === 'fill') && v.startsWith('var(')) e.style[k] = v; else e.setAttribute(k, v); } return e; };
  const niceMax = v => { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; };
  // Responsive SVG line chart with tap/hover read-out. cfg: {title, x:[labels], s:[{n,c,d,area,dash}], mark, xl}
  function chart(cfg) {
    const sm = innerWidth < 640, W = sm ? 400 : 640, H = sm ? 250 : 260, l = sm ? 58 : 64, r = 12, t = 14, b = 30, iw = W - l - r, ih = H - t - b, n = cfg.x.length;
    const max = niceMax(Math.max(...cfg.s.flatMap(x => x.d)) * 1.04), X = i => l + (n > 1 ? i / (n - 1) : .5) * iw, Y = v => t + ih - Math.max(v, 0) / max * ih;
    const svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart-svg', role: 'img', 'aria-label': cfg.title });
    for (let k = 0; k <= 4; k++) { const v = max * k / 4, y = Y(v); svg.append(sv('line', { x1: l, x2: W - r, y1: y, y2: y, class: 'ch-grid' })); const tx = sv('text', { x: l - 8, y: y + 4, 'text-anchor': 'end', class: 'ch-lbl' }); tx.textContent = L(v); svg.append(tx); }
    const step = Math.max(1, Math.ceil(n / (sm ? 5 : 8)));
    cfg.x.forEach((lab, i) => { if ((i % step && i !== n - 1) || (i !== n - 1 && n - 1 - i < step * .7)) return; const tx = sv('text', { x: X(i), y: H - 9, 'text-anchor': 'middle', class: 'ch-lbl' }); tx.textContent = lab; svg.append(tx); });
    if (cfg.mark != null) svg.append(sv('line', { x1: X(cfg.mark), x2: X(cfg.mark), y1: t, y2: t + ih, class: 'ch-mark' }));
    cfg.s.forEach(se => { const pts = se.d.map((v, i) => X(i).toFixed(1) + ',' + Y(v).toFixed(1));
      if (se.area) svg.append(sv('path', { d: 'M' + X(0) + ',' + Y(0) + ' L' + pts.join(' L') + ' L' + X(n - 1) + ',' + Y(0) + 'Z', fill: se.c, 'fill-opacity': .12, stroke: 'none' }));
      svg.append(sv('path', { d: 'M' + pts.join(' L'), fill: 'none', stroke: se.c, 'stroke-width': 2.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': se.dash ? '6 5' : 'none' })); });
    const vl = sv('line', { y1: t, y2: t + ih, class: 'ch-hover', visibility: 'hidden' }), dots = cfg.s.map(se => sv('circle', { r: 4.5, fill: se.c, stroke: '#fff', 'stroke-width': 1.5, visibility: 'hidden' }));
    svg.append(vl, ...dots);
    const tip = el('div', { class: 'ch-tip', hidden: true }), wrap = el('div', { class: 'chart' }, el('h4', {}, cfg.title), el('div', { class: 'legend' }, cfg.s.map(se => el('span', {}, el('i', { style: 'background:' + se.c }), se.n))), el('div', { class: 'ch-box' }, svg, tip));
    const show = ev => { const bx = svg.getBoundingClientRect(), px = (ev.clientX - bx.left) / bx.width * W, i = Math.min(n - 1, Math.max(0, Math.round((px - l) / iw * (n - 1))));
      vl.setAttribute('x1', X(i)); vl.setAttribute('x2', X(i)); vl.setAttribute('visibility', 'visible');
      dots.forEach((d, k) => { d.setAttribute('cx', X(i)); d.setAttribute('cy', Y(cfg.s[k].d[i])); d.setAttribute('visibility', 'visible'); });
      tip.replaceChildren(el('b', {}, (cfg.xl || '') + (cfg.xl ? String(cfg.x[i]).replace(/^[YM](?=\d)/, '') : cfg.x[i])), ...cfg.s.map(se => el('div', {}, el('i', { style: 'background:' + se.c }), se.n + ': ' + rs(se.d[i]))));
      tip.hidden = false; const left = X(i) / W * 100; tip.style.left = left > 55 ? '' : 'calc(' + left + '% + 12px)'; tip.style.right = left > 55 ? 'calc(' + (100 - left) + '% + 12px)' : ''; };
    svg.addEventListener('pointermove', show); svg.addEventListener('pointerdown', show);
    const hide = () => { tip.hidden = true; vl.setAttribute('visibility', 'hidden'); dots.forEach(d => d.setAttribute('visibility', 'hidden')); };
    svg.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') hide(); }); // on touch, keep the read-out until the user taps elsewhere
    svg._hide = hide;
    return wrap;
  }
  document.addEventListener('pointerdown', ev => document.querySelectorAll('.chart-svg').forEach(s => { if (s._hide && !s.contains(ev.target)) s._hide(); }), { passive: true });
  // monthly IRR of cash flows (cf[0] = money received, later = payments as negatives) -> annual % (nominal)
  function irr(cf) { const f = r => cf.reduce((s, c, k) => s + c / Math.pow(1 + r, k), 0); let lo = 0, hi = .2; if (f(lo) > 0 || f(hi) < 0) return NaN; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; f(m) < 0 ? lo = m : hi = m; } return lo * 1200; }
  // amortise a loan: P, monthly rate r, months n, EMI e, optional extra payment fn(month) -> {months, interest, yearly[{p,i,bal}], cross}
  function amort(P, r, n, e, extra) { let bal = P, ti = 0, m = 0, cross = null; const yr = [];
    while (bal > 0.5 && m < n + 600) { const it = bal * r, pr = Math.min(e - it + (extra ? extra(m + 1) : 0), bal); if (pr <= 0) break; if (cross == null && e - it > it) cross = m + 1; bal -= pr; ti += it; const y = Math.floor(m / 12); (yr[y] = yr[y] || { p: 0, i: 0, bal: 0 }); yr[y].p += pr; yr[y].i += it; yr[y].bal = Math.max(bal, 0); m++; }
    return { months: m, interest: ti, yearly: yr, cross }; }
  const emiOf = (P, r, n) => r ? P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1) : P / n;
  const yrsTxt = m => { const y = Math.floor(m / 12), mo = m % 12; return (y ? y + (y === 1 ? ' year' : ' years') : '') + (y && mo ? ' ' : '') + (mo ? mo + (mo === 1 ? ' month' : ' months') : ''); };
  // FY 2026-27 tax for resident individuals below 60 (same rules as the income-tax calculator)
  const slabT = (x, sl) => { let t = 0, prev = 0; for (const [lim, r] of sl) { if (x > prev) t += (Math.min(x, lim) - prev) * r; prev = lim; } return t; };
  const surT = (t, x, newR) => t * (x > 5e7 ? (newR ? .25 : .37) : x > 2e7 ? .25 : x > 1e7 ? .15 : x > 5e6 ? .10 : 0);
  const taxNew = ti => { ti = Math.max(ti, 0); let t = slabT(ti, [[4e5, 0], [8e5, .05], [12e5, .10], [16e5, .15], [20e5, .20], [24e5, .25], [Infinity, .30]]); t = ti <= 12e5 ? 0 : Math.min(t, ti - 12e5); return (t + surT(t, ti, 1)) * 1.04; };
  const taxOld = ti => { ti = Math.max(ti, 0); let t = slabT(ti, [[2.5e5, 0], [5e5, .05], [1e6, .20], [Infinity, .30]]); if (ti <= 5e5) t = 0; return (t + surT(t, ti, 0)) * 1.04; };
  const LOANS = {
    home: ['Home loan', { p: [3000000, 100000, 50000000, 50000], rate: 8.5, yrs: [20, 1, 30, 1], fee: 0.5 }],
    car: ['Car loan', { p: [800000, 50000, 10000000, 10000], rate: 9, yrs: [5, 1, 7, 1], fee: 0.5 }],
    bike: ['Two-wheeler loan', { p: [100000, 10000, 1000000, 5000], rate: 11, yrs: [3, 1, 5, 1], fee: 1 }],
    personal: ['Personal loan', { p: [500000, 10000, 4000000, 10000], rate: 11.5, yrs: [4, 1, 7, 1], fee: 2 }],
    edu: ['Education loan', { p: [1000000, 50000, 15000000, 50000], rate: 9.5, yrs: [10, 1, 15, 1], fee: 0 }],
    gold: ['Gold loan', { p: [200000, 10000, 5000000, 5000], rate: 9.5, yrs: [1, 0.25, 3, 0.25], fee: 0.5 }],
    lap: ['Loan against property', { p: [2500000, 100000, 50000000, 50000], rate: 9.75, yrs: [15, 1, 20, 1], fee: 1 }],
    biz: ['Business loan', { p: [1000000, 50000, 20000000, 50000], rate: 14, yrs: [5, 1, 10, 1], fee: 2 }],
  };
  // f: fields [id,label,default,opts]; opts: {suf, min, max, step, r:[min,max,step], sel:[[v,label]], type, hint, show:v=>bool}
  const C = {
    'gst-calculator': {
      f: [['amt', 'Amount', 10000, { suf: '₹' }], ['rate', 'GST rate', 18, { sel: [[5, '5% (essentials)'], [18, '18% (standard)'], [40, '40% (luxury / sin goods)'], [3, '3% (gold, silver)'], [0.25, '0.25% (rough diamonds)'], [12, '12% (old slab)'], [28, '28% (old slab)']] }],
        ['mode', 'Calculation', 'add', { sel: [['add', 'Add GST (price excludes GST)'], ['rem', 'Remove GST (price includes GST)']] }]],
      c(v) { const r = v.rate / 100; let net, gst; if (v.mode === 'add') { net = v.amt; gst = net * r; } else { net = v.amt / (1 + r); gst = v.amt - net; }
        return { main: ['Total incl. GST', '₹' + fmt(net + gst)], rows: [['Price before GST', '₹' + fmt(net)], ['GST @ ' + v.rate + '%', '₹' + fmt(gst)], ['CGST (' + v.rate / 2 + '%)', '₹' + fmt(gst / 2)], ['SGST (' + v.rate / 2 + '%)', '₹' + fmt(gst / 2)], ['IGST (inter-state)', '₹' + fmt(gst)]], bar: [['Net price', net, 'var(--pri)'], ['GST', gst, '#f59e0b']] }; } },
    'emi-calculator': {
      f: [['type', 'Loan type', 'home', { sel: Object.entries(LOANS).map(([k, v]) => [k, v[0]]), preset: k => LOANS[k][1], hint: 'Loads typical Indian bank rates and limits. Change any value to match your loan offer.' }],
        ['p', 'Loan amount', 3000000, { suf: '₹', r: [100000, 50000000, 50000] }], ['rate', 'Interest rate (p.a.)', 8.5, { suf: '%', r: [1, 30, 0.05] }], ['yrs', 'Tenure', 20, { suf: 'years', r: [1, 30, 1] }],
        ['mor', 'Course + moratorium period', 4, { suf: 'years', r: [0, 7, 0.5], show: v => v.type === 'edu', hint: 'Course length plus 6–12 months. Interest builds up during this time.' }],
        ['morpay', 'Interest during study', 'n', { sel: [['n', 'Not paid – added to the loan'], ['y', 'Paid monthly while studying']], show: v => v.type === 'edu' }],
        ['rep', 'Repayment type', 'emi', { sel: [['emi', 'Monthly EMI'], ['int', 'Bullet – interest monthly, principal at end'], ['end', 'Bullet – principal + interest at end']], show: v => v.type === 'gold' }],
        ['fee', 'Processing fee', 0.5, { suf: '%', step: 0.05, hint: 'One-time lender fee; 18% GST is added on it' }],
        ['lump', 'Part-prepayment (one-time)', 0, { suf: '₹', hint: 'Optional lump sum paid towards principal', show: v => !(v.type === 'gold' && v.rep !== 'emi') }],
        ['lumpy', 'Pay it in year', 3, { suf: 'year', min: 1, step: 1, show: v => v.lump > 0 && !(v.type === 'gold' && v.rep !== 'emi') }],
        ['xtra', 'Extra every month', 0, { suf: '₹', hint: 'Optional amount paid on top of the EMI each month', show: v => !(v.type === 'gold' && v.rep !== 'emi') }]],
      c(v) {
        const r = v.rate / 1200, n = Math.max(1, Math.round(v.yrs * 12)), fee = v.p * v.fee / 100 * 1.18, ins = [], charts = [];
        let P = v.p, morInt = 0;
        if (v.type === 'edu' && v.mor > 0) { morInt = v.p * v.rate / 100 * v.mor; if (v.morpay === 'n') P = v.p + morInt; }
        // Gold-loan bullet options (simple interest, as most lenders charge)
        if (v.type === 'gold' && v.rep !== 'emi') {
          const tot = v.p * v.rate / 100 * (n / 12), mi = tot / n, eA = amort(v.p, r, n, emiOf(v.p, r, n));
          const cf = v.rep === 'int' ? [v.p - fee, ...Array(n - 1).fill(-mi), -(mi + v.p)] : [v.p - fee, ...Array(n - 1).fill(0), -(v.p + tot)];
          ins.push(v.rep === 'int' ? 'You pay only ' + rs(mi) + ' interest each month and repay the full ' + rs(v.p) + ' after ' + yrsTxt(n) + '.' : 'There is nothing to pay monthly: you repay ' + rs(v.p + tot) + ' in one go after ' + yrsTxt(n) + '. Check whether your lender charges penal interest for late payment.',
            'On monthly EMIs the same loan would cost ' + rs(eA.interest) + ' interest – ' + rs(Math.abs(tot - eA.interest)) + (tot >= eA.interest ? ' less than this bullet option' : ' more than this bullet option') + ', because EMIs repay principal as you go.',
            'Gold loans are usually limited to 75% of your gold\'s value (LTV). If gold prices fall, the lender may ask for a top-up.');
          const xs = Array.from({ length: n + 1 }, (_, k) => k), owed = xs.map(k => v.rep === 'int' ? (k < n ? v.p : 0) : (k < n ? v.p + tot * k / n : 0)), paid = xs.map(k => v.rep === 'int' ? mi * k + (k === n ? v.p : 0) : (k === n ? v.p + tot : 0));
          charts.push({ title: 'What you owe vs what you have paid', x: xs.map(k => 'M' + k), xl: 'Month ', s: [{ n: 'Amount owed', c: '#ef4444', d: owed, area: 1 }, { n: 'Total paid so far', c: 'var(--pri)', d: paid }] });
          return { main: [v.rep === 'int' ? 'Monthly interest' : 'Pay at the end', rs(v.rep === 'int' ? mi : v.p + tot)], rows: [['Loan amount', rs(v.p)], ['Total interest', rs(tot)], ['Processing fee (incl. GST)', rs(fee)], ['Total cost of the loan', rs(tot + fee)], ['Effective rate incl. fee (APR)', isFinite(irr(cf)) ? fmt(irr(cf), 2) + '%' : '—']],
            bar: [['Principal', v.p, 'var(--pri)'], ['Interest', tot, '#f59e0b']], ins, charts };
        }
        const emi = emiOf(P, r, n), A = amort(P, r, n, emi), tot = emi * n;
        const cf = [v.p - fee, ...(v.type === 'edu' && v.morpay === 'y' ? Array(Math.round(v.mor * 12)).fill(-v.p * r) : Array(Math.round(v.type === 'edu' ? v.mor * 12 : 0)).fill(0)), ...Array(n).fill(-emi)], apr = irr(cf);
        const yrs = A.yearly, x = yrs.map((_, i) => 'Y' + (i + 1));
        // insights
        const y1 = yrs[0]; ins.push('In year 1, ' + rs(y1.i) + ' of the ' + rs(y1.i + y1.p) + ' you pay (' + fmt(y1.i / (y1.i + y1.p) * 100, 0) + '%) goes to interest.');
        if (A.cross && A.cross > 1) ins.push('From EMI no. ' + A.cross + ' (' + yrsTxt(A.cross) + ' in), more of each EMI repays principal than interest – the lines cross in the first chart.'); else ins.push('From the very first EMI, more goes to principal than to interest.');
        const half = yrs[Math.max(0, Math.ceil(yrs.length / 2) - 1)]; if (yrs.length > 1) ins.push('Halfway through the tenure you will still owe ' + rs(half.bal) + ' (' + fmt(half.bal / P * 100, 0) + '% of the loan).');
        let PP = null;
        if (v.lump > 0 || v.xtra > 0) { const lm = Math.max(1, Math.round(v.lumpy)) * 12 - 11; PP = amort(P, r, n, emi, m => (m === lm ? v.lump : 0) + (v.xtra || 0));
          ins.unshift('With your prepayments the loan closes in ' + yrsTxt(PP.months) + ' instead of ' + yrsTxt(n) + ', saving ' + rs(A.interest - PP.interest) + ' in interest (your EMI stays the same).'); }
        if (n >= 24 && !PP) { const X1 = amort(P, r, n, emi, m => m % 12 === 0 ? emi : 0); ins.push('Paying one extra EMI every year would close the loan in ' + yrsTxt(X1.months) + ' instead of ' + yrsTxt(n) + ' and save ' + rs(A.interest - X1.interest) + ' interest.'); }
        if (['home', 'lap'].includes(v.type)) { const up = emiOf(P, (v.rate + .5) / 1200, n); ins.push('On a floating rate, a 0.5% rise would increase the EMI by ' + rs(up - emi) + ' a month (some banks extend the tenure instead).'); }
        if (v.type === 'home') ins.push('Tax (old regime, self-occupied home): interest up to ₹2,00,000 a year is deductible under Sec 24(b) and principal up to ₹1,50,000 under Sec 80C. Your year-1 interest is ' + rs(y1.i) + ', principal ' + rs(y1.p) + '.');
        if (v.type === 'edu') { if (morInt) ins.push(v.morpay === 'n' ? rs(morInt) + ' simple interest builds up during the ' + v.mor + '-year study period and is added to the loan, so EMIs start on ' + rs(P) + '.' : 'While studying you pay ' + rs(v.p * r) + ' a month as interest (' + rs(morInt) + ' in total); EMIs then start on the original ' + rs(v.p) + '.'); ins.push('Interest on an education loan is fully deductible under Sec 80E for up to 8 years (old regime).'); }
        if (v.type === 'car' || v.type === 'bike') { if (n > 36) { const s3 = amort(P, r, 36, emiOf(P, r, 36)); ins.push('Vehicles lose value quickly. A 3-year tenure would raise the EMI to ' + rs(emiOf(P, r, 36)) + ' but save ' + rs(A.interest - s3.interest) + ' interest.'); } else ins.push('A short tenure is a good choice for a vehicle, because vehicles lose value quickly.'); }
        if (['personal', 'biz'].includes(v.type)) ins.push('Unsecured loans often charge 2–5% for prepayment or foreclosure; check this before choosing a long tenure.');
        charts.push({ title: 'Interest vs principal paid each year', x, xl: 'Year ', s: [{ n: 'Interest', c: '#f59e0b', d: yrs.map(y => y.i) }, { n: 'Principal', c: 'var(--pri)', d: yrs.map(y => y.p) }], mark: A.cross ? Math.floor((A.cross - 1) / 12) : null },
          { title: 'Loan balance remaining', x: ['Start', ...x], xl: '', s: [{ n: 'Balance', c: '#ef4444', d: [P, ...yrs.map(y => y.bal)], area: 1 }, ...(PP ? [{ n: 'With prepayments', c: '#10b981', d: [P, ...yrs.map((_, i) => PP.yearly[i] ? PP.yearly[i].bal : 0)] }] : []), { n: 'Total interest paid', c: '#f59e0b', d: [0, ...yrs.map((_, i) => yrs.slice(0, i + 1).reduce((a, b) => a + b.i, 0))], dash: 1 }] });
        const rows = [['Loan amount', rs(v.p)]];
        if (v.type === 'edu' && morInt) rows.push([v.morpay === 'n' ? 'Interest added during study' : 'Interest paid during study', rs(morInt)]);
        if (PP) rows.push(['Interest with prepayments', rs(PP.interest)], ['Interest saved', rs(A.interest - PP.interest)], ['New tenure', yrsTxt(PP.months)]);
        rows.push(['Total interest (EMIs)', rs(tot - P)], ['Processing fee (incl. GST)', rs(fee)], ['Total payable', rs(tot + fee + (v.type === 'edu' && v.morpay === 'y' ? morInt : 0))], ['Effective rate incl. fee (APR)', isFinite(apr) ? fmt(apr, 2) + '%' : '—']);
        return { main: ['Monthly EMI', rs(emi)], rows, bar: [['Principal', v.p, 'var(--pri)'], ['Interest', tot - v.p + (v.type === 'edu' && v.morpay === 'y' ? morInt : 0), '#f59e0b']], ins, charts,
          table: { title: 'Year-by-year repayment schedule', head: ['Year', 'Principal paid', 'Interest paid', 'Balance'], rows: yrs.map((y, i) => [i + 1, rs(y.p), rs(y.i), rs(y.bal)]) }, note: 'Rates shown are typical; your bank\'s offer depends on your credit score and income.' }; } },
    'salary-calculator': {
      f: [['ctc', 'Annual CTC', 1200000, { suf: '₹', r: [200000, 10000000, 10000] }],
        ['bp', 'Basic salary', 50, { suf: '% of CTC', r: [20, 70, 1], hint: 'Labour codes (from 21 Nov 2025): basic + DA should be at least 50% of pay' }],
        ['hra', 'HRA', 50, { sel: [[50, '50% of basic (metro city)'], [40, '40% of basic (other cities)'], [0, 'No HRA']] }],
        ['pf', 'Provident Fund (PF)', 'cap', { sel: [['cap', '12% of basic, capped at ₹25,000 wage (max ₹3,000/month)'], ['full', '12% of full basic'], ['none', 'No PF']] }],
        ['gr', 'Gratuity', 'in', { sel: [['in', 'Included in CTC (4.81% of basic)'], ['out', 'Not part of CTC']] }],
        ['vp', 'Variable pay / bonus', 0, { suf: '% of CTC', step: 1, hint: 'Paid separately, so not part of the monthly salary' }],
        ['pt', 'Professional tax', 200, { suf: '₹/month', hint: 'Set by your state (₹0 in states without it). The law caps it at ₹2,500 a year.' }],
        ['reg', 'Tax regime', 'new', { sel: [['new', 'New regime (default)'], ['old', 'Old regime']] }],
        ['ded', 'Old-regime deductions', 150000, { suf: '₹', hint: '80C (including your PF), 80D, HRA exemption, home-loan interest…', show: v => v.reg === 'old' }]],
      c(v) {
        const basic = v.ctc * v.bp / 100, pfW = v.pf === 'cap' ? Math.min(basic / 12, 25000) : v.pf === 'full' ? basic / 12 : 0, pfM = .12 * pfW, erPF = pfM * 12;
        const grat = v.gr === 'in' ? .0481 * basic : 0, varA = v.ctc * v.vp / 100, gross = v.ctc - erPF - grat - varA, hra = basic * v.hra / 100, special = gross - basic - hra, ptA = Math.min(v.pt * 12, 2500);
        const inc = gross + varA, tNew = taxNew(inc - 75000), tOld = taxOld(inc - 50000 - v.ded - ptA), tax = v.reg === 'old' ? tOld : tNew;
        const inHand = (gross - pfM * 12 - ptA - tax) / 12, ins = [];
        ins.push('You take home ' + fmt(inHand * 12 / v.ctc * 100, 1) + '% of your CTC every month' + (varA ? ', plus variable pay of ' + rs(varA) + ' a year (taxed when paid).' : '.'));
        if (pfM) ins.push('PF builds ' + rs(pfM * 24) + ' a year for your retirement (your ' + rs(pfM * 12) + ' plus the employer’s ' + rs(erPF) + '), earning tax-free interest.');
        if (v.bp < 50) ins.push('⚠ Under the labour codes, basic + DA should be at least 50% of your pay. If your employer restructures to 50%, PF and gratuity will rise and in-hand pay may fall slightly.');
        if (special < 0) ins.push('⚠ Basic and HRA are larger than the fixed salary left after PF, gratuity and variable pay. Check the percentages in your offer letter.');
        const other = v.reg === 'old' ? tNew : tOld; if (Math.abs(other - tax) > 1) ins.push((other < tax ? 'Switching to the ' + (v.reg === 'old' ? 'new' : 'old') + ' regime would save ' : 'The ' + (v.reg === 'old' ? 'old' : 'new') + ' regime saves you ') + rs(Math.abs(other - tax)) + ' a year compared with the other regime' + (v.reg === 'new' ? ' (old regime with ' + rs(v.ded) + ' deductions).' : '.'));
        return { main: ['Monthly in-hand salary', rs(inHand)], rows: [['Monthly gross salary', rs(gross / 12)], ['Basic', rs(basic / 12)], ['HRA', rs(hra / 12)], ['Special allowance', rs(Math.max(special, 0) / 12)], ['Your PF (12%)', '− ' + rs(pfM)], ['Professional tax', '− ' + rs(ptA / 12)], ['Income tax (TDS)', '− ' + rs(tax / 12)], ['Employer PF (in CTC, yearly)', rs(erPF)], ['Gratuity (in CTC, yearly)', rs(grat)], ['Variable pay (yearly)', rs(varA)], ['Yearly income tax', rs(tax)], ['Yearly take-home (excluding variable)', rs(inHand * 12)]],
          bar: [['In-hand', inHand * 12, '#10b981'], ['Income tax', tax, '#ef4444'], ['PF (both)', pfM * 12 + erPF, 'var(--pri)'], ['Gratuity, PT & variable', grat + ptA + varA, '#f59e0b']], ins,
          note: 'Estimate for FY 2026-27 (resident below 60). Tax is spread evenly over 12 months and includes tax on variable pay. Employers may also deduct insurance, meal cards or NPS, which are not included.' }; } },
    'sip-calculator': {
      f: [['amt', 'Monthly SIP', 5000, { suf: '₹', r: [500, 200000, 500] }], ['rate', 'Expected return (p.a.)', 12, { suf: '%', r: [1, 30, 0.5] }], ['yrs', 'Time period', 10, { suf: 'years', r: [1, 40, 1] }], ['step', 'Annual step-up', 0, { suf: '%', r: [0, 50, 1], hint: 'Increase your SIP by this % every year' }]],
      c(v) { const i = v.rate / 1200; let bal = 0, inv = 0, s = v.amt; const rows = [];
        for (let y = 1; y <= v.yrs; y++) { for (let m = 0; m < 12; m++) { bal = (bal + s) * (1 + i); inv += s; } rows.push([y, rs(s), rs(inv), rs(bal)]); s *= 1 + v.step / 100; }
        const sim = (yrs, step) => { let b = 0, iv = 0, a = v.amt; const Y = []; for (let y = 1; y <= yrs; y++) { for (let m = 0; m < 12; m++) { b = (b + a) * (1 + i); iv += a; } Y.push([iv, b]); a *= 1 + step / 100; } return Y; };
        const Y = sim(v.yrs, v.step), ins = [], over = Y.findIndex(([iv, b]) => b - iv > iv);
        if (over >= 0) ins.push('From year ' + (over + 1) + ', your returns are bigger than everything you have invested – compounding takes over.'); else ins.push('Your returns stay below the amount invested over this period. A longer time period gives compounding more room to work.');
        if (v.yrs > 5) { const late = sim(v.yrs - 5, v.step); ins.push('Starting 5 years later would give ' + rs(late[late.length - 1][1]) + ' – ' + rs(bal - late[late.length - 1][1]) + ' less.'); }
        if (v.step > 0) { const flat = sim(v.yrs, 0); ins.push('Your ' + v.step + '% yearly step-up adds ' + rs(bal - flat[flat.length - 1][1]) + ' compared with a flat SIP.'); } else { const st = sim(v.yrs, 10); ins.push('Raising the SIP by 10% each year would grow it to ' + rs(st[st.length - 1][1]) + '.'); }
        const charts = [{ title: 'Invested vs estimated value', x: Y.map((_, k) => 'Y' + (k + 1)), xl: 'Year ', s: [{ n: 'Estimated value', c: '#10b981', d: Y.map(y => y[1]), area: 1 }, { n: 'Invested', c: 'var(--pri)', d: Y.map(y => y[0]) }], mark: over >= 0 ? over : null }];
        return { main: ['Estimated value', rs(bal)], rows: [['Total invested', rs(inv)], ['Estimated returns', rs(bal - inv)], ['Wealth gain', pct(inv ? (bal - inv) / inv * 100 : 0)]], bar: [['Invested', inv, 'var(--pri)'], ['Returns', bal - inv, '#10b981']], ins, charts, table: { title: 'Growth by year', head: ['Year', 'Monthly SIP', 'Invested', 'Value'], rows }, note: 'Estimate at a constant return. Mutual fund investments are subject to market risks.' }; } },
    'fd-calculator': {
      f: [['p', 'Deposit amount', 100000, { suf: '₹' }], ['rate', 'Interest rate (p.a.)', 7, { suf: '%', step: 0.05 }], ['yrs', 'Tenure', 5, { suf: 'years', step: 0.25 }], ['n', 'Compounding', 4, { sel: [[4, 'Quarterly (most banks)'], [12, 'Monthly'], [2, 'Half-yearly'], [1, 'Yearly']] }]],
      c(v) { const g = t => v.p * Math.pow(1 + v.rate / 100 / v.n, v.n * t), a = g(v.yrs), ys = Math.max(1, Math.ceil(v.yrs)), xs = Array.from({ length: ys + 1 }, (_, k) => Math.min(k, v.yrs));
        const yi = Array.from({ length: ys }, (_, k) => g(Math.min(k + 1, v.yrs)) - g(k)), ins = [];
        if (v.rate > 0) ins.push('At ' + v.rate + '% your money doubles in about ' + fmt(Math.log(2) / (v.n * Math.log(1 + v.rate / 100 / v.n)), 1) + ' years.');
        const maxI = Math.max(...yi); ins.push(maxI > 50000 ? 'Interest crosses ₹50,000 in a year (₹1,00,000 for senior citizens), so the bank will deduct TDS. Submit Form 15G/15H if your total income is below the taxable limit.' : 'Yearly interest stays under ₹50,000, the TDS limit for most depositors.');
        ins.push('FD interest is taxed at your income-tax slab rate. In the 30% slab (plus 4% cess), your post-tax return is about ' + fmt(v.rate * (1 - .312), 2) + '%.');
        return { main: ['Maturity value', rs(a)], rows: [['Amount deposited', rs(v.p)], ['Interest earned', rs(a - v.p)], ['Effective annual yield', pct((Math.pow(1 + v.rate / 100 / v.n, v.n) - 1) * 100)]], bar: [['Deposit', v.p, 'var(--pri)'], ['Interest', a - v.p, '#10b981']], ins,
          charts: [{ title: 'How your deposit grows', x: xs.map(t => t ? 'Y' + fmt(t, 2) : 'Start'), xl: '', s: [{ n: 'Value', c: '#10b981', d: xs.map(g), area: 1 }, { n: 'Deposit', c: 'var(--pri)', d: xs.map(() => v.p), dash: 1 }] }] }; } },
    'ppf-calculator': {
      f: [['dep', 'Yearly deposit', 150000, { suf: '₹', min: 500, max: 150000, hint: 'Min ₹500, max ₹1,50,000 per year' }], ['rate', 'PPF interest rate', 7.1, { suf: '%', step: 0.05, hint: 'Rate is revised quarterly; check the current rate' }], ['yrs', 'Years', 15, { suf: 'years', min: 15, max: 50, step: 5 }]],
      c(v) { const d = Math.min(Math.max(v.dep, 0), 150000); let b = 0; const rows = []; for (let y = 1; y <= v.yrs; y++) { b = (b + d) * (1 + v.rate / 100); rows.push([y, rs(d * y), rs(b)]); }
        let bb = 0; const bal = [], dep = [], yi = []; for (let y = 1; y <= v.yrs; y++) { const prev = bb; bb = (bb + d) * (1 + v.rate / 100); bal.push(bb); dep.push(d * y); yi.push(bb - prev - d); }
        const cross = yi.findIndex(x => x > d), ins = [];
        if (cross >= 0) ins.push('From year ' + (cross + 1) + ', the interest you earn each year is more than your yearly deposit.');
        ins.push('Interest makes up ' + fmt((b - d * v.yrs) / b * 100, 0) + '% of the final amount, and all of it is tax-free (EEE).');
        if (v.yrs === 15) { let e = b; for (let y = 0; y < 5; y++) e = (e + d) * (1 + v.rate / 100); ins.push('Extending by one 5-year block with deposits would take it to ' + rs(e) + '.'); }
        return { main: ['Maturity value (tax-free)', rs(b)], rows: [['Total deposited', rs(d * v.yrs)], ['Total interest', rs(b - d * v.yrs)]], bar: [['Deposits', d * v.yrs, 'var(--pri)'], ['Interest', b - d * v.yrs, '#10b981']], ins,
          charts: [{ title: 'PPF balance vs your deposits', x: bal.map((_, k) => 'Y' + (k + 1)), xl: 'Year ', s: [{ n: 'Balance', c: '#10b981', d: bal, area: 1 }, { n: 'Deposited', c: 'var(--pri)', d: dep }, { n: 'Interest that year', c: '#f59e0b', d: yi, dash: 1 }], mark: cross >= 0 ? cross : null }],
          table: { title: 'Balance by year', head: ['Year', 'Deposited', 'Balance'], rows }, note: 'Assumes deposits made by 5 April each year so they earn interest for the full year.' }; } },
    'income-tax-calculator': {
      f: [['inc', 'Annual income (gross)', 1500000, { suf: '₹' }], ['sal', 'Salaried / pensioner?', 'y', { sel: [['y', 'Yes – apply standard deduction'], ['n', 'No']] }], ['age', 'Age', 'a', { sel: [['a', 'Below 60'], ['s', '60 to 79'], ['ss', '80 and above']] }], ['ded', 'Deductions (old regime only)', 0, { suf: '₹', hint: '80C, 80D, HRA, home loan interest, etc.' }]],
      c(v) {
        const slab = (x, s) => { let t = 0, prev = 0; for (const [lim, r] of s) { if (x > prev) t += (Math.min(x, lim) - prev) * r; prev = lim; } return t; };
        const sur = (t, x, cap) => { const r = x > 5e7 ? (cap ? .25 : .37) : x > 2e7 ? .25 : x > 1e7 ? .15 : x > 5e6 ? .10 : 0; return t * r; };
        const newT = inc => { const ti = Math.max(inc - (v.sal === 'y' ? 75000 : 0), 0); let t = slab(ti, [[4e5, 0], [8e5, .05], [12e5, .10], [16e5, .15], [20e5, .20], [24e5, .25], [Infinity, .30]]);
          if (ti <= 12e5) t = 0; else t = Math.min(t, ti - 12e5); const s = sur(t, ti, 1); return { ti, t, s, tot: (t + s) * 1.04 }; };
        const oldT = (inc, ded) => { const ti = Math.max(inc - (v.sal === 'y' ? 50000 : 0) - ded, 0); const ex = v.age === 'ss' ? 5e5 : v.age === 's' ? 3e5 : 2.5e5;
          let t = slab(ti, [[ex, 0], [5e5, .05], [1e6, .20], [Infinity, .30]]); if (ti <= 5e5) t = 0; const s = sur(t, ti, 0); return { ti, t, s, tot: (t + s) * 1.04 }; };
        const nTax = newT(v.inc), oTax = oldT(v.inc, v.ded);
        const best = nTax.tot <= oTax.tot ? 'New regime' : 'Old regime', save = Math.abs(nTax.tot - oTax.tot), ins = [];
        // deductions at which old regime starts to win
        if (nTax.tot <= oTax.tot) { if (oldT(v.inc, v.inc).tot >= nTax.tot) ins.push('The new regime is better for you at any level of deductions.'); else { let lo = v.ded, hi = v.inc; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; oldT(v.inc, m).tot > nTax.tot ? lo = m : hi = m; } ins.push('The old regime would win only if your deductions (80C, 80D, HRA, home-loan interest…) exceed ' + rs(Math.ceil(hi / 1000) * 1000) + '.'); } }
        else ins.push('With ' + rs(v.ded) + ' of deductions the old regime saves you ' + rs(save) + '. Remember to choose it when filing (and tell your employer for TDS).');
        ins.push('Your effective tax rate is ' + fmt(v.inc ? nTax.tot / v.inc * 100 : 0, 1) + '% (new regime). ' + (nTax.ti > 12e5 ? 'The top slab applying to you is ' + (nTax.ti > 24e5 ? 30 : nTax.ti > 20e5 ? 25 : nTax.ti > 16e5 ? 20 : 15) + '%.' : 'Income up to ₹12 lakh taxable (₹12.75 lakh for salaried) is tax-free with the 87A rebate.'));
        const top = Math.max(3e6, Math.ceil(v.inc * 1.5 / 5e5) * 5e5), pts = Array.from({ length: 31 }, (_, k) => top * k / 30);
        return { main: ['Tax payable (new regime)', rs(nTax.tot)], rows: [['Taxable income – new', rs(nTax.ti)], ['Tax + surcharge – new', rs(nTax.t + nTax.s)], ['Health & education cess (4%)', rs((nTax.t + nTax.s) * .04)], ['Taxable income – old', rs(oTax.ti)], ['Tax payable – old regime', rs(oTax.tot)], ['Better option', best + (save ? ' (saves ' + rs(save) + ')' : '')], ['Monthly tax (new)', rs(nTax.tot / 12)]], ins,
          charts: [{ title: 'Tax at different incomes (with your deductions)', x: pts.map(p => L(p).replace('₹', '')), xl: 'Income ₹', s: [{ n: 'New regime', c: 'var(--pri)', d: pts.map(p => newT(p).tot) }, { n: 'Old regime', c: '#f59e0b', d: pts.map(p => oldT(p, v.ded).tot), dash: 1 }], mark: Math.round(Math.min(v.inc, top) / top * 30) }],
          note: 'FY 2026-27 (AY 2027-28) slabs for resident individuals. New regime: 87A rebate up to ₹12 lakh taxable income with marginal relief. Old regime: rebate up to ₹5 lakh. Surcharge marginal relief and special-rate income (capital gains) are not included. This is an estimate, not tax advice.' }; } },
    'cgpa-to-percentage': {
      f: [['cg', 'Your CGPA', 8.2, { step: 0.01, min: 0, max: 10 }],
        ['sys', 'Board / university', 'cbse', { sel: [['cbse', 'CBSE (Class 10): 9.5 × CGPA'], ['vtu15', 'VTU 2015, 2017, 2018 schemes: (CGPA − 0.75) × 10'], ['vtu22', 'VTU 2022 scheme: CGPA × 10'], ['anna', 'Anna University: CGPA × 10'], ['cus', 'Custom formula from my grade sheet']] }],
        ['a', 'Multiply CGPA by', 10, { step: 0.01, show: v => v.sys === 'cus' }], ['b', 'Then add', 0, { step: 0.01, show: v => v.sys === 'cus', hint: 'Use a negative number to subtract, e.g. (CGPA − 0.5) × 10 = 10 × CGPA + (−5)' }]],
      c(v) {
        const F = { cbse: [9.5, 0, 'CBSE: overall indicative percentage = 9.5 × CGPA'], vtu15: [10, -7.5, 'VTU regulations (2015/2017/2018 schemes): Percentage = (CGPA − 0.75) × 10'], vtu22: [10, 0, 'VTU 2022 scheme regulations: Percentage = CGPA × 10'], anna: [10, 0, 'Anna University regulations: Percentage of marks = CGPA × 10'], cus: [v.a, v.b, 'Your formula: ' + v.a + ' × CGPA ' + (v.b < 0 ? '− ' + Math.abs(v.b) : '+ ' + v.b)] }[v.sys];
        if (v.cg < 0 || v.cg > 10) return { main: ['Percentage', '—'], note: 'Enter a CGPA between 0 and 10.' };
        const p = F[0] * v.cg + F[1], need = t => (t - F[1]) / F[0];
        return { main: ['Percentage', fmt(Math.max(p, 0), 2) + '%'], rows: [['Formula', F[2]], ...[60, 65, 75].map(t => ['CGPA needed for ' + t + '%', need(t) > 10 ? 'Not reachable' : fmt(Math.max(need(t), 0), 2)])],
          note: 'Formulas are taken from each board’s or university’s own published rules. If your grade sheet prints a different formula, use “Custom”.' }; } },
    'sukanya-samriddhi-calculator': {
      f: [['dep', 'Yearly deposit', 50000, { suf: '₹', min: 250, max: 150000, hint: '₹250 to ₹1,50,000 a year, paid for the first 15 years' }], ['age', 'Girl’s age when the account is opened', 2, { suf: 'years', min: 0, max: 10, step: 1 }],
        ['rate', 'Interest rate', 8.2, { suf: '% a year', step: 0.1, hint: '8.2% for Oct–Dec 2026. The government reviews it every quarter.' }], ['yr', 'Year of opening', 2026, { min: 2015, max: 2040, step: 1 }]],
      c(v) { const dep = Math.min(Math.max(v.dep, 0), 150000), r = v.rate / 100, ins = []; let bal = 0, at18 = 0; const sched = [];
        for (let y = 1; y <= 21; y++) { if (y <= 15) bal += dep; bal *= 1 + r; sched.push(bal); if (v.age + y === 17) at18 = bal; }
        const inv = dep * 15, intr = bal - inv, matYr = v.yr + 21, age21 = v.age + 21;
        const rows = [['Total deposited (15 years)', rs(inv)], ['Interest earned', rs(intr)], ['Matures in', matYr + ' (girl aged ' + age21 + ')'], ['Balance after 15 years', rs(sched[14])], ['Last deposit', String(v.yr + 14)]];
        if (v.dep > 150000) ins.push('The maximum deposit is ₹1,50,000 a year, so this uses ₹1,50,000.');
        if (v.age > 10) ins.push('The account can only be opened before the girl turns 10.');
        if (at18 > 0) ins.push('At 18, she can withdraw up to 50% of the balance for higher education – about ' + rs(at18 / 2) + ' on these numbers.');
        ins.push('Interest and maturity are tax-free, and deposits qualify for the ₹1.5 lakh Section 80C deduction under the old tax regime.');
        ins.push('Deposit before the 5th of April each year to earn interest for the whole year.');
        return { main: ['Maturity value (tax-free)', rs(bal)], rows, ins, bar: [['Deposits', inv, 'var(--pri)'], ['Interest', intr, '#10b981']], table: { title: 'Balance by year', head: ['Year', 'Age', 'Deposit', 'Balance'], rows: sched.map((b, k) => [String(v.yr + k), String(v.age + k + 1), k < 15 ? rs(dep) : '–', rs(b)]) }, note: 'Estimate at a fixed rate. The real rate changes each quarter, and interest is worked out on the lowest balance between the 5th and the end of each month.' }; } },
    'gratuity-calculator': {
      f: [['wage', 'Last monthly basic + DA', 50000, { suf: '₹', hint: 'Basic pay plus dearness allowance from your latest payslip' }], ['yrs', 'Years of service', 7, { suf: 'years', min: 0, step: 1 }], ['mos', 'Plus months', 8, { suf: 'months', min: 0, max: 11, step: 1 }],
        ['type', 'Employment type', 'perm', { sel: [['perm', 'Permanent employee'], ['ft', 'Fixed-term contract']] }], ['cov', 'Is your employer covered by the gratuity law?', 'yes', { sel: [['yes', 'Yes – 10+ employees (most firms)'], ['no', 'No – under 10 employees']] }],
        ['tot', 'Total monthly pay (optional)', 0, { suf: '₹', hint: 'Gross monthly pay. Under the labour codes, if allowances are more than half of it, the extra counts as wages for gratuity. Leave 0 to skip.' }]],
      c(v) { const CAP = 2000000, cov = v.cov === 'yes', mos = Math.min(Math.max(v.mos, 0), 11), yrs = Math.max(Math.floor(v.yrs), 0);
        const wage = Math.max(v.wage, v.tot > 0 ? v.tot / 2 : 0), n = cov ? yrs + (mos > 6 ? 1 : 0) : yrs, div = cov ? 26 : 30, need = v.type === 'ft' ? 1 : 5;
        const g = wage * 15 / div * n, pay = Math.min(g, CAP), ok = yrs + mos / 12 >= need, ins = [];
        const rows = [['Wages used', rs(wage) + (wage > v.wage ? ' (50% of total pay)' : '')], ['Years counted', n + (cov && mos > 6 ? ' (' + yrs + ' years ' + mos + ' months rounds up)' : '')], ['Formula', rs(wage) + ' × 15 ÷ ' + div + ' × ' + n], ['Tax-free part', rs(Math.min(pay, CAP))]];
        if (!ok) ins.push((v.type === 'ft' ? 'Fixed-term employees qualify after 1 year of continuous service.' : 'Permanent employees qualify after 5 years of continuous service.') + ' The 5-year rule does not apply on death or disablement.');
        if (wage > v.wage) ins.push('Your allowances are more than half of your pay, so ' + rs(wage - v.wage) + ' a month is added to wages for gratuity under the labour codes.');
        ins.push('Each extra year of service adds about ' + rs(wage * 15 / div) + ' to your gratuity at today’s wage.');
        if (g > CAP) ins.push('The legal maximum is ₹20 lakh. Your employer may pay more, but anything above ₹20 lakh is taxable.');
        else if (cov && mos <= 6 && yrs >= need - 1) ins.push('Staying ' + (7 - mos) + ' more month' + (7 - mos === 1 ? '' : 's') + ' would count as another full year (+' + rs(wage * 15 / 26) + ').');
        return { main: [ok ? 'Gratuity payable' : 'Gratuity (once eligible)', rs(pay)], rows, ins, note: 'Estimate under the Code on Social Security, 2020 (in force since 21 November 2025). Your employer’s payout may differ slightly.' }; } },
    'attendance-calculator': {
      f: [['held', 'Classes held so far', 60, { min: 0, step: 1 }], ['att', 'Classes attended', 42, { min: 0, step: 1 }], ['req', 'Required attendance', 75, { suf: '%', min: 1, max: 100, step: 1 }]],
      c(v) {
        const r = v.req / 100; if (v.held <= 0 || v.att > v.held) return { main: ['Attendance', '—'], note: 'Classes attended cannot be more than classes held.' };
        const cur = v.att / v.held * 100;
        if (cur >= v.req) { const miss = Math.floor(v.att / r - v.held + 1e-9); return { main: ['Your attendance', fmt(cur, 2) + '%'], rows: [['Status', '✓ Above ' + v.req + '%'], ['You can miss', miss + (miss === 1 ? ' class' : ' classes') + ' and stay at or above ' + v.req + '%']], bar: [['Attended', v.att, '#10b981'], ['Missed', v.held - v.att, '#ef4444']] }; }
        const need = r >= 1 ? Infinity : Math.ceil((r * v.held - v.att) / (1 - r) - 1e-9);
        return { main: ['Your attendance', fmt(cur, 2) + '%'], rows: [['Status', '⚠ Below ' + v.req + '%'], ['Attend next', isFinite(need) ? need + ' classes in a row to reach ' + v.req + '%' : 'Not possible (100% required)']], bar: [['Attended', v.att, '#10b981'], ['Missed', v.held - v.att, '#ef4444']] }; } },
    'percentage-calculator': {
      f: [['m', 'What do you want to find?', 'of', { sel: [['of', 'What is X% of Y?'], ['is', 'X is what % of Y? (marks %)'], ['ch', '% change from X to Y'], ['add', 'Y increased / decreased by X%']] }], ['x', 'X', 25, {}], ['y', 'Y', 400, {}]],
      c(v) { const { x, y } = v; if (v.m === 'of') return { main: [x + '% of ' + y, fmt(x / 100 * y, 4)] };
        if (v.m === 'is') return { main: [x + ' is', pct(x / y * 100)], rows: [['Fraction', x + ' / ' + y]] };
        if (v.m === 'ch') { const c = (y - x) / Math.abs(x) * 100; return { main: [c >= 0 ? 'Increase' : 'Decrease', pct(Math.abs(c))], rows: [['Difference', fmt(y - x, 4)]] }; }
        return { main: [y + ' + ' + x + '%', fmt(y * (1 + x / 100), 4)], rows: [[y + ' − ' + x + '%', fmt(y * (1 - x / 100), 4)]] }; } },
    'discount-calculator': {
      f: [['p', 'Original price (MRP)', 2999, { suf: '₹' }], ['d', 'Discount', 40, { suf: '%' }], ['d2', 'Extra discount', 0, { suf: '%', hint: 'e.g. bank offer or coupon applied after the first discount' }]],
      c(v) { const f = v.p * (1 - v.d / 100) * (1 - v.d2 / 100); return { main: ['You pay', '₹' + fmt(f)], rows: [['You save', '₹' + fmt(v.p - f)], ['Effective discount', pct(v.p ? (1 - f / v.p) * 100 : 0)]], bar: [['You pay', f, 'var(--pri)'], ['Savings', v.p - f, '#10b981']] }; } },
    'bmi-calculator': {
      f: [['h', 'Height', 170, { suf: 'cm' }], ['w', 'Weight', 68, { suf: 'kg' }]],
      c(v) { const m = v.h / 100, b = v.w / (m * m);
        const who = b < 18.5 ? 'Underweight' : b < 25 ? 'Normal' : b < 30 ? 'Overweight' : 'Obese';
        const asia = b < 18.5 ? 'Underweight' : b < 23 ? 'Normal' : b < 25 ? 'Overweight' : 'Obese';
        return { main: ['Your BMI', fmt(b, 1)], rows: [['WHO category', who], ['Asian-Indian category', asia], ['Healthy weight (Asian, 18.5–22.9)', fmt(18.5 * m * m, 1) + ' – ' + fmt(22.9 * m * m, 1) + ' kg'], ['Healthy weight (WHO, 18.5–24.9)', fmt(18.5 * m * m, 1) + ' – ' + fmt(24.9 * m * m, 1) + ' kg']], note: 'BMI is a screening tool, not a diagnosis. Please consult a doctor for health advice.' }; } },
    'age-calculator': {
      f: [['dob', 'Date of birth', '2000-01-01', { type: 'date' }], ['on', 'Age on', today(), { type: 'date' }]],
      c(v) { const a = new Date(v.dob + 'T00:00'), b = new Date(v.on + 'T00:00'); if (isNaN(a) || isNaN(b) || b < a) return { main: ['Age', '—'], note: 'Enter a valid date of birth before the "age on" date.' };
        let y = b.getFullYear() - a.getFullYear(), mo = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
        if (d < 0) { mo--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); } if (mo < 0) { y--; mo += 12; }
        const days = Math.round((b - a) / 864e5); let nb = new Date(b.getFullYear(), a.getMonth(), a.getDate()); if (nb < b) nb.setFullYear(nb.getFullYear() + 1);
        return { main: ['Exact age', y + ' years, ' + mo + ' months, ' + d + ' days'], rows: [['Total months', fmt(y * 12 + mo)], ['Total weeks', fmt(Math.floor(days / 7))], ['Total days', fmt(days)], ['Next birthday in', Math.round((nb - b) / 864e5) + ' days'], ['Born on a', a.toLocaleDateString('en-IN', { weekday: 'long' })]] }; } },
    'compound-interest-calculator': {
      f: [['p', 'Principal amount', 100000, { suf: '₹', r: [1000, 10000000, 1000] }], ['rate', 'Interest rate (p.a.)', 8, { suf: '%', r: [0.5, 30, 0.1] }], ['yrs', 'Time period', 10, { suf: 'years', r: [1, 40, 1] }],
        ['n', 'Compounding', 4, { sel: [[1, 'Yearly'], [2, 'Half-yearly'], [4, 'Quarterly'], [12, 'Monthly'], [365, 'Daily']] }], ['add', 'Monthly deposit (optional)', 0, { suf: '₹', min: 0, hint: 'Added at the end of every month' }]],
      c(v) {
        const r = v.rate / 100, n = v.n, mi = Math.pow(1 + r / n, n / 12) - 1, months = Math.round(v.yrs * 12);
        let bal = v.p, dep = v.p; const Y = [];
        for (let m = 1; m <= months; m++) { bal = bal * (1 + mi) + v.add; dep += v.add; if (m % 12 === 0 || m === months) Y.push([Math.ceil(m / 12), dep, bal]); }
        const si = v.p * r * v.yrs, ci = bal - dep, ins = [];
        if (r > 0) ins.push('At ' + v.rate + '% compounded ' + ({ 1: 'yearly', 2: 'half-yearly', 4: 'quarterly', 12: 'monthly', 365: 'daily' })[n] + ', money doubles in about ' + fmt(Math.log(2) / (n * Math.log(1 + r / n)), 1) + ' years.');
        if (!v.add) ins.push('Simple interest on the same amount would be ' + rs(si) + ', so compounding earns you ' + rs(ci - si) + ' more.');
        if (n !== 1 && !v.add) { const y1 = v.p * Math.pow(1 + r, v.yrs); ins.push('With yearly compounding you would get ' + rs(y1) + ' – ' + rs(bal - y1) + ' less than with your choice.'); }
        if (v.add) ins.push('Your monthly deposits add ' + rs(dep - v.p) + ' of your own money; interest adds ' + rs(ci) + '.');
        return { main: ['Maturity amount', rs(bal)], rows: [['Total deposited', rs(dep)], ['Compound interest earned', rs(ci)], ['Effective yearly rate', pct((Math.pow(1 + r / n, n) - 1) * 100)]], bar: [['Deposited', dep, 'var(--pri)'], ['Interest', ci, '#10b981']], ins,
          charts: [{ title: 'How your money grows', x: Y.map(y => 'Y' + y[0]), xl: 'Year ', s: [{ n: 'Value', c: '#10b981', d: Y.map(y => y[2]), area: 1 }, { n: 'Deposited', c: 'var(--pri)', d: Y.map(y => y[1]) }] }],
          table: { title: 'Year-by-year growth', head: ['Year', 'Deposited', 'Interest so far', 'Value'], rows: Y.map(y => [y[0], rs(y[1]), rs(y[2] - y[1]), rs(y[2])]) } }; } },
    'simple-interest-calculator': {
      f: [['p', 'Principal amount', 50000, { suf: '₹' }], ['rate', 'Rate of interest', 9, { suf: '% per year', step: 0.05 }], ['t', 'Time', 3, { step: 'any' }], ['u', 'Time in', 'y', { sel: [['y', 'Years'], ['m', 'Months'], ['d', 'Days']] }]],
      c(v) {
        const T = v.u === 'm' ? v.t / 12 : v.u === 'd' ? v.t / 365 : v.t, si = v.p * v.rate * T / 100, ci = v.p * (Math.pow(1 + v.rate / 100, T) - 1);
        const tTxt = v.u === 'y' ? fmt(v.t) : '(' + fmt(v.t) + ' ÷ ' + (v.u === 'm' ? 12 : 365) + ')';
        const ins = ['Formula: SI = P × R × T ÷ 100 = ' + fmt(v.p) + ' × ' + fmt(v.rate) + ' × ' + tTxt + ' ÷ 100 = ₹' + fmt(si) + '.'];
        if (T > 1) ins.push('With yearly compound interest the same amount would earn ' + rs(ci) + ' – ' + rs(ci - si) + ' more.');
        return { main: ['Simple interest', '₹' + fmt(si)], rows: [['Principal', '₹' + fmt(v.p)], ['Total amount (P + SI)', '₹' + fmt(v.p + si)], ['Interest per year', '₹' + fmt(v.p * v.rate / 100)], ['Interest per month', '₹' + fmt(v.p * v.rate / 1200)], ['Time in years', fmt(T, 4)]], bar: [['Principal', v.p, 'var(--pri)'], ['Interest', si, '#f59e0b']], ins }; } },
    'lumpsum-calculator': {
      f: [['amt', 'Investment amount', 100000, { suf: '₹', r: [1000, 10000000, 1000] }], ['rate', 'Expected return (p.a.)', 12, { suf: '%', r: [1, 30, 0.5] }], ['yrs', 'Time period', 10, { suf: 'years', r: [1, 40, 1] }]],
      c(v) {
        const r = v.rate / 100, fv = t => v.amt * Math.pow(1 + r, t), val = fv(v.yrs), Y = Array.from({ length: v.yrs }, (_, k) => [k + 1, fv(k + 1)]), ins = [];
        const i = r / 12, n = v.yrs * 12, sip = i ? val / (((Math.pow(1 + i, n) - 1) / i) * (1 + i)) : val / n;
        if (r > 0) ins.push('At ' + v.rate + '% a year your money doubles in about ' + fmt(Math.log(2) / Math.log(1 + r), 1) + ' years.');
        ins.push('To reach the same ' + rs(val) + ' with a monthly SIP you would invest about ' + rs(sip) + ' a month – ' + rs(sip * n) + ' in total.');
        if (v.yrs > 5) ins.push('Investing 5 years later would give ' + rs(fv(v.yrs - 5)) + ' – ' + rs(val - fv(v.yrs - 5)) + ' less.');
        return { main: ['Estimated value', rs(val)], rows: [['Amount invested', rs(v.amt)], ['Estimated returns', rs(val - v.amt)], ['Total gain', pct((val / v.amt - 1) * 100)]], bar: [['Invested', v.amt, 'var(--pri)'], ['Returns', val - v.amt, '#10b981']], ins,
          charts: [{ title: 'How your investment grows', x: Y.map(y => 'Y' + y[0]), xl: 'Year ', s: [{ n: 'Estimated value', c: '#10b981', d: Y.map(y => y[1]), area: 1 }, { n: 'Invested', c: 'var(--pri)', d: Y.map(() => v.amt), dash: 1 }] }],
          table: { title: 'Growth by year', head: ['Year', 'Value', 'Gain so far'], rows: Y.map(y => [y[0], rs(y[1]), rs(y[1] - v.amt)]) }, note: 'Estimate at a constant return. Mutual fund investments are subject to market risks.' }; } },
    'salary-hike-calculator': {
      f: [['m', 'I know the', 'pct', { sel: [['pct', 'Hike percentage'], ['rev', 'New salary (find the hike %)']] }], ['cur', 'Current CTC', 600000, { suf: '₹/year' }],
        ['h', 'Hike', 10, { suf: '%', r: [0, 100, 0.5], show: v => v.m === 'pct' }], ['nw', 'New CTC', 690000, { suf: '₹/year', show: v => v.m === 'rev' }]],
      c(v) {
        if (v.cur <= 0) return { main: ['Hike', '—'], note: 'Enter your current CTC.' };
        const nw = v.m === 'pct' ? v.cur * (1 + v.h / 100) : v.nw, inc = nw - v.cur, h = inc / v.cur * 100, ins = [];
        ins.push('Your CTC goes up by ' + rs(inc / 12) + ' a month before tax and deductions. In-hand pay changes by a little less, because PF and income tax rise too – check it with the salary calculator.');
        if (h >= 30) ins.push('A hike of 30% or more is typical of a job switch rather than an annual appraisal.');
        if (h < 0) ins.push('⚠ The new salary is lower than your current CTC.');
        return { main: [v.m === 'pct' ? 'New CTC' : 'Your hike', v.m === 'pct' ? rs(nw) : pct(h)], rows: [['Current CTC', rs(v.cur)], ['New CTC', rs(nw)], ['Hike', pct(h)], ['Increase per year', rs(inc)], ['Increase per month', rs(inc / 12)], ['New monthly CTC', rs(nw / 12)]], bar: inc > 0 ? [['Current CTC', v.cur, 'var(--pri)'], ['Increase', inc, '#10b981']] : null, ins }; } },
    'amount-in-words': {
      f: [['amt', 'Amount in figures', 125000.5, { suf: '₹', min: 0, step: 'any' }], ['sys', 'Number system', 'in', { sel: [['in', 'Indian – lakh, crore'], ['intl', 'International – million, billion']] }], ['sty', 'Style', 'chq', { sel: [['chq', 'Cheque – Rupees … Only'], ['plain', 'Plain words'], ['up', 'UPPER CASE (Rupees … Only)']] }]],
      c(v) {
        const W = AW.words(v.amt, v.sys), C = AW.words(v.amt, v.sys === 'in' ? 'intl' : 'in');
        if (!W) return { main: ['In words', '—'], note: 'Enter an amount from 0 up to ₹10,00,000 crore.' };
        const chq = s => 'Rupees ' + s + ' Only', out = v.sty === 'plain' ? W : v.sty === 'up' ? chq(W).toUpperCase() : chq(W);
        const fig = n => n.toLocaleString(v.sys === 'in' ? 'en-IN' : 'en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
        return { main: ['In words', out], rows: [['In figures', '₹' + fig(Math.round(v.amt * 100) / 100)], [v.sys === 'in' ? 'International words' : 'Indian words (lakh/crore)', C], ['Cheque wording', chq(W)]],
          ins: ['On a cheque, start the words close to the left edge, end with "Only" and draw a line through the empty space so nothing can be added.', 'The figures must match the words exactly. If they differ, banks usually return the cheque.'] }; } },
    'date-calculator': {
      f: [['m', 'What do you want to do?', 'diff', { sel: [['diff', 'Count days between two dates'], ['add', 'Add or subtract days']] }], ['d1', 'Start date', locDate(0), { type: 'date' }],
        ['d2', 'End date', locDate(30), { type: 'date', show: v => v.m === 'diff' }], ['inc', 'Count the end date?', 'n', { sel: [['n', 'No (1–10 Jan = 9 days)'], ['y', 'Yes (1–10 Jan = 10 days)']], show: v => v.m === 'diff' }],
        ['op', 'Add or subtract', 'add', { sel: [['add', 'Add days'], ['sub', 'Subtract days']], show: v => v.m === 'add' }], ['n', 'Number of days', 90, { min: 0, step: 1, show: v => v.m === 'add' }],
        ['wk', 'Working week', '5', { sel: [['5', 'Monday–Friday'], ['6', 'Monday–Saturday']] }]],
      c(v) {
        const P = s => { const [y, mo, d] = String(s).split('-').map(Number); return y ? new Date(Date.UTC(y, mo - 1, d)) : null; }, D = 864e5;
        const show = d => d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
        const work = (a, b) => { let c = 0; for (let t = a; t < b; t += D) { const w = new Date(t).getUTCDay(); if (w !== 0 && (v.wk === '6' || w !== 6)) c++; } return c; };
        const a = P(v.d1); if (!a) return { main: ['Result', '—'], note: 'Pick a start date.' };
        if (v.m === 'add') {
          const k = Math.max(0, Math.round(v.n)) * (v.op === 'sub' ? -1 : 1), b = new Date(a.getTime() + k * D), lo = Math.min(a, b), hi = Math.max(a, b);
          const doy = Math.round((b - Date.UTC(b.getUTCFullYear(), 0, 1)) / D) + 1;
          return { main: [fmt(Math.abs(k)) + ' days ' + (k < 0 ? 'before' : 'after') + ' ' + a.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }), show(b)], rows: [['Date', b.toISOString().slice(0, 10)], ['Day of the year', doy + ' of ' + (b.getUTCFullYear() % 4 === 0 && (b.getUTCFullYear() % 100 !== 0 || b.getUTCFullYear() % 400 === 0) ? 366 : 365)], ['Working days in between (' + (v.wk === '6' ? 'Mon–Sat' : 'Mon–Fri') + ')', fmt(work(lo + D, hi + D))], ['Weeks', fmt(Math.abs(k) / 7, 2)]] };
        }
        let b = P(v.d2); if (!b) return { main: ['Result', '—'], note: 'Pick an end date.' };
        const neg = b < a, s = neg ? b : a, e0 = neg ? a : b, e = new Date(e0.getTime() + (v.inc === 'y' ? D : 0)), days = Math.round((e - s) / D);
        let y = e0.getUTCFullYear() - s.getUTCFullYear(), mo = e0.getUTCMonth() - s.getUTCMonth(), d = e0.getUTCDate() - s.getUTCDate();
        if (d < 0) { mo--; d += new Date(Date.UTC(e0.getUTCFullYear(), e0.getUTCMonth(), 0)).getUTCDate(); } if (mo < 0) { y--; mo += 12; }
        const wd = work(s.getTime(), e.getTime()), ymd = [y && y + (y === 1 ? ' year' : ' years'), mo && mo + (mo === 1 ? ' month' : ' months'), d && d + (d === 1 ? ' day' : ' days')].filter(Boolean).join(', ') || '0 days';
        const ins = []; if (neg) ins.push('The end date is before the start date, so the dates were swapped.');
        ins.push('Public holidays are not removed from working days, because they differ by state and employer. Subtract them yourself.');
        return { main: ['Days between the dates', fmt(days) + (days === 1 ? ' day' : ' days')], rows: [['In weeks', Math.floor(days / 7) + (Math.floor(days / 7) === 1 ? ' week ' : ' weeks ') + (days % 7) + (days % 7 === 1 ? ' day' : ' days')], ['In years, months, days', ymd + (v.inc === 'y' ? ' (end date not included)' : '')], ['Working days (' + (v.wk === '6' ? 'Mon–Sat' : 'Mon–Fri') + ')', fmt(wd)], ['Weekend days', fmt(days - wd)], ['Hours', fmt(days * 24)], ['From', show(s)], ['To', show(e0)]], ins }; } },
    'hours-calculator': {
      f: [['s', 'Start time', '09:00', { type: 'time' }], ['e', 'End time', '18:00', { type: 'time' }], ['b', 'Break', 60, { suf: 'minutes', min: 0, step: 1 }], ['days', 'Days worked (same shift)', 1, { min: 1, step: 1 }], ['rate', 'Hourly rate (optional)', 0, { suf: '₹/hour', min: 0 }]],
      c(v) {
        const M = t => { const m = /^(\d{1,2}):(\d{2})/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; }, a = M(v.s), z = M(v.e);
        if (a == null || z == null) return { main: ['Hours worked', '—'], note: 'Enter a start and an end time.' };
        const night = z <= a, span = z - a + (night ? 1440 : 0), net = Math.max(0, span - v.b), hm = m => Math.floor(m / 60) + ' h ' + Math.round(m % 60) + ' min', days = Math.max(1, Math.round(v.days)), tot = net * days;
        const ins = []; if (night) ins.push('The end time is earlier than the start time, so the shift is counted as ending the next day.');
        if (v.b >= span) ins.push('⚠ The break is as long as the whole shift.');
        ins.push(hm(net) + ' is ' + fmt(net / 60, 2) + ' hours in decimal (minutes ÷ 60), the format timesheets and payroll use.');
        const rows = [['Shift length (before break)', hm(span)], ['Decimal hours per day', fmt(net / 60, 2)], ['Total minutes per day', fmt(net)]];
        if (days > 1) rows.push(['Total for ' + days + ' days', hm(tot) + ' (' + fmt(tot / 60, 2) + ' h)']);
        if (v.rate > 0) rows.push(['Pay' + (days > 1 ? ' for ' + days + ' days' : ''), '₹' + fmt(tot / 60 * v.rate)]);
        return { main: ['Hours worked' + (days > 1 ? ' per day' : ''), hm(net)], rows, ins }; } },
    'average-calculator': {
      f: [['x', 'Numbers (separate with commas, spaces or new lines)', '72, 85, 90, 64, 85', { type: 'text' }]],
      c(v) {
        const a = (String(v.x).match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
        if (!a.length) return { main: ['Average', '—'], note: 'Type at least one number.' };
        const n = a.length, sum = a.reduce((s, x) => s + x, 0), mean = sum / n, s = [...a].sort((p, q) => p - q), med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
        const cnt = {}; a.forEach(x => cnt[x] = (cnt[x] || 0) + 1); const top = Math.max(...Object.values(cnt)), modes = top > 1 ? Object.keys(cnt).filter(k => cnt[k] === top).map(Number).sort((p, q) => p - q) : [];
        const ss = a.reduce((t, x) => t + (x - mean) ** 2, 0), f = x => fmt(x, 4), ins = [];
        ins.push('Mean = sum ÷ count = ' + f(sum) + ' ÷ ' + n + ' = ' + f(mean) + '.');
        if (n > 2 && med !== 0 && Math.abs(mean - med) / Math.abs(med) > 0.15) ins.push('The mean and median differ a lot, so a few very high or low values are pulling the mean. The median (' + f(med) + ') is the better "typical" value here.');
        return { main: ['Average (mean)', f(mean)], rows: [['Count', n], ['Sum', f(sum)], ['Median', f(med)], ['Mode', modes.length ? modes.map(f).join(', ') + ' (' + top + ' times)' : 'None (no value repeats)'], ['Range', f(s[n - 1] - s[0]) + ' (' + f(s[0]) + ' to ' + f(s[n - 1]) + ')'], ['Standard deviation (population)', f(Math.sqrt(ss / n))], ['Standard deviation (sample)', n > 1 ? f(Math.sqrt(ss / (n - 1))) : '—'], ['Sorted', s.map(f).join(', ')]], ins }; } },
  };

  CW.calcDefs = C; CW.loans = LOANS;
  CW.tools.calc = function (box, slug) {
    const cfg = C[slug]; const vals = {}; const inputs = {}, ranges = {}, wraps = {};
    const form = el('div', { class: 'stack' }), out = el('div', { class: 'res', 'aria-live': 'polite' }), tbl = el('div', { class: 'calc-table' }), extra = el('div', { class: 'calc-extra' });
    // Shareable links: ?p=3000000&rate=8.5 … pre-fill the form; the address bar updates once the user edits
    let touched = false; const q = new URLSearchParams(location.search); const pre = window.CW_PRE || {};
    for (const k in pre) if (!q.has(k)) q.set(k, pre[k]);
    const shareUrl = () => { const u = new URL(location.href.split('?')[0].replace('/embed/', '/')); cfg.f.forEach(([id]) => u.searchParams.set(id, inputs[id].value)); return u.toString(); };
    cfg.f.forEach(([id, label, def, o]) => {
      if (q.has(id)) { const v = q.get(id); if (o.sel ? o.sel.some(([x]) => String(x) === v) : o.type === 'date' ? /^\d{4}-\d{2}-\d{2}$/.test(v) : o.type === 'time' ? /^\d{2}:\d{2}$/.test(v) : o.type === 'text' ? v.length < 2000 : v !== '' && isFinite(+v)) def = o.sel ? (isNaN(+v) ? v : +v) : v; }
      let inp;
      if (o.sel) { inp = el('select', { id: 'f_' + id }, o.sel.map(([v, l]) => el('option', { value: v, selected: v === def }, l))); }
      else inp = el('input', { id: 'f_' + id, type: o.type || 'number', value: def, min: o.min ?? (o.r && o.r[0]), max: o.max, step: o.step || (o.r && o.r[2]) || 'any', inputmode: o.type ? null : 'decimal' });
      inputs[id] = inp;
      const wrap = el('div', { class: 'fld' }, el('label', { for: 'f_' + id }, label), o.suf ? el('div', { class: 'inp-suf' }, inp, el('span', {}, o.suf)) : inp);
      if (o.r) { const rg = el('input', { type: 'range', min: o.r[0], max: o.r[1], step: o.r[2], value: def, 'aria-label': label }); rg.oninput = () => { touched = true; inp.value = rg.value; run(); }; inp.addEventListener('input', () => rg.value = inp.value); wrap.append(rg); ranges[id] = rg; }
      if (o.preset) inp.addEventListener('change', () => { const pr = o.preset(inp.value); for (const k in pr) { const x = pr[k], val = Array.isArray(x) ? x[0] : x; if (!inputs[k]) continue; inputs[k].value = val; if (Array.isArray(x) && ranges[k]) { ranges[k].min = x[1]; ranges[k].max = x[2]; ranges[k].step = x[3]; inputs[k].min = x[1]; inputs[k].step = x[3]; } if (ranges[k]) ranges[k].value = val; } run(); });
      wraps[id] = wrap;
      if (o.hint) wrap.append(el('div', { class: 'hint' }, o.hint));
      form.append(wrap); const mark = () => { touched = true; }; inp.addEventListener('input', mark); inp.addEventListener('change', mark); inp.addEventListener('input', run); inp.addEventListener('change', run);
    });
    function run() {
      cfg.f.forEach(([id, , def, o]) => { const raw = inputs[id].value; vals[id] = o.sel ? (isNaN(+raw) ? raw : +raw) : o.type ? raw : (raw === '' ? 0 : +raw); });
      cfg.f.forEach(([id, , , o]) => { if (o.show) wraps[id].hidden = !o.show(vals); });
      let r; try { r = cfg.c(vals); } catch (e) { r = { main: ['Result', '—'] }; }
      const kids = [el('div', { class: 'big' }, el('small', {}, r.main[0]), r.main[1])];
      if (r.bar) { const tot = r.bar.reduce((s, b) => s + Math.max(b[1], 0), 0) || 1; kids.push(el('div', { class: 'bar' }, r.bar.map(b => el('i', { style: `width:${Math.max(b[1], 0) / tot * 100}%;background:${b[2]}` }))), el('div', { class: 'legend' }, r.bar.map(b => el('span', {}, el('i', { style: 'background:' + b[2] }), b[0] + ' ' + fmt(Math.max(b[1], 0) / tot * 100, 1) + '%')))); }
      if (r.rows) kids.push(el('table', { class: 'kv' }, el('tbody', {}, r.rows.map(([a, b]) => el('tr', {}, el('td', {}, a), el('td', {}, b))))));
      const shareMsg = () => r.main.join(': ') + ' – ' + (document.querySelector('h1') || {}).textContent + ' on ConvertWiz';
      kids.push(el('div', { class: 'btns' }, el('button', { class: 'btn sec sm', onclick: () => CW.copy([r.main.join(': '), ...(r.rows || []).map(x => x.join(': '))].join('\n') + '\n— ConvertWiz ' + shareUrl()) }, '📋 Copy result'),
        el('button', { class: 'btn sm wa', onclick: () => CW.wa(shareMsg() + '\n' + shareUrl()) }, '💬 WhatsApp'),
        navigator.share ? el('button', { class: 'btn sec sm', onclick: () => CW.shareText(shareMsg(), shareUrl()) }, '📤 Share') : ''));
      if (r.note) kids.push(el('div', { class: 'note' }, r.note));
      out.replaceChildren(...kids);
      if (touched) try { history.replaceState(null, '', shareUrl()); } catch (e) {}
      const ex = [];
      if (r.ins && r.ins.length) ex.push(el('div', { class: 'insights' }, el('h2', {}, '💡 What this means for you'), el('ul', {}, r.ins.map(t => el('li', {}, t)))));
      if (r.charts) r.charts.forEach(c => { try { if (c.x.length > 1) ex.push(chart(c)); } catch (e) {} });
      extra.replaceChildren(...ex);
      tbl.replaceChildren(...(r.table ? [el('h3', {}, r.table.title), el('div', { class: 'scroll' }, el('table', { class: 'sched' }, el('thead', {}, el('tr', {}, r.table.head.map(h => el('th', {}, h)))), el('tbody', {}, r.table.rows.map(rw => el('tr', {}, rw.map(c => el('td', {}, c)))))))] : []));
    }
    box.append(el('div', { class: 'two' }, form, out), extra, tbl); run();
  };
})();
