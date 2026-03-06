#!/bin/bash

# ─────────────────────────────────────────────────────
# NEW CODESPACE / DEVCONTAINER SETUP
# ─────────────────────────────────────────────────────
# Run once after creating a new codespace:
#   source .shell/new-codespace-setup.sh
#
# This adds the repo's aliases to your shell profile
# so they're available in every terminal session.
# ─────────────────────────────────────────────────────

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

# ── Template cleanup (auto-runs in repos created from repo-starter) ──
run_template_cleanup() {
  local repo_name
  repo_name=$(basename "$(git -C "$REPO_ROOT" remote get-url origin 2>/dev/null)" .git 2>/dev/null)

  if [[ "$repo_name" != "repo-starter" ]] && [[ -f "$REPO_ROOT/scripts/init-new-repo.sh" ]]; then
    source "$REPO_ROOT/scripts/init-new-repo.sh"
  fi
}

setup_aliases() {
  local alias_source="source \"${SCRIPT_DIR}/index.sh\""
  local target="$HOME/.bash_aliases"

  if [[ -f "$target" ]] && grep -qF "$alias_source" "$target"; then
    echo "✓ Aliases already configured in $target"
  else
    echo "" >> "$target"
    echo "# Repo aliases (added by new-codespace-setup.sh)" >> "$target"
    echo "$alias_source" >> "$target"
    echo "✓ Added alias source line to $target"
  fi

  # Source immediately so aliases are available now
  source "${SCRIPT_DIR}/index.sh"
  echo "✓ Aliases loaded for this session"
}

print_cheatsheet() {
  cat <<'EOF'

── Alias Cheatsheet ──────────────────────────────────

  GIT                          NPM
  gs    git status             nr    npm run
  gd    git diff               nd    npm run dev
  gds   git diff --staged      nb    npm run build
  gl    git log (short)        nt    npm test
  ga    git add                ni    npm install
  gaa   git add -A
  gc    git commit             SEARCH (clickable output)
  gcm   git commit -m          rgf   grep TS/JS files
  gp    git push               rgc   grep CSS files
  gpull git pull                rgm   grep markdown files
  gco   git checkout
  gb    git branch             NAVIGATION
                               ..    cd ..
  VERCEL                       ...   cd ../..
  vc-deploy  check deployment  ll    ls -alF
                               la    ls -A
  MISC
  ports list listening ports   RELOAD
  dsize dir sizes              rld   reload aliases

  Full list: alias | grep <keyword>
  All files: .shell/*.sh

──────────────────────────────────────────────────────
EOF
}

check_env_vars() {
  local missing=()

  # Check GitHub repo secrets/vars (for CI deployment check)
  if [[ ! -f ".env.local" ]] || ! grep -q "VERCEL_TOKEN" ".env.local" 2>/dev/null; then
    missing+=("VERCEL_TOKEN")
  fi
  if [[ ! -f ".env.local" ]] || ! grep -q "VERCEL_PROJECT_ID" ".env.local" 2>/dev/null; then
    missing+=("VERCEL_PROJECT_ID")
  fi

  if [[ ${#missing[@]} -gt 0 ]]; then
    echo ""
    echo "── Setup Reminder ────────────────────────────────────"
    echo ""
    echo "  Vercel deployment checks require these env vars:"
    echo ""
    for var in "${missing[@]}"; do
      echo "    ⚠  $var  — not found in .env.local"
    done
    echo ""
    echo "  Local:  Add to .env.local (see .env.example)"
    echo "  CI:     Add VERCEL_TOKEN as a repo secret"
    echo "          Add VERCEL_PROJECT_ID as a repo variable"
    echo "          (Settings → Secrets and variables → Actions)"
    echo ""
    echo "──────────────────────────────────────────────────────"
    echo ""
  fi
}

setup_dev_branch() {
  local current
  current=$(git branch --show-current 2>/dev/null)

  if [[ "$current" == "dev" ]]; then
    echo "✓ Already on dev branch"
    return
  fi

  # Check if dev branch exists locally or remotely
  if git show-ref --verify --quiet refs/heads/dev 2>/dev/null; then
    git checkout dev
    echo "✓ Switched to existing dev branch"
  elif git show-ref --verify --quiet refs/remotes/origin/dev 2>/dev/null; then
    git checkout -b dev origin/dev
    echo "✓ Checked out dev from origin/dev"
  else
    git checkout -b dev
    git push -u origin dev 2>/dev/null || true
    echo "✓ Created and pushed new dev branch"
  fi
}

run_template_cleanup
setup_aliases
setup_dev_branch
print_cheatsheet
check_env_vars
