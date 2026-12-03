# azirella.com — Project Rules for Claude Code

Marketing and content site for **Azirella Ltd** — publisher of the Autonomy
product family (Autonomy-SCP, Autonomy-TMS, Autonomy-CRM). This repo is the
**external-facing website** only; product code lives in sibling repos.

## Scope — what belongs here, what does NOT

**Belongs here:** marketing pages, thought-leadership blog posts, product
overview pages, case studies, solution pages (manufacturer / distributor /
retailer), learn/ explainer pages, brand assets, lead-capture forms,
Cloudflare Pages deployment config.

**Does NOT belong here:**
- Product implementation code — that goes in the relevant product repo
- Screenshots of unreleased features — wait until the feature ships in prod
- Customer-identifying data — all testimonials/case studies pass legal review
- API keys, Cloudflare tokens, analytics secrets — secrets live outside the repo

If you find yourself copying code from an Autonomy product repo into this
site, **stop** — link to the product repo's docs or write a synthesised
overview instead. The marketing site must never leak implementation detail.

## Tech Stack

- **Framework**: Astro 5 (SSG, MDX-powered content collections)
- **Styling**: Tailwind 3.4 + `@tailwindcss/typography`
- **Images**: Sharp (automatic Astro image pipeline)
- **Hosting**: Cloudflare Pages (project `azirella-com`, custom domain `azirella.com`)
- **Deploy**: `npm run deploy` ([scripts/deploy.sh](scripts/deploy.sh)): builds, then Direct Uploads `dist/` with Wrangler

## Content Conventions

- Pages in [src/pages/](src/pages/) are routes; name them kebab-case
- Blog and long-form content in [src/content/](src/content/) as `.md` / `.mdx`
  with frontmatter validated by [src/content.config.ts](src/content.config.ts)
- Reusable UI in [src/components/](src/components/); never inline styles that
  belong in a component
- Brand voice: confident, specific, evidence-first. No "revolutionary",
  "cutting-edge", "best-in-class" filler. Claims need numbers or examples.
- All outbound links to product repos use the azirella-ltd GitHub org URL

### Content collections

Only the `blog` collection is currently active. The `learn`, `products`, and
`solutions` collections were defined in `content.config.ts` historically but
never had a `src/content/<name>/` directory or any `getCollection` callers,
so they emitted glob-loader warnings on every build/dev start. Removed on
**2026-05-05** as part of the blog → content-collection migration.

If you want to reintroduce one of those collections (e.g., a real `/learn/`
content tree replacing the hand-coded `src/pages/learn/*.astro` pages):

1. Re-add the `defineCollection` block to [src/content.config.ts](src/content.config.ts).
2. Create `src/content/<name>/` and put at least one `.md` / `.mdx` file in it
   *before* you run `npm run build` (an empty directory still produces the
   glob-loader warning).
3. Add a route file (e.g., `src/pages/learn/[...slug].astro`) that calls
   `getCollection('<name>')`.

Never define a collection without populating it — the warning is loud, gets
ignored, and masks real misconfigurations.

## Diagram Standards

Inline SVG diagrams across the site (blog posts, learn pages, platform pages) follow these rules. They exist because the light-theme migration left dark-mode SVGs unreadable on white, and a later shrink-the-wrapper round dropped text below 9pt. Keeping the rules in one place stops the drift.

**Font-size: ≥ 11 in viewBox units.** Renders at ≈9pt against the prose width. Below 11 is illegible at normal viewing distance — no captions or footnotes at 7–10.

**Text fill: `#334155` (slate-700) or darker.** Never `#475569` (slate-600) or lighter for any `<text>` fill. Body, captions, sub-headings, footnotes — all the same dark slate. Muted greys read on dark backdrops; on white they fade out.

**Wrapper for figures:**

```html
<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 N" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
    ...
  </svg>
  <p class="text-center text-sm italic text-gray-500 mt-2">Optional attribution caption.</p>
</div>
```

- viewBox: `700` units wide is the established convention; height varies.
- Do **not** add `max-w-*` to the wrapper — full prose width keeps text legible.
- Do **not** add blank lines inside the `<div>` wrapper — per CommonMark, a blank line ends a block-level HTML element, and Astro's parser will then re-parse the SVG markup as Markdown text. (Was the bug behind empty white boxes on first deploy of the Tacit Knowledge / Your ERP diagrams.)
- Plain `.md` content collection files (no MDX) — inline SVG only, no Astro components.

**Palette (use these exact hex values):**

- Backdrop rect: fill `#f8fafc` / stroke `#cbd5e1`
- Body text: `#334155`
- Blue: text `#1d4ed8` / fill `#dbeafe` / stroke `#3b82f6`
- Purple: text `#6d28d9` / fill `#ede9fe` / stroke `#7c3aed`
- Green: text `#15803d` / fill `#dcfce7` / stroke `#22c55e`
- Amber: text `#b45309` / fill `#fef3c7` / stroke `#f59e0b`
- Red: text `#b91c1c` / fill `#fee2e2` / stroke `#ef4444`
- Slate-muted baseline ("third-party / Company A / 100% bar"): fill `#f1f5f9` / stroke `#cbd5e1` / text `#334155`

**Round corners:** `rx="6"` chips · `rx="8"` cells · `rx="12"` outer frames.

**Pre-merge audit (zero hits in your changed files):**

```bash
grep -rIE 'font-size="([0-9]|10)(\.[0-9]+)?"|fill="#475569"' src/ | head
```

**Blank-line-in-SVG guard** (catches the empty-white-box bug class at commit time):

A canonical pre-commit hook at [scripts/git-hooks/pre-commit](scripts/git-hooks/pre-commit) runs [scripts/check-svg-blank-lines.mjs](scripts/check-svg-blank-lines.mjs) against any staged `.md` / `.mdx` and fails the commit if it finds a blank line inside a `<div class="my-... rounded-2xl ...">` figure wrapper that contains an `<svg>`. Manual check: `npm run lint:svg`.

On a fresh clone, install the hook locally (`.git/hooks/` is not version-controlled):

```bash
cp scripts/git-hooks/pre-commit .git/hooks/pre-commit && chmod +x $_
```

The hook is local-only. CI does not currently run this check; if the hook is bypassed the build still succeeds but the published page renders the figure as an empty white box.

## Development Commands

```bash
npm run dev        # Astro dev server (http://localhost:4321)
npm run build      # Production build to dist/
npm run preview    # Preview built site locally

npm run deploy                         # Build + deploy to production (must be on main, clean tree)
npm run deploy -- --preview            # Preview deploy, alias = current branch
npm run deploy -- --preview=NAME       # Preview deploy with a chosen alias
npm run deploy -- --dry-run            # Checks + build only, no upload
npm run deploy -- --help               # All options (--skip-build, --allow-dirty)
```

## Blog PDFs (`public/pdfs/`)

The numbered PDFs under [public/pdfs/](public/pdfs/) (`01-why-we-built-autonomy.pdf`, etc.) are static copies of the corresponding blog posts that the marketing team links to as downloadable collateral. They are **not** auto-rebuilt; if you edit a post in [src/content/blog/](src/content/blog/), the PDF goes stale until you regenerate it.

Regenerate with the Playwright-driven script:

```bash
npm install                     # first time, picks up the playwright devDependency
npm run pdfs:install            # first time, installs the headless Chromium binary
npm run pdfs                    # render every post in the manifest
npm run pdfs -- agentic-inversion   # render only one slug
```

The slug → filename manifest lives at the top of [scripts/render-blog-pdfs.mjs](scripts/render-blog-pdfs.mjs); add a new entry there when you publish a post that should also have a PDF download.

The script runs `astro build` (if `dist/` is missing) and boots `astro preview` itself, so you don't need to start the server separately. Set `RENDER_PDF_PORT` if 4321 is in use, or pass `--no-server` to point at a preview server you've already started.

### Branding requirement (non-negotiable)

Every blog PDF MUST carry, on every page:

- `© <YEAR> Azirella Ltd. All rights reserved · Strictly confidential and proprietary.`
- `Page N of M` (centred under the copyright line)

The [render-blog-pdfs.mjs](scripts/render-blog-pdfs.mjs) script enforces this via `displayHeaderFooter: true` + a footer template. Do not disable it. The convention was inherited from an earlier (pre-Playwright) Python pipeline and the PDFs 01-05 still carry it; the May 10 2026 Playwright rewrite initially lost the footer, and the 2026-05-25 patch restored it after a missing-branding incident on the decision-machines post.

### Ghostscript normalisation pass (non-negotiable)

After Playwright writes the PDF, the script post-processes it through Ghostscript:

```
gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dNOPAUSE -dQUIET -dBATCH \
   -sOutputFile=<tmp>.pdf <out>.pdf
```

This exists because Chromium 147's Skia/PDF m147 output triggers a rendering bug in PDF.js (used by Windsurf, VS Code preview, GitHub renderer, and some other inline viewers) where the page appears rotated 90° clockwise even though the file is structurally portrait. The Ghostscript pass rewrites the file with a producer signature PDF.js handles correctly. The PDF is still functionally portrait for compliant viewers (Adobe Reader, Chrome PDFium, Preview) before or after the gs pass; the rewrite is a normalisation, not a correctness fix.

If Ghostscript is missing from PATH, the render script warns and continues; the PDF will still be valid but may display rotated in some inline previewers. Install with `sudo apt install ghostscript` on Debian/Ubuntu.

## Deployment Notes

- The live custom domain is `azirella.com` (apex) + `www.azirella.com`
- Cloudflare zone ID: `7063348376580c0c648fde5b2dbedeed`
- **Never** commit a Cloudflare API token to the repo. Use `npx wrangler login`
  locally, or set `CLOUDFLARE_API_TOKEN` (Pages:Edit scope) + `CLOUDFLARE_ACCOUNT_ID`
  in CI. A CI workflow only needs to run `npm ci && npm run deploy`.
- `dist/` and `node_modules/` are .gitignored — do not commit them

## What to check before a production deploy

1. `npm run build` completes without warnings
2. No unpublished product screenshots in [public/images/](public/images/)
3. No draft posts with `draft: true` in frontmatter leaking to prod
4. Outbound Autonomy product links still resolve

## Specialised sub-agents available

- `content-reviewer` — checks brand voice, claim specificity, broken links
- `seo-checker` — validates titles, meta descriptions, structured data
- See [.claude/agents/](.claude/agents/)

## Guardrails

Bash hook at [.claude/hooks/validate-bash.sh](.claude/hooks/validate-bash.sh)
blocks:
- `rm -rf` on anything outside `dist/` or `node_modules/`
- `git push --force` / `git push -f`
- `wrangler pages deploy` without an explicit `--project-name azirella-com` argument
