// Original, hand-written help shown under the tool on the main tool pages (and on the home page as `_home`).
// Added for the AdSense review (Dec 2026): each block explains when to use the tool and how to get a good result,
// beyond the short steps and FAQs. Plain HTML; keep it accurate and specific, never filler.
module.exports = {
  _home: `<h2>What ConvertWiz is for</h2>
<p>Most of the tools here started from one annoying moment: an online form that rejects a file. A government portal wants a photo between 20 and 50 KB, a job site will not take a PDF over 300 KB, or an exam asks for a signature at 140 × 60 pixels. ConvertWiz gives you a file that meets the exact limit on the first try, without installing anything.</p>
<p>The same idea runs through the money tools. Instead of a single number, the EMI, salary, income tax and GST calculators show how the figure is built – the interest you pay each year, the deductions between CTC and your bank account, or the CGST and SGST split on a bill – so you can check it against your own offer letter or invoice.</p>
<h2>How your files are handled</h2>
<p>Images, PDFs and text are processed by your own browser. When you compress a photo or merge PDFs, the work happens on your phone or computer and the result is saved straight to your device; nothing is sent to a ConvertWiz server. That is why the tools keep working on a slow connection, and why many of them work offline once a page has loaded.</p>
<h2>Where the numbers come from</h2>
<p>Exam photo and signature sizes are copied from each exam's official notification, and every exam page links to its source with the date it was last checked. Tax slabs, GST rates, PF rules and university CGPA formulas are taken from the government notice or the university's own regulations and are updated when they change. Calculators give estimates for planning, so confirm important figures with your employer, bank or a tax professional.</p>`,

  'image-compressor': `<h2>Choosing the right size for your photo</h2>
<p>There are two ways to shrink an image here. A quality setting is best when you just want a lighter file for WhatsApp, email or a website: around 70–80% quality usually cuts a phone photo to a fraction of its size with no visible change. A target size in KB is best for forms, because the portal only checks one thing – whether the file is under its limit.</p>
<p>When you enter a target, the compressor tries high quality first and steps down only as far as it must. If even low quality is too big, it reduces the pixel size a little at a time. For very small limits such as 20 KB, you will get a sharper result if you first resize the photo to the pixel size the form asks for, then compress it.</p>
<h2>Common mistakes</h2>
<ul><li><b>Confusing KB and pixels.</b> KB is the file size; pixels are width and height. A form can ask for both, and they are separate checks.</li>
<li><b>Compressing a screenshot as PNG.</b> PNG keeps every pixel exactly, so screenshots stay large. Saving as JPG, which this tool does, makes them far smaller.</li>
<li><b>Compressing the same file again and again.</b> Each round loses a little detail. Start from the original photo each time.</li></ul>`,

  'exam-photo-resizer': `<h2>Why exam portals reject photos</h2>
<p>Recruitment and entrance exam portals check uploads automatically, and the rules are strict: a photo might need to be exactly 200 × 230 pixels and between 20 and 50 KB, while the signature must be 140 × 60 pixels and 10–20 KB. A file that is too large, too small, or the wrong shape is refused, often with a message that does not say which rule failed. This resizer meets every number at once: pixel size, minimum KB and maximum KB.</p>
<p>The minimum is the part most tools ignore. A clean signature on white paper can compress to just 4–5 KB, which is below many portals' lower limit. Here the tool first raises the quality and, if the file is still too small, pads it to the minimum without changing what the picture looks like.</p>
<h2>Getting a photo that passes</h2>
<ul><li>Use a recent photo with a plain light background and your face clearly visible, as most notifications require.</li>
<li>Scan or photograph your signature in black ink on white paper, then crop close to the ink.</li>
<li>Read the values from the notification you are applying under. Our exam pages list them with a link to the official document, but rules can change between notifications.</li></ul>`,

  'compress-pdf': `<h2>Making a PDF fit an upload limit</h2>
<p>Certificates, mark sheets and ID proofs are usually scanned or photographed, which makes each page a large image. That is why a three-page scan can be several MB while a typed PDF of the same length is tiny. Upload portals often allow only 100–500 KB per document, so the file has to shrink a lot.</p>
<p>This tool works in two stages. It first tries a lossless clean-up, which keeps text selectable. If the file is still over your limit, it re-saves each page as an image and searches for the highest quality that fits. For a scanned document this looks the same as the original scan, just lighter.</p>
<h2>Tips for small limits</h2>
<ul><li><b>Black & white</b> roughly halves the size of scanned text pages, and most portals accept it for certificates.</li>
<li><b>Remove pages you don't need</b> with Split PDF first; fewer pages means each page can keep more detail.</li>
<li><b>Check the result before uploading.</b> Zoom in on the smallest text, such as a roll number or date, and make sure it is still readable.</li></ul>`,

  'protect-pdf': `<h2>When to lock a PDF</h2>
<p>Salary slips, Form 16, ITR acknowledgements, bank statements and scanned Aadhaar or PAN copies carry details that are useful to fraudsters: your PAN, account number, address and income. Email and WhatsApp messages are forwarded, synced to other devices and kept for years, so a file sent without a password can end up being opened by people you never meant to share it with. A password means only the person you tell it to can open the file.</p>
<h2>Getting it right</h2>
<ul><li><b>Send the password separately.</b> If the password is in the same email as the attachment, anyone who sees the email can open the file. Share it by phone call or SMS.</li>
<li><b>Keep the original.</b> A strong PDF password cannot be recovered or reset. Keep the unlocked file on your own device, and lock a copy for each person you send it to.</li>
<li><b>Check before you send.</b> Open the downloaded file once and type the password, so you know it works.</li>
<li><b>Restrictions are extra, not a lock.</b> "Block printing, copying and editing" asks the reader's app to switch those actions off. Well-known readers respect it, but the opening password is what actually protects the file.</li></ul>
<p>Many online portals do not accept password-protected PDFs, so upload the unlocked copy to forms and lock only the files you email or share.</p>`,

  'merge-pdf': `<h2>When merging PDFs helps</h2>
<p>Many forms have a single upload box for "supporting documents", or ask for all certificates in one file. Merging also makes it easier to email a set of documents or to keep a loan or visa file together. Add the PDFs, put them in the order the form lists them, and download one file.</p>
<p>The pages are copied as they are, so text stays selectable and the quality does not change. The merged file is roughly the size of all the parts added together. If it ends up over the form's limit, run it through Compress PDF afterwards and enter the limit.</p>
<h2>Before you merge</h2>
<ul><li>Photos of documents need to be PDFs first: use JPG to PDF, then merge.</li>
<li>Password-protected files cannot be combined until the password is removed with Unlock PDF, using the password you already know.</li>
<li>Name the final file clearly, for example with your name and the document type, so it is easy to find when you upload it.</li></ul>`,

  'jpg-to-pdf': `<h2>Turning phone photos into a proper document</h2>
<p>Photographing a certificate with your phone is quicker than finding a scanner, but most forms want a PDF, not a JPG. This tool places each photo on its own page, in the order you choose, so a three-page marksheet becomes one tidy file.</p>
<p>Choose A4 if the document will be printed or submitted to an office; the photo is fitted onto a standard page. Choose "same as image" when you want each page to match the photo exactly, for example for a receipt or an ID card.</p>
<h2>For a clearer result</h2>
<ul><li>Take the photo in daylight, straight from above, with the document filling the frame.</li>
<li>Crop away the table or floor around the paper before converting; it makes the page cleaner and the file smaller.</li>
<li>If the form has a size limit, compress the finished PDF with Compress PDF rather than lowering the photo quality first.</li></ul>`,

  'heic-to-jpg': `<h2>What HEIC is and why it causes trouble</h2>
<p>Recent iPhones save photos as HEIC (also called HEIF). It keeps good quality in about half the space of a JPG, which is why Apple uses it. The problem appears when the photo leaves the iPhone: many Windows PCs, older Android phones and most government and exam portals cannot open it, and an upload box may simply ignore the file.</p>
<p>Converting to JPG solves this, because almost every device and website accepts JPG. The conversion runs in your browser, so you can convert personal photos without sending them anywhere.</p>
<h2>Avoiding the problem next time</h2>
<p>On an iPhone you can switch the camera to save JPG by going to Settings › Camera › Formats and choosing "Most Compatible". New photos will then be saved as JPG. Photos already taken stay in HEIC, and this converter handles those. If the photo is for an exam form, you can drop the HEIC file straight into the Exam Photo & Signature Resizer, which converts and resizes in one step.</p>`,

  'passport-photo-maker': `<h2>Printing passport photos at home</h2>
<p>A sheet of passport photos from a studio costs more than printing a single 4 × 6 inch photo at any photo shop. This tool takes one photo, lets you frame your face, and lays out several copies on a 4 × 6 sheet or an A4 page with small gaps for cutting.</p>
<p>The most important step is printing at the right scale. Ask for the 4 × 6 sheet as a standard 4R photo print, or print the A4 PDF at 100% ("actual size"), not "fit to page". Measure one photo after printing; for an Indian passport it should be 35 × 45 mm.</p>
<h2>Taking a photo that is accepted</h2>
<ul><li>Stand in front of a plain white or very light wall, with even light on your face and no shadows behind you.</li>
<li>Look straight at the camera with a neutral expression and both ears visible where the rules ask for it.</li>
<li>Avoid tinted glasses, caps and heavy filters. Many phone cameras smooth skin by default, so use the normal camera mode.</li></ul>`,

  'gst-calculator': `<h2>Adding and removing GST</h2>
<p>GST problems come in two forms. If you know the price before tax, you add GST: the tax is the price × rate ÷ 100. If you have a price that already includes GST, such as an MRP or a quoted total, you remove it: the tax inside the price is price × rate ÷ (100 + rate). Using the first formula on an inclusive price is the most common mistake, and it overstates the tax.</p>
<p>For example, an item sold at ₹1,180 including 18% GST has a base price of ₹1,000 and GST of ₹180, not ₹212.40.</p>
<h2>CGST, SGST and IGST</h2>
<p>When the seller and buyer are in the same state, the GST is split equally between the Centre and the state, so 18% shows on the bill as 9% CGST and 9% SGST. When the sale crosses state lines, the full 18% is charged as IGST. The total tax is the same either way. The rates here follow the slab structure in force since 22 September 2025; check the current rate for your specific goods or service before invoicing.</p>`,

  'emi-calculator': `<h2>Reading your EMI properly</h2>
<p>The monthly EMI is only part of the picture. Two loans with the same EMI can cost very different amounts in total, depending on the tenure and fees. That is why this calculator also shows the total interest, the processing fee with GST, and an APR that rolls the fee into one yearly rate, so you can compare offers from different banks fairly.</p>
<p>In the early years most of each EMI goes to interest, because interest is charged on the outstanding balance. On a long home loan the interest part can stay larger than the principal part for many years; the trend chart shows the point where they cross.</p>
<h2>Ways to pay less interest</h2>
<ul><li><b>Shorter tenure:</b> a higher EMI over fewer years usually cuts total interest sharply.</li>
<li><b>Part-prepayment:</b> paying extra towards principal early has the biggest effect, because it reduces the balance that interest is charged on.</li>
<li><b>Compare the APR, not just the rate:</b> a lower rate with a high processing fee can cost more on a short loan.</li></ul>
<p>Rates loaded for each loan type are typical figures to start from; replace them with the rate in your sanction letter.</p>`,

  'salary-calculator': `<h2>Why in-hand salary is less than CTC ÷ 12</h2>
<p>Cost to company (CTC) is everything your employer spends on you in a year, not what you receive each month. It usually includes the employer's PF contribution, gratuity, and sometimes a variable bonus paid once a year. Gross monthly pay is what remains after taking those out. Your own PF, professional tax and income tax are then deducted from the gross to give the amount that reaches your bank account.</p>
<p>Since the labour codes came into force on 21 November 2025, basic pay plus DA must be at least half of total pay. Many companies have restructured offers so that basic is around 50% of CTC. A higher basic means more PF and gratuity, which is good for savings but lowers monthly take-home.</p>
<h2>Matching the calculator to your offer letter</h2>
<ul><li>Use the basic percentage printed on your offer letter or payslip, not a guess.</li>
<li>Check whether your employer deducts PF on the wage ceiling or on your full basic; the payslip shows which.</li>
<li>Choose the tax regime you have declared to your employer. If you have not decided, compare both in the Income Tax Calculator.</li></ul>`,

  'income-tax-calculator': `<h2>Old regime or new regime?</h2>
<p>The new regime has lower slab rates and a larger rebate but allows very few deductions. The old regime has higher rates but lets you subtract investments and expenses such as Section 80C savings, health insurance under 80D, home loan interest and HRA. Which one is cheaper depends on how much you can actually claim, which is why this calculator works out both side by side.</p>
<p>As a rough guide, if your deductions are small, the new regime is usually lower. The old regime tends to win only when large deductions, such as a home loan plus full 80C and HRA, add up to several lakh rupees. Enter your real figures rather than the maximum limits.</p>
<h2>What the estimate includes</h2>
<p>The result applies the FY 2026-27 slabs, the standard deduction for salaried people, the Section 87A rebate, surcharge and the 4% health and education cess. It is meant for resident individuals with salary or similar income. Capital gains, which are taxed at special rates, and marginal relief on surcharge are not included, so use the figure for planning and confirm with your Form 16 or a tax professional when filing.</p>`,

  'cgpa-to-percentage': `<h2>Why there is no single CGPA formula</h2>
<p>CGPA is a grade average, and each board or university decides how to turn it into a percentage. CBSE multiplies by 9.5. Anna University multiplies by 10. VTU subtracts 0.75 before multiplying by 10 for its older schemes. Using the wrong formula can move your percentage by several points, which matters when a job or exam has a cut-off such as 60%.</p>
<p>The formulas in this converter are taken from each institution's own regulations or circulars. If your grade sheet or university website states a conversion, that is the one to use; choose "Custom formula" and enter it.</p>
<h2>What to write on a form</h2>
<ul><li>If the form asks for a percentage and your university publishes a formula, convert with that formula and keep the circular in case you are asked.</li>
<li>If your university says CGPA should not be converted, enter the CGPA and its scale (for example 8.1 out of 10) where the form allows it.</li>
<li>Many employers also accept a conversion certificate from the university, which removes any doubt.</li></ul>`,

  'amount-in-words': `<h2>Writing an amount on a cheque or form</h2>
<p>Banks read the amount in words first, so it has to match the figures exactly. Indian cheques use the lakh and crore system: ₹1,50,000 is "One Lakh Fifty Thousand", not "One Hundred Fifty Thousand". Paise come last, after "and", and the line ends with "Only" so nothing can be added after it.</p>
<ul><li>Start writing close to the left edge of the line and strike through any space left at the end.</li>
<li>Write the figures right next to the ₹ sign, with no gap, and keep the commas in the Indian places (1,50,000).</li>
<li>Invoices for overseas clients usually need the international wording (million, billion) – switch the number system and copy that version.</li></ul>`,

  'compound-interest-calculator': `<h2>Reading the result</h2>
<p>Compound interest is interest on interest: each time interest is added, the next period's interest is worked out on the bigger balance. That is why the yearly table grows faster towards the end, and why the time you stay invested matters more than small differences in rate.</p>
<p>The compounding setting decides how often interest is added. Bank fixed deposits and recurring deposits in India usually compound quarterly. Choose the same frequency as your bank's terms to match its numbers. The effective yearly rate shows what the rate is worth once compounding is included.</p>
<h2>Using the monthly deposit</h2>
<p>Add a monthly amount to see what regular saving does on top of a lump sum. The calculator assumes each deposit is made at the end of the month and earns interest from then on. Tax on interest is not deducted, so the real amount you keep can be lower.</p>`,

  'simple-interest-calculator': `<h2>Simple interest step by step</h2>
<p>Simple interest is charged only on the original amount, so it grows by the same rupee amount every year. The formula is SI = P × R × T ÷ 100, with the time T always in years. If your problem gives months or days, the calculator converts them first (months ÷ 12, days ÷ 365) and shows the working with your own numbers, which is how answers are expected in school exams.</p>
<h2>Where you meet it</h2>
<ul><li>School and competitive-exam maths, where questions also ask for the rate or principal – rearrange the formula as shown in the FAQ.</li>
<li>Some short-term personal and gold loans that charge a flat monthly interest.</li>
<li>Comparing offers: a "flat rate" loan quoted with simple interest costs more than the same rate on a reducing balance, because interest is charged on the full amount for the whole period.</li></ul>`,

  'lumpsum-calculator': `<h2>What the estimate assumes</h2>
<p>The calculator grows your one-time investment at the same yearly rate for every year, which makes the long-term effect easy to see. Real funds go up and down, so treat the value as a rough guide, not a promise. Try a lower rate as well to see a cautious outcome.</p>
<h2>Lumpsum and SIP together</h2>
<p>The SIP figure shows the monthly amount you would need to reach the same value by investing regularly instead. If you have a large amount today – a bonus, maturity proceeds or a gift – a lumpsum puts all of it to work at once. If you worry about investing just before a fall, some investors keep the money in a liquid fund and move it into equity over a few months.</p>`,

  'salary-hike-calculator': `<h2>Checking an appraisal or a job offer</h2>
<p>A hike percentage is always measured against your current pay: (new − current) ÷ current × 100. Make sure both figures are on the same basis – fixed pay against fixed pay, or total CTC against total CTC. Offers that add a joining bonus or a higher variable part can look bigger than they are, because those amounts may not repeat every year.</p>
<p>The monthly increase shown here is on CTC. What reaches your bank account rises by a little less, because your PF contribution, professional tax and income tax change with the new salary. Run both salaries through the salary calculator to compare the actual in-hand pay.</p>`,

  'date-calculator': `<h2>Counting days the right way</h2>
<p>By default the calculator counts the days between two dates the way calendars do: from 1 January to 10 January is 9 days. Many notice periods, leave applications and rent agreements count both the first and the last day; choose "count the end date" for that. Months are counted on the calendar, so 31 January to 28 February is 28 days but still one month.</p>
<h2>Working days and holidays</h2>
<p>Working days leave out weekends – choose Monday–Friday or Monday–Saturday to match your office or bank. Public holidays are not removed, because they change by state, company and year. Check your employer's or state government's holiday list and subtract those days for an exact count.</p>`,

  'hours-calculator': `<h2>Filling in a timesheet</h2>
<p>Enter the time you started and finished, and the total of your unpaid breaks in minutes. The result is shown in hours and minutes and in decimal hours, which is what most timesheets and payroll systems want: 7 hours 45 minutes is 7.75 hours, not 7.45.</p>
<ul><li>If you work the same shift on several days, set the number of days to get the weekly total.</li>
<li>For a night shift, just enter the times; if the end is earlier than the start, the shift is treated as finishing the next morning.</li>
<li>Add an hourly rate to see your pay for the hours worked. Overtime at a higher rate is not added automatically.</li></ul>`,

  'average-calculator': `<h2>Mean, median or mode?</h2>
<p>The mean is the usual "average": add the numbers and divide by how many there are. It uses every value, so one very high or low number moves it a lot. The median is the middle value after sorting and ignores extreme values, which makes it better for things like salaries or house prices. The mode is the most common value, useful for sizes or ratings.</p>
<h2>Tips for entering numbers</h2>
<ul><li>Paste a column from a spreadsheet directly – new lines, commas and spaces all work as separators.</li>
<li>Decimals and negative numbers are understood; text such as names or units is ignored.</li>
<li>For a weighted average, such as subject marks with different credits, multiply each mark by its weight first, or use the CGPA calculator for university grades.</li></ul>`,
};

// Extra help blocks for the remaining tools (Dec 2026): units, text, developer, calculators, PDF and image helpers.
Object.assign(module.exports, require('./about-more-1'), require('./about-more-2'));
