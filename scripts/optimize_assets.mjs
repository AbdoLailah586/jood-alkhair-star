import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceLogo = path.join(root, 'WhatsApp Image 2026-12-19 at 11.49.56 PM.jpeg');
const publicDir = path.join(root, 'public');
const logosDir = path.join(publicDir, 'logos');
const pwaDir = path.join(publicDir, 'pwa');

fs.mkdirSync(logosDir, { recursive: true });
fs.mkdirSync(pwaDir, { recursive: true });

async function buildLogoAssets() {
  const meta = await sharp(sourceLogo).metadata();
  const w = meta.width || 1600;
  const h = meta.height || 1600;
  console.log(`Source logo dimensions: ${w}x${h}`);

  // 1. Full logo WebP / JPG (trimmed gently with cream canvas)
  await sharp(sourceLogo)
    .resize(1024, 1024, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(path.join(publicDir, 'logo-full.webp'));

  await sharp(sourceLogo)
    .resize(1024, 1024, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 90 })
    .toFile(path.join(publicDir, 'logo-full.jpg'));

  // 2. Detect the circular crest bounding box automatically by scanning non-cream pixels in top 72%
  const raw = await sharp(sourceLogo).raw().toBuffer({ resolveWithObject: true });
  const { data, info } = raw;
  const ch = info.channels;
  let minX = info.width, maxX = 0, minY = info.height, maxY = 0;
  const scanMaxY = Math.floor(info.height * 0.67);
  for (let y = 0; y < scanMaxY; y++) {
    for (let x = 0; x < info.width; x++) {
      const idx = (y * info.width + x) * ch;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2];
      // Background is warm cream (#f6f5f2); detect gold ring & inner crest tightly
      if (r < 220 || g < 215 || b < 200) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const cx = Math.round((minX + maxX) / 2);
  const cy = Math.round((minY + maxY) / 2);
  const radius = Math.round(Math.max(maxX - minX, maxY - minY) / 2) + 2;
  const cropLeft = Math.max(0, cx - radius);
  const cropTop = Math.max(0, cy - radius);
  const cropSize = Math.min(radius * 2, info.width - cropLeft, info.height - cropTop);
  console.log(`Detected crest bbox: x=${minX}..${maxX}, y=${minY}..${maxY} -> square ${cropLeft},${cropTop} size=${cropSize}`);

  // Build circular alpha mask so outside the gold crest ring is fully transparent
  const maskSvg = Buffer.from(
    `<svg width="${cropSize}" height="${cropSize}" viewBox="0 0 ${cropSize} ${cropSize}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${cropSize / 2}" cy="${cropSize / 2}" r="${cropSize / 2 - 4}" fill="#ffffff"/>
    </svg>`
  );

  const emblemBuf = await sharp(sourceLogo)
    .extract({ left: cropLeft, top: cropTop, width: cropSize, height: cropSize })
    .composite([{ input: maskSvg, blend: 'dest-in' }])
    .png()
    .toBuffer();

  // Save crisp emblem assets
  await sharp(emblemBuf).resize(512, 512).png({ compressionLevel: 9 }).toFile(path.join(publicDir, 'logo-emblem.png'));
  await sharp(emblemBuf).resize(512, 512).webp({ quality: 92 }).toFile(path.join(publicDir, 'logo-emblem.webp'));
  await sharp(emblemBuf).resize(256, 256).webp({ quality: 92 }).toFile(path.join(publicDir, 'logo-sm.webp'));
  await sharp(emblemBuf).resize(256, 256).png({ compressionLevel: 9 }).toFile(path.join(publicDir, 'logo.png'));
  await sharp(emblemBuf).resize(192, 192).webp({ quality: 88 }).toFile(path.join(publicDir, 'logo-watermark-sm.webp'));
  await sharp(emblemBuf).resize(64, 64).png({ compressionLevel: 9 }).toFile(path.join(publicDir, 'logo-icon.png'));
  await sharp(emblemBuf).resize(32, 32).png({ compressionLevel: 9 }).toFile(path.join(publicDir, 'favicon.png'));

  // Minimal PNG-based ICO wrapper (modern browsers accept PNG payload inside .ico)
  const png32 = await sharp(emblemBuf).resize(32, 32).png().toBuffer();
  const icoHeader = Buffer.alloc(6);
  icoHeader.writeUInt16LE(0, 0);
  icoHeader.writeUInt16LE(1, 2);
  icoHeader.writeUInt16LE(1, 4);
  const icoEntry = Buffer.alloc(16);
  icoEntry.writeUInt8(32, 0);
  icoEntry.writeUInt8(32, 1);
  icoEntry.writeUInt8(0, 2);
  icoEntry.writeUInt8(0, 3);
  icoEntry.writeUInt16LE(1, 4);
  icoEntry.writeUInt16LE(32, 6);
  icoEntry.writeUInt32LE(png32.length, 8);
  icoEntry.writeUInt32LE(22, 12);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), Buffer.concat([icoHeader, icoEntry, png32]));

  // Apple touch icon & PWA icons on warm cream background
  const makeSquareIcon = async (size, outPath) => {
    const pad = Math.round(size * 0.08);
    const inner = await sharp(emblemBuf).resize(size - pad * 2, size - pad * 2).png().toBuffer();
    await sharp({
      create: { width: size, height: size, channels: 4, background: { r: 247, g: 245, b: 238, alpha: 1 } }
    })
      .composite([{ input: inner, left: pad, top: pad }])
      .png({ compressionLevel: 9 })
      .toFile(outPath);
  };
  await makeSquareIcon(180, path.join(publicDir, 'apple-touch-icon.png'));
  await makeSquareIcon(192, path.join(pwaDir, 'icon-192.png'));
  await makeSquareIcon(512, path.join(pwaDir, 'icon-512.png'));

  // 3. OG Social Share Card (1200x630) with rich emerald & gold framing
  // Sample corner pixel color for seamless OG card background
  const bgR = data[0], bgG = data[1], bgB = data[2];
  const bgHex = `#${bgR.toString(16).padStart(2, '0')}${bgG.toString(16).padStart(2, '0')}${bgB.toString(16).padStart(2, '0')}`;
  const logoCenter = await sharp(sourceLogo).resize(540, 540, { fit: 'inside' }).png().toBuffer();
  const ogBg = Buffer.from(
    `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="${bgHex}"/>
      <rect x="24" y="24" width="1152" height="582" rx="28" fill="none" stroke="#c29b48" stroke-width="4" opacity="0.75"/>
      <rect x="38" y="38" width="1124" height="554" rx="20" fill="none" stroke="#0e3b2b" stroke-width="2" opacity="0.28"/>
    </svg>`
  );
  await sharp(ogBg)
    .composite([{ input: logoCenter, gravity: 'center' }])
    .jpeg({ quality: 90 })
    .toFile(path.join(publicDir, 'logo-og.jpg'));

  // Also copy emblem into /logos/ for theme variants compatibility
  fs.copyFileSync(path.join(publicDir, 'logo-emblem.webp'), path.join(logosDir, 'jood-emblem.webp'));
  fs.copyFileSync(path.join(publicDir, 'logo-emblem.png'), path.join(logosDir, 'jood-emblem.png'));

  // 4. Optimize any generated images in public/images/ into WebP as well
  const imgDir = path.join(publicDir, 'images');
  if (fs.existsSync(imgDir)) {
    const files = fs.readdirSync(imgDir).filter(f => /\.(jpe?g|png)$/i.test(f));
    for (const file of files) {
      const full = path.join(imgDir, file);
      const base = file.replace(/\.(jpe?g|png)$/i, '');
      await sharp(full)
        .resize(1600, 1200, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(imgDir, `${base}.webp`));
    }
    console.log(`Optimized ${files.length} editorial images to WebP.`);
  }

  console.log('All Jood Al-Khair Star logo & icon assets built successfully!');
}

buildLogoAssets().catch(err => {
  console.error('Asset optimization failed:', err);
  process.exit(1);
});
