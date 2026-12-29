// Help text for the tools added on enhancement day 29 Dec 2026 (Image Converter, JFIF to JPG, PNG to PDF).
// Same rules as about.js: original, specific, no filler.
module.exports = {
  'image-converter': `<h2>One converter for every picture format</h2>
<p>Pictures reach you in many formats: iPhone photos are HEIC, images saved from websites are often WebP or AVIF, some Windows PCs save them as JFIF, screenshots are PNG, and old scanners make BMP files. Most upload forms in India accept only JPG (sometimes PNG or PDF), and they reject the rest without saying why. Add the files here, pick the format the form wants, and download. Up to 10 files can be converted at a time, and with more than one file you get a single ZIP instead of many downloads.</p>
<h2>Which output to pick</h2>
<table><thead><tr><th>Output</th><th>Best for</th><th>Keep in mind</th></tr></thead><tbody>
<tr><td>JPG</td><td>Exam and job forms, WhatsApp, email</td><td>Transparent areas become white. A file that is already JPEG (.jpeg, .jfif, .jpe) is only renamed to .jpg, so no quality is lost.</td></tr>
<tr><td>PNG</td><td>Screenshots, logos, text images, stickers</td><td>Lossless and keeps transparency, but photos become larger.</td></tr>
<tr><td>WebP</td><td>Your own website or blog</td><td>Usually smaller than JPG at the same look; some older apps and forms do not accept it.</td></tr>
<tr><td>ICO</td><td>Website favicon, desktop shortcut icon</td><td>One .ico file with 16, 32, 48 and 256 px sizes inside. Start from a square picture so nothing looks squeezed.</td></tr>
<tr><td>PDF</td><td>Forms that want a document, sending several photos as one file</td><td>All images go into one A4 PDF, one per page, in the order you added them. For margins and page options use <a href="/jpg-to-pdf">JPG to PDF</a>.</td></tr>
</tbody></table>
<h2>Good to know</h2>
<ul><li><b>GIF and animated WebP:</b> only the first frame is converted.</li>
<li><b>Size limits:</b> converting changes the format, not the KB limit. If the form also has a size limit, run the result through <a href="/reduce-image-size-in-kb">Reduce image size in KB</a>, or use the <a href="/exam-photo-resizer">exam photo resizer</a> for pixel size and KB together.</li>
<li><b>Only .jpeg vs .jpg?</b> The <a href="/jpeg-to-jpg">JPEG to JPG</a> page does just that, and <a href="/heic-to-jpg">HEIC to JPG</a> is set up for iPhone photos.</li>
<li><b>Privacy:</b> the pictures are decoded and saved by your own browser. Nothing is uploaded, so ID cards and certificates stay on your phone.</li></ul>`,

  'jfif-to-jpg': `<h2>What a JFIF file is</h2>
<p>JFIF stands for JPEG File Interchange Format. A .jfif file is an ordinary JPEG photo with a different ending: on some Windows PCs, pictures saved from Chrome or Edge get the .jfif extension because of a Windows file-type setting, and some apps and phones save them that way too. Upload forms that check the name for ".jpg" then refuse the file, and many phones cannot rename it.</p>
<h2>What this tool does</h2>
<ul><li><b>Real JPEG inside (almost every .jfif):</b> the file is saved again with a .jpg name, byte for byte. The picture, its size in KB and its quality do not change.</li>
<li><b>Something else inside:</b> if a file named .jfif is really a PNG, WebP or another format, it is properly converted to JPG at the quality you set.</li>
<li><b>Many files:</b> add several at once and use Download all.</li></ul>
<h2>Still rejected by the form?</h2>
<p>The name is now right, so the cause is usually the size: check the KB limit and the pixel size in the notice, then use <a href="/reduce-image-size-in-kb">Reduce image size in KB</a> or the <a href="/exam-photo-resizer">exam photo resizer</a>. For other formats (HEIC, WebP, AVIF, BMP) use the <a href="/image-converter">Image Converter</a>.</p>`,

  'png-to-pdf': `<h2>PNG pages stay sharp</h2>
<p>PNG is how phones and computers save screenshots, and many scanning apps use it too. When a form or office wants a PDF, add the PNG files here: each becomes one page, in the order you set, and the PNG picture is placed in the PDF without JPG compression, so small text in screenshots stays crisp.</p>
<h2>Choosing the page</h2>
<ul><li><b>A4 portrait</b> for documents, marksheets and receipts that may be printed.</li>
<li><b>A4 landscape</b> for wide screenshots, such as a laptop screen or a spreadsheet.</li>
<li><b>Same as image</b> when every page should be exactly the size of the picture.</li></ul>
<h2>If the PDF is too large</h2>
<p>Lossless PNG pages can make a big file. If the portal has a limit, compress the finished PDF to the exact size with <a href="/compress-pdf-to-200kb">compress PDF to 200 KB</a> or another size on <a href="/compress-pdf">Compress PDF</a>. JPG photos can be added together with PNG files; for photos only, <a href="/jpg-to-pdf">JPG to PDF</a> does the same job.</p>`,
};
