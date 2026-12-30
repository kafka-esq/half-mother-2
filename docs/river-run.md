# Build 0.9 • From the boxcar to Station 7

The campaign now follows the boxcar with a walkable spillway. The drain, shelter, pump room and launch follow it. The launch leads into an open stretch of water ending at the red barn. The extra rooms appear at the end of the test selector to preserve the original chapter numbers in SRAM.

## Two quick starts

At the title press B to clear any room selection, tap L three times for River Run or four times for Spillway, then press A. Test rooms leave the campaign save alone. Start opens help. From that menu, R returns to the selector in a test room, and Select restarts the room. Select during exploration opens the local map and freezes the action.

### The boat

- Steer in eight directions. A held with a direction gives a burst of speed. Release the controls for a short coast or tap B to park. Press A or steer to leave.
- Skim through low Manhacks at cruising speed. Their rotors break up on impact. A slow bump gives them a brief retreat and makes a sound. It costs no health. There is no fuel, hull damage or forced battle on the river.
- Look for yellow stripes. Press B under a berth to land. On the two supply piers, face the tin and press A. Each tin supplies two rounds and up to 12 HP once. Return to the centre of the lower edge and press A or walk south to board.
- The lock house is north of the channel, just west of the floodgate. Land and press A at the wall switch, then return to your boat. If you restored the radio earlier, the crew has already opened it.
- Touch the three signal buoys in any order for a radio reply and full health. They turn green on the chart. They are optional. Head east through the gap and pass below the red barn to moor automatically.
- Continue returns to the launch. The lock, beacons, finds, health and ammo are saved. Boat position, speed and disabled flyers reset. There is no chapter beyond this landing yet.

### The two bridges

On the quieter route, walk down three tiles to the lower crossing. At the far edge, walk north to the east arrow. This route stays out of sight and allows unlimited time to look around. You can come back from the drain before entering the shelter.

The upper bridge is shorter from the workshop. The scanner watches the approaches, turns toward movement and descends as its meter fills. Running in view builds suspicion three times as quickly. Duck behind the stacks or move down to break sight. Fleeing buys a grace period. Winning clears the patrol.

For the long route, enter the workshop above the west bank, speak to the operator and check the cat. Search the radio in the tower across the river. Bring the fuse back to the workbench. The repair heals the player, supplies two rounds, clears the sky, opens the downstream gate and gives the first turn against the shelter Manhack to the player. Look around the banks and tower for three additional caches. Rewards are single-use, even across a restart.

### Combat and difficulty

The command screen describes the next action and its damage. The officer alternates baton strikes, recharging and low sweeps. The Manhack follows its flyby with a dive and a recovery. The scanner needs a focusing turn before it can fire. An enemy commits to its move before the player chooses a command.

Hold L through the incoming bar, or tap it while the bar is visible, to reduce the hit to one HP. A four-hit crowbar chain stops it entirely. Both force a recovery or focus turn. A single A press per turn still deals nine damage, even when the player misses the rhythm. The three individual test encounters, each started with 48 HP and played with no extra taps, pistols or guards, finish at 30 HP for the officer, 35 for the Manhack and 43 for the scanner. These are separate encounters started at full health.

## Regression coverage

- The native tests in `tools/test.sh` cover the battle transitions, patrol and cover rules, navigable water and reversing from the banks.
- `test_kanal.py campaign` uses the controller from a new game through the ending, including SRAM reloads. The alternate and dry routes test saving and spending ammunition.
- `test_river.py` covers the recorded route, parking, missing the switch, the second supply pier and a finish with no beacons.
- `test_spillway.py` checks both bridges, the outposts, repeated searches, backtracking and the remote lock. `test_intent.py` checks ordinary A presses, guarding and interruptions.
- Run `bash tools/emulator.sh` with MGBA_CORE configured to exercise the ROM using mGBA. Tests read symbols from the matching ELF and do not write game memory.
