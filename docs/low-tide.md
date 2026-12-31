# Low Tide

This build covers the first three beaches of Sandtraps. At the title press **Down, then A** for practice, or press **A** after the Highway 17 train crossing to take your actual supplies into the chapter.

## First crossing

The small blue-grey islands are safe. Walk to the edge of the rock on the right. Tap **B** to pull the marked hatch cover. To choose the other one, hold **B**, point with the D-pad and release **B**. You can cancel the choice with **L**. The [pickup guide](grab16.md) explains the brackets. Gordon plants his feet so you can turn with the D-pad. Face the gap, tap **A**, and walk onto the wood. Pull again from there.

Hold **A** to move the landing mark farther out. Release at the desired distance. Let go of the direction before moving off a ledge if the sand begins to ripple. **B** or **L** returns the cover instead of throwing it. A red cross means the cover will stay in your hands. A gold mark means the bell will ring.

**Start** opens local help. **Start, then Select** resets the current beach. A story checkpoint preserves the inventory you brought to the beach. Practice leaves that save alone.

## Hints

- At the pier, take a look north when you reach the middle island. Someone packed a lunch.
- At the wreck, a bell only needs to be struck once. Watch the light before you recall the cover.
- At sunset, you have two boards for a gap three steps across. Stand on one while you bring up the other. When the first bell looks too far away, change banks or try another direction.
- On the last two beaches, keeping pressure on the sand after the warning can bring up an antlion. **B, A** selects and confirms Run. Winning leaves a shell under the spot that stirred. You can cross all three beaches without fighting.

## Route for testers

1. At the pier, cover the single gap east. Cross to the centre island. For the flask, throw north into the gap just below the tin. Return south. At the eastern edge, lay one cover at a time and walk right, then up to the sign.
2. At the wreck, cross the first two gaps on the lower row. From the middle rock face up and throw two spaces at the bell. Recover both covers to cross east.
3. At dusk, walk left, face down and throw three spaces. Cross the long middle gap by recalling the board behind you. Stand at the northern tip of the middle rock, face east and hold to the cap. Hit the second bell, then take the lower path to the right.

The final exchange with the lookout and the lit window end this build.

## Mapping and saves

Each 16-pixel square in the five walkable rows comes from the same array in `station/include/tide_layout.h`. The scenery compiler and collision logic both consume it. `tide.h` reserves the supporting board, selects the farther free one, resolves the displayed target on release and commits the new location on contact. Completed lights remain latched while you move a cover. A reset restores the beach entrance, so no save depends on an unfinished arc or on an active fight. The two low bits of the discovery word track the beach. The existing high shell bits pass through from Highway 17.
