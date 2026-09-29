#!/usr/bin/env bash
# Boots the whole stack locally with Docker Compose and prints the demo accounts.
set -euo pipefail
cd "$(dirname "$0")/.."
docker compose up --build -d
echo "Waiting for the backend health check..."
until curl -sf http://localhost:5000/api/health > /dev/null; do sleep 2; done
cat <<MSG
Ready.
  Frontend: http://localhost:3000
  Backend:  http://localhost:5000/api

Demo accounts (password: Password@123):
  admin@hms.local, doctor@hms.local, nurse@hms.local,
  pharmacist@hms.local, lab@hms.local, patient@hms.local
MSG
