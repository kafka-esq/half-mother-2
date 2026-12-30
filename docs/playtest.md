# Build 0.6 playtest

Open the ROM at 2×, 3× or 4× with frame blending off. All field art and hit poses are authored on the 240 × 160 grid. The two rooms below share the same movement and rendering code as the chapter. They never write the story save.

## Practice

From the title, tap L once and press A. Stand still in the middle lane, hold B until the meter turns yellow, then release it. Steer with the D-pad. Tap B to brake at the end of the current step. A wall or person also stops a dash. Test the short tap too. Gordon should stay planted.

- Along the back wall, face a person and press A. Watch faces, relative depth, foot alignment and the scanner overhead. The scanner here makes harmless passes so the player can take as long as needed.
- Face the loose can. L picks it up and L places it on a free cell. A uses it at the bin. The can travels with Gordon's hands. Carrying takes priority over dashing.
- Face the plain wooden crate. Push with A or R. Step up to the crate again before pulling with L. Test blocked cells as well as open ones.
- Walk into the lower left area near the shipping case. Hold B and walk up to the case. The wind-up cuts walking speed in half. Release next to the case to break it. Look for a planted stance, wood chips and a single first-aid pickup.
- On the orange lane, Gordon brings up the gravity gun automatically. Hold B to pull the metal crate. Walk left or right with it suspended. Release to set it down, or press A while B is held to launch it back across the lane. This prototype uses a clear, horizontal firing lane. The gun is unavailable during the chapter.

Start then Select resets the room. Start then R returns to room selection. When a control is shared, show the action before the press, keep it through movement and consume the release. One release must never both drop an object and start a dash.

## Ambush

From the title, tap L twice and press A. This exercise gives Gordon a test crowbar. All level changes are local to the exercise.

1. Walk one step right. Hold B briefly, release, and read the opening damage in the encounter.
2. Reset. Hold B, walk one step right while charging, wait for the meter, then release. A full level 1 opener leaves the officer with 22 of 34 HP. The player still takes the first normal turn.
3. Reset. Wind up and wait too long. The scanner approaching from the left can interrupt before contact. It starts at full HP.
4. Reset. Press Select for level 3. Hold B and take a single step left. Let the scanner close to a little over one body width, then release. A fully charged hit can defeat this 15 HP scout immediately. The officer still requires a battle.

The test curve starts at 3 damage for level 1 and 9 at level 3. Charge adds up to 9 damage over 30 field ticks, about a second. Only a designated minor enemy below the player's level can be cleared outright. The swing must face the target at impact. No area damage, XP awards, campaign levelling or zombie encounters are implemented here.

Before carrying a new interaction into a chapter, check tap, hold, release, wrong facing, a blocked destination, another actor approaching, interruption, pause and retry. Watch at normal speed and step through the pose change at integer scale. Keep a failing input sequence in the emulator tests.
