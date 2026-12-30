# Black Mesa East · Build 0.11

For a quick start, press B on the title to clear any selection, tap L three times, then press A. This route leaves the campaign save alone. The story route enters the airlock after the dam. Start gives a hint for the current objective.

## What to try

Walk right through the airlock and meet Mossman. In the lab, take a detour to the back counter before you follow Alyx. Inspect the photograph on the left and the newspaper on the right with A. Eli has a different memory for each. Back in the corridor, look for a sketch by the tunnel.

| In the yard | Input | What to look for |
| --- | --- | --- |
| Break through | Face right and tap A near the crate. | The prongs recoil, the planks break and the crate bounces back. |
| Pull | Tap B facing the crate. | The crate lifts into the beam. Release B and keep walking at full speed. |
| Place | Carry it to the low box under the lamp. Press L when the stack prompt appears. | The box settles on top. Walk right across the middle of the stack. |
| Catch | Hold B as Dog winds up or tap B in flight. | Catching one in the air changes Alyx’s reaction. A miss leaves the ball in play. Tap B to pick it up again. |
| Return | Press A twice over two rounds, once per throw. | Try aiming away from Dog on the second one. He runs to the landing spot. |
| Retreat | After the alarm, go left across the stack and into the airlock. | Use B on the cabinet and either L or A to clear the door. Wait for Dog to brace the gate, then head up to the ladder. |

The chapter ends at the first view of Ravenholm. The airlock and lab condense the lift ride and conversations in the [reference recording](part-one.md). The gravity gun works on the training crate, ball and cabinet. Other scenery stays fixed. The practice room still has the earlier hold-and-release prototype. There is no gravity gun battle command in this build.

## Animation direction

Give Dog time to notice something before the player hears what it is. A low crouch, a raised head, then a pause break the rhythm of fetch just before the radio call. The same forepaws that cradle the ball support the blast door on the way out.

- Draw each pose on the native grid. Keep feet planted during weight shifts. The shadow stays at ground level in a bound and contracts while the body rises.
- During the scoop and wind-up, the ball follows measured paw positions. On release it has its own velocity, elevation, bounce and shadow. Dog anticipates the landing, then closes the remaining distance after the bounce.
- The gun follows Gordon’s facing and grip. Pulling briefly raises a load and draws it toward the moving hand. Walking speed stays constant. With the gun idle, its orange prongs carry the warm colour from the lab into the cooler yard.
- Keep the three people readable when the dialogue panel covers the upper part of the room. Watch for Alyx walking in on Eli’s joke, Mossman's steady posture and the change of expression in Eli’s portrait.

## Checks

Run `bash tools/test.sh` and `bash tools/emulator.sh` with the setup in the [README](../README.md). For a focused check, run these commands from the project root.

```sh
python3 test_east.py
python3 test_east.py misses
python3 test_kanal.py campaign
```

The first route follows the [recording](../videos/README.md) and checks 24 scene checkpoints. The second resets while carrying a crate and misses both catches. The campaign test starts on the train, spends the last pistol rounds before the dam and reloads after the alarm and at the ladder. Verify that the room selector leaves the story save alone. The host physics tests cover 2,320 combinations of starting position, object and facing, plus 47 catch timings.

Review the 240 × 160 output at integer scale with blending off. Check the turn at the wall, the moment a paw leaves the ball, the lead into the alarm and the gate held overhead. The automated checks cover state and position. Judging the motion still takes a viewing at normal speed.
