# Half-Mother 2

A work-in-progress Game Boy Advance RPG built with Butano. Build 0.13 runs from Point Insertion through Ravenholm. The demo ends at dawn on the railway tracks. Highway 17 appears on the end card only. This is an unofficial fan project.

**Jump to Ravenholm.** At the title, tap **L three times**, then **A**. Before you take the saw blade, walk up to the lit door behind you and press A. In the kitchen, check the table twice. [Ravenholm guide](docs/ravenholm.md) · [Watch the mGBA recording](videos/0.13/Half-Mother-2-0.13-4x.mp4?raw=1)

**Start one chapter earlier.** Tap L four times at the title and press A for Black Mesa East. Walk right into the airlock. In the yard, use B to pull, A to launch and L to set down. The ladder after the alarm now leads into Ravenholm.

[Black Mesa East](docs/black-mesa-east.md) · [Water Hazard and combat guide](docs/water-hazard.md) · [Gameplay videos](videos/README.md) · [River Run and Spillway guide](docs/river-run.md)

## Play

Open the compiled ROM in mGBA with integer scaling. The native picture is 240 × 160. The story saves at room entry and after discoveries. Start on the title screen continues from the last story checkpoint.

| Input | Action |
| --- | --- |
| A on title | New game |
| Start | Continue a save, skip the opening during playback, or open field help |
| L / R on title, then A | Pick a test room and enter without altering normal progress |
| Start, then R in a test room | Return to room selection |
| D-pad and B in dash areas | Walk, hold B to charge, release to dash, tap B to brake |
| A | Talk, examine, pick up, use or push |
| L in a conversation or by a person | Talk or advance the page where a tool action has no priority |
| Select while on foot | Quick HP card where available. Move to dismiss. |
| Start, then left or right | Switch Notes and Pocket. A drinks tea for up to 24 HP. |
| L by the can | Pick up or set down |
| L / R near a crate | Pull / push the crate you face |
| Start, then Select | Restart the room |
| A in an armed encounter | Choose a command. Tap with the drums for up to 16 crowbar hits. |
| R with Crowbar selected | Hold to hear the pulse, including during the combo |
| L after taking damage | Hold to slow the HP count. A finishing blow stops it. |
| L before enemy contact | Guard for one point of damage. A Manhack can also be jammed by a two-hit crowbar attack. |
| Select on the spillway or river | Pause and read the chart |
| D-pad on the river | Steer. Hold A to boost. |
| B on the river | Park or land at a striped berth. A at the boarding point gets you back on. |
| Gravity gun in Black Mesa East | Tap B to pull or hold it to catch. A shoves or launches. L lowers or stacks. |
| Gravity gun in Ravenholm | B pulls the blade or tank. Face the target and press A to launch. L lowers the load. |
| Rooftop toss | Hold B as the shotgun flies. If it lands, walk up to it and press A. |
| R with a firearm selected in Ravenholm | Switch between the pistol and shotgun when both have ammunition. |
| B in a regular armed encounter | Highlight Escape. A confirms. |
| R at the checkpoint padlock | Shoot the suspended red drum |
| R afloat after the upgrade | Hold for pulse fire. The gun tracks nearby mines. |
| R facing a barnacle | Spend one pistol round |
| L / A / R at the wheel | Lift the left, centre or right bridge section |

The station scanner can be dodged by moving. If it locks on, its close-up plays once and fades back to the field. Barney's window needs three crates. Form a single step next to a double stack and face the low one to climb. At the checkpoint, the bin and the officer lead to different outcomes. The station encounters are automatic. Gordon first acquires a weapon at the rail siding.

### Jump to a test room

Press B to return to the default title selection before counting taps. Press A to enter. Test progress stays separate from the story save. Use this table for 0.13. Older chapter notes give the button counts for their original builds.

| Room | Title shortcut |
| --- | --- |
| Train | R once |
| Arrivals | R twice |
| Back room | R three times |
| Checkpoint | R four times |
| Passage | R eleven times |
| Rail siding, before the crowbar | L fourteen times |
| Route Kanal, after the handoff | L thirteen times |
| Boxcar | L twelve times |
| Drain | L eleven times |
| Safe house | L ten times |
| Pump room | L nine times |
| Airboat launch | L eight times |
| Spillway | L seven times |
| River Run | L six times |
| Water Hazard | L five times |
| Black Mesa East | L four times |
| Ravenholm | L three times |
| Ambush | L twice |
| Practice | L once |

Read the [field and battle review](docs/field-review.md), [playtest routes](docs/playtest.md), [lab notes](docs/red-letter-day.md) and [Route Kanal design notes](docs/route-kanal.md). Select on the main title previews the original suit cue.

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

Load `station/station.gba`. Regenerate the assets after editing JavaScript, sound sources or dialogue in `station/script.txt`, `station/red.txt`, `station/kanal.txt`, `station/delta.txt`, `station/hazard.txt`, `station/east.txt`, `station/details.txt` or `station/raven.txt`. Each dialogue line maps to a numeric dialogue ID. The intro captions live in `station/include/projection.h`. Keep those IDs stable when extending the script.

## Test and record

Use a C++20 host compiler for the path and crate checks. For the emulator tests use the mGBA libretro shared library, the ROM and its matching ELF. The test runner calls arm-none-eabi-nm, configurable with ARM_NM. The tested core is 0.10.5 on Linux.

```sh
bash tools/test.sh
export MGBA_CORE=/absolute/path/to/mgba_libretro.so
bash tools/emulator.sh
bash encode13 Half-Mother-2-0.13-4x.mp4
bash encode12 Half-Mother-2-0.12-4x.mp4
bash encode11 Black-Mesa-East-0.11-4x.mp4
bash encode10 Water-Hazard-0.10-4x.mp4
bash encode09 Spillway-0.9-4x.mp4
bash encode09 River-Run-0.9-4x.mp4 river
```

The capture commands need FFmpeg with libx264 and up to 1.3 GB of temporary space per run. They record continuous mGBA runs with scripted button presses and 4× nearest-neighbour scaling. The 0.13 route starts at the mill, stops in the kitchen and follows Grigori through the graveyard before taking the mine exit. Older numbered capture scripts target earlier ROMs. Keep the [video index](videos/README.md) current when publishing a new build.

## Source guide

- `station/include/raven.h` handles the Ravenholm route, enemy movement, Grigori and the new battles. `village13.js` and `church13.js` draw the streets and mine. `ravencast13.js` supplies the field and battle poses. `raven13.js` draws the moving props. `take13.py` supplies the buttons for the recording.

- `station/hero12.js`, `places12.js` and `folio12.js` draw the hero, scenery and title. `station/include/stroll.h` handles free movement. `field_book.h` draws the field menu.

- `east.h` stages Black Mesa East. `workshop.h` defines the gravity gun tether, throws and bounces. `east11.js` and `yard11.js` build the environments. `cast11.js` and `dog11.js` define the cast and poses.
- `hazard_layout.h` defines the waterway. `hazard.h` and `hazard_field.h` handle travel, exploration and encounters. `hazard.js`, `havens10.js`, `hunter10.js` and `hero10.js` draw the shoreline, interiors, helicopter, Gordon and the boat.
- `matchup.h` holds damage profiles. `hunt.h` and `hunter_art.h` handle the helicopter battle and its animation.

- `station/src/main.cpp` handles the room state, dialogue, controls and transitions.
- `station/include/battle.h`, `battle_ui.h`, `sound_battle.h` and `fightart.h` own combat. `kanal.h` stages the chapter.
- `intent.h` handles forecasts, damage and recovery. `lookout.h` and `spillway.h` handle the patrol, cover and radio quest. `river_layout.h` supplies the same banks to collision, map rendering and the art generator. `river.h` controls the boat and landings.
- `station/include/motion.h` and `station_layout.h` define the shared movement rules, routes and occupancy. `air.h` handles scanner flight, descent and exposure.
- `station/atelier.js` builds the indexed art. The portrait, eye and call screen use separate generators. `station/base.h` contains the base palette, legacy glyphs and some unused prototype assets.
- `station/score.py`, `station/tracker.py` and `station/foley.py` generate FastTracker XM modules, WAV effects and MIDI sketches. Butano calls mmutil to build the Maxmod bank. MIDI files are editing aids.
- `station/include/escape.h` stages the apartment raid, rooftop, rescue and lift. The dash, objects, tool controls and ambush use `dash.h`, `props.h`, `tools.h` and `ambush.h`.
- `station/include/red_letter.h` stages the lab, first-person glove shot, misfire and crowbar sequence. `kinetics.h` holds the shared motion math, `ambient.h` the passing remarks and `hints.h` the introductory cues.
- [Part 1 observations](docs/part-one.md) record visual and sound cues for later chapters.
- [Point Insertion notes](docs/point-insertion.md) cover the full reference sequence, proposed adaptations and work that is still open.

The source tree excludes the reference recording, book, source subtitle file, commercial ROMs, saves and compiled binaries. The Butano license applies to Butano. No blanket project license is implied.
