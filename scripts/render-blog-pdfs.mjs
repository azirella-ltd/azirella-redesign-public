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
import { spawn, spawnSync } from 'node:child_process';
import { mkdir, rename, unlink } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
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
  { slug: 'agents-higher-standard',       file: '07-agents-higher-standard.pdf' },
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
  const coverTmp = out.replace(/\.pdf$/, '.cover-tmp.pdf');
  const bodyTmp = out.replace(/\.pdf$/, '.body-tmp.pdf');
  console.log(`[pdfs] → ${url} → public/pdfs/${file}`);

  // Step 1: render the Azirella-branded cover page as its own PDF. Matches
  // the convention from PDFs 01-05 (which had a cover page from the earlier
  // build_pdf pipeline). Cover is rendered without the playwright
  // header/footer so its in-content branding has the page to itself.
  const title = readFrontmatterTitle(slug);
  await renderCoverPdf(browser, title, coverTmp);

  // Step 2: render the blog body (existing flow), but to a temp file. The
  // final out path is built by merging cover + body via Ghostscript below.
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
      /* Keep tables intact across page boundaries. */
      table { break-inside: avoid; page-break-inside: avoid; }
      tr { break-inside: avoid; page-break-inside: avoid; }
      thead { display: table-row-group; }
    `,
  });
  await page.emulateMedia({ media: 'screen' });
  // Give late-loading fonts/images a beat.
  await page.waitForTimeout(500);
  // Footer template: Azirella copyright + confidentiality + page numbers.
  // Required on every blog PDF; matches the convention from the earlier
  // (pre-Playwright) build_pdf pipeline that produced PDFs 01-05. See
  // CLAUDE.md "Blog PDFs" section for the requirement statement.
  const year = new Date().getFullYear();
  const footerTemplate = `
    <div style="width: 100%; padding: 0 15mm; font-size: 8.5px; color: #64748b;
                font-family: system-ui, -apple-system, sans-serif;
                display: flex; flex-direction: column; align-items: center; gap: 2px;">
      <div>&copy; ${year} Azirella Ltd. All rights reserved &middot; Strictly confidential and proprietary.</div>
      <div>Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>
    </div>
  `;
  await page.pdf({
    path: bodyTmp,
    format: 'A4',
    printBackground: true,
    margin: { top: '18mm', bottom: '22mm', left: '15mm', right: '15mm' },
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate,
  });
  await ctx.close();

  // Step 3: merge cover.pdf + body.pdf into the final file via Ghostscript.
  // The same gs pass also normalises the output (fixes the Chromium 147
  // Skia/PDF m147 rendering bug in PDF.js / Windsurf preview).
  await mergeAndNormalizePdfs([coverTmp, bodyTmp], out);

  // Clean up temp files.
  try { await unlink(coverTmp); } catch {}
  try { await unlink(bodyTmp); } catch {}

  console.log(`[pdfs]   ✓ ${file}`);
}

// Read the title field from a blog post's YAML frontmatter. Supports both
// inline ("title: ...") and block-scalar ("title: |\n  multi-line\n  ...")
// forms. The block-scalar form is used by decision-machines.md to preserve
// line breaks in the title.
function readFrontmatterTitle(slug) {
  const mdPath = path.join(repoRoot, 'src', 'content', 'blog', `${slug}.md`);
  if (!existsSync(mdPath)) return slug;
  const content = readFileSync(mdPath, 'utf-8');
  const fmMatch = content.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fmMatch) return slug;
  const lines = fmMatch[1].split('\n');
  const titleIdx = lines.findIndex(l => /^title:\s/.test(l));
  if (titleIdx < 0) return slug;
  const titleLine = lines[titleIdx];
  const inline = titleLine.replace(/^title:\s*/, '').trim();
  if (inline === '|' || inline === '>') {
    const blockLines = [];
    for (let i = titleIdx + 1; i < lines.length; i++) {
      if (lines[i].startsWith('  ')) {
        blockLines.push(lines[i].substring(2));
      } else if (lines[i].trim() === '' && i + 1 < lines.length && lines[i + 1].startsWith('  ')) {
        blockLines.push('');
      } else {
        break;
      }
    }
    return blockLines.join('\n').trim();
  }
  return inline.replace(/^["']|["']$/g, '');
}

// Render the Azirella-branded cover page as a single-page A4 PDF.
async function renderCoverPdf(browser, title, outPath) {
  const logoPath = path.join(repoRoot, 'public', 'images', 'logos', 'Azirella_logo.png');
  const logoB64 = readFileSync(logoPath).toString('base64');
  const logoDataUri = `data:image/png;base64,${logoB64}`;
  const year = new Date().getFullYear();
  const safeTitle = title
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; height: 297mm; width: 210mm; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-print-color-adjust: exact; }
  body { display: flex; flex-direction: column; padding: 18mm 15mm; }
  .header { display: flex; justify-content: space-between; align-items: baseline; }
  .header .left { color: #7c3aed; font-weight: 700; font-size: 10px; letter-spacing: 2.5px; }
  .header .right { color: #64748b; font-weight: 400; font-style: italic; font-size: 10px; }
  .main { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
  .logo { max-width: 220px; height: auto; margin-bottom: 20px; }
  .title { font-size: 38px; font-weight: 800; color: #7c3aed; margin: 12px 0 0; line-height: 1.2; white-space: pre-line; letter-spacing: -0.5px; }
  .subtitle { font-size: 14px; font-style: italic; color: #64748b; margin-top: 14px; }
  .badge { border: 2px solid #b45309; color: #b45309; padding: 10px 28px; margin: 40px 0 20px; font-size: 12px; font-weight: 700; letter-spacing: 4px; display: inline-block; }
  .divider { width: 55%; height: 1px; margin: 18px auto; background: linear-gradient(to right, transparent, #ec4899, transparent); }
  .copyright { font-size: 11px; color: #475569; line-height: 1.7; }
  .copyright .strong { font-weight: 700; color: #1e293b; }
  .copyright .warning { color: #94a3b8; font-style: italic; }
</style></head>
<body>
  <div class="header">
    <div class="left">AZIRELLA &middot; AUTONOMY</div>
    <div class="right">Confidential &mdash; for authorised recipients only</div>
  </div>
  <div class="main">
    <img class="logo" src="${logoDataUri}" alt="Azirella" />
    <div class="title">${safeTitle}</div>
    <div class="subtitle">Autonomy Platform &middot; Public Blog</div>
    <div class="badge">CONFIDENTIAL</div>
    <div class="divider"></div>
    <div class="copyright">
      <span class="strong">&copy; ${year} Azirella Ltd. All rights reserved worldwide.</span><br>
      <span class="warning">Strictly confidential and proprietary &mdash; do not distribute.</span>
    </div>
  </div>
</body></html>`;
  const ctx = await browser.newContext({ viewport: { width: 794, height: 1123 } });
  const page = await ctx.newPage();
  await page.setContent(html, { waitUntil: 'load' });
  await page.emulateMedia({ media: 'print' });
  await page.pdf({
    path: outPath,
    format: 'A4',
    printBackground: true,
    margin: { top: 0, bottom: 0, left: 0, right: 0 },
    displayHeaderFooter: false,
  });
  await ctx.close();
}

// Merge multiple PDFs into one and normalise via Ghostscript in a single
// pass. Concatenates inputs in order; output Producer signature is
// Ghostscript (fixes the Chromium 147 Skia/PDF m147 PDF.js rendering bug).
async function mergeAndNormalizePdfs(inputPaths, outputPath) {
  const probe = spawnSync('gs', ['--version'], { stdio: 'ignore' });
  if (probe.status !== 0) {
    console.warn(`[pdfs]   ! Ghostscript not found on PATH — falling back to body-only output`);
    await rename(inputPaths[inputPaths.length - 1], outputPath);
    return;
  }
  await new Promise((resolve, reject) => {
    const p = spawn('gs', [
      '-sDEVICE=pdfwrite',
      '-dCompatibilityLevel=1.4',
      '-dNOPAUSE',
      '-dQUIET',
      '-dBATCH',
      `-sOutputFile=${outputPath}`,
      ...inputPaths,
    ], { stdio: 'inherit' });
    p.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`gs exited ${code}`))));
  });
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
