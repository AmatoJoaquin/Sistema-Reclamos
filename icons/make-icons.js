// Genera los PNG de icon-source.svg sin dependencias (Node + zlib).
// Uso, desde esta carpeta: node make-icons.js
// Dibuja las mismas formas del SVG con distancias firmadas y suavizado 4x4.
const fs = require("fs");
const zlib = require("zlib");

const BG = [14, 111, 122];
const sdRound = (x, y, cx, cy, hw, hh, r) => {
  const qx = Math.abs(x - cx) - hw + r, qy = Math.abs(y - cy) - hh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
};
const sdSeg = (x, y, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy);
};
// Devuelve [fondo (0-1), trazo blanco (0-1)] en coordenadas del SVG (512x512).
function sample(x, y, cfg) {
  const s = cfg.scale;
  const u = (x - 256) / s + 256, v = (y - 256) / s + 256; // el dibujo se achica hacia el centro (zona segura)
  const bg = cfg.radius ? (sdRound(x, y, 256, 256, 256, 256, cfg.radius) <= 0 ? 1 : 0) : 1;
  const ticket = Math.abs(sdRound(u, v, 256, 256, 140, 100, 36)) <= 12 ? 1 : 0;
  const c1 = sdSeg(u, v, [190, 260], [236, 306]) <= 14, c2 = sdSeg(u, v, [236, 306], [326, 206]) <= 14;
  return [bg, ticket || c1 || c2 ? 1 : 0];
}
function png(size, cfg) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const N = 4, k = 512 / size;
  for (let py = 0; py < size; py++) {
    raw[py * (size * 4 + 1)] = 0;
    for (let px = 0; px < size; px++) {
      let bg = 0, fg = 0;
      for (let sy = 0; sy < N; sy++) for (let sx = 0; sx < N; sx++) {
        const r = sample((px + (sx + 0.5) / N) * k, (py + (sy + 0.5) / N) * k, cfg);
        bg += r[0]; fg += r[1] * r[0];
      }
      bg /= N * N; fg /= N * N;
      const o = py * (size * 4 + 1) + 1 + px * 4;
      for (let i = 0; i < 3; i++) raw[o + i] = Math.round(bg > 0 ? (BG[i] * (bg - fg) + 255 * fg) / bg : 0);
      raw[o + 3] = Math.round(bg * 255);
    }
  }
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let i = 0; i < 8; i++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const td = Buffer.concat([Buffer.from(type), data]);
    const c = Buffer.alloc(4); c.writeUInt32BE(crc(td));
    return Buffer.concat([len, td, c]);
  };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}

const any = { scale: 1, radius: 112 };       // esquinas redondeadas como el SVG
const full = { scale: 1, radius: 0 };        // iOS aplica su propio redondeo
const maskable = { scale: 0.7, radius: 0 };  // contenido dentro del 70% central
[["icon-192.png", 192, any], ["icon-512.png", 512, any], ["icon-maskable-512.png", 512, maskable], ["apple-touch-icon.png", 180, full], ["favicon-32.png", 32, any]]
  .forEach(([name, size, cfg]) => fs.writeFileSync(__dirname + "/" + name, png(size, cfg)));
