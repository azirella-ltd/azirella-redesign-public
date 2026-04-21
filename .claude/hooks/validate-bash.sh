#!/usr/bin/env bash
# PreToolUse hook — validates Bash commands before execution.
# Exit 0 = allow. Exit 2 = block and surface stderr back to Claude.
# See https://docs.claude.com/en/docs/claude-code/hooks
set -uo pipefail

input=$(cat)
cmd=$(printf '%s' "$input" | python3 -c 'import sys,json; print(json.load(sys.stdin).get("tool_input",{}).get("command",""))' 2>/dev/null || echo "")

block() {
  echo "BLOCKED: $1" >&2
  exit 2
}

# Destructive filesystem ops outside dist/ or node_modules/
if printf '%s' "$cmd" | grep -qE 'rm[[:space:]]+(-[rRf]+[[:space:]]+)*(/|~|\$HOME|\*)'; then
  if ! printf '%s' "$cmd" | grep -qE '(dist/|node_modules/|\.astro/)'; then
    block "rm -rf outside of build/cache dirs requires explicit user confirmation."
  fi
fi

# Force-push / hard reset — ask the user instead
if printf '%s' "$cmd" | grep -qE 'git[[:space:]]+push.*(--force|[[:space:]]-f([[:space:]]|$))'; then
  block "git push --force: confirm with user before proceeding."
fi
if printf '%s' "$cmd" | grep -qE 'git[[:space:]]+reset[[:space:]]+--hard'; then
  block "git reset --hard: confirm with user before discarding changes."
fi

# Wrangler deploys must be scoped to this project
if printf '%s' "$cmd" | grep -qE 'wrangler[[:space:]]+pages[[:space:]]+deploy'; then
  if ! printf '%s' "$cmd" | grep -q -- '--project-name[[:space:]]*azirella-com'; then
    block "wrangler pages deploy requires '--project-name azirella-com' to prevent deploying to wrong project."
  fi
fi

exit 0
