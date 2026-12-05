#!/bin/bash
# Publish files to the GitHub Pages branch of the invitation repo.
#   GH_TOKEN=ghp_... ./deploy.sh index.html style.css
# Needs a token with public_repo scope. Pages serves the root of main.
set -euo pipefail
REPO="Ahmedohmed/invitation"
BRANCH="main"
: "${GH_TOKEN:?set GH_TOKEN to a GitHub token with public_repo scope}"
api() { curl -sS -m 60 -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" "$@"; }

for f in "$@"; do
  sha=$(api "https://api.github.com/repos/$REPO/contents/$f?ref=$BRANCH" \
        | python3 -c 'import sys,json; print(json.load(sys.stdin).get("sha",""))')
  python3 -c 'import base64,json,sys; f,sha,b=sys.argv[1],sys.argv[2],sys.argv[3]; d={"message":"update "+f,"content":base64.b64encode(open(f,"rb").read()).decode(),"branch":b}; d.update({"sha":sha} if sha else {}); open("/tmp/payload.json","w").write(json.dumps(d))' "$f" "$sha" "$BRANCH"
  api -X PUT "https://api.github.com/repos/$REPO/contents/$f" --data @/tmp/payload.json \
    | python3 -c 'import sys,json; d=json.load(sys.stdin); print(d.get("content",{}).get("path") or d.get("message"))'
done

echo "waiting for Pages to build..."
for i in $(seq 1 15); do
  sleep 6
  st=$(api "https://api.github.com/repos/$REPO/pages" \
       | python3 -c 'import sys,json; print(json.load(sys.stdin).get("status",""))')
  echo "  $st"
  [ "$st" = "built" ] && break
done
