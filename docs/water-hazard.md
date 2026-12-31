# Water Hazard · Build 0.10

In build 0.14, tap L six times at the title and press A to start in the red barn. This practice route leaves the campaign save alone. From a fresh title, tap L seven times for the earlier river stretch. The story route connects them at Station 7.

## The river

Hold A with a direction to boost, coast by letting go, and press B to park. At a striped landing, B takes you ashore. Leave by walking down at the middle of the lower edge. Tap Select for the chart and the current goal. Start opens help. Use Start then Select to return to a checkpoint. Completed repairs and discoveries persist. Boat speed, carried objects and partial throws reset.

| Landing | What to try | Effect |
| --- | --- | --- |
| Red barn | Read the note under the debris. Check the lunch pail to the left. | Optional full heal and three rounds |
| Floating ramp | Face each blue drum and press A. Carry it near the middle of the basket and press A again. L sets a drum down on clear decking. | Two drums raise the ramp. Line up with the arrows and drive east. |
| Checkpoint 02 | Confront the officer. Stand in front of the gate and use R. | The officer drops one round. The hanging drum blasts the gate open. |
| Keeper's lookout | Examine the telescope. Open the box on the right. | Optional focus coil adds four damage to each damaging pulse attack. |
| Machine shop | Talk to the crew or inspect the gun. | The Vortigaunt fits the recovered pulse gun. Hold R on the water to shoot nearby mines. |
| Grounded trawler | Search the left side. Check the radio and the sleeping cat. | Optional armour reduces helicopter damage by four per hit. |
| Dam control | After the helicopter goes down, use the switch at the top. | The final gate opens to the east. |

The boat has no fuel gauge. Before the gun fitting, a marked strafe can briefly stop it. A mine costs up to five HP and cannot finish Gordon off. The workshop restores health, and the basin checkpoint brings low health up to 41. A reload puts the boat at the last major milestone. Finish the chapter at the sunset overlook.

## Reading an attack

The left card belongs to Gordon. The twin number wheels roll down after contact. On the right, the selected attack shows its first-hit damage and the enemy's next move appears underneath. An ordinary tap is a complete attack. Further taps on the soundtrack can carry a crowbar strike up to 16 hits. Holding the button adds nothing. L before enemy contact reduces damage to one and forces a recovery. Escape is available in regular fights.

| Enemy | HP | Crowbar | Pistol | Response |
| --- | ---: | ---: | ---: | --- |
| Metrocop | 34 | 9 | 16 | Baton 12, recharge, sweep 6. Four hits interrupt. |
| Manhack | 36 | 11 | 8 | Flyby 5, dive 8, coast. Two hits jam the blades. |
| City Scanner | 24 | 8 | 24 | Focus, flash 5. A single pistol round catches the lens. |
| Hunter-Chopper | 96 | — | — | Mounted attacks. Watch the bay and the cooling vents. |

Campaign profiles live in `matchup.h`. Reach sets close damage and armour sets projectile damage. Stability measures how many hits will interrupt a move. A shot uses one shared round and receives no follow-up bonus. The practice scout has its own reduced HP. The two unarmed encounters at the station remain short automatic sequences.

### The east basin

- **Bank** dodges the strafing run. It saves eight extra damage for the next attack.
- **Sweep** hits the bombs before they drop for 26 damage, cancelling the explosion. A sweep with no bombs deals six.
- **Burst** deals 15 damage, or 23 during cooling. Watch the steam. The helicopter changes its pattern at half health.

A strafe deals 11 and a mine volley deals nine before armour. Timing taps are unnecessary. With 48 HP and no optional gear, six consecutive Bursts win with eight HP left. Both upgrades and a clean Bank, Sweep, Burst, Bank, Sweep win in five turns without damage.

## Adaptation notes

The supplied Part 1 recording was sampled through the red barn, buoyancy puzzle, industrial checkpoint, open-water chase, gun fitting, trawler, basin and dam. The open canal becomes one 2,688 × 480 scrolling map with seven smaller spaces. The long foot patrols are compressed into a checkpoint duel and a gate interaction. The lookout and trawler let the player bring two advantages into the final encounter. The cat is optional.

The ship and pilot share a 40 × 32 indexed frame. The chase helicopter has a separate shadow mask. Actor shadows darken the local floor palette before bodies are drawn. The battle helicopter has a larger set of poses, moving water, independent tracer and spray effects, a vent cycle and a staged crash. The original tracker cue `Squall` loops in Maxmod.

For design context see [Mother 3's Sound Battle](https://wikibound.info/wiki/Sound_Battle), [Starmen's combat overview](https://walkthrough.starmen.net/mother3/) and [the Pokémon battle glossary](https://www.pokemon.com/us/play-pokemon/about/video-game-glossary). The weapon ratings and damage curves here are specific to this game.

## Verification

`tests/hazard_test.cpp` checks navigability before and after each gate, four loadouts and two boss strategies. `test_hazard.py` replays the recorded excursion with input only. `test_kanal.py campaign` covers a second story route and save reloads. The ROM and ELF must be from the same build. Use `bash encode10` to capture a new 4× mGBA replay.
