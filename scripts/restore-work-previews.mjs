import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const base = path.resolve(__dirname, "../src/assets/Works");

const projects = [
  "skoutdoorz",
  "muradrealty",
  "scabrasive",
  "ibannboo",
  "huanball",
  "ptfemachinery",
  "gxsbd",
];

const obsolete = [
  "air-barista",
  "arunake",
  "goaorin",
  "ovovs",
  "triyana",
  "wallefpv",
  "wokyis",
];

const width = 1672;
const height = 941;

for (const name of obsolete) {
  const dir = path.join(base, name);
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log("removed", name);
  }
}

for (const name of projects) {
  const dir = path.join(base, name);
  fs.mkdirSync(dir, { recursive: true });

  const svg = [
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">`,
    `<rect width="100%" height="100%" fill="#141414"/>`,
    `<text x="50%" y="50%" fill="#ffffff" font-family="Arial,sans-serif" font-size="48" text-anchor="middle" dominant-baseline="middle">${name}</text>`,
    `</svg>`,
  ].join("");

  await sharp(Buffer.from(svg))
    .png()
    .toFile(path.join(dir, "preview.png"));

  console.log("created", name);
}
