#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${MGBA_CORE:?Set MGBA_CORE to the mGBA libretro shared library}"
for test in intro rooms evade cheat bin run ending practice trial trial_short trial_intercept trial_clear bridge letter gates can ambient heavy; do
    python3 test_rom.py "$test"
done
python3 test_beat.py
python3 test_combat12.py
python3 test_field12.py
python3 test_throws.py
for route in campaign alternate dry; do
    python3 test_kanal.py "$route"
done

python3 test_intent.py
python3 test_spillway.py
python3 test_river.py
python3 test_hazard.py
python3 test_east.py
python3 test_east.py misses

python3 test_raven.py
python3 test_raven.py miss
python3 test_highway.py
python3 test_highway.py extra
python3 test_cascade15.py
python3 test_tide15.py
python3 test_tide15.py detour
python3 test_cadence15.py
python3 test_grab16.py
python3 test_pa16.py
python3 test_reversal16.py
python3 test_cadence16.py
python3 test_guard17.py
python3 test_edges17.py
python3 test_late17.py
