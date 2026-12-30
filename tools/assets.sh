#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../station"
mkdir -p audio dmg_audio graphics data include src
node iris.js
node gman.js
node callscreen.js
node atelier.js
python3 score.py
# The audio assembler includes the PCM files by name. Invalidate its object
# if the sound bytes change but the generated assembler lines stay the same.
touch src/audio.s
