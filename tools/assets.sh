#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../station"
mkdir -p audio dmg_audio graphics data include src
node iris.js
node gman.js
node callscreen.js
node atelier.js
python3 score.py
