#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../backend"
npm ci
npm run lint
npm test
