import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SOURCE = path.join(ROOT, 'public/uploads/1024x1024bb.png');
const OUT = path.join(ROOT, 'public');

const GREEN = '#2dbb54';
const WHITE = '#ffffff';

async function flattenOnto(background, size) {
  return sharp(SOURCE)
    .resize(size, size)
    .flatten({ background })
    .png()
    .toBuffer();
}

async function main() {
  await mkdir(OUT, { recursive: true });

  // Standard favicons (flattened onto white, browsers render these on light chrome)
  const sizes = [16, 32, 48];
  const buffers = await Promise.all(sizes.map((s) => flattenOnto(WHITE, s)));
  await Promise.all([
    writeFile(path.join(OUT, 'favicon-16x16.png'), buffers[0]),
    writeFile(path.join(OUT, 'favicon-32x32.png'), buffers[1])
  ]);

  const ico = await pngToIco(buffers);
  await writeFile(path.join(OUT, 'favicon.ico'), ico);

  // Apple touch icon (no transparency allowed)
  const appleIcon = await flattenOnto(WHITE, 180);
  await writeFile(path.join(OUT, 'apple-touch-icon.png'), appleIcon);

  // Android / manifest icons
  const android192 = await flattenOnto(WHITE, 192);
  const android512 = await flattenOnto(WHITE, 512);
  await writeFile(path.join(OUT, 'android-chrome-192x192.png'), android192);
  await writeFile(path.join(OUT, 'android-chrome-512x512.png'), android512);

  // Open Graph / Twitter share image (1200x630): dark backdrop, brand glow, icon + tagline
  const OG_W = 1200;
  const OG_H = 630;
  const background = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${OG_W}" height="${OG_H}">
      <defs>
        <radialGradient id="glow" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stop-color="#1f4a2c" />
          <stop offset="100%" stop-color="#12261a" />
        </radialGradient>
      </defs>
      <rect width="${OG_W}" height="${OG_H}" fill="url(#glow)" />
      <text x="50%" y="497" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="30" fill="#eaf5ee">Paketi putuju s lakoćom.</text>
      <text x="50%" y="540" text-anchor="middle" font-family="Arial, sans-serif" font-weight="400" font-size="22" fill="#9fc4ab">senviaapp.com</text>
    </svg>
  `);

  const logoSize = 300;
  const logo = await sharp(SOURCE).resize(logoSize, logoSize).png().toBuffer();
  const ogImage = await sharp(background)
    .composite([{ input: logo, left: Math.round((OG_W - logoSize) / 2), top: 68 }])
    .png()
    .toBuffer();
  await writeFile(path.join(OUT, 'og-image.png'), ogImage);

  // Web app manifest
  const manifest = {
    name: 'Senvia',
    short_name: 'Senvia',
    description: 'Senvia povezuje pošiljatelje s vozačima koji već putuju prema istoj destinaciji.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2dbb54',
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ]
  };
  await writeFile(path.join(OUT, 'site.webmanifest'), JSON.stringify(manifest, null, 2));

  console.log('Icons and social image generated in', OUT);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
