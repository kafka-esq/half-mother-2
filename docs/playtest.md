# Build 0.12 playtest

Start with the [field and battle review](field-review.md) for the new controls. Run `python3 test_field12.py` for free movement, dialogue, the two clue orders and tea. Run `python3 test_combat12.py` for pulse monitoring, guarding, damage and finishing. Both run as part of `tools/emulator.sh`.

In build 0.14, press B at the title, tap L to select a chapter, then press A. [Highway 17](highway-17.md) takes three taps, [Ravenholm](ravenholm.md) four, [Black Mesa East](black-mesa-east.md) five, [Water Hazard](water-hazard.md) six, [River Run](river-run.md) seven and [Spillway](river-run.md) eight. See the [full shortcut table](../README.md#jump-to-a-test-room).

Open the ROM at 2×, 3× or 4× with frame blending off. All field art and hit poses are authored on the 240 × 160 grid. The two rooms below share the same movement and rendering code as the chapter. They never write the story save.

## Practice

From the title, tap L once and press A. Stand still in the middle lane, hold B until the meter turns yellow, then release it. Steer with the D-pad. Tap B to brake at the end of the current step. A wall or person also stops a dash. Test the short tap too. Gordon should stay planted.

- Along the back wall, face a person and press A. Watch faces, relative depth, foot alignment and the scanner overhead. The scanner here makes harmless passes so the player can take as long as needed.
- Face the loose can. L picks it up and L places it on a free cell. A uses it at the bin. The can travels with Gordon's hands. Carrying takes priority over dashing.
- Face the plain wooden crate. Push with A or R. Gordon should move with it. Pull back with L. Test blocked cells as well as open ones.
- Walk into the lower left area near the shipping case. Hold B and walk up to the case. The wind-up cuts walking speed in half. Release next to the case to break it. Look for a planted stance, wood chips and a single first-aid pickup.
- In the orange lane, walk up to the iron weight first. L lifts it by hand. Walk left at half speed. L sets it down and A gives it a short toss. Reset. Walk into the orange lane with the weight to your right. Hold B to pull the metal crate. Walk left or right with it suspended. Release B to set it down. To launch across the lane, keep B down, hold A until the ring reaches the far end and release A. This prototype uses a clear, horizontal firing lane. In Black Mesa East the gun stays locked on when B is released. L sets down the load.

Start then Select resets the room. Start then R returns to room selection. When a control is shared, show the action before the press, keep it through movement and consume the release. One release must never both drop an object and start a dash.

## Ambush

From the title, tap L twice and press A. This exercise gives Gordon a test crowbar. All level changes are local to the exercise.

1. Walk one step right. Hold B briefly, release, and read the opening damage in the encounter.
2. Reset. Hold B, walk one step right while charging, wait for the meter, then release. A full level 1 opener leaves the officer with 22 of 34 HP. The player still takes the first normal turn.
3. Reset. Wind up and wait too long. The scanner approaching from the left can interrupt before contact. It starts at full HP.
4. Reset. Press Select for level 3. Hold B and take a single step left. Let the scanner close to a little over one body width, then release. A fully charged hit can defeat this 15 HP scout immediately. The officer still requires a battle.

The test curve starts at 3 damage for level 1 and 9 at level 3. Charge adds up to 9 damage over 30 field ticks, about a second. Only a designated minor enemy below the player's level can be cleared outright. The swing must face the target at impact. No area damage, XP awards, campaign levelling or zombie encounters are implemented here.

Before carrying a new interaction into a chapter, check tap, hold, release, wrong facing, a blocked destination, another actor approaching, interruption, pause and retry. Watch at normal speed and step through the pose change at integer scale. Keep a failing input sequence in the emulator tests.


## Regression checks for the campaign

- On the train, walk while a passenger speaks. The bubble should follow the speaker, expire and stay gone. Interacting with a speaker still opens a conversation.
- In the back room, watch the camera and screen when Barney asks for privacy. The lens folds away, the red lamp goes dark and the monitor comes back only for the call. No floor targets are needed. Two crate-widths of open window sit directly above the two final positions. Stack a pair beneath either side of the sill. L pulls the top crate free. A starts the climb from the single crate. The solver finds 23 actions, or 27 with only one pull, before the final A.
- At the checkpoint, pick up the can. Try a [free throw](throws.md) down the corridor. Hold A, turn with the D-pad, release A when the ring reaches the chosen square, then recover the can. Throw it into the bin to pass. Reset the room and throw at the officer. Only the second path shows a baton strike. Wait through the flash and the officer steps aside. HP stays unchanged.
- In Passage, play through the [lab chapter](red-letter-day.md). Try the exit before taking the suit, the breaker before connecting the plug and moving away while lifting the cable. A reboot or room reset should restore the correct equipment at each room entrance.

- In Arrivals, avoid a scanner by walking away before it finishes focusing. Let it catch you the second time. After the flash, stand still for at least 20 seconds. It should climb away and ignore the same spot. Move three tiles before testing another encounter.
- At Rail Siding, reset after collecting the crowbar to test the equipment gate. At Route Kanal, try a single hit, then a long combo. A tap too early ends a chain. Holding A never earns bonus hits.
- In the drain, spend all three rounds and reset. Try feeding all three barnacles instead. After entering the shelter, check the ammo count and fight the Manhack with a crowbar. At the wheel, leave halfway through, then return. The float heights should persist.
