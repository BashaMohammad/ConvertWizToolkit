// Original help text for calculators, PDF and image tools (Dec 2026, AdSense "low value content" fix).
// Worked examples were computed by hand or with the same formulas the tools use (SIP: deposit at the start of each month; PPF: deposit by 5 April; FD: compound interest).
module.exports = {
  'percentage-calculator': `<h2>The four questions this answers</h2>
<ul><li><b>What is X% of Y?</b> Multiply Y by X and divide by 100. 15% of 2,400 is 360.</li>
<li><b>X is what percent of Y?</b> Divide X by Y and multiply by 100. A student with 438 out of 500 has 87.6%.</li>
<li><b>Percentage change.</b> (New − Old) ÷ Old × 100. A price rising from 80 to 92 is a 15% increase; a fall from 92 to 80 is a 13% decrease, not 15%, because the base changed.</li>
<li><b>Marks percentage.</b> Use the second option with the marks obtained and the total marks.</li></ul>
<h2>Mistakes to avoid</h2>
<p>A change of 10 percentage points is not the same as a 10% change: if a rate moves from 8% to 9%, it has gone up one percentage point but 12.5% in relative terms. Also remember that successive percentages do not add; a 20% rise followed by a 20% fall leaves you 4% below where you started. For stacked shop discounts, the Discount Calculator handles that case directly.</p>`,

  'discount-calculator': `<h2>What a discount really costs you</h2>
<p>The final price is the original price multiplied by (1 − discount). For a single offer, 25% off ₹2,000 leaves ₹1,500. Stacked offers behave differently: the second discount applies to the already reduced price, so 40% followed by an extra 10% is 0.6 × 0.9 = 0.54 of the price, a total saving of 46%, not 50%. On a ₹2,000 item that is ₹1,080 to pay.</p>
<h2>Checking an offer</h2>
<ul><li><b>Compare the final price, not the percentage.</b> A 30% discount on an inflated "original" price may be dearer than a 15% discount on an honest one.</li>
<li><b>Look for extras.</b> Delivery, packaging or convenience charges can erase a small saving.</li>
<li><b>Bank and coupon offers.</b> Enter them as the extra discount to see the combined effect. Check whether the coupon applies before or after tax and delivery.</li>
<li><b>GST.</b> Prices shown in India usually include GST. Use the GST Calculator if you need to split it out for a bill.</li></ul>`,

  'age-calculator': `<h2>Exact age on any date</h2>
<p>Enter a date of birth and the calculator gives your age in completed years, months and days, plus the total days lived and the date of your next birthday. The most useful setting is the "Age on" date: government and entrance exam notifications state an age limit as on a particular cut-off date, such as 1 August of the year, and what counts is your age on that date, not today.</p>
<h2>Using it for eligibility</h2>
<ul><li><b>Read the notification carefully.</b> Some say "as on 1 January", others "on the last date of application". Set that date.</li>
<li><b>Relaxations.</b> Categories such as OBC, SC/ST and PwD usually get extra years. Add them to the upper limit; do not subtract them from your age.</li>
<li><b>Certificates.</b> The date on your matriculation or Class 10 certificate is normally the one treated as official, so use that date of birth.</li>
<li><b>Planning.</b> Enter a future cut-off to see whether you will still be eligible for next year's exam.</li></ul>`,

  'attendance-calculator': `<h2>Where you stand, and what you can skip</h2>
<p>Attendance is classes attended divided by classes held. Most colleges ask for 75%, though some courses and universities set a different figure, which you can enter. The calculator tells you whether you are above or below it and works out the next step either way.</p>
<h2>Worked examples</h2>
<ul><li><b>Below the limit.</b> With 50 of 80 classes attended you are at 62.5%. You must attend the next 40 classes without a miss, because (50 + 40) ÷ (80 + 40) is exactly 75%.</li>
<li><b>Above the limit.</b> With 60 of 70 attended you are at 85.7%. You can miss up to 10 more classes and stay at 75%: 60 ÷ 80.</li></ul>
<h2>Good to know</h2>
<p>Check how your college counts medical leave, sports duty and condonation, because those can change the numbers it uses. The calculator is a planning aid; the attendance register of your department is what counts. Do not rely on the "bunk allowance" late in the term, since classes held can still increase.</p>`,

  'bmi-calculator': `<h2>What BMI is</h2>
<p>Body Mass Index is weight in kilograms divided by the square of height in metres. A person who weighs 70 kg and is 1.70 m tall has a BMI of 70 ÷ 2.89 = 24.2. Because the number is quick to compute, it is used as a screening measure, not a diagnosis.</p>
<h2>Why two sets of categories are shown</h2>
<p>The global WHO categories treat 18.5 to 24.9 as normal and 25 and above as overweight. Studies of South Asian populations show a higher risk of diabetes and heart disease at lower BMI, so Indian and Asian guidelines use 23 as the overweight threshold. The same person at 24.2 is "normal" on the WHO scale and "overweight" on the Asian one. The calculator shows both and a healthy weight range for your height.</p>
<h2>Limits of BMI</h2>
<ul><li>It does not separate muscle from fat, so athletes can read as overweight.</li>
<li>It is not meant for children, teenagers who are still growing, pregnant women or older adults in the same way.</li>
<li>Waist size, blood tests and family history matter too. Please speak to a doctor before changing your diet or exercise based on a number.</li></ul>`,

  'fd-calculator': `<h2>How FD interest compounds</h2>
<p>The maturity value is A = P × (1 + r/n)^(n×t), where P is the deposit, r the annual rate, n the number of compounding periods per year and t the tenure in years. Most Indian banks compound quarterly, so n is 4. For ₹1,00,000 at 7% for 5 years, quarterly compounding gives about ₹1,41,478. Monthly compounding gives ₹1,41,763, and simple yearly compounding ₹1,40,255, so the frequency changes the result by a few hundred rupees.</p>
<h2>Before you open a deposit</h2>
<ul><li><b>Check the compounding and payout.</b> Cumulative FDs add interest to the deposit; non-cumulative FDs pay it out monthly, quarterly or yearly, which lowers the final value.</li>
<li><b>Tax.</b> FD interest is added to your income and taxed at your slab rate. The calculator flags when yearly interest crosses the TDS limit (₹50,000, or ₹1,00,000 for senior citizens), so you can submit Form 15G or 15H if you qualify.</li>
<li><b>Compare effective yield,</b> not just the quoted rate, when two banks compound differently.</li>
<li><b>Premature withdrawal</b> usually carries a penalty on the rate. Read the terms.</li></ul>`,

  'ppf-calculator': `<h2>How the PPF grows</h2>
<p>A PPF account runs for 15 financial years and can be extended in blocks of 5 years. You can deposit between ₹500 and ₹1,50,000 in a year. Interest is credited yearly at the rate notified by the government, which is reviewed every quarter, so enter the rate that applies to you. This calculator assumes the full year's deposit is made by 5 April, so it earns interest for the whole year. For ₹1,50,000 a year at an assumed 7.1% for 15 years, you deposit ₹22,50,000 and the balance at maturity is about ₹40,68,209.</p>
<h2>Points worth knowing</h2>
<ul><li><b>Timing matters.</b> Depositing after the 5th of a month reduces that month's interest; paying the whole amount early in April is the best use of the account.</li>
<li><b>Tax-free (EEE).</b> Deposits qualify for deduction under the old regime, interest is exempt and the maturity amount is tax-free.</li>
<li><b>The rate can change.</b> The result is an estimate; actual interest depends on the rates declared each quarter.</li>
<li><b>Partial withdrawals</b> are allowed from the seventh financial year, subject to the rules in force.</li></ul>`,

  'sip-calculator': `<h2>What the numbers mean</h2>
<p>A SIP invests a fixed amount every month. This calculator assumes the instalment is invested at the start of each month and earns a constant return, compounded monthly. For ₹5,000 a month at 12% a year for 10 years you invest ₹6,00,000 and the estimated value is ₹11,61,695. Run the same plan for 20 years and the value is about ₹49,95,740 on ₹12,00,000 invested; the extra decade does most of the work because gains earn gains.</p>
<h2>Using it sensibly</h2>
<ul><li><b>Returns are assumptions, not promises.</b> Equity funds rise and fall. Try a lower rate, such as 8–10%, to see a cautious outcome.</li>
<li><b>Try the step-up option.</b> Raising your SIP by 10% a year as your salary grows can add a large amount over a long period.</li>
<li><b>Start early.</b> The insight under the result shows how much less you would end up with by starting five years later.</li>
<li><b>Costs and tax.</b> Expense ratios and capital-gains tax are not included, so real post-tax returns will be lower.</li></ul>
<p>This tool is for estimates only and is not investment advice.</p>`,

  'currency-converter': `<h2>What the rate means</h2>
<p>The converter loads current reference rates when you open the page and shows a warning if it has to fall back on the last saved rates. They are a good guide for planning a trip, pricing a freelance invoice or checking a remittance, but they are not the rate you will actually receive. Banks, card networks and money changers add a margin, and online services often add a fee on top.</p>
<h2>Tips for getting a better outcome</h2>
<ul><li><b>Compare the final amount received,</b> not the advertised rate. A "zero fee" service with a poor rate can cost more than one with a small fee.</li>
<li><b>Card payments abroad</b> may carry foreign-currency mark-up and a tax collected at source depending on the purpose; check your bank's current terms.</li>
<li><b>Freelancers.</b> Convert on the date the payment arrives, and keep the bank's credit advice for your records.</li>
<li><b>Not for trading.</b> Rates change second by second in the market; use a broker for live prices.</li></ul>`,

  'rotate-pdf': `<h2>Fixing sideways and upside-down scans</h2>
<p>Scanner apps and phone cameras often save pages in the wrong orientation. This tool rotates every page by 90 degrees clockwise or anticlockwise, or by 180 degrees, and saves the result so the PDF opens correctly in every reader, not only in a viewer that remembers your rotation.</p>
<h2>Good to know</h2>
<ul><li><b>Whole file only.</b> All pages are rotated together. If only some pages are wrong, split those pages with Split PDF, rotate them and then join the parts with Merge PDF.</li>
<li><b>Nothing else changes.</b> Text, images and quality are kept as they are, so the file size stays about the same.</li>
<li><b>Before uploading.</b> Open the rotated file once and check the first page, since some portals show only a thumbnail.</li>
<li><b>Photos of documents.</b> If you started from JPG images, combine them with JPG to PDF first and then rotate.</li></ul>`,

  'split-pdf': `<h2>Keep only the pages you need</h2>
<p>Application portals often accept only a certain number of pages, and a combined scan can contain pages you should not share. Type the pages to keep using commas and hyphens, for example 1-3, 5, 8-10, to create a new PDF that contains exactly those pages in that order, or split the file so that every page is saved separately.</p>
<h2>Practical uses</h2>
<ul><li><b>Forms with page limits.</b> Extract the mark sheet and certificate pages and leave out the rest.</li>
<li><b>Privacy.</b> Remove pages with bank details, Aadhaar numbers or other information that the recipient does not need.</li>
<li><b>Smaller files.</b> Fewer pages means a smaller file, which helps when an upload limit is tight. Use Compress PDF afterwards if it is still too large.</li>
<li><b>Reorder pages.</b> Pages are copied in the order you type them, so 3, 1, 2 puts page 3 first.</li></ul>
<p>Pages are copied exactly as they are, so quality does not change. Everything happens in your browser.</p>`,

  'pdf-to-jpg': `<h2>What you get: tested sizes for real kinds of pages</h2>
<p>To answer the two things people ask most – how many pixels and how many KB – we ran four sample A4 documents through this converter at each quality (23 December 2026, Chrome on a laptop). The pixel size is the same for every A4 page; the file size depends on what is printed on it.</p>
<div class="scroll full"><table class="sched"><thead><tr><th>Sample page (A4)</th><th>Small</th><th>Standard</th><th>High</th></tr></thead><tbody>
<tr><td>Pixel size (any A4 page)</td><td>833 × 1179</td><td>1191 × 1684</td><td>1786 × 2526</td></tr>
<tr><td>Colour marksheet with photo and seal</td><td>58 KB</td><td>91 KB</td><td>182 KB</td></tr>
<tr><td>Typed letter, full page of text</td><td>175 KB</td><td>286 KB</td><td>494 KB</td></tr>
<tr><td>Phone-scan page (image only)</td><td>207 KB</td><td>346 KB</td><td>699 KB</td></tr>
<tr><td>3-page typed report (per page)</td><td>226–230 KB</td><td>367–376 KB</td><td>625–637 KB</td></tr>
</tbody></table></div>
<p>Each conversion took under a second on the laptop; a phone takes longer for long PDFs. Two things stand out. A page full of small text gives a <b>bigger</b> JPG than a colourful page with large blocks of colour, because sharp letter edges are hard for JPEG to compress. And a scanned page is the biggest of all, because paper texture and shadows are kept as detail.</p>
<h2>Why the sizes are what they are</h2>
<p>A PDF measures pages in points, 72 to the inch (<a href="https://opensource.adobe.com/dc-acrobat-sdk-docs/library/interapp/IAC_API_CoordinateSystems.html" rel="noopener" target="_blank">Adobe's PDF coordinate system</a>), so an A4 page is about 595 × 842 points. Standard draws it at 2×, which is 144 DPI and 1191 × 1684 pixels – sharp enough to read on a phone or share on WhatsApp. High draws it at 3× (216 DPI) for zooming or printing; Small at 1.4× (about 101 DPI) for previews. Pages are saved as JPG at quality 90 on a white background, so transparent areas do not turn black.</p>
<h2>When a form asks for a JPG under a KB limit</h2>
<p>None of the test pages came out under 100 KB at Standard except the colour marksheet, so for most forms you need a second step. We took the Standard JPGs into the image compressor:</p>
<ul><li><b>Typed letter:</b> 286 KB → 97 KB with <a href="/compress-image-to-100kb">compress image to 100 KB</a> (1012 × 1431 px), and → 48 KB with <a href="/compress-image-to-50kb">compress image to 50 KB</a> (621 × 879 px).</li>
<li><b>Phone-scan page:</b> 346 KB → 98 KB (1012 × 1431 px) and → 49 KB (621 × 879 px).</li></ul>
<p>The lower the limit, the fewer pixels are left, so zoom in on the smallest print, a signature and any stamp before you upload. If the portal accepts PDF as well, <a href="/compress-pdf-to-100kb">compress the PDF to 100 KB</a> instead and skip the conversion.</p>
<h2>Common problems and fixes</h2>
<ul><li><b>"File size too large".</b> Convert at Standard, then compress the JPG to the limit, as above. In our test even Small left text pages at 175–230 KB.</li>
<li><b>"Image dimensions not allowed".</b> Some forms want an exact width and height in pixels; use the <a href="/image-resizer">Image Resizer</a> after converting.</li>
<li><b>Only one page is wanted.</b> Download just that page with its own button instead of the whole set.</li>
<li><b>The PDF asks for a password.</b> Use <a href="/unlock-pdf">Unlock PDF</a> with the password you know, then convert. For e-Aadhaar, see <a href="/aadhaar-pdf-password">the Aadhaar PDF password format</a>.</li>
<li><b>Text cannot be copied any more.</b> That is expected – a JPG is a picture. Keep the original PDF.</li>
<li><b>Sideways page.</b> Fix it with <a href="/rotate-pdf">Rotate PDF</a> before converting.</li></ul>
<p>Conversion runs in your browser with pdf.js; the PDF is not uploaded.</p>
<p class="src">Last updated: 23 December 2026</p>`,

  'increase-pdf-size': `<h2>Why a form wants a minimum size</h2>
<p>Some portals reject very small PDFs to prevent blank or placeholder uploads, and ask for, say, at least 200 KB. A clear scan of a full page normally exceeds that, but a text-only PDF or a heavily compressed file can fall short. This tool adds unused padding inside the file until it reaches the minimum you type, without touching the pages, text or images.</p>
<h2>Using it correctly</h2>
<ul><li><b>Enter the minimum from the form.</b> The result comes out just above the number, so it passes a "minimum 200 KB" check.</li>
<li><b>Mind the maximum.</b> If the form also has an upper limit, keep your target well below it.</li>
<li><b>Do not use this to hide a blank file.</b> A real scan of the real document is what the portal and the reviewer expect.</li>
<li><b>Too big instead?</b> If you want a smaller PDF – a "PDF resize in KB" to a maximum such as 100 KB or 200 KB – use <a href="/compress-pdf">Compress PDF</a>. This tool only makes files bigger.</li></ul>
<p>The pages look exactly the same afterwards; only the file size goes up.</p>`,

  'image-resizer': `<h2>Pixels, not kilobytes</h2>
<p>Resizing changes the pixel dimensions (width × height), while compressing changes the file size in KB. Forms often ask for both. Resize first to the exact pixel size, then compress to the KB limit: fewer pixels at good quality look much better than a large image squeezed hard.</p>
<h2>Getting a clean result</h2>
<ul><li><b>Keep the aspect ratio locked</b> so people do not look stretched; enter one side and the other is calculated.</li>
<li><b>Crop for the exact shape.</b> If the form needs 200 × 230 and your photo has another shape, crop first and then resize.</li>
<li><b>Scaling down is safe; scaling up is not.</b> Enlarging cannot add detail, so large increases look soft.</li>
<li><b>Percentage mode</b> is handy for halving every photo in a folder before emailing.</li>
<li><b>Batch resizing</b> applies the same settings to every image you add.</li></ul>
<p>Images stay on your device throughout.</p>`,

  'png-to-jpg': `<h2>When to convert PNG to JPG</h2>
<p>PNG keeps every pixel exactly, which suits screenshots, logos and graphics but makes photographs large. JPG is built for photos and is usually many times smaller. Convert when a form, email or website needs a lighter file or does not accept PNG. A quality of about 80–90% is a good balance for most pictures.</p>
<h2>What to expect</h2>
<ul><li><b>Transparency is replaced by white.</b> JPG cannot store transparent areas, so logos with see-through backgrounds will get a white background.</li>
<li><b>Sharp text may soften slightly.</b> Compression can blur thin lines; raise the quality for screenshots of text.</li>
<li><b>Convert once.</b> Each JPG save loses a little detail, so work from the original PNG each time.</li>
<li><b>Several files.</b> Add them together and download the converted set.</li></ul>
<p>Other formats too (WebP, AVIF, BMP, JFIF)? The <a href="/image-converter">Image Converter</a> takes them all and gives a ZIP for up to 10 files.</p>`,

  'jpg-to-png': `<h2>What this conversion does and does not do</h2>
<p>Converting to PNG stores the image without further lossy compression, so no extra quality is lost after the conversion. It cannot bring back detail that the original JPG already threw away, and photos usually get larger, sometimes several times larger.</p>
<h2>Good reasons to use it</h2>
<ul><li><b>Editing.</b> If you will edit and re-save a picture many times, PNG avoids repeated quality loss.</li>
<li><b>Apps that need PNG.</b> Some design tools, game engines and stickers require it.</li>
<li><b>Screenshots and graphics.</b> Flat colours and text stay crisp.</li></ul>
<p>If the result is too big for a form, go the other way: PNG to JPG or the Image Compressor will make it smaller. Files are converted in your browser and are not uploaded.</p>`,

  'webp-converter': `<h2>Why WebP exists</h2>
<p>WebP was designed to give images that are typically 25–35% smaller than JPG at the same visual quality, which makes web pages load faster, particularly on mobile data. Today all modern browsers show WebP. The problem comes when you save one: older apps, editors and upload forms may refuse it.</p>
<h2>Two directions</h2>
<ul><li><b>To WebP.</b> Convert photos for your own website to cut loading time. Keep the original JPG as a backup.</li>
<li><b>From WebP.</b> Choose JPG or PNG as the output to get a file that every form and editor accepts. Pick PNG if you need to keep transparent areas.</li></ul>
<p>Test the result at the size it will be shown. If the picture looks blocky, raise the quality a little. For ICO, PDF or other input formats, use the <a href="/image-converter">Image Converter</a>.</p>`,

  'avif-to-jpg': `<h2>Why you end up with AVIF files</h2>
<p>AVIF is a newer image format that gives smaller files than JPG at similar quality, so many sites now serve it. When you save such an image, you may get a .avif file that older editors, WhatsApp on some devices and government upload forms do not accept. Converting to JPG makes it usable everywhere.</p>
<h2>Tips</h2>
<ul><li><b>Choose the quality.</b> Higher quality gives a larger file; around 85–90% is good for most uses.</li>
<li><b>Transparent areas turn white,</b> because JPG cannot store transparency.</li>
<li><b>Original stays unchanged.</b> The AVIF file remains as you saved it.</li>
<li><b>Several files at once.</b> Drop them together and use Download all.</li></ul>
<p>Conversion happens in your browser, so images are not uploaded. Saved a .jfif file instead? Use <a href="/jfif-to-jpg">JFIF to JPG</a>; for any other format, the <a href="/image-converter">Image Converter</a>.</p>`,

  'dpi-checker': `<h2>DPI is a label, not quality</h2>
<p>DPI (dots per inch) is stored in an image file and tells a printer how large to print it. The number of pixels is what decides sharpness. A 2400 × 3000 pixel image at 300 DPI prints at 8 × 10 inches; the same pixels at 150 DPI would print at 16 × 20 inches, but less sharp. This tool reads the stored value, shows the print size, and lets you set a new DPI without altering a single pixel.</p>
<h2>When it helps</h2>
<ul><li><b>Forms that ask for 300 DPI.</b> Many only check the label, so changing it is enough. If the form also gives a pixel size, resize first.</li>
<li><b>Print shops.</b> 300 DPI is the usual standard for sharp prints at the size you plan to use.</li>
<li><b>Know the limit.</b> Raising DPI does not make a small image sharper. If the print size looks too small, you need more pixels, not a bigger number.</li></ul>`,

  'instagram-dp-resizer': `<h2>Making a profile picture that is not cut off</h2>
<p>Instagram shows profile pictures inside a circle, so the corners of a square picture are hidden. This tool makes the photo square, either by cropping to the part you choose or by placing the whole photo on a coloured background, and shows the circle preview before you download a 1080 × 1080 image. Instagram displays the picture much smaller, but a larger upload stays sharp on every screen.</p>
<h2>Tips</h2>
<ul><li><b>Crop mode</b> works best for close-up face photos. Keep the face in the centre.</li>
<li><b>Fit mode</b> is better for logos and full-length photos, since nothing is cut off.</li>
<li><b>Leave space around the edges,</b> as the circle removes the corners.</li>
<li><b>Pick a background</b> that matches your page colours when you use Fit.</li></ul>`,

  'aadhaar-pan-print': `<h2>Photocopy-ready cards at real size</h2>
<p>Forms and banks often want a photocopy of your Aadhaar or PAN card with the front and back on one page. Add the images of both sides and the tool builds an A4 PDF with each side at real card size, ready to print or share.</p>
<h2>Printing and privacy tips</h2>
<ul><li><b>Print at 100%.</b> Choose "Actual size" in the print dialog; "Fit to page" changes the card size.</li>
<li><b>Use a masked Aadhaar</b> where the full number is not needed. It shows only the last four digits and is safer to share.</li>
<li><b>Write the purpose on the copy</b> (for example "For KYC at ABC Bank, date") and sign across it, so the copy cannot easily be reused for something else.</li>
<li><b>Protect the PDF.</b> If you send it by email or WhatsApp, lock it with Protect PDF and share the password separately.</li></ul>
<p>The layout is created inside your browser; your card images are not uploaded.</p>`,
};
