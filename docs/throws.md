# Throwing by feel

Tap **A** for a short throw. Hold **A** to move the small ring farther out. Turn with the D-pad while holding, then release **A** to throw. At full strength the ring brightens and stays put. **L** lowers the object. **Start** cancels aim and opens the menu.

The centre point shows **first contact**. The outer rim glides between squares while the point follows the exact tile under the current release. It covers 3–4 native pixels per field tick during an unobstructed can charge, then stays still at the limit. On a change of heading the rim eases over four updates. The point changes immediately, so an instant release on a turn still agrees with the projectile. A ball can bounce past it, and a blade can pass through a target before it hits the boards. The camera follows a long throw. A small arrow at the edge points toward a mark outside the current view.

| Object | What to try |
| --- | --- |
| Checkpoint or Practice can | Aim one to five squares away. A gold ring marks the bin or officer. A red cross means the adjacent space is blocked. Turn to find an opening. |
| Practice weight | Lift with **L** for a one- or two-square toss. For more reach, hold **B** in the orange lane, then hold and release **A**. Letting go of **B** first lowers the weight. This lane has fixed directions and end stops. |
| Scrapyard crate and ball | Tap **B** to pull. Hold **A** to aim. **L** stacks the crate at the lamp. Dog runs after a short return. |
| Mill blade and switchyard tank | Pull with **B**, aim east, then release **A** when the ring reaches the boards or red lock. Tap **B** to recover a miss. |

A shove against a loose crate, clearing the cabinet and the scripted drum puzzles keep their single-press interactions.

The upright can uses the same 6 × 10 enamel drawing on the floor, in hand and on the first free frame. The six hand-drawn flight views preserve a 52–56 pixel silhouette, including during rebounds.

The cap is 24 field ticks, about 0.8 seconds at 30 Hz. The first four ticks keep the minimum range. A can checks each intervening cell. The gravity gun runs the flight on a temporary copy with the same floor, boundary and puzzle contacts used on release.

Run the deterministic checks from the project root.

```sh
g++ -std=c++20 -O2 -Istation/include tests/throws_test.cpp -o /tmp/throws_test
/tmp/throws_test
```

With the compiled ROM and the mGBA test environment, run `python3 test_throws.py` to check the controller path from pickup to release. It covers short, medium, full and extended holds, a change of direction, a wall, menu cancellation and lowering.
