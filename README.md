# Half-Mother 2

A Game Boy Advance RPG built with Butano. Version **0.17** runs from the train through the end credits. The final eleven scenes are a playable, condensed pass from the lighthouse to Dark Energy. This is an unofficial fan project in development.

**Play the new route.** Tap **Up, then A** for Sandtraps. Tap Up twice for Nova Prospekt, three times for the uprising, or four times for the Citadel. Press A to enter a rehearsal. These starts leave your story save alone. [Controls, combat and remaining work](docs/revision-17.md) · [Recordings](videos/README.md) · [Reproducible ARM build](docs/build-arm17.md)

**See the opening.** Press **A** at the title and let it play. At the end of the train, listen to the three broadcast pages. **R twice, then A** goes straight to the announcement.

**Try a counter.** Press **L twice, then A** at the title. Charge with B on the approach to the guard. Choose Crowbar. As the chevrons close around L, tap it once when they turn gold. An early guard takes one damage. A reversal takes none and doubles the next crowbar opener. Brace is the safe way to get a charge. It costs a turn and one HP on contact.

**Choose a prop.** Press **Down, then A** at the title. Tap B for the marked board, or hold B and steer the brackets. Release to pull. Face the gap and tap A to lay the board nearby. Hold A and release for more distance.

[Combat and playtest notes](docs/revision-16.md) · [Target selection](docs/grab16.md) · [Throw controls](docs/throws.md) · [Public address](docs/pa16.md) · [Recordings](videos/README.md)

**Try Highway 17.** Press **B** at the title to clear any selection, tap **L three times**, then press **A**. Check in at Leon’s radio, then head right to the buggy. After the drop, stand beside it and press **B** to flip it. Press **A** to get in. [Highway 17 guide](docs/highway-17.md)

**Start one chapter earlier.** Tap **L four times** at the title, then press **A** for [Ravenholm](docs/ravenholm.md). Before taking the saw blade, check the lit door behind you. At the railway end card, press **A** to continue to the coast with your remaining shells.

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
| Hold A with an object | Turn with the D-pad and release at the mark. Tap for minimum range. |
| L by the can | Pick up or set down |
| L / R near a crate | Pull / push the crate you face |
| Start, then Select | Restart the room |
| A in an armed encounter | Choose a command. Tap with the drums for up to 16 crowbar hits. |
| R with Crowbar selected | Hold to hear the pulse, including during the combo |
| L after taking damage | Hold to slow the HP count. A finishing blow stops it. |
| L before enemy contact | Hold to take one damage. A fresh tap as the marks close can reverse the attack. |
| B during a crowbar combo | When hurt, after two hits or more, end the chain to recover up to two HP per hit. B can also seal a winning blow. |
| Hold B at Low Tide | Choose an eligible board with the D-pad. Release B to pull. Cancel with L or A. |
| Select on the spillway or river | Pause and read the chart |
| D-pad on the river | Steer. Hold A to boost. |
| B on the river | Park or land at a striped berth. A at the boarding point gets you back on. |
| Gravity gun in Black Mesa East | Tap B to pull or hold it to catch. A shoves or launches. L lowers or stacks. |
| Gravity gun in Ravenholm | B pulls the blade or tank. Face the target and press A to launch. L lowers the load. |
| Buggy on Highway 17 | Steer with the D-pad. Hold A to boost. Press B to park and get out. |
| Crane controls | Move the magnet with Left or Right. A picks up or lowers a load. |
| Rooftop toss | Hold B as the shotgun flies. If it lands, walk up to it and press A. |
| R with a firearm selected in Ravenholm or against an antlion | Switch between the pistol and shotgun when both have ammunition. |
| B in a regular armed encounter | Highlight Run. A confirms. |
| R at the checkpoint padlock | Shoot the suspended red drum |
| R afloat after the upgrade | Hold for pulse fire. The gun tracks nearby mines. |
| R facing a barnacle | Spend one pistol round |
| L / A / R at the wheel | Lift the left, centre or right bridge section |

The station scanner can be dodged by moving. If it locks on, its close-up plays once and fades back to the field. Barney's window needs three crates. Form a single step next to a double stack and face the low one to climb. At the checkpoint, the bin and the officer lead to different outcomes. The station encounters are automatic. Gordon first acquires a weapon at the rail siding.

### Jump to a test room

Press B to return to the default title selection before counting taps. Press A to enter. Test progress stays separate from the story save. These shortcuts apply to build 0.17.

| Room | Title shortcut |
| --- | --- |
| Train | R once |
| Arrivals | R twice |
| Back room | R three times |
| Checkpoint | R four times |
| Passage | R eleven times |
| Rail siding, before the crowbar | L fifteen times |
| Route Kanal, after the handoff | L fourteen times |
| Boxcar | L thirteen times |
| Drain | L twelve times |
| Safe house | L eleven times |
| Pump room | L ten times |
| Airboat | L nine times |
| Spillway | L eight times |
| River Run | L seven times |
| Water Hazard | L six times |
| Black Mesa East | L five times |
| Ravenholm | L four times |
| Highway 17 | L three times |
| Ambush | L twice |
| Practice | L once |
| Low Tide | Down |
| Guard hollow | Up |
| Nova Prospekt | Up twice |
| Anticitizen One | Up three times |
| Citadel | Up four times |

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

Load `station/station.gba`. Regenerate the assets after editing JavaScript, sound sources or dialogue in `station/script.txt`, `station/red.txt`, `station/kanal.txt`, `station/delta.txt`, `station/hazard.txt`, `station/east.txt`, `station/details.txt`, `station/raven.txt`, `station/highway.txt`, `station/tide.txt` or `station/end17.txt`. Each dialogue line maps to a numeric dialogue ID. The intro captions live in `station/include/projection.h`. Keep those IDs stable when extending the script.

## Test and record

Use a C++20 host compiler for the path and crate checks. For the emulator tests use the mGBA libretro shared library, the ROM and its matching ELF. The test runner calls arm-none-eabi-nm, configurable with ARM_NM. The tested core is 0.10.5 on Linux.

```sh
bash tools/test.sh
export MGBA_CORE=/absolute/path/to/mgba_libretro.so
bash tools/emulator.sh
python3 test_late17.py story
bash encode17 /tmp/recordings
node tests/sheets15.js /tmp/poses
bash encode16 /tmp/recordings
bash encode14
bash encode13 Half-Mother-2-0.13-4x.mp4
bash encode12 Half-Mother-2-0.12-4x.mp4
bash encode11 Black-Mesa-East-0.11-4x.mp4
bash encode10 Water-Hazard-0.10-4x.mp4
bash encode09 Spillway-0.9-4x.mp4
bash encode09 River-Run-0.9-4x.mp4 river
```

The 0.16 recording script reads the audio rate reported by the loaded core. It records a continuous opening through the station and a separate reel of combat, can handling and target selection. The first Highway 17 test follows the recording route. The `extra` run tries detours and alternative approaches to the gunships and railway. Run `bash encode14` for the Highway 17 recording. It uses FFmpeg with libx264, scripted button presses in mGBA and 4× nearest-neighbour scaling. Allow temporary space for uncompressed audio and video. Older numbered capture scripts target earlier ROMs. Keep the [video index](videos/README.md) current when publishing a new build.

## Source guide

- `station/include/late17.h` and `station/end17.txt` contain the post-lighthouse progression. The seven new indexed art generators in `station/*17.js` cover the backgrounds, props and larger actors. `station/baton.js` builds the officer poses. `foley17.h` triggers the new contact sounds.

- `station/art15` supplies the updated field sprites, faces and station. `district15.js` and `kanal15.js` refine the city and waterways. `precision.h` controls aim strength. `tide.h` and `tide_layout.h` define the beaches, with scenery in `lowtide15.js`, `shoals15.js` and `tideprops15.js`.

- `station/include/highway.h` handles the coast, buggy, crane, gunship encounters and checkpoints. `seaside14.js` draws the docks, road, cottage and outpost. `highway14.js` draws the cellar. `trestle14.js` supplies the bridge and rails. `roadcast14.js` draws the buggy and coastal cast.

- `station/include/raven.h` handles the Ravenholm route, enemy movement, Grigori and the battles. `village13.js` and `church13.js` draw the streets and mine. `ravencast13.js` supplies the field and battle poses. `raven13.js` draws the moving props. `take13.py` supplies the buttons for the recording.

- `station/hero12.js`, `places12.js` and `folio12.js` draw the hero, scenery and title. `station/include/stroll.h` handles free movement. `field_book.h` draws the field menu.

- `east.h` stages Black Mesa East. `workshop.h` defines the gravity gun tether, throws and bounces. `east11.js` and `yard11.js` build the environments. `cast11.js` and `dog11.js` define the cast and poses.
- `hazard_layout.h` defines the waterway. `hazard.h` and `hazard_field.h` handle travel, exploration and encounters. `hazard.js`, `havens10.js`, `hunter10.js` and `hero10.js` draw the shoreline, interiors, helicopter, Gordon and the boat.
- `matchup.h` holds damage profiles. `hunt.h` and `hunter_art.h` handle the helicopter battle and its animation.

- `station/src/main.cpp` handles the room state, dialogue, controls and transitions.
- `station/include/battle.h`, `battle_ui.h`, `sound_battle.h`, `fightart.h`, `stage16.h` and `phase16.h` own combat. `kanal.h` stages the chapter.
- `intent.h` handles forecasts, damage and recovery. `lookout.h` and `spillway.h` handle the patrol, cover and radio quest. `river_layout.h` supplies the same banks to collision, map rendering and the art generator. `river.h` controls the boat and landings.
- `station/include/motion.h` and `station_layout.h` define the shared movement rules, routes and occupancy. `air.h` handles scanner flight, descent and exposure.
- `station/atelier.js` builds the indexed art. The portrait, eye and call screen use separate generators. `station/base.h` contains the base palette, legacy glyphs and some unused prototype assets.
- `station/score.py`, `station/tracker.py` and `station/foley.py` generate FastTracker XM modules, WAV effects and MIDI sketches. Butano calls mmutil to build the Maxmod bank. MIDI files are editing aids.
- `station/include/escape.h` stages the apartment raid, rooftop, rescue and lift. The dash, objects, tool controls and ambush use `dash.h`, `props.h`, `tools.h` and `ambush.h`.
- `station/include/red_letter.h` stages the lab, first-person glove shot, misfire and crowbar sequence. `kinetics.h` holds the shared motion math, `ambient.h` the passing remarks and `hints.h` the introductory cues.
- [Part 1 observations](docs/part-one.md) record visual and sound cues for later chapters.
- [Point Insertion notes](docs/point-insertion.md) cover the full reference sequence, proposed adaptations and work that is still open.

The source tree excludes the reference recording, book, source subtitle file, commercial ROMs, saves and compiled binaries. The Butano license applies to Butano. No blanket project license is implied.
