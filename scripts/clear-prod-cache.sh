#!/usr/bin/env bash
# Clears the live site's content cache (after a move script or a bulk change).
#
#   scripts/clear-prod-cache.sh
#
# Reads ADMIN_API_KEY from the local .env (or the environment); the key is
# never printed.
set -euo pipefail
SITE="${SITE:-https://hub.connectingclimateminds.org}"
# ADMIN_API_KEY is a Vercel "Secret" variable: `vercel env pull` returns only a
# short placeholder for it, never the value. So the local .env (production)
# is the source; ADMIN_API_KEY in the environment overrides it.
key="${ADMIN_API_KEY:-}"
if [[ -z "$key" && -f .env ]]; then
  key="$(grep -E '^ADMIN_API_KEY=' .env | tail -1 | cut -d= -f2- | sed -e 's/^"//' -e 's/"$//')"
fi
if [[ ${#key} -lt 32 ]]; then
  echo "No usable ADMIN_API_KEY: put it in .env (copy it from wherever the team keeps the production secrets) or export it. Vercel won't give it back once saved as a Secret." >&2
  exit 1
fi

echo "Clearing the cache on $SITE …"
curl -s -X POST "$SITE/api/cache/revalidate" \
  -H "Authorization: Bearer $key" \
  -H 'content-type: application/json' \
  -d '{"all":true}' | head -c 300
echo
