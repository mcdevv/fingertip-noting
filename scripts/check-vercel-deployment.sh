#!/usr/bin/env bash
# check-vercel-deployment.sh
# Polls Vercel for the deployment triggered by the latest pushed commit.
# Requires: VERCEL_TOKEN and VERCEL_PROJECT_ID in .env.local (or environment).
#
# Usage:
#   ./scripts/check-vercel-deployment.sh [--timeout 300]
#
# Exit codes:
#   0 = deployment succeeded (READY)
#   1 = deployment failed (ERROR) or timed out

set -euo pipefail

# ── Load env vars ────────────────────────────────────────────────────
ENV_FILE="${ENV_FILE:-.env.local}"
if [[ -f "$ENV_FILE" ]]; then
  while IFS='=' read -r key value; do
    case "$key" in
      VERCEL_TOKEN|VERCEL_PROJECT_ID|VERCEL_ORG_ID)
        export "$key"="$value"
        ;;
    esac
  done < <(grep -E '^VERCEL_(TOKEN|PROJECT_ID|ORG_ID)=' "$ENV_FILE" | sed 's/^[[:space:]]*//')
fi

if [[ -z "${VERCEL_TOKEN:-}" ]]; then
  echo "❌ VERCEL_TOKEN not set. Add it to .env.local or export it."
  exit 1
fi
if [[ -z "${VERCEL_PROJECT_ID:-}" ]]; then
  echo "❌ VERCEL_PROJECT_ID not set. Add it to .env.local or export it."
  echo "   Find it at: https://vercel.com/<team>/<project>/settings"
  exit 1
fi

# ── Config ───────────────────────────────────────────────────────────
TIMEOUT="${1:-300}"
if [[ "$1" == "--timeout" ]] 2>/dev/null; then
  TIMEOUT="${2:-300}"
fi
POLL_INTERVAL=10
API_BASE="https://api.vercel.com"
AUTH_HEADER="Authorization: Bearer ${VERCEL_TOKEN}"

# ── Get latest commit SHA ────────────────────────────────────────────
COMMIT_SHA=$(git rev-parse HEAD 2>/dev/null || echo "")
if [[ -z "$COMMIT_SHA" ]]; then
  echo "❌ Not a git repository or no commits found."
  exit 1
fi
SHORT_SHA="${COMMIT_SHA:0:7}"
echo "🔍 Looking for Vercel deployment of commit ${SHORT_SHA}..."

# ── Poll loop ────────────────────────────────────────────────────────
ELAPSED=0

while (( ELAPSED < TIMEOUT )); do
  # Fetch recent deployments for this project
  RESPONSE=$(curl -s -H "$AUTH_HEADER" \
    "${API_BASE}/v6/deployments?projectId=${VERCEL_PROJECT_ID}&limit=10")

  # Find deployment matching our commit
  DEPLOYMENT=$(echo "$RESPONSE" | \
    python3 -c "
import sys, json
data = json.load(sys.stdin)
for d in data.get('deployments', []):
    meta = d.get('meta', {})
    if meta.get('githubCommitSha', '').startswith('${COMMIT_SHA}'):
        print(json.dumps({'uid': d['uid'], 'state': d.get('state',''), 'url': d.get('url',''), 'readyState': d.get('readyState','')}))
        break
" 2>/dev/null || echo "")

  if [[ -n "$DEPLOYMENT" ]]; then
    STATE=$(echo "$DEPLOYMENT" | python3 -c "import sys,json; print(json.load(sys.stdin)['readyState'])")
    URL=$(echo "$DEPLOYMENT" | python3 -c "import sys,json; print(json.load(sys.stdin)['url'])")

    case "$STATE" in
      READY)
        echo "✅ Deployment succeeded!"
        echo "   URL: https://${URL}"
        exit 0
        ;;
      ERROR)
        echo "❌ Deployment failed!"
        echo "   URL: https://${URL}"
        # Fetch deployment details for error info
        UID_VAL=$(echo "$DEPLOYMENT" | python3 -c "import sys,json; print(json.load(sys.stdin)['uid'])")
        DETAILS=$(curl -s -H "$AUTH_HEADER" "${API_BASE}/v13/deployments/${UID_VAL}" 2>/dev/null || echo "")
        if [[ -n "$DETAILS" ]]; then
          echo "   Error details:"
          echo "$DETAILS" | python3 -c "
import sys, json
d = json.load(sys.stdin)
for e in d.get('errors', []):
    print(f\"   - {e.get('message', 'unknown error')}\")
if d.get('readyState') == 'ERROR':
    print(f\"   Build state: {d.get('buildingAt','?')} -> ERROR\")
" 2>/dev/null || true
        fi
        exit 1
        ;;
      CANCELED)
        echo "⚠️  Deployment was canceled."
        exit 1
        ;;
      *)
        echo "⏳ Deployment state: ${STATE} (${ELAPSED}s / ${TIMEOUT}s)"
        ;;
    esac
  else
    echo "⏳ No deployment found yet for ${SHORT_SHA} (${ELAPSED}s / ${TIMEOUT}s)"
  fi

  sleep "$POLL_INTERVAL"
  ELAPSED=$((ELAPSED + POLL_INTERVAL))
done

echo "❌ Timed out after ${TIMEOUT}s waiting for deployment of ${SHORT_SHA}"
exit 1
