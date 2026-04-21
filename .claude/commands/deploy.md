Build and deploy the Astro site to Cloudflare Pages.

1. Run `npm run build` and confirm it completes without warnings
2. Verify `dist/` was produced
3. Check `git status` — if there are uncommitted changes, ask the user
   whether to commit or deploy current state
4. Deploy with `npx wrangler pages deploy dist --project-name azirella-com`
5. After deploy completes, curl both domains and report status:
   - `https://azirella.com`
   - `https://www.azirella.com`
   - `https://azirella-com.pages.dev` (Cloudflare preview)

If any step fails, stop and report — do not retry silently.
