"""Title selector paths for the mGBA tests and recording scripts.

These are stable room IDs, not story order. The two practice rooms follow
the campaign rooms in the selector, last to first when pressing L.
"""
LIFT, TRACKS, RAIL = 9, 14, 15
REACH, RIVER, HAZARD = 21, 22, 23
MESA = HAZARD + 1
RAVEN = MESA + 1
HIGHWAY = RAVEN + 1
ARENA, PRACTICE = HIGHWAY + 1, HIGHWAY + 2


def title_path(scene, gap=12):
    """Controller input from a neutral title, excluding the final A press."""
    assert 0 <= scene <= PRACTICE
    return f'4:L {gap} ' * (PRACTICE + 1 - scene)
