import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const logoPath = join(root, 'src/assets/logos/simplytech-logo.png');
const logoB64 = readFileSync(logoPath).toString('base64');

const ogSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6E77DF"/>
      <stop offset="55%" stop-color="#7B83E3"/>
      <stop offset="100%" stop-color="#EEF1FF"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="0" y="0" width="1200" height="8" fill="#36B7A4"/>
  <image href="data:image/png;base64,${logoB64}" x="350" y="180" width="500" height="120" preserveAspectRatio="xMidYMid meet"/>
  <text x="600" y="380" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#FFFFFF" text-anchor="middle" opacity="0.95">
    Enterprise Technology Solutions
  </text>
  <text x="600" y="430" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="#EEF1FF" text-anchor="middle" letter-spacing="6">
    CLEAN • SMART • EFFECTIVE
  </text>
  <text x="600" y="520" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#1F2937" text-anchor="middle" opacity="0.7">
    simplytech.com
  </text>
</svg>
`;

await sharp(Buffer.from(ogSvg))
  .png()
  .toFile(join(root, 'public/og-image.png'));

await sharp(logoPath)
  .resize(32, 32, { fit: 'inside', background: { r: 255, g: 255, b: 255, alpha: 0 } })
  .png()
  .toFile(join(root, 'public/favicon-32x32.png'));

console.log('Generated public/og-image.png and public/favicon-32x32.png');
