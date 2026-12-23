// Original help text for unit, text and developer tools (Dec 2026, AdSense "low value content" fix).
// Rules: no invented statistics or stories. Every number is a defined constant, a formula the tool uses, or a worked example checked by hand.
module.exports = {
  'length-converter': `<h2>The conversions people actually need</h2>
<p>Most length questions come down to a handful of fixed relationships. An inch is exactly 2.54 cm, so a 32-inch TV is 81.28 cm wide on the diagonal. A foot is 30.48 cm, a mile is 1.609344 km, and a kilometre is about 0.62 of a mile. Because these are exact definitions rather than measurements, the converter gives the same answer every time and you can check it with a calculator.</p>
<h2>Using it well</h2>
<ul><li><b>Convert once, round at the end.</b> If you chain conversions (inches to feet to metres) and round each step, small errors add up. Convert straight from the unit you have to the unit you need.</li>
<li><b>Check the unit on the form.</b> Passport, visa and exam forms often mix cm and pixels. Centimetres measure a physical size; pixels only matter on screen.</li>
<li><b>Shopping online?</b> Sizes quoted in inches by a foreign seller are easier to judge in cm. Convert the length, width and height separately, not the volume.</li></ul>
<p>For body height in feet and inches, the dedicated Height Converter accepts feet and inches in separate boxes, which is faster than typing 5.5 and wondering whether that means 5 ft 5 in or 5 ft 6 in.</p>`,

  'weight-converter': `<h2>Kilograms, pounds and the Indian units</h2>
<p>One kilogram is 2.20462 pounds, so a 70 kg person weighs about 154.3 lb. A pound is 453.592 grams and an ounce is 28.3495 grams. In India you will also meet the quintal (100 kg), the tonne (1,000 kg) and the tola (11.6638 g), which jewellers still use when they quote gold. This converter shows all of them at once, so you do not have to run the sum again for each unit.</p>
<h2>Where mistakes happen</h2>
<ul><li><b>Ounces are not fluid ounces.</b> An ounce here is a unit of weight. A fluid ounce measures volume; use the Volume Converter for that.</li>
<li><b>Stone is rarely used outside the UK and Ireland.</b> One stone is 14 pounds, about 6.35 kg.</li>
<li><b>Gold weights.</b> A price quoted per 10 grams and a price quoted per tola are different bases. Convert the weight first, then compare prices.</li>
<li><b>Airline baggage.</b> Limits are set in kg or lb depending on the airline. Weigh your bag in kg and convert, rather than trusting a rounded figure.</li></ul>`,

  'temperature-converter': `<h2>Celsius, Fahrenheit and Kelvin</h2>
<p>To go from Celsius to Fahrenheit, multiply by 9/5 and add 32. To go back, subtract 32 and multiply by 5/9. Kelvin is Celsius plus 273.15 and is used in science, where 0 K is the lowest temperature possible. A few anchor points help you sanity-check any result: water freezes at 0 °C (32 °F), a comfortable room is around 22 °C (72 °F), normal body temperature is about 37 °C (98.6 °F), and water boils at 100 °C (212 °F) at sea level. The scales meet at −40, where both read the same number.</p>
<h2>Practical uses</h2>
<ul><li><b>Fever readings.</b> A thermometer showing 100.4 °F is 38 °C. If a reading looks odd, confirm which scale the thermometer is set to before you worry.</li>
<li><b>Recipes and ovens.</b> Many recipes from abroad give Fahrenheit. Convert the oven setting, then check whether your oven has a fan, which usually needs a slightly lower setting.</li>
<li><b>Science homework.</b> Always use Kelvin, not Celsius, in gas-law formulas.</li></ul>
<p>The converter shows all three scales together, so one entry is enough.</p>`,

  'speed-converter': `<h2>Speed units and how they relate</h2>
<p>Road signs in India use km/h, but cars, bikes, ships and aircraft from other countries use mph and knots. The key relationships are fixed: 1 m/s equals 3.6 km/h, 1 mph is 1.609344 km/h, and 1 knot is 1.852 km/h. So 72 km/h is exactly 20 m/s, and 60 mph is about 96.6 km/h. Sound travels at roughly 343 m/s in air at 20 °C, which is about 1,235 km/h; that is why a thunderclap arrives several seconds after the lightning.</p>
<h2>When this helps</h2>
<ul><li><b>Physics and exam problems.</b> Numerical questions usually want SI units, so convert km/h to m/s before substituting into a formula.</li>
<li><b>Running pace.</b> A treadmill showing 10 km/h means a 6-minute kilometre. Convert between speed and pace before comparing training plans.</li>
<li><b>Travel and import details.</b> A vehicle brochure with a top speed in mph is easier to compare once converted.</li></ul>
<p>Enter a value in any unit and read the others from the same screen.</p>`,

  'volume-converter': `<h2>Litres, gallons and kitchen measures</h2>
<p>A litre is 1,000 millilitres. A US gallon is 3.785 litres, while a UK (imperial) gallon is 4.546 litres, which is why fuel economy figures quoted in miles per gallon differ between American and British sources. Using the wrong gallon produces an error of about 20%, so check which country the figure comes from.</p>
<h2>Tips</h2>
<ul><li><b>Cooking.</b> Cup measures differ by country too. If a recipe is in US cups, convert to millilitres once and weigh or measure by volume in your own jug.</li>
<li><b>Fuel and mileage.</b> To compare a US 30 mpg with a European figure in litres per 100 km, convert the gallon first, then the mile.</li>
<li><b>Medicine.</b> Do not use a converter to work out doses. Use the measuring device supplied with the medicine and follow the prescription.</li>
<li><b>Aquariums and tanks.</b> Volume in litres also tells you the water weight: one litre of water weighs about 1 kg.</li></ul>`,

  'data-storage-converter': `<h2>Why a "1 MB" file may not match the limit</h2>
<p>Computers count file sizes in powers of 1,024, so 1 KB is 1,024 bytes, 1 MB is 1,024 KB and 1 GB is 1,024 MB. Some websites and phone makers use powers of 1,000 instead. That is why a 1 MB upload limit can reject a file that Windows reports as 1,010 KB. The safe habit is to stay a little below the limit; this converter uses the 1,024-based values that match what your computer displays.</p>
<h2>Bits and bytes</h2>
<p>A byte is 8 bits. Internet plans are advertised in megabits per second (Mbps), while downloads are shown in megabytes per second, so a 100 Mbps connection tops out around 12.5 MB per second before overheads. A 1 GB movie file therefore needs at least 80 seconds on such a line.</p>
<ul><li>Form limits such as "100 KB" or "2 MB" are file sizes, not pixel sizes.</li>
<li>To shrink a photo or PDF to a limit, use the Image Compressor or Compress PDF tool instead of only converting units.</li></ul>`,

  'land-area-converter': `<h2>Understanding Indian land units</h2>
<p>Property in India is described in many local units, and a single plot may be quoted in square feet by the builder, gaj in a sale deed and cents or guntha in the revenue records. The fixed relationships are: 1 acre = 43,560 sq ft = 4,840 sq yd, 1 acre = 40 guntha = 100 cents, 1 guntha = 1,089 sq ft, 1 cent = 435.6 sq ft, and 1 gaj (square yard) = 9 sq ft. A hectare is 10,000 m², or about 2.471 acres.</p>
<h2>Before you trust a figure</h2>
<ul><li><b>Bigha, katha, kanal and marla vary by state.</b> There is no single value, so check the land records of your district. We list only units with a standard size.</li>
<li><b>Carpet, built-up and super built-up areas are not the same.</b> A flat's super built-up area includes a share of common areas; compare homes on carpet area.</li>
<li><b>Sq yd is not sq m.</b> Gaj means square yard (0.8361 m²), not square metre.</li>
<li><b>Check against the document.</b> For a purchase, rely on the sale deed and a survey, and use this tool only to compare numbers.</li></ul>`,

  'height-converter': `<h2>Centimetres and feet-inches</h2>
<p>Indian forms, matrimonial profiles and exam admit cards mix both formats. The rule is simple: 1 foot is 30.48 cm and 1 inch is 2.54 cm, so 5 ft 6 in is 5 × 30.48 + 6 × 2.54 = 167.64 cm. In the other direction, divide the centimetres by 2.54 to get total inches, then take the whole feet and the remainder.</p>
<h2>Common slips</h2>
<ul><li><b>5.5 ft is not 5 ft 5 in.</b> Half a foot is 6 inches, so 5.5 ft is 5 ft 6 in. Use the separate feet and inches boxes to avoid this mistake.</li>
<li><b>Rounding.</b> Government forms usually want whole centimetres; round to the nearest cm unless told otherwise.</li>
<li><b>Measure properly.</b> Stand barefoot against a wall with heels together and look straight ahead. Height measured with shoes on can be 2–3 cm higher.</li></ul>
<p>If you only need to check one value, type it in either format and read the other.</p>`,

  'ip-address-extractor': `<h2>What it does</h2>
<p>Paste any text, such as a web-server log, a firewall export, an email header or a spreadsheet column, and the tool lists every unique IPv4 address it finds. An IPv4 address is four numbers from 0 to 255 separated by dots. Strings that only look like one, such as 999.1.1.1 or a version number like 1.2.3.400, are rejected because a part is above 255.</p>
<h2>Typical uses</h2>
<ul><li><b>Log review.</b> Pull the addresses that hit your site during an incident, then look them up one by one in a reputation service.</li>
<li><b>Allow and block lists.</b> Turn a messy report into a clean list that you can paste into a firewall or hosting panel.</li>
<li><b>Email headers.</b> The Received lines contain the servers the message passed through, which helps when you trace spam.</li></ul>
<p>Remember that addresses beginning 10., 192.168. or 172.16 to 172.31 are private ranges used inside home and office networks and will not identify a visitor on the internet. Processing is done in your browser, so logs with sensitive entries are not sent anywhere.</p>`,

  'remove-duplicate-lines': `<h2>Cleaning lists in one step</h2>
<p>Duplicate lines creep into mailing lists, keyword exports, attendance sheets and phone-number lists when data is merged from several places. This tool keeps the first occurrence of each line and drops the rest. The original order is preserved unless you tick Sort A to Z, and a line at the bottom tells you how many lines went in and how many were removed.</p>
<h2>The four options</h2>
<ul><li><b>Trim spaces</b> (on by default) removes spaces at the start and end of each line, so "Ravi " and "Ravi" are treated as the same entry.</li>
<li><b>Ignore case</b> treats "ravi@example.com" and "Ravi@example.com" as duplicates. Email addresses are normally case-insensitive, so this is usually what you want for mailing lists; leave it off for case-sensitive codes or passwords.</li>
<li><b>Remove empty lines</b> (on by default) deletes blank lines.</li>
<li><b>Sort A to Z</b> orders the final list alphabetically.</li></ul>
<h2>Good habits</h2>
<p>Keep a copy of the original list before you clean it, especially when it is large, and compare the line counts before and after to confirm that the result is what you expected.</p>`,

  'case-converter': `<h2>Choosing the right case</h2>
<p>Text typed with Caps Lock on, copied from a PDF in capitals or pasted from different sources often needs fixing. Sentence case capitalises only the first letter of each sentence and suits paragraphs. Title Case capitalises the main words and suits headings and names. UPPERCASE and lowercase are useful for codes and tags. Code-friendly styles remove spaces so that a phrase can become a variable or file name.</p>
<h2>Good habits</h2>
<ul><li><b>Check names and acronyms.</b> A converter cannot know that "UPSC" or "McDonald" should stay as written. Read the result once.</li>
<li><b>Headings.</b> Style guides differ on small words such as "of" and "the"; apply the one your publication follows.</li>
<li><b>File names and URLs.</b> Lowercase with hyphens is the safest format for web addresses, as some servers treat upper and lower case as different pages.</li>
<li><b>Resumes and applications.</b> Names in all capitals read as shouting; use Title Case unless a form asks for capitals.</li></ul>`,

  'word-counter': `<h2>More than a word count</h2>
<p>The counter shows words, characters with and without spaces, sentences and paragraphs as you type, plus an estimated reading time based on 200 words per minute. Words are separated by spaces, so it works for Hindi, Tamil, Kannada and other scripts as well as English. The keyword list shows which words you repeat most, which is a quick way to spot overused terms.</p>
<h2>Where limits matter</h2>
<ul><li><b>Applications and essays.</b> Statements of purpose, scholarship essays and cover letters usually have a word limit. Paste your draft and trim until you are comfortably under.</li>
<li><b>Social posts.</b> X (Twitter) allows 280 characters for most accounts; use the character count, not the word count.</li>
<li><b>Meta descriptions.</b> Search results show roughly 120–160 characters of a description before cutting it off.</li>
<li><b>Writing speed.</b> Divide the word count by the minutes you spent to see your own pace, and use it to plan deadlines.</li></ul>
<p>Counting happens in your browser, so drafts and confidential documents stay on your device.</p>`,

  'text-to-speech': `<h2>How it works</h2>
<p>This tool uses the speech voices already built into your phone or computer, through your browser. That has two consequences. First, it works without sending your text to any server. Second, the voices depend on your device: Android, iPhone, Windows and Mac each ship different ones, and many phones include Indian English and Hindi.</p>
<h2>Getting a natural result</h2>
<ul><li><b>Choose the voice before the speed.</b> Pick a voice that matches the language of the text; a Hindi voice reading English will sound strange.</li>
<li><b>Slow down for study.</b> A speed slightly below normal helps when you are checking spelling or learning pronunciation; a faster setting suits proofreading.</li>
<li><b>Break long text into paragraphs.</b> Punctuation drives the pauses, so short sentences sound better than one long block.</li>
<li><b>Numbers and abbreviations.</b> Spell out items such as "Rs." or "No." if the voice reads them oddly.</li></ul>
<p>Browsers do not allow system voices to be saved as audio files, so the tool plays the speech but cannot download it. For accessibility, it is a quick way to listen to notes, articles or answers while you rest your eyes.</p>`,

  'color-converter': `<h2>HEX, RGB and HSL</h2>
<p>A colour on screen can be written three common ways. HEX, such as #ff6600, packs red, green and blue into six hexadecimal digits. RGB writes the same thing as three numbers from 0 to 255, so #ff6600 is rgb(255,102,0). HSL describes it as hue (the position on the colour wheel), saturation and lightness, which makes it much easier to create a lighter or darker version of the same colour. The converter accepts any of the three and shows the others, plus a row of shades.</p>
<h2>Design tips</h2>
<ul><li><b>Check contrast.</b> Accessibility guidelines (WCAG) ask for a contrast ratio of at least 4.5:1 between normal-size text and its background. Light grey on white fails even though it looks stylish.</li>
<li><b>Build a palette from one hue.</b> Keep the hue and vary lightness for buttons, hover states and backgrounds.</li>
<li><b>Short HEX.</b> #f60 is shorthand for #ff6600, and both mean the same colour.</li></ul>`,

  'meta-tag-generator': `<h2>What meta tags do</h2>
<p>The title tag and meta description are what search engines usually show for your page, and the Open Graph tags decide the title, description and image shown when the link is shared on WhatsApp, Facebook or LinkedIn. The generator builds all of them and shows a Google-style preview, so you can see whether your text will be cut off before you publish.</p>
<h2>Writing tags that work</h2>
<ul><li><b>Titles.</b> Keep them to about 60 characters, with the main topic first. Longer titles are shortened in results.</li>
<li><b>Descriptions.</b> Aim for 120–160 characters, written for a person, not a robot. Google may rewrite it, but a clear description is more likely to be used.</li>
<li><b>One page, one title.</b> Duplicate titles across pages make it harder for visitors and search engines to tell them apart.</li>
<li><b>Canonical URL.</b> Add it when the same page can be reached through more than one address.</li>
<li><b>Share image.</b> A 1200 × 630 pixel image is the usual size for link previews.</li></ul>
<p>Meta tags help search engines understand a page; they do not guarantee ranking. Good content still matters most.</p>`,

  'password-generator': `<h2>What makes a password strong</h2>
<p>Length matters more than clever substitutions. Each extra character multiplies the number of guesses an attacker needs, so a random 16-character password is far harder to crack than an 8-character one full of symbols. This generator uses your browser's cryptographic random number source, not a predictable formula, and nothing is sent to a server or saved.</p>
<h2>Using passwords safely</h2>
<ul><li><b>Use a different password for every account.</b> When one site is breached, attackers try the same password elsewhere.</li>
<li><b>Aim for 16 characters or more</b> for email, banking and anything that can reset other accounts.</li>
<li><b>Store them in a password manager</b> instead of a notes app or a paper slip left on the desk.</li>
<li><b>Turn on two-step verification</b> for email, banking and UPI apps; it protects you even if a password leaks.</li>
<li><b>Do not share passwords over chat.</b> If you must, change it afterwards.</li></ul>
<p>Pick the length and character types a site allows. If a site rejects symbols, switch them off and increase the length instead.</p>`,

  'base64-encoder': `<h2>What Base64 is, and is not</h2>
<p>Base64 turns any data, including files, into plain letters, numbers, plus and slash, so that it can travel through systems built for text, such as email, JSON and URLs. Every three bytes become four characters, so encoded data is about a third larger than the original. It is an encoding, not encryption: anyone can decode it, so never use it to hide a password or token.</p>
<h2>Common uses</h2>
<ul><li><b>Data URLs.</b> Small images can be embedded directly in CSS or HTML as data:image/png;base64,... which saves a request, though it makes pages bigger for large files.</li>
<li><b>APIs and headers.</b> HTTP Basic authentication sends "username:password" encoded in Base64, which is why it must only be used over HTTPS.</li>
<li><b>Tokens.</b> The parts of a JWT are Base64URL strings. Decoding the middle part shows its claims, which are readable by anyone holding the token.</li>
<li><b>Debugging.</b> If a decoded result looks like garbage, the data was probably binary (an image or file) rather than text.</li></ul>
<p>The tool handles Unicode text and files and runs in your browser.</p>`,

  'json-formatter': `<h2>Reading and fixing JSON</h2>
<p>JSON is the format most web services use to exchange data. Minified JSON, where everything is on one line, is hard to read; pretty-printing adds indentation so that nesting is visible, and minifying removes whitespace for smaller payloads. The formatter also validates your data and reports the line and column of the first error.</p>
<h2>The usual causes of invalid JSON</h2>
<ul><li><b>Trailing commas.</b> A comma after the last item in an object or array is not allowed.</li>
<li><b>Single quotes.</b> Keys and strings must use double quotes.</li>
<li><b>Unquoted keys.</b> {name: "Asha"} is valid JavaScript but not valid JSON; write {"name": "Asha"}.</li>
<li><b>Comments.</b> JSON has no comment syntax. Remove // and /* */ lines.</li>
<li><b>Missing brackets.</b> Every opening { or [ needs a matching closing one; the error position usually points just after the problem.</li></ul>
<p>Your data is parsed in the browser and is not uploaded, so it is fine to check API responses that contain internal fields.</p>`,

  'qr-code-generator': `<h2>Codes that keep working</h2>
<p>The QR codes made here store the information inside the code itself: a website address, a UPI payment link, a WhatsApp number or Wi-Fi details. Nothing is routed through a redirect server, so there is no expiry, no tracking and no subscription. The code keeps working as long as the information in it is still valid.</p>
<h2>Using QR codes well</h2>
<ul><li><b>Test before you print.</b> Scan the code with two different phones and, for UPI, check that your name appears in the payment app before any money moves.</li>
<li><b>Keep contrast high.</b> Dark code on a light background scans best. Light-on-dark and low-contrast colours can fail in poor light.</li>
<li><b>Leave a blank border.</b> The empty margin around the code is part of the design; do not crop it.</li>
<li><b>Size.</b> For a counter or poster, around 3 cm on each side scans from a short distance; make it larger if people scan from further away.</li>
<li><b>Pick the right type.</b> A static UPI code with your ID works for any amount, or you can pre-fill an amount for a fixed-price item.</li></ul>`,
};
