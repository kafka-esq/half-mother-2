# Route Kanal • Build 0.8

Historical notes. See [Build 0.9](river-run.md) for the spillway, changes to combat and the playable airboat.

The rail siding is the last room of A Red Letter Day. The next six rooms turn about half an hour of the first supplied playthrough into an RPG sequence. Its central choice is where to spend three rounds. The airboat departure closes the build. Water Hazard, steering, mounted weapons and the remaining canal combat are future work.

## Director's notes

| Playthrough cue | Playable scene | What to watch and listen for |
| --- | --- | --- |
| Around 20–25 min, railway, arrest, voices and rail noise | Route Kanal | A freight train covers the route. Watch for the green lamp. The prisoner speaks just before the first armed battle. The officer drops a pistol with three rounds. |
| Around 26–27 min, a warm red boxcar, carpet and improvised equipment | Boxcar | The lookout offers a charge. Talk to the Vortigaunt or examine the battery set. A small arc follows the player to an adjacent tile, then the HEV chime confirms full HP. |
| Around 31 and 37 min, hanging mouths and loose barrels | Drain | Three tongues occupy three lanes. A lifted drum slows walking. A toss is a short scripted arc toward the nearest live tongue ahead. A raised drum and a pistol round have different sounds, poses and remains. |
| Radio reports and the attack on the railroad | Safe house | Matt's warning precedes the saw coming through the broken grille. The Manhack has its own animated interference, a short rising buzz and an original six-channel XM cue called Impeller. |
| Around 45–47 min, the red wheel and changing water level | Pump room | Stand under the red valve and press A. Match all three floats to the bank. The gauges respond to the controls, and the floats themselves show the result. B releases the wheel without losing progress. |
| Around 50 min, yellow light, fuel, the boat and directions to the old red barn | Airboat | Talk to the woman, then face the mooring near the middle of the right edge. A boards the boat. Listen for the motor as the driver hops in and the wake moves away. |

The footage and supplied English captions informed the sequence. The rescue, station radio and pump mechanics are condensed. The full chain of rail cars, turret encounters, helicopter runs and branching pipe passages is outside this build. No original game audio or music is required.

## Combat contract

- The campaign grants the crowbar only at the pickup in Rail Siding. Reloading that room puts it back on the ground after Barney's throw. Reaching Route Kanal implies the handoff is complete. Practice and Ambush are isolated equipment tests.
- Before the handoff, a successful scanner approach or a can thrown at the officer starts a short close-up. It plays automatically and costs no HP. The visual exposure starts at impact and decays across the return to the field. The scanner gives up its reservation, turns away, climbs and cannot reacquire until the player moves at least three tiles away and its cooldown ends.
- The crowbar's first impact always lands. Press A again in time with the kick and snare. The little heart marks the pulse. The second through sixteenth impacts add short pitched notes. A missed beat ends the chain. A held button makes just one impact. A perfect chain deals 45 damage. Running away from a chapter fight allows another attempt when the player approaches again. It leaves the route guarded.
- The pistol fires a single 19-damage shot. It has no timing bonus. Each shot in the drain or battle consumes one round. A point of damage still rolling down on the HP counter can be saved by finishing the enemy in time.
- Each story checkpoint remembers HP and remaining ammo on entry. A retry resets the room and restores that inventory. The two isolated test rooms and all chapter shortcuts leave the normal SRAM save alone.

## Timing and art

Pursuit and Impeller use 120 BPM, three Maxmod ticks per row and eight rows per quarter. A full loop is four 64-row patterns. Sample A edges and the order, row and tick in the Maxmod VBlank hook. Compare the stored edge to the target on that ring. This lets timing survive both a missed rendering frame and the transition from the last pattern to the first. The centre was calibrated on the mGBA core. Hardware and Bluetooth latency still need a playtest.

Give the player at least ten tracker ticks before the first timed follow-up. Allow four ticks on either side of the beat. The last hit, projectile, enemy recoil and feedback text have separate ages. A cosmetic sprite never controls damage timing. Use the host checks in tests/sound_battle.cpp for all starting positions and test_beat.py for taps on the actual emulator.

The two station scanner sheets use the same silhouette language. Foreshorten the lens in profile. Keep the strongest highlight on one side of the glass and the reflected rim on the opposite edge. Only the shutter pose whites out the glass. An ordinary hit moves the enemy and puts sparks beside the shell. The first-person weapon stays in the lower right, clear of the lens. The baton animation is unchanged. The larger field objects have separate hand poses and ground contacts. Look for gloved fingers wrapping around a drum on both left and right turns.

## Puzzle checks

- One solution to Barney's room is a two-high stack under the left half of the window with a single crate on its right. The mirror image works too. The solver checks shortest and one-pull routes. The ROM test rejects a climb from the high step and pulls a stacked crate down before rebuilding.
- In the drain, the first drum is directly ahead. Look by the back wall for the second and the near bank for the last. A takes a drum, A sends it right within four cells, L sets it down, and R fires when facing a live tongue. These are local interactions. Free aiming is outside this build.
- At the wheel, L raises the left and centre floats. R raises the right and centre. A raises only the centre. The fourth turn wraps to the lowest level. From reset, L, L, R, A, A, A connects the bridge. Wait for the handwheel to finish each turn.
- Reproduce the footage with encode08. The captures use controller inputs on the same ROM, accelerated only on the host during encoding. Playback runs at the native LCD rate. Both are recorded from test-room entry points. The separate campaign test starts from New Game, skips the introduction, then crosses the chapter boundaries and boots from SRAM three times.
