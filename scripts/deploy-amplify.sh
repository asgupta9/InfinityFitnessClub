#!/usr/bin/env bash
# Infinity Fitness Club — Amplify manual deploy via per-file upload (file-map flow).
# Usage: scripts/deploy-amplify.sh [path-to-out-dir]
# NOTE: zip-upload deploys rendered 404s on this app (see docs/04-DEPLOYMENT.md);
# the per-file fileMap flow is the documented alternative and serves correctly.
set -euo pipefail

APP_ID="d2hqq5c56vtoie"
BRANCH="main"
REGION="ap-south-1"
OUT_DIR="${1:-out}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
cd "$PROJECT_DIR"

[ -f "$OUT_DIR/index.html" ] || { echo "ERROR: $OUT_DIR/index.html not found — run 'npx next build' first"; exit 1; }

echo "==> building file map from $OUT_DIR"
FILEMAP=$(python3 - "$OUT_DIR" <<'EOF'
import hashlib, json, os, sys
root = sys.argv[1]
fm = {}
for dirpath, dirnames, filenames in os.walk(root):
    dirnames[:] = [d for d in dirnames if not d.startswith('.')]
    for f in filenames:
        if f == '.DS_Store':
            continue
        full = os.path.join(dirpath, f)
        rel = os.path.relpath(full, root)
        fm[rel] = hashlib.md5(open(full, 'rb').read()).hexdigest()
print(json.dumps(fm))
EOF
)
FILE_COUNT=$(echo "$FILEMAP" | python3 -c "import sys,json; print(len(json.load(sys.stdin)))")
echo "==> $FILE_COUNT files"

echo "==> create-deployment (file-map)"
DEP=$(aws amplify create-deployment --app-id "$APP_ID" --branch-name "$BRANCH" --region "$REGION" \
  --file-map "$FILEMAP" --output json)
JOB=$(echo "$DEP" | python3 -c "import sys,json; print(json.load(sys.stdin)['jobId'])")
echo "$DEP" | python3 -c "import sys,json; json.dump(json.load(sys.stdin).get('fileUploadUrls',{}), open('/tmp/ifc-upload-urls.json','w'))"
echo "==> jobId: $JOB"

echo "==> uploading $FILE_COUNT files"
python3 - "$OUT_DIR" <<'EOF'
import json, subprocess, sys, os
root = sys.argv[1]
urls = json.load(open('/tmp/ifc-upload-urls.json'))
total = len(urls)
for i, (rel, url) in enumerate(urls.items(), 1):
    full = os.path.join(root, rel)
    r = subprocess.run(['curl', '-sS', '-X', 'PUT', '-H', 'Content-Type: application/octet-stream',
                        '--data-binary', '@' + full, url, '-o', '/dev/null', '-w', '%{http_code}'],
                       capture_output=True, text=True)
    code = r.stdout.strip()
    if code != '200':
        print(f'FAIL [{i}/{total}] {rel}: HTTP {code}')
        sys.exit(1)
    if i % 25 == 0 or i == total:
        print(f'  uploaded {i}/{total}')
EOF

echo "==> start-deployment job $JOB"
aws amplify start-deployment --app-id "$APP_ID" --branch-name "$BRANCH" --job-id "$JOB" --region "$REGION" \
  --output json | python3 -c "import sys,json; s=json.load(sys.stdin).get('jobSummary',{}); print('started:', s.get('jobId'), s.get('status'))"

echo "==> polling..."
for i in $(seq 1 24); do
  sleep 5
  STATUS=$(aws amplify get-job --app-id "$APP_ID" --branch-name "$BRANCH" --job-id "$JOB" --region "$REGION" \
    --query 'job.summary.status' --output text)
  echo "  [$((i*5))s] $STATUS"
  case "$STATUS" in
    SUCCEED) echo "==> DEPLOYED: https://$APP_ID.amplifyapp.com/"; exit 0 ;;
    FAILED)  echo "==> DEPLOY FAILED — check job logs"; exit 1 ;;
  esac
done
echo "==> still running; check: aws amplify get-job --app-id $APP_ID --branch-name $BRANCH --job-id $JOB"
