#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
${CXX:-c++} -std=c++20 -Istation/include tests/movement_test.cpp -o "$work/walkers"
"$work/walkers"
${CXX:-c++} -std=c++20 -Istation/include tests/escape_test.cpp -o "$work/escape"
"$work/escape"
${CXX:-c++} -std=c++20 -Istation/include tests/kinetics_test.cpp -o "$work/kinetics"
"$work/kinetics"
${CXX:-c++} -std=c++20 -Istation/include tests/sound_battle.cpp -o "$work/pulse"
"$work/pulse"
for suite in intent river_test hazard_test workshop_test throws_test; do
    ${CXX:-c++} -std=c++20 -Istation/include tests/"$suite".cpp -o "$work/$suite"
    "$work/$suite"
done
python3 puzzle05.py
python3 puzzle05.py --one-pull
node station/art15/check-throw.js
if test -f station/include/art.h; then node tests/art15.js; fi
if test -f station/include/art.h; then node tests/sheets15.js "$work/sheets"; fi
python3 tests/blitter15.py
