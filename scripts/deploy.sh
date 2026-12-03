#!/usr/bin/env bash
# Build the static site and upload dist/ straight to Cloudflare Pages
# (Direct Upload), using the Wrangler CLI. No Git integration required.
#
# Usage:
#   npm run deploy                      # production deploy (main)
#   npm run deploy -- --preview         # preview deploy, alias = current git branch
#   npm run deploy -- --preview=my-test # preview deploy, alias = my-test
#   npm run deploy -- --skip-build      # upload the existing dist/ as-is
#   npm run deploy -- --allow-dirty     # deploy with uncommitted changes
#   npm run deploy -- --dry-run         # run checks + build, but don't upload
#
# Auth (either one):
#   - local:  `npx wrangler login` once (OAuth, stored in ~/.wrangler)
#   - CI:     export CLOUDFLARE_API_TOKEN (Pages:Edit scope) and
#             CLOUDFLARE_ACCOUNT_ID
#
# Never commit a token. See CLAUDE.md "Deployment Notes".
set -euo pipefail

PROJECT_NAME="azirella-com"
PRODUCTION_BRANCH="main"
OUT_DIR="dist"

preview=""
skip_build=0
allow_dirty=0
dry_run=0

die()  { echo "deploy: error: $*" >&2; exit 1; }
info() { echo "deploy: $*"; }

for arg in "$@"; do
  case "$arg" in
    --preview)      preview="__current__" ;;
    --preview=*)    preview="${arg#--preview=}" ;;
    --skip-build)   skip_build=1 ;;
    --allow-dirty)  allow_dirty=1 ;;
    --dry-run)      dry_run=1 ;;
    -h|--help)      sed -n '2,19p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *)              die "unknown option: $arg (try --help)" ;;
  esac
done

cd "$(dirname "$0")/.."

# --- Git state ------------------------------------------------------------
in_git=0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 && in_git=1

current_branch=""
dirty=0
if (( in_git )); then
  current_branch="$(git rev-parse --abbrev-ref HEAD)"
  [[ -n "$(git status --porcelain)" ]] && dirty=1
fi

if [[ -n "$preview" ]]; then
  if [[ "$preview" == "__current__" ]]; then
    [[ -n "$current_branch" && "$current_branch" != "HEAD" ]] \
      || die "--preview needs a name when not on a git branch (use --preview=NAME)"
    preview="$current_branch"
  fi
  [[ "$preview" != "$PRODUCTION_BRANCH" ]] \
    || die "preview alias can't be '$PRODUCTION_BRANCH' (that's production)"
  deploy_branch="$preview"
  target="PREVIEW ($deploy_branch)"
else
  deploy_branch="$PRODUCTION_BRANCH"
  target="PRODUCTION"
  if (( in_git )) && [[ "$current_branch" != "$PRODUCTION_BRANCH" ]] && (( ! allow_dirty )); then
    die "production deploys must run from '$PRODUCTION_BRANCH' (on '$current_branch'). Use --preview, or --allow-dirty to override."
  fi
fi

if (( dirty )) && (( ! allow_dirty )); then
  git status --short >&2
  die "working tree has uncommitted changes. Commit them, or pass --allow-dirty."
fi

# --- Tooling --------------------------------------------------------------
command -v npx >/dev/null || die "npx not found (install Node.js)"
[[ -d node_modules ]] || { info "installing dependencies (npm ci)"; npm ci; }

if (( ! dry_run )); then
  info "checking Cloudflare auth"
  # `wrangler whoami` exits 0 even when logged out, so inspect its output.
  whoami_out="$(npx wrangler whoami 2>&1 || true)"
  if grep -qi "not authenticated" <<<"$whoami_out"; then
    die "wrangler is not authenticated. Run 'npx wrangler login' or set CLOUDFLARE_API_TOKEN."
  fi
fi

# --- Build ----------------------------------------------------------------
if (( skip_build )); then
  [[ -f "$OUT_DIR/index.html" ]] || die "--skip-build given but $OUT_DIR/index.html is missing"
  info "skipping build; using existing $OUT_DIR/"
else
  info "building site"
  npm run build
fi

[[ -f "$OUT_DIR/index.html" ]] || die "build produced no $OUT_DIR/index.html"
for f in _headers _redirects; do
  [[ -f "$OUT_DIR/$f" ]] || die "$OUT_DIR/$f missing; Cloudflare headers/redirects would be lost"
done

file_count="$(find "$OUT_DIR" -type f | wc -l | tr -d ' ')"
info "$OUT_DIR/ ready: $file_count files"

# --- Upload ---------------------------------------------------------------
wrangler_args=(pages deploy "$OUT_DIR" --project-name "$PROJECT_NAME" --branch "$deploy_branch")
(( dirty )) && wrangler_args+=(--commit-dirty=true)

if (( dry_run )); then
  info "dry run: would deploy to $target with: npx wrangler ${wrangler_args[*]}"
  exit 0
fi

info "deploying to $target"
npx wrangler "${wrangler_args[@]}"
