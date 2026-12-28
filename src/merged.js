// 28 Dec 2026: 178 one-number pages (103 height, 51 CGPA, 24 loan EMI) merged into their three calculator pages.
// This file builds the reference charts shown on those three pages and the 301 list for the old addresses.
const fmt = (n, d = 2) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: d }).format(n);
const rs = n => '₹' + fmt(Math.round(n), 0);
const table = (head, rows) => `<div class="scroll full"><table class="sched"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const upd = '<p class="src">Last updated: 28 December 2026</p>';
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const redirects = [], html = {};

// ---------- height ----------
{
  const ftin = cm => { const t = cm / 2.54; let ft = Math.floor(t / 12), r = t - ft * 12; if (r >= 11.95) { ft++; r = 0; } return `${ft} ft ${fmt(r, 1)} in`; };
  const half = 51, cmRows = range(0, half - 1).map(i => { const a = 120 + i, b = a + half; return [a + ' cm', ftin(a), b <= 220 ? b + ' cm' : '', b <= 220 ? ftin(b) : '']; });
  const inRows = range(0, 11).map(i => [i + ' in', ...[4, 5, 6].map(f => fmt((f * 12 + i) * 2.54) + ' cm')]);
  html['height-converter'] = `<h2>Feet and inches to cm chart (4 ft 0 in to 7 ft 0 in)</h2>${table(['Inches', '4 ft', '5 ft', '6 ft'], inRows)}<p class="note">7 ft 0 in = 213.36 cm. 1 inch = 2.54 cm exactly.</p>
<h2>cm to feet and inches chart (120–220 cm)</h2>${table(['Height', 'Feet, inches', 'Height', 'Feet, inches'], cmRows)}${upd}`;
  for (const cm of range(135, 210)) redirects.push([`/${cm}-cm-in-feet`, '/height-converter']);
  for (const t of range(54, 80)) redirects.push([`/${Math.floor(t / 12)}-feet-${t % 12}-inches-in-cm`, '/height-converter']);
}

// ---------- CGPA ----------
{
  const rows = range(50, 100).map(x => { const g = x / 10; return [g.toFixed(1), fmt(9.5 * g) + '%', fmt((g - 0.75) * 10) + '%', fmt(10 * g) + '%']; });
  html['cgpa-to-percentage'] = `<h2>CGPA to percentage chart (5.0 to 10)</h2>${table(['CGPA', 'CBSE (× 9.5)', 'VTU 2015–18', 'VTU 2022, Anna'], rows)}<p class="note">CBSE: 9.5 × CGPA (Class 10 indicative percentage). VTU 2015, 2017 and 2018 schemes: (CGPA − 0.75) × 10. VTU 2022 scheme and Anna University: CGPA × 10. If your grade sheet prints another formula, use that one.</p>${upd}`;
  for (const x of range(50, 100)) redirects.push([`/${(x / 10).toFixed(1).replace('.', '-')}-cgpa-to-percentage`, '/cgpa-to-percentage']);
}

// ---------- EMI ----------
{
  const emi = (p, r, y) => { const i = r / 1200, n = y * 12; return p * i * Math.pow(1 + i, n) / (Math.pow(1 + i, n) - 1); };
  const amt = a => a >= 100 ? `₹${a / 100} crore` : `₹${a} lakh`, slug = a => a >= 100 ? `${a / 100}-crore` : `${a}-lakh`;
  const block = (title, rate, amounts, years) => `<h3>${title} EMI at ${rate}%</h3>${table(['Loan', ...years.map(y => y + (y > 1 ? ' years' : ' year'))], amounts.map(a => [amt(a), ...years.map(y => rs(emi(a * 1e5, rate, y)))]))}`;
  const rates = [8.5, 9, 11.5, 14];
  html['emi-calculator'] = `<h2>Loan EMI charts</h2><p>Monthly EMI by loan amount and tenure. The rates are the example rates this calculator starts with, not a quote from any bank – enter your lender's rate above.</p>` +
    block('Personal loan', 11.5, [1, 2, 3, 5, 7, 10], [1, 2, 3, 4, 5]) + block('Home loan', 8.5, [10, 15, 20, 25, 30, 40, 50, 60, 75, 100], [10, 15, 20, 25, 30]) + block('Car loan', 9, [3, 5, 7, 8, 10, 12, 15], [3, 5, 7]) +
    `<h3>EMI per ₹1 lakh, 1 to 30 years</h3><p>Multiply by the number of lakhs you are borrowing.</p>${table(['Years', ...rates.map(r => r + '%')], range(1, 30).map(y => [y, ...rates.map(r => rs(emi(1e5, r, y)))]))}${upd}`;
  for (const [type, list] of [['home', [10, 15, 20, 25, 30, 40, 50, 60, 75, 100]], ['car', [3, 5, 7, 8, 10, 12, 15]], ['personal', [1, 2, 3, 5, 7, 10, 15]]])
    for (const a of list) redirects.push([`/${type}-loan-emi-for-${slug(a)}`, '/emi-calculator']);
}

module.exports = { html, redirects };
