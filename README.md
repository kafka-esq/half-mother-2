# Half-Mother 2

A work-in-progress Game Boy Advance RPG built with Butano. Version 0.6 runs from the opening through Alyx's freight lift. The next chapter is still in development. This is an unofficial fan project.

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
| Hold L + R and press Select at rest | Toggle a test crowbar. B closes the menu. |

Talk to Barney after he unmasks. Once the call ends, get both crates onto the marks and face a crate to climb. At the checkpoint, choose where to put the can. Unarmed encounters allow escape. With the test crowbar, choose the attack and tap A in rhythm.

To test mechanics separately, press L once on the title for Practice, twice for Ambush, then A. Read the [playtest routes](docs/playtest.md) for the gravity gun and crowbar trials. Select on the main title previews the original suit cue.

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

Load `station/station.gba`. Regenerate the assets after editing JavaScript, sound sources or `station/script.txt`. Each line in that file maps to a numeric dialogue ID. The intro captions live in `station/include/projection.h`. Keep those IDs stable when extending the script.

## Test and record

Use a C++20 host compiler for the path and crate checks. For the emulator tests use the mGBA libretro shared library, the ROM and its matching ELF. The test runner calls arm-none-eabi-nm, configurable with ARM_NM. The tested core is 0.10.5 on Linux.

```sh
bash tools/test.sh
export MGBA_CORE=/absolute/path/to/mgba_libretro.so
bash tools/emulator.sh
bash encode06
bash encode06 Practice-0.6-4x.mp4 practice
```

The capture commands need FFmpeg with libx264 and about 2 GB of temporary space. They record continuous mGBA runs with scripted button presses and 4× nearest-neighbour scaling. The first plays the story through the lift. The second visits both test rooms. The room selector is for focused testing. Check each new section again through the previous room in normal play.

## Source guide

- `station/src/main.cpp` handles the room state, dialogue, controls and combat.
- `station/include/motion.h` and `station_layout.h` define the shared movement rules, routes and occupancy. `air.h` handles scanner flight, descent and exposure.
- `station/atelier.js` builds the indexed art. The portrait, eye and call screen use separate generators. `station/base.h` contains the base palette, legacy glyphs and some unused prototype assets.
- `station/score.py`, `station/tracker.py` and `station/foley.py` generate FastTracker XM modules, WAV effects and MIDI sketches. Butano calls mmutil to build the Maxmod bank. MIDI files are editing aids.
- `station/include/escape.h` stages the apartment raid, rooftop, rescue and lift. The dash, objects, tool controls and ambush use `dash.h`, `props.h`, `tools.h` and `ambush.h`.
- [Part 1 observations](docs/part-one.md) record visual and sound cues for later chapters.
- [Point Insertion notes](docs/point-insertion.md) cover the full reference sequence, proposed adaptations and work that is still open.

The source tree excludes the reference recording, book, source subtitle file, commercial ROMs, saves and compiled binaries. The Butano license applies to Butano. No blanket project license is implied.
