import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const WIDTH = 1200;
const HEIGHT = 630;

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      const mask = -(crc & 1);
      crc = (crc >>> 1) ^ (0xedb88320 & mask);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n >>> 0, 0);
  return b;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const len = u32(data.length);
  const crc = u32(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([len, typeBuf, data, crc]);
}

function clampByte(n) {
  return Math.max(0, Math.min(255, n | 0));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function draw() {
  const rgba = Buffer.alloc(WIDTH * HEIGHT * 4);

  // Background gradient: #070a12 -> #0b1224
  const top = { r: 0x07, g: 0x0a, b: 0x12 };
  const bottom = { r: 0x0b, g: 0x12, b: 0x24 };

  for (let y = 0; y < HEIGHT; y++) {
    const t = y / (HEIGHT - 1);
    const r = clampByte(lerp(top.r, bottom.r, t));
    const g = clampByte(lerp(top.g, bottom.g, t));
    const b = clampByte(lerp(top.b, bottom.b, t));
    for (let x = 0; x < WIDTH; x++) {
      const i = (y * WIDTH + x) * 4;
      rgba[i + 0] = r;
      rgba[i + 1] = g;
      rgba[i + 2] = b;
      rgba[i + 3] = 255;
    }
  }

  // Helper: alpha-blend solid RGBA over existing pixel
  function blendPixel(i, sr, sg, sb, sa) {
    const a = sa / 255;
    const dr = rgba[i + 0];
    const dg = rgba[i + 1];
    const db = rgba[i + 2];
    rgba[i + 0] = clampByte(dr * (1 - a) + sr * a);
    rgba[i + 1] = clampByte(dg * (1 - a) + sg * a);
    rgba[i + 2] = clampByte(db * (1 - a) + sb * a);
  }

  function fillRect(x0, y0, w, h, r, g, b, a) {
    const x1 = Math.min(WIDTH, x0 + w);
    const y1 = Math.min(HEIGHT, y0 + h);
    for (let y = Math.max(0, y0); y < y1; y++) {
      for (let x = Math.max(0, x0); x < x1; x++) {
        const i = (y * WIDTH + x) * 4;
        blendPixel(i, r, g, b, a);
      }
    }
  }

  // Glass panel + header bar (keeps editor-ish feel)
  fillRect(80, 96, 1040, 438, 255, 255, 255, 16);
  fillRect(80, 96, 1040, 52, 255, 255, 255, 10);

  // Accent divider bar (cyan -> violet-ish approximation as a simple two-tone)
  fillRect(110, 462, 490, 2, 0x22, 0xd3, 0xee, 220);
  fillRect(600, 462, 490, 2, 0xa7, 0x8b, 0xfa, 220);

  return rgba;
}

function encodePng(rgba) {
  // Raw image data: each row prefixed by filter byte 0
  const raw = Buffer.alloc((WIDTH * 4 + 1) * HEIGHT);
  for (let y = 0; y < HEIGHT; y++) {
    const rowStart = y * (WIDTH * 4 + 1);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, y * WIDTH * 4, (y + 1) * WIDTH * 4);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(WIDTH, 0);
  ihdr.writeUInt32BE(HEIGHT, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type: RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const idat = deflateSync(raw, { level: 9 });

  const signature = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  ]);

  return Buffer.concat([
    signature,
    chunk("IHDR", ihdr),
    chunk("IDAT", idat),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const png = encodePng(draw());
const outPath = resolve(process.cwd(), "public", "og.png");
writeFileSync(outPath, png);
console.log(`Wrote ${outPath} (${WIDTH}x${HEIGHT})`);

