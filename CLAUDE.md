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
- **Deploy**: `npx wrangler pages deploy dist --project-name azirella-com`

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

## Development Commands

```bash
npm run dev        # Astro dev server (http://localhost:4321)
npm run build      # Production build to dist/
npm run preview    # Preview built site locally

npx wrangler pages deploy dist --project-name azirella-com   # Deploy
```

## Deployment Notes

- The live custom domain is `azirella.com` (apex) + `www.azirella.com`
- Cloudflare zone ID: `7063348376580c0c648fde5b2dbedeed`
- **Never** commit a Cloudflare API token to the repo. Use `wrangler login`
  locally or a scoped env var in CI.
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
