// Long-form guides served at /blog/<slug> (the old Replit blog URLs, so existing links keep working).
// Rules: no invented stories, testimonials or statistics. Facts come from the tools' own formulas or from
// official / reputable sources checked on the date in `upd`. Every guide links to the tools it explains.
const T = (head, rows) => `<div class="scroll full"><table class="sched"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const UPD = '2026-12-02';

module.exports = [
{
  s: 'image-compression-ultimate-guide', upd: UPD, tools: ['image-compressor', 'image-resizer', 'exam-photo-resizer'],
  title: 'How to Compress an Image Without Losing Quality (KB Guide)',
  desc: 'How image compression works, how to hit a size like 20 KB or 100 KB, and the mistakes that make photos blurry – for forms, WhatsApp and websites.',
  h1: 'How to Compress an Image Without Losing Quality',
  lead: 'Online forms reject photos that are too large, and big images make websites slow. This guide explains what makes a file heavy and how to shrink it while keeping it sharp.',
  body: `
<h2>What makes an image file large?</h2>
<p>File size depends on two things: <b>how many pixels</b> the image has, and <b>how much detail</b> each part of it contains. A phone photo of 4000 × 3000 pixels has 12 million pixels, so even with good compression it is usually a few megabytes. A plain signature on white paper compresses far better than a busy street scene of the same size, because there is less detail to store.</p>
<p>The format matters too. JPG is designed for photos and throws away detail the eye barely notices. PNG keeps every pixel exactly, which is ideal for screenshots and logos but makes photos much larger.</p>

<h2>Lossy and lossless compression</h2>
<ul>
<li><b>Lossless</b> compression (PNG, and the clean-up step of PDF compression) rearranges the data more efficiently. Nothing is lost, but the savings are modest.</li>
<li><b>Lossy</b> compression (JPG, WebP) removes fine detail. At sensible quality levels the difference is invisible; pushed too far you see blocky patches and smudged edges.</li>
</ul>

<h2>How to reach an exact size such as 20 KB</h2>
<ol class="steps">
<li><b>Resize first.</b> If a form asks for 200 × 230 pixels, resize to that size before compressing. Fewer pixels at good quality look much better than many pixels at very low quality.</li>
<li><b>Set the target size.</b> In the <a href="/image-compressor">Image Compressor</a>, type the limit in KB. The tool searches for the highest quality that stays under it, and only scales the picture down if quality alone is not enough.</li>
<li><b>Check the result.</b> Zoom in on faces and text. If they look smudged, crop away empty background and try again.</li>
</ol>
<p>Ready-made pages exist for the most common limits: <a href="/compress-image-to-20kb">20 KB</a>, <a href="/compress-image-to-50kb">50 KB</a>, <a href="/compress-image-to-100kb">100 KB</a>, <a href="/compress-image-to-200kb">200 KB</a> and <a href="/compress-image-to-1mb">1 MB</a>.</p>

<h2>Which format should you use?</h2>
${T(['Format', 'Best for', 'Notes'], [
  ['JPG', 'Photos, exam photos, signatures', 'Accepted everywhere. The default for forms.'],
  ['PNG', 'Screenshots, logos, text', 'Lossless and supports transparency, but large for photos.'],
  ['WebP', 'Websites', 'Usually smaller than JPG at the same quality; some old portals do not accept it.'],
  ['HEIC', 'iPhone camera photos', 'Small files, but many websites reject it. Convert with <a href="/heic-to-jpg">HEIC to JPG</a>.']])}

<h2>Mistakes that make photos blurry</h2>
<ul>
<li><b>Compressing the same file again and again.</b> Each JPG save loses a little more detail. Always start from the original photo.</li>
<li><b>Asking for a tiny size from a huge image.</b> Squeezing a 12-megapixel photo into 20 KB forces very low quality. Resize first.</li>
<li><b>Keeping screenshots as PNG.</b> A PNG screenshot of a document can be many times larger than the same image saved as JPG.</li>
<li><b>Forgetting the minimum.</b> Many exam portals have a minimum size as well as a maximum (for example 10–50 KB). The <a href="/exam-photo-resizer">Exam Photo &amp; Signature Resizer</a> keeps the file inside both limits.</li>
</ul>

<h2>Why “KB” can mean two things</h2>
<p>Some systems count 1 KB as 1,000 bytes and others as 1,024 bytes. ConvertWiz uses 1,000, which is the stricter of the two, so a file we make “under 50 KB” passes either check.</p>`,
  faq: [['Does compressing an image reduce its resolution?', 'Not necessarily. Lowering JPG quality keeps the same pixel dimensions. Resolution only drops if the size limit cannot be met by quality alone.'],
    ['Are my photos uploaded when I compress them on ConvertWiz?', 'No. Compression runs inside your browser, so the photo never leaves your phone or computer.']]
},
{
  s: 'jpg-to-png-complete-guide', upd: UPD, tools: ['jpg-to-png', 'png-to-jpg', 'image-compressor'],
  title: 'JPG vs PNG: Differences, and When to Convert JPG to PNG',
  desc: 'JPG or PNG? The real difference, why converting JPG to PNG makes files bigger but not better, and which to use for photos, logos and forms.',
  h1: 'JPG vs PNG: Which One Should You Use?',
  lead: 'JPG and PNG are the two most common image formats, and they are built for different jobs. Picking the right one saves space and avoids rejected uploads.',
  body: `
<h2>The short answer</h2>
<ul><li>Use <b>JPG</b> for photographs and for almost every online form.</li><li>Use <b>PNG</b> for screenshots, logos, diagrams and anything that needs a transparent background.</li></ul>

<h2>How they differ</h2>
${T(['', 'JPG / JPEG', 'PNG'], [
  ['Compression', 'Lossy – removes fine detail', 'Lossless – keeps every pixel'],
  ['Transparency', 'No', 'Yes'],
  ['Photo file size', 'Small', 'Large (often several times bigger)'],
  ['Sharp text and lines', 'Can show fuzzy edges', 'Stays crisp'],
  ['Accepted by forms', 'Almost always', 'Sometimes']])}
<p>JPG and JPEG are the same format; the shorter extension dates from old systems that allowed only three letters.</p>

<h2>Does converting JPG to PNG improve quality?</h2>
<p>No. PNG stores pixels without further loss, but it cannot bring back detail the JPG has already discarded. The converted PNG looks the same as the JPG and is usually much larger. Convert only when a website or app specifically requires PNG, or when you plan to edit the image many times and want to avoid repeated JPG losses.</p>
<p>Converting also does not create a transparent background. The white area behind a signature stays white in the PNG.</p>

<h2>When converting makes sense</h2>
${T(['You have', 'You need', 'Use'], [
  ['JPG', 'A portal that accepts only PNG', '<a href="/jpg-to-png">JPG to PNG</a>'],
  ['PNG screenshot or scan', 'A smaller file for a form', '<a href="/png-to-jpg">PNG to JPG</a>, then the <a href="/image-compressor">Image Compressor</a> if needed'],
  ['iPhone HEIC photo', 'A file every site accepts', '<a href="/heic-to-jpg">HEIC to JPG</a>'],
  ['Any image', 'Faster website pages', '<a href="/webp-converter">WebP Converter</a>']])}

<h2>Tips</h2>
<ul>
<li>Scanned documents saved as PNG are often huge. Converting them to JPG usually shrinks them a lot with no visible change.</li>
<li>When a PNG has transparency and you convert it to JPG, the transparent areas must be filled with a colour (normally white).</li>
<li>Keep your original files. Convert copies, so you can always go back.</li>
</ul>`,
  faq: [['Is PNG higher quality than JPG?', 'PNG never loses detail when saved, so for screenshots and graphics it looks sharper. For photos, a high-quality JPG looks the same to the eye at a fraction of the size.'],
    ['Why is my PNG so much bigger than the JPG?', 'PNG stores every pixel exactly. Photos contain millions of slightly different colours, which lossless compression cannot shrink much.']]
},
{
  s: 'dpi-checker-print-guide', upd: UPD, tools: ['dpi-checker', 'image-resizer', 'passport-photo-maker'],
  title: 'DPI Explained: What 300 DPI Means for Printing',
  desc: 'What DPI means, how to work out print size from pixels, the pixels needed for passport photos, 4×6 prints and A4, and why DPI isn\'t quality.',
  h1: 'DPI Explained: Pixels, Print Size and 300 DPI',
  lead: 'Forms and print shops often ask for “300 DPI”. Here is what that actually means, and how to check whether your image is big enough to print sharply.',
  body: `
<h2>What DPI means</h2>
<p>DPI (dots per inch), often used interchangeably with PPI (pixels per inch), tells a printer how many pixels to place in each inch of paper. It links two things:</p>
<p class="answer"><b>Print size (inches) = pixels ÷ DPI</b></p>
<p>A photo 1200 pixels wide printed at 300 DPI is 4 inches wide. The same photo printed at 150 DPI is 8 inches wide, but each inch has half as many pixels, so it looks softer up close.</p>

<h2>Changing DPI does not change the image</h2>
<p>The DPI number stored in a JPG or PNG is just a label. Changing it from 72 to 300 with the <a href="/dpi-checker">DPI Checker</a> keeps every pixel exactly the same; it only changes how large the image prints by default. If a form insists on a 300 DPI file, changing the label is enough. If a print looks blurry, though, you need <b>more pixels</b>, not a different label.</p>

<h2>Pixels needed at 300 DPI</h2>
${T(['Print size', 'Inches', 'Pixels at 300 DPI'], [
  ['Indian passport / visa photo (35 × 45 mm)', '1.38 × 1.77', '413 × 531'],
  ['Stamp-size photo (25 × 30 mm)', '0.98 × 1.18', '295 × 354'],
  ['Postcard photo', '4 × 6', '1200 × 1800'],
  ['Photo print', '5 × 7', '1500 × 2100'],
  ['A4 page', '8.27 × 11.69', '2480 × 3508']])}
<p class="note">Pixels = inches × 300, and 1 inch = 25.4 mm. For other sizes, multiply by 300 and round.</p>

<h2>Is 300 DPI always needed?</h2>
<p>300 DPI is the usual standard for photos and documents viewed at hand-held distance. Large posters and banners are seen from further away, so print shops often accept lower values for them. When in doubt, ask the printer what they need.</p>

<h2>How to check your image</h2>
<ol class="steps">
<li>Open the <a href="/dpi-checker">DPI Checker</a> and add your JPG or PNG.</li>
<li>Read the pixel size and the print size it shows at the current DPI.</li>
<li>If the pixel count is below the table above, the print will be soft at that size. Print it smaller, or use a higher-resolution original.</li>
<li>To make a print-ready passport photo at the right pixel size, use the <a href="/passport-photo-maker">Passport Photo Maker</a>.</li>
</ol>`,
  faq: [['Can I increase DPI to make a blurry photo sharper?', 'No. DPI only changes the print size label. Sharpness depends on the number of pixels in the original.'],
    ['What is 72 DPI?', 'A historical default for screens. It does not affect how an image looks on a phone or monitor; only the pixel dimensions matter there.']]
},
{
  s: 'instagram-dp-resizer-guide', upd: UPD, tools: ['instagram-dp-resizer', 'image-resizer'],
  title: 'Instagram DP Size 2026 + Post, Story & Reel Sizes',
  desc: 'The right Instagram profile picture size, why it is cropped to a circle, and current post sizes including the 3:4 grid (1080×1440) and reels.',
  h1: 'Instagram Profile Picture Size and Post Sizes (2026)',
  lead: 'Instagram shows your profile picture as a small circle and crops posts on your profile grid. Here are the sizes to use so nothing important is cut off.',
  body: `
<h2>Profile picture (DP)</h2>
<ul>
<li>Upload a <b>square</b> image. Instagram stores profile photos at 320 × 320 pixels and shows them as a small circle in the feed, comments and stories tray.</li>
<li>Uploading at <b>1080 × 1080</b> keeps it sharp after Instagram scales it down.</li>
<li>The corners are hidden by the circle, so keep your face or logo in the centre with some space around it.</li>
</ul>
<p>If your photo is not square, the <a href="/instagram-dp-resizer">Instagram DP Resizer</a> lets you either crop it or <b>fit</b> the whole photo on a coloured background, so your head is not cut off. It shows a circle preview before you download.</p>

<h2>Post sizes</h2>
${T(['Post type', 'Size (pixels)', 'Ratio'], [
  ['Portrait (fills the profile grid)', '1080 × 1440', '3:4'],
  ['Portrait (feed)', '1080 × 1350', '4:5'],
  ['Square', '1080 × 1080', '1:1'],
  ['Landscape', '1080 × 566', '1.91:1'],
  ['Story / Reel', '1080 × 1920', '9:16']])}
<p>Since 2025 the profile grid shows tall 3:4 thumbnails instead of squares, so square and 4:5 posts are trimmed slightly on your profile page. A 3:4 image appears uncropped in both the feed and the grid. Keep text and faces away from the edges either way.</p>
<p>Use the <a href="/image-resizer">Image Resizer</a> to set exact pixel sizes, for example <a href="/resize-image-to-1080x1080">1080 × 1080</a>, <a href="/resize-image-to-1080x1350">1080 × 1350</a> or <a href="/resize-image-to-1080x1920">1080 × 1920</a>.</p>

<h2>WhatsApp, Facebook and LinkedIn</h2>
<p>These apps also show profile photos as circles cut from a square. A centred 1080 × 1080 image works well on all of them.</p>

<h2>Common problems</h2>
<ul>
<li><b>Head cut off:</b> use Fit mode, or crop with more space above the head.</li>
<li><b>Blurry DP:</b> start from the original camera photo, not a screenshot or a WhatsApp-forwarded copy, which is already compressed.</li>
<li><b>Logo too small:</b> fine text disappears at circle size. Use the logo mark alone, large and centred.</li>
</ul>`,
  faq: [['What size is an Instagram profile picture?', 'Upload a square image of at least 320 × 320 pixels; 1080 × 1080 is a good choice for sharpness. It is displayed as a small circle.'],
    ['Why does my Instagram post look cropped on my profile?', 'The profile grid shows posts as 3:4 rectangles. Posts in other shapes are centre-cropped there, although the full image still shows in the feed.']]
},
{
  s: 'global-land-units-conversion-guide', upd: UPD, tools: ['land-area-converter'],
  title: 'Indian Land Units: Acre, Gaj, Guntha, Cent, Marla & Bigha',
  desc: 'Indian land units in square feet: acre, hectare, gaj, guntha, cent, ground, ankanam, marla and kanal – and why bigha differs by state.',
  h1: 'Indian Land Measurement Units Explained',
  lead: 'Property in India is measured in many local units, and the same plot can be described in acres, guntha or square yards depending on the state. This guide lists the standard values.',
  body: `
<h2>Standard conversions</h2>
${T(['Unit', 'Square feet', 'Mainly used in'], [
  ['Square yard (gaj)', '9', 'North India, Telangana, plots in cities'],
  ['Square metre', '10.764', 'Official documents, RERA, apartments'],
  ['Ankanam', '72', 'Andhra Pradesh, Telangana'],
  ['Marla', '272.25', 'Punjab, Haryana, Himachal, J&amp;K'],
  ['Cent', '435.6', 'Kerala, Tamil Nadu, Karnataka, Andhra Pradesh'],
  ['Guntha', '1,089', 'Maharashtra, Karnataka, Telangana, Gujarat'],
  ['Ground', '2,400', 'Tamil Nadu (Chennai)'],
  ['Kanal', '5,445', 'Punjab, Haryana, Himachal, J&amp;K'],
  ['Acre', '43,560', 'All over India, especially farmland'],
  ['Hectare', '1,07,639', 'Official and agricultural records']])}
<p class="note">These are the values the <a href="/land-area-converter">Land Area Converter</a> uses.</p>

<h2>Handy relationships</h2>
<ul>
<li>1 acre = 100 cents = 40 guntha = 4,840 square yards.</li>
<li>1 hectare ≈ 2.471 acres.</li>
<li>1 kanal = 20 marla.</li>
<li>1 ground ≈ 5.51 cents.</li>
</ul>

<h2>Why bigha and katha are not standard</h2>
<p>Bigha, biswa and katha are used in many northern and eastern states, but their size changes from state to state and sometimes from district to district. A bigha in one state can be several times larger than in another. That is why ConvertWiz does not give a single value for them. Check the conversion used in your local land records (the tehsil or revenue office), or the area in square metres printed on the document.</p>
<p>Marla can also vary in some areas. 272.25 sq ft is the common revenue value, but some local schemes use a smaller marla, so confirm it if the plot is in a planned colony.</p>

<h2>Tips when buying property</h2>
<ul>
<li>Compare plots using one unit, such as square feet or square metres, not the local unit.</li>
<li>For apartments, check the <b>carpet area</b> stated in the RERA registration; the “super built-up area” in advertisements is larger.</li>
<li>When a document states both a local unit and square metres, rely on the square-metre figure.</li>
</ul>`,
  faq: [['How many square feet is 1 cent?', '435.6 square feet. 100 cents make one acre.'], ['How many guntha are in an acre?', '40 guntha. One guntha is 1,089 square feet.']]
},
{
  s: 'real-time-currency-conversion-guide', upd: UPD, tools: ['currency-converter', 'gst-calculator'],
  title: 'Currency Conversion in India: Forex Markup, GST & Real Rates',
  desc: 'Why your bank\'s rate differs from Google\'s, how card forex markup and GST add about 4% abroad, and how GST on currency exchange works in India.',
  h1: 'Currency Conversion in India: What You Really Pay',
  lead: 'The exchange rate you see online is a reference rate. When you actually pay abroad, shop on a foreign website or exchange cash, banks add a margin and GST. Here is how to estimate the real cost.',
  body: `
<h2>Reference rate vs the rate you get</h2>
<p>Converters, including the <a href="/currency-converter">ConvertWiz Currency Converter</a>, show a <b>reference rate</b>: roughly the mid-point between buying and selling prices in the wholesale market. Banks, card issuers and money changers then add their own margin. That margin, not the reference rate, decides your real cost, so use converters for estimates, not as a quote.</p>

<h2>Paying by card abroad or on foreign websites</h2>
<p>When you pay in a foreign currency with an Indian debit or credit card, most issuers add a <b>forex markup</b> (often up to 3.5% of the amount) and charge <b>18% GST on that markup</b>. With a 3.5% markup, the total extra cost is about 4.13%.</p>
${T(['Step', 'Example: $200 at ₹88 per dollar'], [
  ['Amount in rupees', '₹17,600'],
  ['Forex markup (3.5%)', '₹616'],
  ['GST on markup (18%)', '₹110.88'],
  ['Total charged', '₹18,326.88']])}
<p class="note">The rate and markup here are examples. Check your card's schedule of charges – some cards charge less, and a few charge no markup at all.</p>
<p><b>Always choose to pay in the local currency.</b> If a shop or ATM offers to charge you in rupees (“dynamic currency conversion”), its own rate is usually worse than your card's.</p>

<h2>GST when you exchange currency</h2>
<p>Buying or selling foreign currency through a bank or money changer attracts 18% GST on a “value of service”, not on the whole amount. Providers either use the difference from the RBI reference rate, or a slab system:</p>
${T(['Amount exchanged', 'Value on which GST is charged'], [
  ['Up to ₹1,00,000', '1% of the amount (minimum ₹250)'],
  ['₹1,00,001 to ₹10,00,000', '₹1,000 + 0.5% of the amount above ₹1 lakh'],
  ['Above ₹10,00,000', '₹5,500 + 0.1% of the amount above ₹10 lakh (maximum ₹60,000)']])}
<p>For example, exchanging ₹1,00,000 under the slab method gives a value of ₹1,000 and GST of ₹180. Any separate commission or fee also attracts 18% GST.</p>

<h2>For freelancers paid in dollars</h2>
<ul>
<li>Compare the rupee amount that actually reached your account with the reference rate on that day. The gap is what the platform or bank kept.</li>
<li>Invoicing in the client's currency and converting through a low-margin provider is often cheaper than letting the client's bank convert.</li>
<li>Use the converter to write invoice estimates, then record the actual credited amount for your accounts.</li>
</ul>`,
  faq: [['Why is the Google rate different from my bank rate?', 'Google and other converters show a mid-market reference rate. Banks add a margin when they actually buy or sell currency, and GST applies on top.'],
    ['How often does the ConvertWiz converter update?', 'Reference rates refresh once a day. They are indicative and not meant for trading.']]
},
{
  s: 'text-to-speech-accessibility-guide', upd: UPD, tools: ['text-to-speech', 'word-counter'],
  title: 'Text to Speech in Hindi & English: Free Voices Guide',
  desc: 'How free browser text to speech works, how to add Hindi and Indian English voices on Android, iPhone and Windows, and the best ways to use it.',
  h1: 'Text to Speech in Hindi and English: A Practical Guide',
  lead: 'Text to speech reads any text aloud. It helps with proofreading, studying on the move, learning pronunciation and reading for people with low vision or dyslexia.',
  body: `
<h2>How it works</h2>
<p>The <a href="/text-to-speech">ConvertWiz Text to Speech</a> tool uses the voices already installed on your device. Nothing is sent to a server, and it works without an account. Because the voices belong to your phone or computer, the list – and how natural they sound – differs between Android, iPhone and Windows.</p>

<h2>Getting Hindi and Indian English voices</h2>
${T(['Device', 'Where to add voices'], [
  ['Android', 'Settings → Accessibility → Text-to-speech output → Preferred engine settings → Install voice data. Choose Hindi (India) or English (India).'],
  ['iPhone / iPad', 'Settings → Accessibility → Spoken Content → Voices. Download Hindi or English (India) voices.'],
  ['Windows 11', 'Settings → Time &amp; language → Speech → Manage voices → Add voices.']])}
<p class="note">Menu names can differ slightly between phone brands and versions. After adding a voice, reload the ConvertWiz page so it appears in the list.</p>

<h2>Useful ways to use it</h2>
<ul>
<li><b>Proofreading:</b> hearing your essay, email or SOP read aloud makes missing words and clumsy sentences obvious.</li>
<li><b>Revision:</b> listen to your notes while commuting.</li>
<li><b>Pronunciation:</b> hear how an English or Hindi word is spoken by a native voice.</li>
<li><b>Accessibility:</b> people with low vision, dyslexia or tired eyes can listen instead of reading.</li>
</ul>

<h2>Tips for clearer speech</h2>
<ul>
<li>Use proper punctuation. Commas and full stops create the natural pauses.</li>
<li>A speed slightly below normal is easier to follow for long passages.</li>
<li>Write numbers and abbreviations the way they should be spoken if a voice reads them oddly (for example “rupees 500” instead of “Rs.500”).</li>
<li>Use the matching voice for each language. An English voice cannot read Devanagari text properly.</li>
</ul>

<h2>Limits</h2>
<p>Browsers do not let websites record system voices, so the tool can read aloud but cannot save an MP3 file. For long documents, split the text into sections so you can pause and resume easily. The <a href="/word-counter">Word Counter</a> shows how long a text will take to read.</p>`,
  faq: [['Is ConvertWiz text to speech free?', 'Yes. It uses the voices built into your device, with no sign-up and no limits.'],
    ['Why do I not see a Hindi voice?', 'Your device has no Hindi voice installed yet. Add one in your phone or computer settings, then reload the page.']]
},
{
  s: 'qr-code-marketing-business-guide', upd: UPD, tools: ['qr-code-generator'],
  title: 'QR Codes for Shops in India: UPI, Wi-Fi & WhatsApp',
  desc: 'Make and print QR codes for UPI payments, guest Wi-Fi, WhatsApp and menus. Static vs dynamic codes, print size, testing and safety tips.',
  h1: 'QR Codes for Small Businesses: A Practical Guide',
  lead: 'A printed QR code lets customers pay, join your Wi-Fi or message you on WhatsApp with one scan. This guide covers the useful types and how to print them so they scan every time.',
  body: `
<h2>Static and dynamic QR codes</h2>
<ul>
<li><b>Static</b> QR codes store the information (a UPI ID, a link, Wi-Fi details) inside the pattern itself. They work forever and need no account. The <a href="/qr-code-generator">ConvertWiz QR Code Generator</a> makes static codes, with no tracking.</li>
<li><b>Dynamic</b> QR codes point to a short link run by a service, so the destination can be changed and scans counted. They stop working if the service or subscription ends.</li>
</ul>
<p>For a payment, Wi-Fi or WhatsApp code that will not change, static is simpler and cannot expire.</p>

<h2>Useful QR codes for a shop</h2>
${T(['QR type', 'What the customer gets', 'Tip'], [
  ['UPI payment', 'Their UPI app opens with your UPI ID and name filled in, and optionally an amount', 'Test it with a ₹1 payment before printing'],
  ['Wi-Fi', 'Their phone joins your network without typing the password', 'Use a separate guest network'],
  ['WhatsApp', 'A chat with your number opens, optionally with a message typed', 'Good for orders and enquiries'],
  ['Link', 'Your menu, Google review page or catalogue opens', 'Use a link that will not change']])}

<h2>UPI QR codes: things to know</h2>
<ul>
<li>A QR made from your UPI ID works in any UPI app – Google Pay, PhonePe, Paytm or BHIM.</li>
<li>Banks and payment apps may treat a personal UPI ID differently from a merchant account. If you receive many payments, ask your bank about a merchant QR, which may also come with payment alerts.</li>
<li>Check that the name shown in the customer's app is yours when you test.</li>
<li>Inspect printed codes regularly. Fraudsters sometimes paste their own QR stickers over a shop's code.</li>
</ul>

<h2>Printing so it scans reliably</h2>
<ul>
<li><b>Size:</b> on a counter or table, around 2.5 cm or larger works for most phones. Make it bigger if people will scan from further away, such as a wall poster.</li>
<li><b>Contrast:</b> dark code on a light background. Avoid light-on-dark or low-contrast colour pairs.</li>
<li><b>Quiet zone:</b> leave a blank margin around the code. Do not let text or borders touch it.</li>
<li><b>Test:</b> scan the printed copy with two or three different phones before printing many.</li>
<li>Add a short line of text such as “Scan to pay” or “Scan for Wi-Fi” so people know what to expect.</li>
</ul>`,
  faq: [['Do ConvertWiz QR codes expire?', 'No. They are static, so the details are stored in the code itself and keep working as long as the details are valid.'],
    ['Can I see how many people scanned my QR code?', 'Not with a static code. Scan counts need a dynamic QR service that routes each scan through its own link.']]
},
{
  s: 'word-counter-writing-guide', upd: UPD, tools: ['word-counter', 'case-converter'],
  title: 'Word & Character Limits: Essays, Instagram, X, LinkedIn',
  desc: 'How words and characters are counted, reading time, and current limits for X, Instagram, LinkedIn and Google snippets – with tips to trim text.',
  h1: 'Word and Character Limits: A Writer\'s Guide',
  lead: 'Assignments, application essays and social media posts all have length limits. Here is how counting works, the common limits, and how to trim text without losing meaning.',
  body: `
<h2>How words and characters are counted</h2>
<ul>
<li><b>Words</b> are groups of characters separated by spaces. This works for English, Hindi and other Indian languages written with spaces.</li>
<li><b>Characters</b> can be counted with or without spaces. Social media limits usually include spaces, emojis and punctuation.</li>
<li>The <a href="/word-counter">Word Counter</a> shows words, characters, sentences, paragraphs, reading time and the most-used keywords as you type.</li>
</ul>

<h2>Reading time</h2>
<p>ConvertWiz estimates reading time at 200 words per minute, a typical pace for careful reading. A 1,000-word article takes about 5 minutes. Speaking is slower, so a 2-minute speech is usually around 250–300 words.</p>

<h2>Social media limits</h2>
${T(['Platform', 'Limit', 'Good to know'], [
  ['X (Twitter)', '280 characters', 'Paid accounts can post longer, but 280 is the standard'],
  ['Instagram caption', '2,200 characters', 'Only about the first 125 show before “more”'],
  ['Instagram bio', '150 characters', ''],
  ['LinkedIn post', '3,000 characters', 'The first two or three lines show before “see more”']])}
<p>Put the important part first: on every platform the beginning of the post is what most people see.</p>

<h2>Search results (for websites and blogs)</h2>
<p>Google shortens titles and descriptions by on-screen width, not by an exact character count. As a rough guide, titles of about 50–60 characters and descriptions of about 150–160 characters are usually shown in full.</p>

<h2>Essays, SOPs and applications</h2>
<p>Universities and scholarship programmes set their own limits, and they vary widely. Always follow the number on the official instructions page. If the limit is in characters, check whether spaces are included.</p>

<h2>How to cut words without losing meaning</h2>
<ul>
<li>Remove filler such as “very”, “really”, “in order to” and “basically”.</li>
<li>Replace phrases with single words: “due to the fact that” → “because”.</li>
<li>Delete sentences that repeat a point already made.</li>
<li>Prefer active sentences: “The team built the app” instead of “The app was built by the team”.</li>
<li>Use the keyword list to spot words you repeat too often.</li>
</ul>`,
  faq: [['Does the word counter work for Hindi?', 'Yes. Words are separated by spaces, so Hindi, Tamil, Kannada and other scripts are counted correctly.'],
    ['Are spaces counted as characters?', 'The tool shows both counts. Most social media limits include spaces.']]
}
,
{
  s: 'ctc-to-in-hand-salary-explained', upd: '2026-12-23', tools: ['salary-calculator', 'income-tax-calculator'],
  title: 'CTC vs In-Hand Salary: Why Your Take-Home Is Lower',
  desc: 'What is inside your CTC, which parts never reach your bank account, and how to estimate monthly take-home before you accept an offer.',
  h1: 'CTC vs In-Hand Salary: Why Your Take-Home Is Lower',
  lead: 'An offer letter says "12 LPA", but the amount that arrives each month is much smaller. This guide explains where the difference goes, so you can read any offer with confidence.',
  body: `
<h2>What CTC actually means</h2>
<p>CTC stands for cost to company. It is everything the employer spends on you in a year, not what you receive. Part of it is paid to you every month, part is paid to you once a year, and part never touches your account at all because it goes to the provident fund, insurance or gratuity.</p>
<h2>The usual parts of a CTC</h2>
${T(['Part', 'What it is', 'Do you get it monthly?'], [
['Basic salary', 'The core pay. PF, gratuity and some allowances are calculated from it.', 'Yes'],
['HRA and allowances', 'House rent and other allowances. HRA may be partly exempt from tax if you pay rent.', 'Yes'],
['Employer PF', 'The employer&rsquo;s share of provident fund. It is saved for you but not paid out.', 'No, it goes to your PF account'],
['Gratuity', 'A benefit paid when you leave after the qualifying period of service.', 'No'],
['Insurance and benefits', 'Group health cover, meal cards and similar items.', 'Not as cash'],
['Variable pay or bonus', 'Depends on company and personal performance, often paid quarterly or yearly.', 'Only if paid; may be lower than the target']])}
<h2>What is taken out of the amount you receive</h2>
<ul>
<li><b>Employee PF.</b> Your own contribution to provident fund, deducted from the monthly pay. It is your money, saved for later.</li>
<li><b>Professional tax.</b> A small state tax charged in some states.</li>
<li><b>Income tax (TDS).</b> Your employer deducts tax every month based on your estimated yearly income and the tax regime you chose.</li>
</ul>
<h2>Why two people with the same CTC can take home different amounts</h2>
<ul>
<li>A higher share of variable pay lowers the monthly amount, because the variable part is paid later and only if targets are met.</li>
<li>A higher basic raises PF and gratuity, which lowers the monthly cash but increases what you save.</li>
<li>The old and new tax regimes can give different tax, depending on your deductions and rent.</li>
</ul>
<h2>How to estimate your take-home before you accept</h2>
<ol>
<li>Ask for the salary breakup, not just the CTC figure.</li>
<li>Find out how much of the CTC is variable and how it is paid.</li>
<li>Enter the numbers in the <a href="/salary-calculator">Salary Calculator</a>, which shows the monthly and yearly in-hand amount.</li>
<li>Compare the tax under both regimes with the <a href="/income-tax-calculator">Income Tax Calculator</a>.</li>
</ol>
<p>The result is an estimate. Your payslip can differ because of the company&rsquo;s policies, the state you work in, and any declarations you submit. Please confirm important figures with your HR team.</p>`,
  faq: [['Is in-hand salary the same as CTC divided by 12?', 'No. Dividing CTC by 12 ignores employer PF, gratuity, insurance, variable pay and tax, so the real monthly amount is lower.'],
    ['Does the variable pay come every month?', 'Usually not. It is often paid quarterly or yearly and depends on performance, so plan your monthly budget on the fixed part.'],
    ['Which tax regime should I choose?', 'It depends on your deductions and rent. Calculate the tax under both regimes before you declare your choice to your employer.']]
},
{
  s: 'sip-vs-fd-vs-ppf', upd: '2026-12-23', tools: ['sip-calculator', 'fd-calculator', 'ppf-calculator'],
  title: 'SIP vs FD vs PPF: How They Work and How to Compare Them',
  desc: 'A plain comparison of SIP, fixed deposit and PPF: risk, lock-in, tax treatment and a worked example, so you can pick based on your goal.',
  h1: 'SIP vs FD vs PPF: How to Compare Them',
  lead: 'These three are the most common ways Indians save, and they work very differently. This guide compares them on the points that matter: risk, lock-in, tax and how the money grows.',
  body: `
<h2>The three in one table</h2>
${T(['', 'SIP (mutual fund)', 'Fixed deposit', 'PPF'], [
['What it is', 'A fixed amount invested every month in a mutual fund', 'A lump sum kept with a bank for a fixed period at a fixed rate', 'A government savings scheme with a 15-year account'],
['Returns', 'Not fixed; they rise and fall with the market', 'Fixed when you open the deposit', 'Rate set by the government and reviewed every quarter'],
['Risk', 'Highest of the three', 'Low', 'Very low'],
['Lock-in', 'Depends on the fund type', 'Fixed tenure; early withdrawal usually has a penalty', '15 years, with limited partial withdrawals after the early years'],
['Tax', 'Gains are taxed when you sell, under the rules for that fund type', 'Interest is added to your income and taxed at your slab', 'Interest and maturity are tax-free; deposit deduction applies under the old regime']])}
<h2>A worked example</h2>
<p>These figures come from the ConvertWiz calculators and assume the rate stays the same, which real products rarely do.</p>
<ul>
<li><b>SIP:</b> ₹5,000 a month at an assumed 12% a year for 10 years: you invest ₹6,00,000 and the estimate is about ₹11,61,695. Over 20 years the estimate is about ₹49,95,740 on ₹12,00,000 invested.</li>
<li><b>FD:</b> ₹1,00,000 at 7% for 5 years with quarterly compounding grows to about ₹1,41,478.</li>
<li><b>PPF:</b> ₹1,50,000 a year at an assumed 7.1% for 15 years gives about ₹40,68,209 on ₹22,50,000 deposited.</li>
</ul>
<p>The numbers are not comparable like for like, because the SIP rate is an assumption and the PPF and FD rates change over time. They show how each product behaves, not which one will win.</p>
<h2>Which one fits which goal?</h2>
<ul>
<li><b>Money needed in 1–3 years</b> (fees, a deposit): an FD keeps the amount predictable.</li>
<li><b>Long-term goals, 7 years or more</b> (retirement, a child&rsquo;s education): equity SIPs have historically had more room to grow, but with the risk of falling in value along the way.</li>
<li><b>Safe long-term saving with tax-free interest:</b> PPF suits people who want certainty and can leave the money alone.</li>
</ul>
<p>Many people use more than one. Try your own numbers in the <a href="/sip-calculator">SIP</a>, <a href="/fd-calculator">FD</a> and <a href="/ppf-calculator">PPF</a> calculators. This is general information, not investment advice; a SEBI-registered adviser can look at your situation.</p>`,
  faq: [['Is SIP safer than FD?', 'No. A SIP invests in the market, so the value can go down as well as up. An FD gives a fixed return set when you open it.'],
    ['Can I withdraw PPF money early?', 'Partial withdrawals are allowed after a few years under the scheme rules, but the account is meant to run for 15 years.'],
    ['Do the calculators guarantee these returns?', 'No. They show what would happen at the rate you enter. Market-linked returns are never guaranteed.']]
},
{
  s: 'prepare-pdf-for-online-form', upd: '2026-12-23', tools: ['compress-pdf', 'merge-pdf', 'jpg-to-pdf'],
  title: 'How to Prepare a PDF for an Online Form (Size, Pages, Password)',
  desc: 'A step-by-step way to turn phone photos into one clear PDF under the portal size limit, and the checks that stop an upload from failing.',
  h1: 'How to Prepare a PDF for an Online Form',
  lead: 'Job, exam and admission portals often reject documents for small reasons: a file too big, pages in the wrong order, or a password they cannot open. This is the order that avoids most of those problems.',
  body: `
<h2>Step 1: Read the exact requirement</h2>
<p>Note three things from the notification: the maximum size (and any minimum), the file type, and whether one combined file or separate files are wanted. Keep the notification open while you work.</p>
<h2>Step 2: Get clear pages</h2>
<ul>
<li>Scan in good light, with the page flat and the whole page inside the frame.</li>
<li>Do not use filters that darken the page; they make text harder to read after compression.</li>
<li>If a page is sideways, fix it with <a href="/rotate-pdf">Rotate PDF</a>.</li>
</ul>
<h2>Step 3: Make one PDF</h2>
<ol>
<li>Photos of pages: join them with <a href="/jpg-to-pdf">JPG to PDF</a>.</li>
<li>Several PDFs: combine them in the right order with <a href="/merge-pdf">Merge PDF</a>.</li>
<li>Extra pages the form does not ask for: remove them with <a href="/split-pdf">Split PDF</a>.</li>
</ol>
<h2>Step 4: Reduce the size last</h2>
<p>Compress only once, after the pages are final. Use <a href="/compress-pdf">Compress PDF</a> and type the limit from the notification. Compressing the same file repeatedly lowers the quality each time, so keep your original.</p>
<h2>Step 5: Check before you upload</h2>
<ul>
<li>Open the PDF and zoom in on a signature, a stamp and the smallest text.</li>
<li>Check the size on your phone against the limit.</li>
<li>Use a simple file name with letters, numbers and a hyphen.</li>
<li>If the portal cannot open locked files, remove the password with <a href="/unlock-pdf">Unlock PDF</a>. When emailing a document with your PAN or Aadhaar, add a password with <a href="/protect-pdf">Protect PDF</a> and share it separately.</li>
</ul>
<p>All these tools run in your browser, so your documents are not uploaded to ConvertWiz.</p>`,
  faq: [['What if the portal says the PDF is too large even after compressing?', 'Remove pages you do not need, or scan again at a lower resolution of around 150–200 DPI, then compress.'],
    ['Should I upload a photo or a PDF?', 'Follow the notification. If it asks for a PDF, convert your photos with JPG to PDF instead of uploading images.'],
    ['Why does my PDF look blurry after compressing?', 'A strict size limit forces lower image quality. Scan at a sensible resolution and send only the pages needed so the limit is easier to meet.']]
},
{
  s: 'cgpa-to-percentage-how-it-works', upd: '2026-12-23', tools: ['cgpa-to-percentage'],
  title: 'CGPA to Percentage: Formulas and Why Universities Differ',
  desc: 'How CGPA is converted to percentage, the CBSE formula with an example, and why you should always use the formula your own university or employer accepts.',
  h1: 'CGPA to Percentage: How the Conversion Works',
  lead: 'Many applications ask for a percentage even when your result is a CGPA. This guide shows the common formula, a worked example and the one rule that matters most: use the method your university states.',
  body: `
<h2>The most quoted formula</h2>
<p>For the 10-point scale, CBSE states that the indicative percentage of marks is 9.5 times the CGPA. For example, a CGPA of 8.4 gives 8.4 × 9.5 = 79.8%.</p>
<h2>Other universities use other rules</h2>
<p>There is no single national formula. Some universities multiply by 10, some use a different multiplier, and some subtract a small number before multiplying. The result for the same CGPA can differ by several percentage points. The <a href="/cgpa-to-percentage">CGPA to Percentage calculator</a> lists the official formulas it knows, with the source, and also accepts your own multiplier.</p>
<h2>How to choose the right one</h2>
<ol>
<li>Check your marksheet or the university website for a stated conversion formula.</li>
<li>Check the notification you are applying to; some employers and institutes give their own rule.</li>
<li>If neither says anything, ask the admissions or HR office which method they accept.</li>
</ol>
<h2>When a certificate is better than a calculation</h2>
<p>Many universities issue an equivalence certificate that states the percentage. If an application asks for one, use it instead of your own calculation, because an official figure cannot be questioned later.</p>
<p>The calculator gives an estimate for planning. It does not replace the formula or certificate your university provides.</p>`,
  faq: [['What is the CBSE formula for CGPA to percentage?', 'CBSE states that the overall indicative percentage is the CGPA multiplied by 9.5.'],
    ['Is the CGPA multiplied by 10 the same everywhere?', 'No. Some universities use it, but others use different rules, so use the one your university states.'],
    ['Can I write the converted percentage on a job application?', 'Only if the application allows it. Where possible, attach the university&rsquo;s own conversion statement.']]
}

];
