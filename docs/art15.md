# Field sprite integration

The editable drawings in `station/art15` come from revision 2 of the supplied station pack. The last pass of `atelier.js` checks all 128 palette slots, including aliases, and replaces eight movement arrays and both scanner arrays. The game keeps the same row-major byte layout and four-byte alignment. The older sheets remain available to the tool, vehicle and crate generators that cut parts out of them.

## Gordon

The south, north, east and west strips each contain rest, four walk frames and four dash frames. The diagonal strips follow southeast, southwest, northeast and northwest. Each coat and suit cue strip supplies four blinks and eight wind-up frames. The original movement code controls playback.

The pack's last painted sole is on row 25. The game's idle sole is on row 26, one row above the bottom of the 20 × 28 cell. The importer adds a transparent top row and drops one empty bottom row. It rejects a clipped pixel. No hitboxes, stride clocks or actor depths move.

The four-way pickup and carry reuse the new head and the isolated boot layer from the walk. `grasp.js` retains its grip positions, can, fingers and pickup sequence. The checkpoint uses a separate 36 × 32 study for the east-facing pickup, grip, wind-up, release and recovery. An adjacent pass uses the short hand-off. Throws of two or more tiles place the can 18 pixels ahead of the planted foot at release. During the six-tick wind-up only the drawn prop is visible. On cel 13 the game draws the free prop and the animation supplies the open hand. The other three directions use the compact grip and release.

The source study has 18 poses and its own timing. The game selects cels according to action state so the player chooses how long to aim. Keep the study timing and the actual hold length separate. Run `node station/art15/check-throw.js` to check the grip, shoulder edge, hand path and release socket.

## Scanner

| Array | Frame indices | Actions |
| --- | --- | --- |
| overheadDrone | 0–2 | Observe, open, existing flash overlay |
| overheadDrone | 3–5 | Track left, track right, shut |
| overheadDrone | 6–10 | Fly left, fly right, rear, mark left, mark right |
| battleDrone | 0–4 | Observe, angle left, lock, charge, exposure |
| battleDrone | 5–8 | Shut, angle right, fly left, fly right |

The charge uses the lit optic before the exposure rays. Only the legacy flash pixels are carried over to the 28 × 24 field view. The 64 × 56 encounter uses the pack's complete exposure. Existing gameplay determines when either frame is selected.

## Check the generated pixels

From the project root with Node.js installed, run the following commands.

```sh
(cd station && node iris.js && node atelier.js)
node tests/art15.js
```

The check reads the emitted header and compares 168 movement and cue cels, 48 pickup and carry poses and 20 scanner poses against the drawing sources and hand positions. Generated headers stay local.


## Review the shipped sheets

Run `node tests/sheets15.js /tmp/poses` to read the compiled palette and arrays into twelve labelled native-resolution boards. The boards show the actual indexed drawings before compositing. In 0.15 this covers 1,032 frames across 123 sheets, including tool layers. A layer that looks detached on a board needs an in-game check before being called a tear.

The source archive includes the boards in `review/sprites`. The walking and carry sets, selected cast acting, scanner and dialogue work use the supplied station pack. Older commuters, parts of the weapon sets, the first citizen and Mossman portrait treatments, and several specialist poses remain visibly simpler. The engine still reuses older poses where an action has no unique drawing.
