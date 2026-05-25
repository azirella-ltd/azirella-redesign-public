// Renders the LinkedIn cover image for the decision-machines blog post.
// Outputs public/images/social/decision-machines-cover.png at 1280x720.
//
// Usage:  node scripts/build-cover-decision-machines.mjs
//
// The Azirella logo at public/images/logos/Azirella_logo.png is embedded
// as base64 so the SVG renders identically regardless of working directory.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const logoB64 = readFileSync('public/images/logos/Azirella_logo.png').toString('base64');
const logoDataUri = `data:image/png;base64,${logoB64}`;

// Modern, confident sans-serif. Inter is the target; falls back to DejaVu
// Sans / Liberation Sans / system-ui on Linux render hosts. Heavy weights
// (800/900) for the title give a tech-brand feel; subhead in regular weight.
const FONT = "Inter, 'Inter Tight', 'DejaVu Sans', 'Liberation Sans', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fafaf9"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#bg)"/>
  <rect x="0" y="0" width="1280" height="6" fill="#7c3aed"/>
  <text x="80" y="80" fill="#64748b" font-family="${FONT}" font-weight="600" font-size="14" letter-spacing="3">AZIRELLA  /  BLOG</text>
  <text x="640" y="245" text-anchor="middle" fill="#0f172a" font-family="${FONT}" font-weight="900" font-size="92" letter-spacing="-2">From Prediction Machine</text>
  <text x="640" y="350" text-anchor="middle" fill="#7c3aed" font-family="${FONT}" font-weight="900" font-size="92" letter-spacing="-2">to Decision Machine</text>
  <rect x="500" y="395" width="280" height="6" rx="3" fill="#7c3aed"/>
  <text x="640" y="490" text-anchor="middle" fill="#475569" font-family="${FONT}" font-weight="500" font-size="28">LLMs are still just Prediction Machines.</text>
  <text x="640" y="530" text-anchor="middle" fill="#0f172a" font-family="${FONT}" font-weight="700" font-size="28">Supply Chain Planning needs Decision Machines.</text>
  <line x1="80" y1="638" x2="1200" y2="638" stroke="#e2e8f0" stroke-width="1"/>
  <image href="${logoDataUri}" x="80" y="652" width="120" height="48" preserveAspectRatio="xMidYMid meet"/>
  <text x="640" y="685" text-anchor="middle" fill="#64748b" font-family="${FONT}" font-weight="500" font-size="14" letter-spacing="1">azirella.com / blog / decision-machines</text>
</svg>`;

writeFileSync('public/images/social/decision-machines-cover.svg', svg);

await sharp(Buffer.from(svg))
  .resize(1280, 720)
  .png({ compressionLevel: 9 })
  .toFile('public/images/social/decision-machines-cover.png');

console.log('Wrote public/images/social/decision-machines-cover.png (1280x720)');
console.log('Wrote public/images/social/decision-machines-cover.svg (with embedded logo)');
