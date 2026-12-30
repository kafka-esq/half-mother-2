#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${MGBA_CORE:?Set MGBA_CORE to the mGBA libretro shared library}"
for test in intro rooms evade cheat bin run ending practice trial trial_short trial_intercept trial_clear bridge letter gates can ambient heavy; do
    python3 test_rom.py "$test"
done
