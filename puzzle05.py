#!/usr/bin/env python3
"""Shortest routes and mGBA input for the back-room staircase.

Start at (3, 5) after speaking to Barney. A walk, push, pull or final
turn costs one action. A push can stack two crates. A pull always takes
the uppermost crate and the player steps backwards. Stop facing the
lower step, leaving the final A to climb for the caller.
"""
import argparse
import heapq
from collections import Counter
from functools import lru_cache


def tile(x, y):
    return 16*y + x


def xy(pos):
    return pos % 16, pos // 16


DIRECTIONS = dict(u=-16, r=1, d=16, l=-1)
BLOCKED = {tile(3, 4), tile(11, 3), *(tile(x, 6) for x in range(6, 10))}
FLOOR = {tile(x, y) for x in range(1, 14) for y in range(3, 9)} - BLOCKED
START = (tile(3, 5), *sorted([tile(5, 7), tile(10, 3), tile(8, 4)]))
GOAL = tile(8, 3), tile(9, 3)


def lower(boxes):
    """Sorted positions include repeated cells for a stack."""
    if boxes[0] == GOAL[0] and boxes[2] == GOAL[1]:
        return boxes[2] if boxes[1] == boxes[0] else boxes[0]
    return None


def transitions(state, allow_pull=True):
    player, *boxes = state
    for direction, delta in DIRECTIONS.items():
        near = player + delta
        if near not in FLOOR:
            continue
        if near not in boxes:
            yield direction, (near, *boxes)
            continue
        if lower(boxes) is not None:
            continue  # The staircase is ready. Approach the lower step.
        rest = boxes.copy()
        rest.remove(near)
        ahead = near + delta
        if near not in rest and ahead in FLOOR and rest.count(ahead) < 2:
            yield direction + 'A', (near, *sorted([*rest, ahead]))
        behind = player - delta
        if allow_pull and behind in FLOOR and behind not in boxes:
            yield direction + 'L', (behind, *sorted([*rest, player]))


def distance(a, b):
    return abs(a % 16 - b % 16) + abs(a // 16 - b // 16)


@lru_cache(None)
def crate_moves(boxes):
    # Each operation moves one crate one square. For goals on the same
    # row, a minimum-distance assignment pairs boxes left to right.
    a, b, c = sorted(boxes, key=lambda k: k % 16)
    return distance(a, GOAL[0]) + min(distance(b, g) for g in GOAL) + distance(c, GOAL[1])


def estimate(state):
    player, *boxes = state
    step = lower(boxes)
    if step is not None:
        return distance(player, step) - 1
    # Also count the shortest walk before the first movable crate.
    return crate_moves(tuple(boxes)) + min(distance(player, b) for b in boxes) - 1


def can_push_out(pos):
    # No arrangement of the other crates can free a corner by pushing.
    return any(pos+d in FLOOR and pos-d in FLOOR for d in (1, 16))


CORNERS = {pos for pos in FLOOR if pos not in GOAL and not can_push_out(pos)}


def solve(pull_limit=None):
    """A* search. The final approach includes a turn if needed."""
    root = START, pull_limit
    queue = [(estimate(START), 0, root)]
    best = {root: 0}
    parent = {}
    while queue:
        _, cost, key = heapq.heappop(queue)
        if best[key] < cost:
            continue
        state, left = key
        player, *boxes = state
        step = lower(boxes)
        if step is not None and distance(player, step) == 1:
            moves = []
            while key != root:
                key, actions = parent[key]
                moves.extend(reversed(actions))
            return moves[::-1], len(best)
        if left == 0 and any(pos in CORNERS for pos in boxes):
            continue
        for action, nxt in transitions(state, allow_pull=left != 0):
            remaining = left - 1 if left is not None and action.endswith('L') else left
            child = nxt, remaining
            actions = [action]
            step = lower(nxt[1:])
            if step is not None and distance(nxt[0], step) == 1:
                # A direction-only tap into an occupied tile changes facing.
                if nxt[0] + DIRECTIONS[action[0]] != step:
                    actions.append(next(k for k, d in DIRECTIONS.items() if nxt[0]+d == step))
            total = cost + len(actions)
            if child in best and best[child] <= total:
                continue
            best[child] = total
            parent[child] = key, actions
            heapq.heappush(queue, (total + estimate(nxt), total, child))
    return None, len(best)


def verify(moves):
    """Replay the route, checking the player, crate counts and orientation."""
    state = START
    trace, extra = [], []
    for index, action in enumerate(moves):
        delta = DIRECTIONS[action[0]]
        near = state[0] + delta
        if index == len(moves)-1 and len(action) == 1 and lower(state[1:]) == near:
            extra.append(0)
            continue
        new = dict(transitions(state))[action]
        assert new[0] == state[0] + (-delta if action.endswith('L') else delta)
        assert new[0] not in new[1:] and set(new) <= FLOOR
        before, after = Counter(state[1:]), Counter(new[1:])
        assert sum(after.values()) == 3 and max(after.values()) <= 2
        if len(action) == 2:
            dest = state[0] if action.endswith('L') else near + delta
            assert before - after == {near: 1} and after - before == {dest: 1}
            change = 'unstack' if before[near] == 2 else 'stack' if after[dest] == 2 else 'move'
            assert change != 'unstack' or action.endswith('L')
            trace.append((action, change, xy(near), xy(dest), xy(new[0])))
            extra.append(16 if change == 'move' else 24)
        else:
            assert before == after
            extra.append(0)
        state = new
    assert state[0] + DIRECTIONS[moves[-1][0]] == lower(state[1:])
    return trace, extra


def check_edges():
    def legal(player, *boxes):
        return dict(transitions((tile(*player), *sorted(tile(*p) for p in boxes))))

    assert 'u' not in legal((3, 5), (5, 7), (10, 3), (8, 4))  # friend
    assert 'rA' not in legal((4, 6), (5, 6), (10, 3), (8, 4))  # striped barrier
    assert 'uL' not in legal((8, 5), (8, 4), (10, 3), (5, 7))  # blocked retreat
    assert 'uL' not in legal((7, 4), (7, 3), (7, 5), (8, 4))  # crate behind
    assert 'uA' not in legal((10, 4), (10, 3), (5, 7), (8, 4))  # north wall
    assert tile(10, 3) in CORNERS
    assert 'uL' in legal((10, 4), (10, 3), (5, 7), (8, 4))
    pair = legal((5, 4), (6, 4), (7, 4), (10, 3))['rA']
    assert tuple(map(xy, pair)) == ((6, 4), (10, 3), (7, 4), (7, 4))
    stacked = dict(transitions(pair))
    assert 'rA' not in stacked and 'rL' in stacked
    assert tuple(map(xy, stacked['rL'])) == ((5, 4), (10, 3), (6, 4), (7, 4))
    assert 'rA' not in legal((5, 4), (6, 4), (7, 4), (7, 4))  # no triple stacks
    a, b = GOAL
    assert lower((a, a, b)) == b and lower((a, b, b)) == a


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--one-pull', action='store_true',
                        help='shortest demonstration using a single pull plus pushes')
    parser.add_argument('--inputs', action='store_true',
                        help='print only the argument sequence for test_rom.py or record.py')
    parser.add_argument('--hold', type=int, default=3)
    parser.add_argument('--rest', type=int, default=16,
                        help='walk rest frames, with 16 extra to move a crate or 24 to stack/unstack')
    parser.add_argument('--push-key', choices=['R', 'A'], default='A')
    args = parser.parse_args()
    check_edges()
    moves, count = solve(1 if args.one_pull else None)
    if not moves:
        raise RuntimeError('Puzzle has no solution')
    trace, extra = verify(moves)
    assert len(moves) == (27 if args.one_pull else 23)
    assert sum(x.endswith('L') for x in moves) == (1 if args.one_pull else 5)
    assert sum(kind == 'stack' for _, kind, *_ in trace) == 1
    if args.inputs:
        print(' '.join(f'{args.hold}:{x.replace("A", args.push_key)} {args.rest + delay}'
                       for x, delay in zip(moves, extra)))
        return
    assert solve(0)[0] is None
    print('Start', tuple(map(xy, START)), 'Window', tuple(map(xy, GOAL)))
    print('Minimum actions to face the lower crate', len(moves), 'states discovered', count)
    print('A pull is necessary to free the crate at (10, 3) beside the desk.')
    print('Walks and turns', len(moves)-len(trace), 'pushes', sum(x.endswith('A') for x in moves),
          'pulls', sum(x.endswith('L') for x in moves))
    print(' '.join(moves))
    for action, kind, old, new, player in trace:
        print(f'{action}  {kind} {old} -> {new}  player {player}')


if __name__ == '__main__':
    main()
