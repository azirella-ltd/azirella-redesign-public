// scripts/render-blog-pdfs.mjs
//
// Regenerate the static PDF copies of blog posts in public/pdfs/.
//
// Usage:
//   npm run pdfs                     # render every manifest entry
//   npm run pdfs -- agentic-inversion  # render only one slug
//   npm run pdfs -- --no-server      # use an already-running preview at PORT
//
// Notes:
//   * Boots `astro build` (if dist/ is missing) and `astro preview` itself.
//   * Each entry maps a content-collection slug to the canonical numbered
//     filename in public/pdfs/. Add new entries here when you publish a new
//     post that should also exist as a PDF download.
//   * Requires playwright (devDependency). After cloning: `npm install`.

import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

// slug (= content-collection filename without extension) → public/pdfs/<file>
// Numbering preserves the original published-collateral order. Add new posts
// at the next available number. Posts not in this list don't get a PDF.
const MANIFEST = [
  { slug: 'why-we-built-autonomy',        file: '01-why-we-built-autonomy.pdf' },
  { slug: 'agentic-inversion',            file: '02-agentic-inversion-supply-chain.pdf' },
  { slug: 'stop-using-averages',          file: '03-stop-using-averages-safety-stock.pdf' },
  { slug: 'decision-flow-problem',        file: '04-decision-flow-problem.pdf' },
  { slug: 'tacit-knowledge-is-your-moat', file: '05-tacit-knowledge-is-your-moat.pdf' },
  { slug: 'decision-machines',            file: '06-decision-machines.pdf' },
];

const PORT = Number(process.env.RENDER_PDF_PORT || 4321);
const BASE = `http://127.0.0.1:${PORT}`;

const argv = process.argv.slice(2);
const skipServer = argv.includes('--no-server');
const onlySlug = argv.find((a) => !a.startsWith('--'));

let serverProc = null;

async function waitFor(url, timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const r = await fetch(url);
      if (r.ok || r.status === 404) return;
    } catch {
      // server not up yet
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Server at ${url} did not start within ${timeoutMs}ms`);
}

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { cwd: repoRoot, stdio: 'inherit', ...opts });
    p.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(' ')} exited ${code}`))));
  });
}

async function startServer() {
  if (skipServer) {
    console.log(`[pdfs] --no-server: expecting a preview server already at ${BASE}`);
    await waitFor(BASE);
    return;
  }
  const dist = path.join(repoRoot, 'dist');
  if (!existsSync(dist)) {
    console.log('[pdfs] dist/ missing — running `astro build` ...');
    await run('npx', ['astro', 'build']);
  }
  console.log(`[pdfs] starting \`astro preview\` on port ${PORT} ...`);
  serverProc = spawn('npx', ['astro', 'preview', '--port', String(PORT)], {
    cwd: repoRoot,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  serverProc.stdout.on('data', (d) => process.stdout.write(`[preview] ${d}`));
  serverProc.stderr.on('data', (d) => process.stderr.write(`[preview] ${d}`));
  await waitFor(BASE);
}

function stopServer() {
  if (serverProc && !serverProc.killed) serverProc.kill();
}

async function renderOne(browser, { slug, file }) {
  const url = `${BASE}/blog/${slug}/`;
  const out = path.join(repoRoot, 'public', 'pdfs', file);
  console.log(`[pdfs] → ${url} → public/pdfs/${file}`);
  const ctx = await browser.newContext({
    viewport: { width: 1024, height: 1400 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  const resp = await page.goto(url, { waitUntil: 'networkidle' });
  if (!resp || !resp.ok()) {
    throw new Error(`fetch ${url} returned ${resp ? resp.status() : 'no response'}`);
  }
  // Strip chrome that doesn't belong in a PDF download (top nav, footer, the
  // back-to-blog link, the bottom CTA). Keep the article body and figures.
  await page.addStyleTag({
    content: `
      header, nav, footer, [data-no-print], .no-print { display: none !important; }
      a[href="/blog"] { display: none !important; }
      /* Tighten the hero/section padding so the title isn't pushed onto its own page. */
      section.relative.overflow-hidden { padding-top: 1.5rem !important; padding-bottom: 0.5rem !important; }
      .section-padding { padding-top: 1rem !important; padding-bottom: 1rem !important; }
      .dot-pattern { display: none !important; }
      /* Drop the CTA block at the end. */
      section:has(> div > a[href*="contact"]),
      section[class*="bg-gradient"]:last-of-type { display: none !important; }
      body { background: white !important; }
      /* Avoid awkward breaks inside figures. */
      svg, blockquote, figure, .rounded-2xl { break-inside: avoid; }
    `,
  });
  await page.emulateMedia({ media: 'screen' });
  // Give late-loading fonts/images a beat.
  await page.waitForTimeout(500);
  await page.pdf({
    path: out,
    format: 'A4',
    printBackground: true,
    margin: { top: '18mm', bottom: '18mm', left: '15mm', right: '15mm' },
    displayHeaderFooter: false,
  });
  await ctx.close();
  console.log(`[pdfs]   ✓ ${file}`);
}

(async () => {
  await mkdir(path.join(repoRoot, 'public', 'pdfs'), { recursive: true });
  const entries = onlySlug ? MANIFEST.filter((m) => m.slug === onlySlug) : MANIFEST;
  if (entries.length === 0) {
    throw new Error(
      `No manifest entry for slug "${onlySlug}". ` +
      `Either fix the slug or add it to MANIFEST in scripts/render-blog-pdfs.mjs.`,
    );
  }
  await startServer();
  const browser = await chromium.launch();
  try {
    for (const entry of entries) {
      await renderOne(browser, entry);
    }
  } finally {
    await browser.close();
    stopServer();
  }
})().catch((err) => {
  console.error('[pdfs] FAILED:', err.message);
  stopServer();
  process.exit(1);
});
