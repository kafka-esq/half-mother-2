# A Red Letter Day · Build 0.7

The new chapter begins after the freight lift. On the title screen, tap **R eleven times** to choose **Passage**, then A. Twelve taps go directly to **Kleiner Lab**. A test room leaves the normal save alone. Start, then R goes back to the room selector during exploration.

## Reference and adaptation

These are observations from the supplied Part 1 recording, alongside the supplied English captions. Times refer to that particular playthrough. The adaptation keeps the order of the major events, condenses the conversation and connects locations in five small maps.

| Recording | What to notice | Player experience |
| --- | --- | --- |
| 10:00–11:27 | Lift gate, painted lambda, Alyx and the false vending machine | Alyx triggers a folding entrance. Follow her through the gap. |
| 12:34–13:41 | Dr. Kleiner, old monitors, rug, Barney and Lamarr near the lockers | Lamarr leaps at Barney. Walk up to the illuminated cabinet and press A. |
| 14:04–14:16 | Cylinder opens, mechanical lock, energy tone, hands and HUD | The lab goes quiet. The original tracker cue accompanies the scan, seals, gloves and power check. The empty cabinet remains. The HEV meter is a boot diagnostic. The suit restores HP to the existing 48-point maximum. |
| 15:20–16:58 | Teleport machinery rises in pitch. The plug comes out. A switch clacks. Alyx appears with Eli. | Lift the loose plug with L, use A at the socket, then use A at the right breaker. Watch the remote feed. |
| 17:00–19:00 | Second transfer, Lamarr, spatial interruptions, Breen, underwater danger, exterior hum | Step onto the transmitter. The accident uses short cutaways and moving streaks. Only the second trip misfires. |
| 19:42–20:16 | Barney calls from a rail. The metal tool drops. Boards break. | Talk at the rail, step onto the crowbar, hold B at the boards and release. Leave through the opening. |

The sound bank contains synthesized effects and original tracker music. The cue previewed with Select on the title now plays during the suit fitting. The camera relay, shutter, suit seal, induction coils, shutdown and metal bounce have separate sound events. The chapter ends at the opening to Route Kanal.

## Interaction rules

- Story dialogue owns input until a page is advanced. An optional conversation starts when the player asks to talk. Ambient lines never own input. They attach to a visible speaker, pick a variant once and expire after about two seconds. A crowd member, approaching scanner or useful control hint can interrupt a remark. Resetting or revisiting a room allows a fresh set.
- Show an unfamiliar action at the first useful moment. Keep the cue small, delay it until the player hesitates and remove it on movement or success. Keep room-specific instructions under Start. The two exercise rooms deliberately keep more instructions visible.
- A hit and a finishing blow are different events. For the scanner, show tracking, iris contraction, charge and shutter before recovery. A failed dodge ends in a photograph. Normal damage keeps the lens intact. A finishing hit sends the enemy into the background over five hand-drawn sizes. The fast spark gives way to slower, darker pieces of metal. Leave time for the last glint before returning to the field.
- A future weapon is an RPG command. Start by recording its preparation, contact, sound and recovery from the supplied scene. Give it its own beat spacing and contact window, as in the crowbar's AttackTiming. Time damage and sound from the same event. Keep opponent reactions independent. No firearms have been awarded or implemented in this build.

## Moving objects

Ground position, height, and an actor's drawing order are separate. The shared Body in kinetics.h integrates position and velocity in 1/256 pixel units. The screen uses whole pixels. During a throw, the shadow stays on the floor. A facing trace stops at the first obstacle. Only loose, resting objects claim a floor cell. Inputs are briefly locked during a committed lift or toss.

| Object | Hand interaction | Motion |
| --- | --- | --- |
| Can | A or L lifts, L sets down. Hold A to aim and release to throw. | Normal walking speed. [One to five tiles of reach](throws.md) with six tumble drawings, a rim sound or a bounce off the officer. |
| Wooden crate | A or R pushes, L pulls | Half speed. Both footprints move together and ease into a legal final cell. |
| Iron weight in Practice | L beside it lifts or sets it down. A gives it a short toss. | Half speed, held against the chest. A toss gains at most one tile beyond the set-down position. |
| Same weight with gravity gun | Hold B in the orange lane. Keep B down, hold A to aim and release A to launch. | Normal walking speed. The object follows at a distance, rises clear of the floor and flies up to the right stop. |

This is a small, deterministic system for authored interactions. It has no continuous rigid-body rotation, free stacking or general 3D collision solver. The puzzle reserves tile destinations and checks blocked steps before it moves anything. A bad angle cannot move a crate partway into a wall. The gravity gun exercise still runs on a horizontal lane. Future free movement would need a footprint check along the entire sweep, including corners and other actors.

## Reference notes

The [Japanese Mother 3 battle guide](https://zapanet.info/mother3/156.html) distinguishes the last normal-attack defeat from a brief flash and a slower boss fade. The [prologue walkthrough](https://strategywiki.org/wiki/Mother_3/Prologue) describes the dash lesson and Save Frogs. The [Metal Slug debris reference](https://www.spriters-resource.com/neo_geo_ngcd/ms/asset/168193/) informed the relative sizes and timing of fragments. All scanner cels and fragments in this project were drawn separately. No reference sprite sheets ship with the source.
