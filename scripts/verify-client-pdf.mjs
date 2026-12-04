import { readFileSync, writeFileSync, statSync } from "node:fs";
import sharp from "sharp";
const path = "client-presentation/Dapur-25-Ringkasan-Progres.pdf";
const data = readFileSync(path);
const source = data.toString("latin1");
const pageCount = (source.match(/\/Type \/Page\b/g) ?? []).length;
const xrefOffset = Number(source.match(/startxref\n(\d+)/)?.[1]);
if (!source.startsWith("%PDF-1.4") || pageCount !== 12 || source.slice(xrefOffset, xrefOffset + 4) !== "xref") throw new Error("PDF structure verification failed");
const images = [...source.matchAll(/\/Subtype \/Image[\s\S]*?\/Filter \/DCTDecode \/Length (\d+) >>\nstream\n/g)];
if (images.length !== pageCount) throw new Error(`Expected ${pageCount} embedded page images; found ${images.length}`);
for (let index = 0; index < images.length; index++) {
  const imageStart = images[index].index + images[index][0].length;
  const imageLength = Number(images[index][1]);
  const jpeg = data.subarray(imageStart, imageStart + imageLength);
  const meta = await sharp(jpeg).metadata();
  if (meta.format !== "jpeg" || meta.width !== 1600 || meta.height !== 1131) throw new Error(`Invalid rendered page image ${index + 1}`);
  const preview = await sharp(jpeg).png().toBuffer();
  writeFileSync(`client-presentation/final-check-page-${String(index + 1).padStart(2, "0")}.png`, preview);
}
console.log(`Verified ${pageCount} PDF pages and ${images.length} decodable full-resolution embedded images; ${statSync(path).size} bytes`);
