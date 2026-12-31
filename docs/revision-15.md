# Build 0.15 · Low Tide

## What to play first

Start with **R twice, then A** for Arrivals. Watch the people near the window, walk through a pool of light and pass behind a pillar. Try the checkpoint with **R four times, then A**. Pick up the can, face right and hold A. If the officer is out of range, move closer. Try a short toss before committing to the long one.

For an armed practice battle, choose **L twice, then A**. The early story encounters remain unarmed. The new combat choices become available after the handoff at the rail siding.

At the end of Highway 17 press **A** to continue. **Down, then A** from the title jumps straight to [Low Tide](low-tide.md) in practice mode.

## Why the station moves differently

The arrivals hall is 720 × 256, with a 240 × 160 view. Sunlight follows the architecture. People can walk through it. Shoes anchor floor contact, and the renderer draws ground shading before drawing solid bodies in depth order. The overhead patrol belongs to a separate depth layer. The checkpoint scanner looks at the moving can but stays high enough to leave its path clear.

The people at the window have different clocks. One checks the time. Another unfolds and puts away a letter. Eleven route actors use the existing reservation system. Passing remarks leave the controls live. The old dialogue still pauses for a button press where the story depends on it.

The first crowded-hall test took 707 display refreshes. Of 326 measured intervals between updates, 52 stretched to three refreshes. The optimized renderer clips each actor once, writes pairs of pixels where possible, handles odd positions without snapping to even coordinates and runs the shadow loops in internal memory. The identical walk then took 655 refreshes. All 326 intervals took two refreshes. This measurement covers the eastbound main aisle in mGBA. Other scenes have their own costs.

The prop and its shadow use separate height and ground coordinates. The checkpoint throw changes from an attached prop to a free one as the hand opens. A minimum-range throw keeps the shorter pass. The four-way throw controls, heavy-object limits and gravity gun predictions are explained in [Throwing by feel](throws.md).

## Fighting

| Command | What changes the decision |
| --- | --- |
| Crowbar | Unlimited. After contact, tap A with the music. One ordinary hit is always legal. Holding R lets you hear the suit pulse. |
| Firearm | Spend a round for one hit. R switches guns if you have ammunition for both. Guns skip the rhythm sequence. |
| Brace | Spend a turn to take one point from an actual hit. It primes a double-strength first blow on the next crowbar attack. No free charge on an enemy rest turn. |
| Pocket | A flask restores up to 24 HP after accounting for damage that has yet to roll off. Acting before the counter reaches zero can save a fight. |
| Run | B selects it. A confirms. Retreat is available in ordinary encounters. |

**CASCADE!** marks the primed blow and the sixteenth strike of a completed chain. The second appearance celebrates the chain. It does not multiply the entire combo. A timed L guard also reduces an incoming hit to one, without granting focus. Holding L slows the health counter. A decisive hit stops pending damage.

The rhythm input uses controller edges captured on display refreshes. The soundtrack position, row and tick determine the beat. At the end of the pattern the comparison wraps around. A mistimed follow-up ends the combo and banks the hits already landed. The existing tracker music and original project effects remain in use. The helicopter and gunships keep their separate tactical encounters.

### Weapon values in ordinary encounters

| Opponent | HP | Crowbar opener | Pistol | Shotgun when available | Hits to interrupt |
| --- | ---: | ---: | ---: | ---: | ---: |
| Scanner | 24 | 8 | 24 | — | 4 |
| Officer | 34 | 9 | 16 | — | 4 |
| Manhack | 36 | 11 | 8 | — | 2 |
| Zombie | 26 | 13 | 19 | 28 | 2 |
| Runner | 31 | 9 | 24 | 35 | 3 |
| Carrier | 54 | 11 | 14 | 22 | 4 |
| Antlion | 32 | 11 | 16 | 32 | 2 |

These are base values before a field opener, focus or a scripted encounter adjustment. The recorded ambush opens with 12 damage in the field. Brace catches the baton for 1. The next attack leads with 18 and the sixteen hits total 54. A separate test lets a lethal hit start rolling and spends the last tea in time to recover.

## Art coverage

The pass includes station architecture and floor light, the adjoining checkpoint, character acting and portraits, the district from the plaza to the rail siding, canal and river backgrounds, Black Mesa East, Ravenholm and Highway 17. It also includes the buggy, scanner optics, enemy attack poses and three new coastal scenes. A comparison of the final mine cart cels exposed a wheel highlight hidden behind the body. Moving it below the skirt restored motion.

The private source archive contains twelve boards of indexed frames and screen captures in `review`. To generate the boards locally, run `node tests/sheets15.js /tmp/poses` after the asset build. The boards cover 123 sheets. They include intentional holds and layers drawn separately by the engine. They exclude full backgrounds, text, legacy data and runtime-only effects. This was a broad review and selective redrawing. Several secondary cast members and earlier weapon poses still have simpler motion than the checkpoint throw. Further work should prioritize matching the side throw in every direction, distinct idle gestures for recurring commuters and additional rhythm patterns for different enemies.

## Recheck this build

- Run `bash tools/test.sh` after generating the assets. It checks routes, physics, 6,240 predicted contacts, sprite anchors, silhouettes, palette bounds and 17,600 blits compared with a per-pixel reference.
- Run `bash tools/emulator.sh` with the matching ELF and mGBA core. The 39 invocations include repeated routes, two checkpoint outcomes, ambush timing, an interrupted and a full combo, ammo checks, both Highway 17 runs, the transition into Low Tide, a quiet crossing and a detour with an antlion, a missed bell, a closed gate and a restart.
- `python3 test_story15.py` joins the sections using the campaign save. The campaign reached the pier with 42 HP and six rounds, restored both after a reset and cleared the last gate after reloading at the next two beach entrances. `CAPTURE_DIR` sets the folder for the captures.
- `bash encode15` records with controller input at native speed. Four clips are cut together at approximately 0, 10, 25 and 44 seconds. Set `CAPTURE_DIR` to a fresh temporary folder if keeping the captures. This script uses the loaded core's sample rate and outputs 48 kHz stereo, 960 × 640, nearest neighbour.
- The ROM was rebuilt in a separate directory from source, including generated assets, and compared byte for byte. This build used Butano 21.11.0, ARM GCC 14.2 with devkitARM startup files and rules, mmutil 1.10.1 and Maxmod. The local bare-metal link used `LIBS=-lgcc`. The developer toolchain and mGBA are external dependencies.

Controller scripts verify timing and reachability. They cannot establish how the challenge feels to someone seeing these puzzles for the first time. The build has not been tested on physical GBA hardware. The coast was informed by selected moments from the supplied playthrough. Its dialogue, puzzle routes and lighthouse ending are adaptations.
