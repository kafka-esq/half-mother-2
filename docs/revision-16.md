# Build 0.16 · Reversal

## A fight to try

Tap **L twice, then A** at the title screen. Hold B as you approach the officer and release the wind-up within reach. The practice room isolates the fight. It leaves campaign progress alone.

1. Read the upper right. A raised baton threatens 12 HP. An officer with a cooling baton gives you a turn to act safely.
2. Select **Crowbar**. Strike with **A**. Let the first swing stand on its own this time.
3. As the points close on the L icon, tap **L** once. The last part of the approach turns gold. A clean catch means zero damage and a charged opening swing. An early guard reduces the blow to one HP. A second press cannot upgrade an early guard.
4. Swing again. On a charged opener, look for **CASCADE!** and 18 damage against the officer. Press B when Finish appears to close out the fight, or let the music carry you into a longer chain.

## When to stop swinging

The first crowbar hit is guaranteed. The score keeps playing under the menu. Hold **R** to hear the suit pulse. Press **A** to the pulse for up to 16 hits, one press at a time. Missing keeps the damage you have already dealt. A turning point is the number of hits needed to cancel an enemy attack. A Manhack or antlion needs two. An officer needs four.

While hurt, **B** after at least two nonlethal hits gives up the rest of the chain in return for two HP per hit, capped at 48. Outstanding damage is paid first. Surviving enemies still act unless you have interrupted them. For example, against an officer who is about to swing, stopping at two gets you four HP and leaves a blow to catch. Landing four knocks the attack out. The game does not pause the beat to offer that choice.

The red part of the gauge shows damage still rolling off. Hold **L** to slow the wheels. Tea restores up to 24 HP after pending damage. A decisive hit arrests the roll. If the first strike is already decisive, **B** ends the combo immediately. You never need to perform a long chain to leave a defeated opponent.

**Brace** takes a turn, reduces an incoming blow to one and doubles the next crowbar opener. There is no charge for bracing against an enemy at rest. **R** changes guns when a firearm is selected and both types of ammunition are available. Firearms take one round and resolve in one hit. The display shows damage against this opponent. Keep buckshot for runners and antlions. The carrier absorbs more of the spread. Use **B** at the command menu and **A** to run.

## What changed elsewhere

The unarmed station encounters and the two vehicle boss systems keep their existing rules. Regular fights use a portrait, rolling HP, five commands, seven moving backdrops, enemy tells and contact effects. The shotgun has a support hand, moving fore-end, flash and ejected hull. No combo prompt appears on a gunshot.

The original eye, lab overlay and photographic negative lead into soot drifting across the skyline. The train windows open and close before the carriage comes into focus. The camera and whistle use the existing cut times. A advances one passage. Start skips the sequence. Let the three arrival pages play for the new [PA voice](pa16.md).

In Low Tide, try aiming at the board behind you before moving. The [pickup guide](grab16.md) explains which props use assistance. At the checkpoint, **R four times, then A** from the title, try a short toss and a charged throw. The [outer marks](throws.md) move continuously between squares. The exact contact point still advances a square at a time.

## Verification

The emulator scripts use ordinary button input. Tests observe the paired ELF for state and use no memory edits. Run the commands from the project directory with MGBA_CORE set, as described in the [build instructions](../README.md).

| Check | Scope |
| --- | --- |
| python3 test_reversal16.py | A fresh late tap, an early guard followed by a second tap, a winning finish and recovery from 36 to 40 HP |
| python3 test_cadence16.py | Gaps between updates over 650 mGBA refreshes in the officer test, including commands, hits and response |
| python3 test_beat.py | Early, missed, held and single-refresh taps, the full chain and tracker wrap |
| python3 test_cascade15.py | Brace, focus, one-use tea, blocked actions and a 54-damage chain |
| python3 test_rom.py intro | Every step of the opening through the carriage dialogue |
| python3 test_pa16.py | Presence of all three phrases in the mixed output, headroom, pauses and rapid page changes |
| python3 test_grab16.py | Steering, cancellation, changing facing while loaded and a protected support |
| python3 test_throws.py | Short and charged throws, wall clipping, moving rim and exact release |
| python3 test_story15.py | The train through the lighthouse with saved checkpoints and inventory |

The target for the sampled fight is one logic update per two video refreshes. The guard samples button edges every display refresh. A reversal requires a fresh press within the final 12 refreshes, including contact. Command timing is independent of how long the player spent reading the enemy tell.

These tests cover scripted routes in mGBA. They cannot establish latency on physical hardware or whether the tells and risk of a late press are comfortable for a first-time player.

### Recorded results

The release run passed 43 emulator invocations, the separate campaign with checkpoint reloads and the host checks. The sampled metrocop test had 229 command intervals, 34 during strikes and 61 during responses. Each took two display refreshes. The arrival walk also held two refreshes for 326 measured intervals. The core mixed all three short broadcast phrases above the surrounding music.
