import { readFileSync, writeFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const brandDir = new URL("../site/assets/brand/", import.meta.url);
const mark = readFileSync(new URL("usahai-mark.svg", brandDir), "utf8");

for (const size of [16, 64]) {
  const png = new Resvg(mark, { fitTo: { mode: "width", value: size } }).render().asPng();
  if (png.readUInt32BE(16) !== size || png.readUInt32BE(20) !== size) {
    throw new Error(`Logo preview expected ${size}×${size}`);
  }
  console.log(`usahai-mark.svg preview: ${size}×${size}`);
}

function render(sourceName, targetName, width, height = width) {
  const source = readFileSync(new URL(sourceName, brandDir), "utf8");
  const png = new Resvg(source, { fitTo: { mode: "width", value: width } }).render().asPng();
  const actualWidth = png.readUInt32BE(16);
  const actualHeight = png.readUInt32BE(20);
  if (actualWidth !== width || actualHeight !== height) {
    throw new Error(`${targetName}: expected ${width}×${height}, got ${actualWidth}×${actualHeight}`);
  }
  writeFileSync(new URL(targetName, brandDir), png);
  console.log(`${targetName}: ${actualWidth}×${actualHeight}`);
}

render("usahai-mark.svg", "favicon-32.png", 32);
render("usahai-mark.svg", "apple-touch-icon.png", 180);
render("usahai-mark.svg", "icon-192.png", 192);
render("usahai-mark.svg", "icon-512.png", 512);
render("og-image.svg", "og-image.png", 1200, 630);
