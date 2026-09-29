#!/usr/bin/env bash
# Manual RDS/MySQL snapshot helper for Phase 12 backup verification.
set -euo pipefail
: "${DB_HOST:?set DB_HOST}"; : "${DB_USER:?set DB_USER}"; : "${DB_NAME:=healthcare_db}"
OUT="backup-$(date +%Y%m%d-%H%M%S).sql"
mysqldump -h "$DB_HOST" -u "$DB_USER" -p "$DB_NAME" > "$OUT"
echo "Wrote $OUT"
