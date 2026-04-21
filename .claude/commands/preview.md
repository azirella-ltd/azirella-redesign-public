Start the Astro dev server and report the local preview URL.

1. Run `npm run dev` in the background
2. Wait for the "Local: http://localhost:4321" line
3. Report the URL back to the user
4. Do not block the shell — the dev server should keep running until the
   user stops it

If port 4321 is already in use, tell the user instead of auto-retrying on
a different port.
