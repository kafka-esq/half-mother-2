#!/usr/bin/env python3
"""Exhaustive regression test and mGBA input generator for the back-room puzzle.

One action is a 16 px walk, a push or a pull. A simultaneous direction and
button press can both turn and manipulate a crate. Facing is therefore not
part of the search state. During a pull the player faces the crate and moves
backwards. The search counts the entire pull as one action. Start just
after speaking to the friend, at (3, 5). End facing a loaded goal with
the final interact button left for the caller.
"""
import argparse
from collections import deque


def tile(x, y):
    return 16*y + x


def xy(pos):
    return pos % 16, pos // 16


DIRECTIONS = dict(u=-16, r=1, d=16, l=-1)
FRIEND = tile(3, 4)
BLOCKED = {FRIEND, *(tile(x, 6) for x in range(6, 10))}
FLOOR = {tile(x, y) for x in range(1, 14) for y in range(3, 9)} - BLOCKED
START = (tile(3, 5), *sorted([tile(5, 7), tile(10, 3)]))
GOAL = tile(8, 4), tile(9, 4)


def transitions(state, allow_pull=True):
    """Yield legal actions only. Both crates obey identical collision rules."""
    player, a, b = state
    for direction, delta in DIRECTIONS.items():
        near = player + delta
        if near not in FLOOR:
            continue
        if near != a and near != b:
            yield direction, (near, a, b)
            continue
        other = b if near == a else a
        ahead = near + delta
        if ahead in FLOOR and ahead != other:
            yield direction + 'A', (player, min(ahead, other), max(ahead, other))
        behind = player - delta
        if allow_pull and behind in FLOOR and behind != other:
            yield direction + 'L', (behind, min(player, other), max(player, other))


def solve(pull_limit=None):
    """Shortest action count by BFS. None means no pull limit."""
    root = START, pull_limit
    queue = deque([root])
    seen = {root: None}
    while queue:
        key = queue.popleft()
        state, left = key
        if state[1:] == GOAL:
            # A stationary final push leaves one tile of space. Count the
            # approach as an action by inserting a virtual last edge.
            last = seen[key][1]
            if last.endswith('A'):
                ready = ((state[0] + DIRECTIONS[last[0]], *GOAL), left)
                if ready not in seen:
                    seen[ready] = key, last[0]
                    queue.append(ready)
                continue
            moves = []
            while key != root:
                key, action = seen[key]
                moves.append(action)
            return moves[::-1], len(seen)
        for action, nxt in transitions(state, allow_pull=left != 0):
            remaining = left - 1 if left is not None and action.endswith('L') else left
            successor = nxt, remaining
            if successor not in seen:
                seen[successor] = key, action
                queue.append(successor)
    return None, len(seen)


def verify(moves):
    state = START
    trace = []
    for action in moves:
        new = dict(transitions(state))[action]
        delta = DIRECTIONS[action[0]]
        player_delta = {'A': 0, 'L': -delta, '': delta}[action[1:]]
        assert new[0] == state[0] + player_delta
        assert len(set(new)) == 3 and set(new) <= FLOOR
        if len(action) == 2:
            old_crate = state[0] + delta
            new_crate = old_crate + (delta if action[1] == 'A' else -delta)
            assert set(state[1:]) - set(new[1:]) == {old_crate}
            assert set(new[1:]) - set(state[1:]) == {new_crate}
            trace.append((action, xy(old_crate), xy(new_crate), xy(new[0])))
        else:
            assert new[1:] == state[1:]
        state = new
    assert state[1:] == GOAL
    assert state[0] + DIRECTIONS[moves[-1][0]] in GOAL, 'End facing one of the goals'
    return trace


def check_edges():
    def legal(player, a, b):
        return dict(transitions((tile(*player), *sorted((tile(*a), tile(*b))))))
    assert 'u' not in legal((3,5), (5,7), (10,3))  # friend
    assert 'rA' not in legal((4,6), (5,6), (10,3))  # striped barrier
    assert 'rA' not in legal((6,4), (7,4), (8,4))  # another crate
    assert 'uL' not in legal((8,5), (8,4), (10,3))  # blocked retreat
    assert 'uL' not in legal((7,4), (7,3), (7,5))  # crate behind player
    assert 'uA' not in legal((10,4), (10,3), (5,7))  # north wall
    assert 'uL' in legal((10,4), (10,3), (5,7))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--one-pull', action='store_true',
                        help='shortest demonstration using a single pull plus pushes')
    parser.add_argument('--inputs', action='store_true',
                        help='print only the argument sequence for stationtest.py or record.py')
    parser.add_argument('--hold', type=int, default=3)
    parser.add_argument('--rest', type=int, default=16)
    parser.add_argument('--push-key', choices=['R','A'], default='A')
    args = parser.parse_args()
    moves, count = solve(1 if args.one_pull else None)
    if not moves:
        raise RuntimeError('Puzzle has no solution')
    check_edges()
    trace = verify(moves)
    assert len(moves) == (29 if args.one_pull else 16)
    assert len(trace) == 8, 'The two crates need eight tile moves in total'
    if args.inputs:
        print(' '.join(f'{args.hold}:{x.replace("A", args.push_key)} {args.rest}' for x in moves))
        return
    push_only, count_no_pull = solve(0)
    assert push_only is None
    print('Start', tuple(map(xy, START)), 'Targets', tuple(map(xy, GOAL)))
    print('Shortest action count to face a loaded goal', len(moves), 'states discovered', count)
    print('Push-only search exhausted', count_no_pull, 'states without solving')
    print('Walks', len(moves)-len(trace), 'pushes', sum(x.endswith('A') for x in moves),
          'pulls', sum(x.endswith('L') for x in moves))
    print(' '.join(moves))
    for action, old, new, player in trace:
        print(f'{action}  crate {old} -> {new}  player {player}')


if __name__ == '__main__':
    main()
