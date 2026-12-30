#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${MGBA_CORE:?Set MGBA_CORE to the mGBA libretro shared library}"
for test in intro rooms evade cheat bin run ending; do
    python3 test_rom.py "$test"
done
