# Gravity gun pickup

Choose **Down, then A** on the title screen to try Low Tide. On the first island, two boards lie just below you. Look for the small pale brackets on one of them.

- **Tap B** to pull the marked board. The default is the farther one, keeping the nearer step available.
- **Hold B** to choose. Press left for the left board or right for the right board. Up and down work the same way for boards on different rows. Amber brackets close around your selection. **Release B** to draw it in. **L** or **A** cancels before release. The board under your feet always stays put.
- Once the board arrives, **turn with the D-pad**. Tap **A** to lay it or hold **A** for distance. **B** or **L** sends it back to its original spot. Opening the menu while choosing also cancels the choice.

In the scrapyard, face the crate until the brackets appear. Nearby objects get a little leeway. The ball and cabinet use assisted pickup. In Ravenholm the saw blade or tank can be recalled from across the room. These encounters have one active prop at a time. The brackets show which object you can grab.

## Verification

Run `python3 test_grab16.py` from the project root with the mGBA core configured and a matching ROM and ELF. The test selects each board, cancels with L, A and Start, checks a reversal in midair, then crosses a gap and tries to pull the board underfoot. It sends controller input and only reads game state.

For both full crossing routes, run `python3 test_tide15.py` and `python3 test_tide15.py detour`. The assisted pickup paths use `python3 test_east.py`, `python3 test_east.py misses` and `python3 test_raven.py`.
