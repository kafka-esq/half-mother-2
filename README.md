# Half-Mother 2

A work-in-progress Game Boy Advance RPG built with Butano. Version 0.8 runs from the opening through Point Insertion, A Red Letter Day and six connected Route Kanal rooms. The demo ends as the airboat pulls away from Station 6. This is an unofficial fan project.

## Play

Open the compiled ROM in mGBA with integer scaling. The native picture is 240 × 160. The development build saves at room entry.

| Input | Action |
| --- | --- |
| A on title | New game |
| Start | Continue a save, skip the opening during playback, or open field help |
| L / R on title, then A | Pick a test room and enter without altering normal progress |
| Start, then R in a test room | Return to room selection |
| D-pad and B | Walk, hold B to charge, release to dash, tap B to brake |
| A | Talk, examine, pick up, use or push |
| L by the can | Pick up or set down |
| L / R near a crate | Pull / push the crate you face |
| Start, then Select | Restart the room |
| A in an armed encounter | Choose a command. Tap with the drums for up to 16 crowbar hits. |
| B in an armed encounter | Highlight Run away. A confirms. |
| R facing a barnacle | Spend one pistol round |
| L / A / R at the wheel | Lift the left, centre or right bridge section |

The station scanner can be dodged by moving. If it locks on, its close-up plays once and fades back to the field. Barney's window needs three crates. Form a single step next to a double stack and face the low one to climb. At the checkpoint, the bin and the officer lead to different outcomes. The station encounters are automatic. Gordon first acquires a weapon at the rail siding.

### Jump to a test room

Press B to return to the default title selection before counting taps. Press A to enter. Test progress stays separate from the story save.

| Room | Title shortcut |
| --- | --- |
| Arrivals | R twice |
| Back room | R three times |
| Checkpoint | R four times |
| Passage | R eleven times |
| Rail siding, before the crowbar | L nine times |
| Route Kanal, after the handoff | L eight times |
| Drain | L six times |
| Pump room | L four times |
| Airboat | L three times |
| Ambush | L twice |
| Practice | L once |

Read the [playtest routes](docs/playtest.md), [lab notes](docs/red-letter-day.md) and [Route Kanal design notes](docs/route-kanal.md). Select on the main title previews the original suit cue.

## Build

Use a devkitARM environment with bin2s and mmutil (tested with 1.10.1), GNU Make, [Butano](https://github.com/GValiente/butano) 21.11.0, Node.js and Python 3. The generators were tested with Node 24, NumPy 2.3.5 and SciPy 1.17.0. Pillow is used for emulator captures. The project contains editable sources. Generated assets and the compiled ROM stay local.

Run from the repository root with the toolchain on PATH and DEVKITPRO and DEVKITARM configured. The library directory must contain butano.mak.

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install -r requirements.txt
bash tools/assets.sh
make -C station -j4 LIBBUTANO=/absolute/path/to/butano/butano
```

Load `station/station.gba`. Regenerate the assets after editing JavaScript, sound sources or dialogue in `station/script.txt`, `station/red.txt` or `station/kanal.txt`. Each dialogue line maps to a numeric dialogue ID. The intro captions live in `station/include/projection.h`. Keep those IDs stable when extending the script.

## Test and record

Use a C++20 host compiler for the path and crate checks. For the emulator tests use the mGBA libretro shared library, the ROM and its matching ELF. The test runner calls arm-none-eabi-nm, configurable with ARM_NM. The tested core is 0.10.5 on Linux.

```sh
bash tools/test.sh
export MGBA_CORE=/absolute/path/to/mgba_libretro.so
bash tools/emulator.sh
bash encode08 Route-Kanal-0.8-4x.mp4
bash encode08 Station-0.8-4x.mp4 interactions
```

The capture commands need FFmpeg with libx264 and about 2 GB of temporary space. They record continuous mGBA runs with scripted button presses and 4× nearest-neighbour scaling. The first begins at the rail siding and ends on the boat. The second covers scanner avoidance and capture, the back room, both checkpoint outcomes and the walk into the plaza. `test_kanal.py campaign` runs a normal game across both chapter boundaries and reboots at three checkpoints. Older numbered capture scripts target earlier ROMs.

## Source guide

- `station/src/main.cpp` handles the room state, dialogue, controls and transitions.
- `station/include/battle.h`, `battle_ui.h`, `sound_battle.h` and `fightart.h` own combat. `kanal.h` stages the six new scenes.
- `station/include/motion.h` and `station_layout.h` define the shared movement rules, routes and occupancy. `air.h` handles scanner flight, descent and exposure.
- `station/atelier.js` builds the indexed art. The portrait, eye and call screen use separate generators. `station/base.h` contains the base palette, legacy glyphs and some unused prototype assets.
- `station/score.py`, `station/tracker.py` and `station/foley.py` generate FastTracker XM modules, WAV effects and MIDI sketches. Butano calls mmutil to build the Maxmod bank. MIDI files are editing aids.
- `station/include/escape.h` stages the apartment raid, rooftop, rescue and lift. The dash, objects, tool controls and ambush use `dash.h`, `props.h`, `tools.h` and `ambush.h`.
- `station/include/red_letter.h` stages the lab, first-person glove shot, misfire and crowbar sequence. `kinetics.h` holds the shared motion math, `ambient.h` the passing remarks and `hints.h` the introductory cues.
- [Part 1 observations](docs/part-one.md) record visual and sound cues for later chapters.
- [Point Insertion notes](docs/point-insertion.md) cover the full reference sequence, proposed adaptations and work that is still open.

The source tree excludes the reference recording, book, source subtitle file, commercial ROMs, saves and compiled binaries. The Butano license applies to Butano. No blanket project license is implied.
