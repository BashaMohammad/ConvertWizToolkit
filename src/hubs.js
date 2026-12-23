// Introductory text shown under the tool grid on each category page (Dec 2026).
// Plain, specific guidance on choosing a tool. No statistics or claims we cannot verify.
module.exports = {
  image: `<h2>Choosing the right image tool</h2>
<p>Most image problems on Indian forms come down to three separate limits: the <b>file size</b> in KB, the <b>pixel size</b> (width × height) and the <b>file format</b>. Each has its own tool, and the order matters. Convert the format first if needed, resize to the pixel size, and compress to the KB limit last, because a photo that is resized first holds its detail much better at a small file size.</p>
<ul><li><a href="/image-compressor">Image Compressor</a> reaches an exact limit, for example <a href="/compress-image-to-20kb">compress image to 20 KB</a>, <a href="/compress-image-to-50kb">compress image to 50 KB</a> or <a href="/compress-image-to-200kb">200 KB</a>.</li>
<li><a href="/image-resizer">Image Resizer</a> sets exact pixel dimensions or a percentage.</li>
<li><a href="/exam-photo-resizer">Exam Photo Resizer</a> meets the pixels, minimum KB and maximum KB together, and the <a href="/exam-photo-size">exam pages</a> list official sizes with a link to each notification.</li>
<li><a href="/heic-to-jpg">HEIC</a>, <a href="/avif-to-jpg">AVIF</a>, <a href="/webp-converter">WebP</a>, <a href="/png-to-jpg">PNG</a> and <a href="/jpg-to-png">JPG</a> converters fix files that an app or portal refuses.</li></ul>
<h2>How your photos are handled</h2>
<p>Every tool on this page runs in your browser. The photo is processed on your phone or computer and saved straight back to it, so passport photos, signatures and ID cards are never sent to a ConvertWiz server.</p>`,

  pdf: `<h2>Working with PDFs for forms and applications</h2>
<p>Government and job portals usually accept PDFs only within a size range and often ask for a single combined file. A typical workflow is to <a href="/jpg-to-pdf">turn photos into a PDF</a>, <a href="/merge-pdf">merge</a> the documents in the order the portal asks, <a href="/split-pdf">remove pages</a> that should not be shared, and finally <a href="/compress-pdf">compress</a> the result to the limit. If the portal wants a minimum size instead, use <a href="/increase-pdf-size">Increase PDF Size</a>.</p>
<h2>Passwords and privacy</h2>
<p>Bank statements and salary slips often arrive locked. If you know the password, <a href="/unlock-pdf">Unlock PDF</a> removes it so the file can be uploaded. In the other direction, <a href="/protect-pdf">Protect PDF</a> adds a password before you email a document that contains your PAN, Aadhaar or account details. Share the password through a different channel, such as a phone call.</p>
<ul><li><a href="/rotate-pdf">Rotate PDF</a> fixes sideways scans.</li>
<li><a href="/pdf-to-jpg">PDF to JPG</a> saves each page as an image for sites that do not take PDFs.</li>
<li>e-Aadhaar PDF locked? The <a href="/aadhaar-pdf-password">Aadhaar PDF password</a> page explains the format and unlocks it.</li></ul>
<h2>Compress a PDF to an exact size</h2>
<p>Forms state the limit in KB, so each common limit has its own page with the target already set: <a href="/compress-pdf-to-50kb">compress PDF to 50 KB</a>, <a href="/compress-pdf-to-100kb">100 KB</a>, <a href="/compress-pdf-to-150kb">150 KB</a>, <a href="/compress-pdf-to-200kb">200 KB</a>, <a href="/compress-pdf-to-250kb">250 KB</a>, <a href="/compress-pdf-to-300kb">300 KB</a>, <a href="/compress-pdf-to-500kb">500 KB</a>, <a href="/compress-pdf-to-1mb">1 MB</a> and <a href="/compress-pdf-to-2mb">2 MB</a>. Each stays below the limit in bytes, so the file passes however the portal counts KB.</p>
<p>All PDF tools work inside your browser, so your documents stay on your device.</p>`,

  finance: `<h2>Money calculators that show their working</h2>
<p>A single result rarely tells you enough. These calculators show how the number is built, so you can compare it with an offer letter, a bank statement or an invoice. The <a href="/emi-calculator">EMI calculator</a> breaks a loan into interest and principal for each year, the <a href="/salary-calculator">salary calculator</a> turns CTC into monthly in-hand pay after PF, tax and other deductions, and the <a href="/gst-calculator">GST calculator</a> adds or removes tax and splits it into CGST and SGST.</p>
<h2>Saving and investing</h2>
<ul><li><a href="/sip-calculator">SIP</a>, <a href="/fd-calculator">FD</a> and <a href="/ppf-calculator">PPF</a> calculators estimate growth over time. Returns on market-linked products are assumptions, not guarantees.</li>
<li><a href="/sukanya-samriddhi-calculator">Sukanya Samriddhi</a> and <a href="/gratuity-calculator">Gratuity</a> follow the scheme and Act rules.</li>
<li><a href="/income-tax-calculator">Income Tax</a> compares the old and new regimes for FY 2026-27.</li></ul>
<p>Tax slabs, rates and limits change with each Budget, so we update the tools when the rules change. They give estimates for planning; confirm important decisions with your employer, bank or a qualified tax professional. Nothing you type is uploaded.</p>`,

  calc: `<h2>Everyday calculators</h2>
<p>These are the small calculations that people repeat all year. Use the <a href="/percentage-calculator">percentage calculator</a> for marks, price changes and shares; the <a href="/discount-calculator">discount calculator</a> to see what stacked offers really cost; the <a href="/cgpa-to-percentage">CGPA to percentage</a> tool for admissions and jobs; and the <a href="/attendance-calculator">attendance calculator</a> to find how many classes you must attend or can miss.</p>
<ul><li><a href="/age-calculator">Age calculator</a> gives exact age on any date, which is what exam notifications check.</li>
<li><a href="/bmi-calculator">BMI calculator</a> shows both WHO and Asian categories. It is a screening number, not a diagnosis.</li></ul>
<h2>Check the rule, then the number</h2>
<p>For CGPA conversion, universities publish their own formulas and some say not to convert at all. Our page lists the formula and the source for each one. For age limits, use the cut-off date from the notification rather than today's date. Calculators run in your browser and store nothing.</p>`,

  units: `<h2>Unit converters with exact factors</h2>
<p>All the factors here are defined constants, so the same input gives the same answer every time: 1 inch is exactly 2.54 cm, 1 mile is 1.609344 km, 1 kg is about 2.20462 lb, and a US gallon is about 3.785 litres. Where Indian practice differs, such as <a href="/land-area-converter">land measured in gaj, cents or guntha</a>, the converter uses the standard value for each unit.</p>
<ul><li><a href="/length-converter">Length</a>, <a href="/weight-converter">weight</a>, <a href="/volume-converter">volume</a>, <a href="/temperature-converter">temperature</a> and <a href="/speed-converter">speed</a> cover everyday and school needs.</li>
<li><a href="/height-converter">Height</a> converts between cm and feet and inches, the two formats used on Indian forms.</li>
<li><a href="/data-storage-converter">Data storage</a> uses 1,024-based units, the way computers show file sizes.</li></ul>
<h2>Avoiding common errors</h2>
<p>Check whether a figure is US or UK (gallons differ by about 20%), bytes or bits (a byte is 8 bits), and weight or volume (an ounce is not a fluid ounce). Units that vary by state, such as bigha and katha, are left out on purpose, because a single value would mislead.</p>`,

  text: `<h2>Text tools that work in your browser</h2>
<p>These tools handle small writing and data-cleaning jobs without installing anything. The <a href="/word-counter">word counter</a> shows words, characters, sentences and reading time for essays and applications, and works for Hindi and other Indian scripts. The <a href="/case-converter">case converter</a> repairs text typed in capitals, and the <a href="/remove-duplicate-lines">duplicate remover</a> cleans lists of names, emails or keywords while keeping the first occurrence of each line.</p>
<ul><li><a href="/text-to-speech">Text to speech</a> reads text aloud using the voices on your device, including Hindi and Indian English on most phones.</li></ul>
<h2>Privacy</h2>
<p>Your text is processed on your own device and is not saved or sent to us, so it is safe to paste drafts, customer lists or notes. Because browsers decide the available speech voices, results from text to speech differ between Android, iPhone and Windows.</p>`,

  dev: `<h2>Small tools for web work and everyday security</h2>
<p>The <a href="/qr-code-generator">QR code generator</a> builds codes for UPI payments, Wi-Fi, WhatsApp and websites; the data is stored in the code itself, so it never expires. The <a href="/password-generator">password generator</a> uses your browser's cryptographic random source and sends nothing anywhere.</p>
<ul><li><a href="/json-formatter">JSON formatter</a> pretty-prints, minifies and points to the line and column of a syntax error.</li>
<li><a href="/base64-encoder">Base64</a> encodes and decodes text and files. It is an encoding, not encryption.</li>
<li><a href="/color-converter">Colour converter</a> switches between HEX, RGB and HSL and makes shades.</li>
<li><a href="/meta-tag-generator">Meta tag generator</a> writes the title, description and sharing tags with a Google-style preview.</li>
<li><a href="/ip-address-extractor">IP address extractor</a> lists the unique IPv4 addresses in any pasted text.</li></ul>
<p>Everything runs locally in your browser, so tokens, logs and API responses you paste are not uploaded.</p>`,
};
