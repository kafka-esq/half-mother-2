# 0.17 · The light is still on

A playable route now runs from the train to the credits. The stretch after the lighthouse is a compressed first pass. It has eleven single-screen scenes, three turn-based encounters and a pair of field bosses. The long prison corridors, extended rebel escort, street battles, Citadel transport and intervening travel still need design work. This build keeps earlier room numbers and the six-word story save. Continue uses the last stable scene entrance. It does not resume halfway through a throw or preserve a cleared-game flag after the credits.

## Spend ten minutes here

At the title, tap Up once for the Guard, twice for Nova Prospekt, three times for the uprising or four times for the Citadel. Press A to enter. Up cycles, B clears the selection. The shorter Down shortcut still starts Low Tide. A selected chapter runs as a rehearsal. Use Start and then R to leave it without updating your story save. Start opens the current objective and the pocket. Select from that menu resets to the current entrance.

| Scene | What to try |
| --- | --- |
| Guard hollow | Move east. The guard's charge does 14 damage. Hold L to take one, or press L late to block the hit and charge a crowbar blow. Three successive crowbar hits also interrupt it. |
| Bug bait | Hold B and steer the ring. Release over the drums. Press L to cancel. The swarm travels to the scent after it lands. |
| Nova Prospekt | Use the same throw against both guns in the yard. Head for the east gate. |
| Cells | Get all three lamps green. Each switch flips itself and the next lamp to the right. Visit the prisoner before leaving. |
| Entanglement | Intercept the Manhack before using the pod. Compare the firearm's damage prediction with a crowbar chain. |
| Anticitizen One | Use both radios. Look for the prisoner's brother. A metrocop steps in from the gate. If you flee, walk back to challenge him. |
| Follow Freeman | Get within one column and three rows of each sniper, then use the scent controls to aim a grenade. The warning follows briefly before it locks. Step sideways. |
| Strider square | Load a rocket at the crate in the middle. Fire with A from either striped pad. Cross the square, reload and use the other pad. |
| Our Benefactors | Get beside either glowing column. Hold B long enough to draw the charge into your hands. A directs it at the lock. Drain both sources. |
| The office | Operate the clamp beside Eli. |
| Dark Energy | Draw from the lit column. Move out of the sight line with the charge. A fires into the exposed core. Trying to fire too soon keeps the charge in hand. Repeat from the opposite source. |

The guard has 68 HP. The first shotgun blast against its shell deals 14. A blocked charge or three-hit interruption exposes the joint for one turn. Buckshot now deals 36, and a charged crowbar also deals 36 on its first hit. A missed charge lets the guard follow with a faster claw attack. It then needs to breathe. A player who misses the timing can still recover.

## Design review

The two strongest ideas are the defensive reversal and the way the lighthouse conversation returns at the end. The player can use the same opening for two different weapons. The lookout remembers an errand that has nothing to do with the fate of the city. Both are worth preserving when the chapter expands.

The weakest stretch is the repeated east gate. Eleven locations still read as a succession of rooms. The three prison plates need to become a connected place. Give the player a view into the pod hall from the intake gallery, let them choose a noisy way through the cells or a safer route with the prisoner, and open a shortcut back to that gallery. Return to the pod hall after the rescue with different lights, occupants and sounds. Measure backtracking and watch where a new player stops moving.

Next, give the two radio crews distinct jobs in the sniper section. A rescued prisoner could tell one crew when to draw fire. Let Dog physically move a barricade after the second call. Make the crater from the first Strider hit change the return path to the ammunition crate. Keep the existing generous retries and test the missed-shot route as carefully as the fastest route.

Before calling the game release quality, run it on a physical handheld at native resolution and through a small speaker. Check whether the switch colors, charge tells and beat cues survive dim light and room noise. Time the transitions and menu response against hardware. A clean emulator pass cannot answer those questions. Run unprompted player sessions before tuning damage, healing or cue duration.

## Reference notes

These are observations from samples of the two supplied recordings. Times are local to each part. The ROM uses original pixel plates and the project's own Maxmod score and effects. No recording samples were imported.

| Footage | Observation | Adaptation |
| --- | --- | --- |
| Part 2, 1:20:30–1:28:30 | Footfalls and the heavy approach interrupt the quiet beach. The Vortigaunt and the scent change the meaning of the sand. | A long charge tell and a quiet targeting lesson before the yard. |
| Part 2, 1:29:30–1:41:00 | The swarm crosses exposed ground under turret fire. Wet concrete and hard light replace the warm coast. | The same control now sends the swarm to gun positions. The yard opens onto a cold checkerboard cell block. |
| Part 3, around 30:50 and 37:00 | The teleport interrupts a family argument. The street feels suddenly crowded and loud. | One Manhack turn sequence, Kleiner's tea and the two radios bridge the time jump. |
| Part 3, around 41:30 and 1:19:20 | Scattered calls, short bursts and crashes compete for attention. The skyline is a threat. | A moving warning freezes into a lane before the shot. The Strider folds behind the railing. |
| Part 3, around 2:03:50 and 2:14:00 | Cold machinery, a charged gun and a much quieter conversation above the city. | Two safe pulls before the same gesture is tested against the core. The office uses the station broadcast voice. |
| Part 3, 2:22:00–2:25:45 | The reactor's escalating noise cuts to a suspended instant and a narrow doorway. | A field puzzle, a held image, the opening portrait and one last radio call. |

## Checks and captures

See [the build notes](build-arm17.md) and the project README. The mGBA tests issue controller events and use the matching ELF for assertions. They never write directly into the game state. The full story test also restarts the emulator to check SRAM. The two newest patterns are deliberately tested in isolation and during a complete story run.

- `test_guard17.py` checks an exposed joint after a reversal and after a three-hit interruption, then a missed defense.
- `test_edges17.py` covers escape, a missed throw, canceled aim, reverse switch order on the radios, a failed grenade, paused timers, a knockout, a short pull, the inactive column and a shielded shot.
- `test_late17.py` takes the rehearsal through credits. Its `story` option starts at the train and checks the eleven new arrivals across resets. Its `film` option waits longer on the dialogue.
- `encode17` captures a full final stretch and a shorter reel with the practice reversal. All scenes run at normal speed with integer scaling. The long recording contains the ending.
