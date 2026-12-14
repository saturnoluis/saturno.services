#!/usr/bin/env bash
# Deploy script for saturno.services
# Builds the site from a clean main branch and atomically publishes the
# Vite output to /opt/sites/saturno, the directory Caddy serves.
#
# Usage:   ./scripts/deploy.sh [--force]
# --force skips the "version unchanged" refusal (use to redeploy same version).

set -euo pipefail

REPO_DIR="$(git rev-parse --show-toplevel)"
TARGET="/opt/sites/saturno"
FORCE="${1:-}"
STAMP_FILE="$TARGET/.deployed-version"

cd "$REPO_DIR"

# --- Guardrails ---------------------------------------------------------

BRANCH="$(git branch --show-current)"
if [ "$BRANCH" != "main" ]; then
	echo "✗ Refusing: you are on '$BRANCH', deploys only happen from 'main'." >&2
	exit 1
fi

if [ -n "$(git status --porcelain)" ]; then
	echo "✗ Refusing: working tree is not clean. Commit or stash first." >&2
	exit 1
fi

git fetch origin main --quiet
LOCAL="$(git rev-parse main)"
REMOTE="$(git rev-parse origin/main)"
if [ "$LOCAL" != "$REMOTE" ]; then
	echo "✗ Refusing: local main ($LOCAL) differs from origin/main ($REMOTE)." >&2
	echo "  git pull or push first — only origin/main is deployed." >&2
	exit 1
fi

VERSION="$(node -p "require('./package.json').version")"
COMMIT="$(git rev-parse --short HEAD)"

if [ "$FORCE" != "--force" ] && [ -f "$STAMP_FILE" ] && grep -q "^$VERSION$" "$STAMP_FILE"; then
	echo "✗ Refusing: version $VERSION is already deployed."
	echo "  Bump package.json version, or pass --force to redeploy."
	exit 1
fi

# --- Build --------------------------------------------------------------

echo "▸ Deploying saturno.services v$VERSION (commit $COMMIT)"
npm ci
npm run build

# --- Stamp --------------------------------------------------------------

printf '%s\ncommit %s\ndate %s\n' "$VERSION" "$COMMIT" "$(date -u +%Y-%m-%dT%H:%M:%SZ)" > dist/version.txt

# --- Atomic publish -----------------------------------------------------

echo "▸ Publishing to $TARGET"
rm -rf "$TARGET.new"
rsync --archive --delete dist/ "$TARGET.new/"

if [ -d "$TARGET" ]; then
	rm -rf "$TARGET.old"
	mv "$TARGET" "$TARGET.old"
fi
mv "$TARGET.new" "$TARGET"
rm -rf "$TARGET.old"

printf '%s\n' "$VERSION" > "$STAMP_FILE"

# --- Health check -------------------------------------------------------

echo "▸ Health check"
sleep 1
CODE="$(curl -s -o /dev/null -w '%{http_code}' https://saturno.services || true)"
STAMP="$(curl -s https://saturno.services/version.txt | head -n1 || true)"

if [ "$CODE" = "200" ]; then
	echo "✓ https://saturno.services returned 200"
	if [ "$STAMP" = "$VERSION" ]; then
		echo "✓ Live version confirmed: $STAMP"
	else
		echo "⚠ Version stamp mismatch: expected $VERSION, got '$STAMP'"
		echo "  (CDN/browser cache or cert still issuing — check in a minute)"
	fi
else
	echo "⚠ https://saturno.services returned HTTP $CODE — inspect manually"
fi

echo "✓ Deploy complete: v$VERSION ($COMMIT)"
