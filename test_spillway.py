"""mGBA controller regression for the quiet bridge and optional outposts.

Run python3 test_spillway.py [all|quiet|radio]. The ELF is read only.
Only controller presses advance the story and alter inventory.
"""
from pathlib import Path
import sys

REACH, DRAIN, REFUGE = 21, 17, 16
OUTSIDE, SHOP, NEST = 0, 1, 2
FUSE, LIVE, WEST, EAST, NEST_BOX, CLEAR_SKY, MET_TECH, VISITED = (1 << i for i in range(8))
LOCK_OPEN = 1 << 14


def harness():
    if len(sys.argv) == 1:
        sys.argv.append('all')
    setup = Path('test_rom.py').read_text().split("if case=='rooms':", 1)
    assert len(setup) == 2
    exec(compile(setup[0], 'test_rom.py', 'exec'), globals())


def state():
    return (val('room'), val('interior'), point('pip'), mode(), val('idx'),
            val('ammo'), val('hp'), val('found'))


def at(x, y, inside=OUTSIDE):
    assert state()[:4] == (REACH, inside, (x, y), FIELD), state()


def inventory(bits, rounds):
    assert val('found') == bits and val('ammo') == rounds, state()
    assert val('hp') == 48 and not flag('hasSave') and flag('rehearsal'), state()


def walk(x, y):
    # Release as soon as the final tile has been reserved, then let
    # Gordon finish the stride before the next button press.
    a, b = point('pip')
    assert (x == a) != (y == b), ((x, y), state())
    key = ('r' if x > a else 'l') if a != x else ('d' if y > b else 'u')
    for _ in range(30 * (abs(x-a)+abs(y-b))):
        if point('pip') == (x, y):
            break
        frame(key)
        assert mode() == FIELD, state()
    assert point('pip') == (x, y), ((x, y), state())
    play('20')
    assert point('player') == point('player', 8) == (x, y), state()


def press(keys):
    play('4:' + keys + ' 12')


def read(keys, page, count=1):
    press(keys)
    for i in range(count):
        assert mode() == TALK and val('idx') == page+i, state()
        press('A')
    assert mode() == FIELD, state()


def chart():
    place = point('pip')
    press('s')
    assert flag('chart') and mode() == FIELD, state()
    drone = [val('watch', i*4) for i in range(8)]
    play('50:r 22')
    assert [val('watch', i*4) for i in range(8)] == drone, state()
    assert point('pip') == place, state()
    press('b')
    assert not flag('chart') and mode() == FIELD, state()


def start():
    play('80 ' + title_path(REACH) + '4:A 26')
    at(1, 8)
    inventory(VISITED, 3)


def quiet():
    start()
    chart()
    walk(1, 11)
    walk(14, 11)
    play('384')  # The lower path is safe even while standing still.
    at(14, 11)
    assert not val('watch', 16), state()
    walk(28, 11)
    walk(28, 8)
    press('r')
    assert val('room') == DRAIN and mode() == FIELD, state()
    inventory(VISITED, 3)
    press('l')
    at(28, 8)
    inventory(VISITED, 3)
    print('PASS optional areas skipped, quiet bridge, return from drain')


def radio():
    start()
    walk(6, 8)
    walk(6, 4)
    press('u')
    at(7, 8, SHOP)
    walk(7, 5)
    read('lA', 161, 3)
    walk(7, 4)
    read('uA', 189)
    inventory(VISITED | MET_TECH, 3)
    walk(7, 6)
    walk(5, 6)
    read('lA', 176)
    walk(7, 6)
    walk(7, 8)
    press('d')
    at(6, 4)
    walk(6, 11)
    walk(10, 11)
    read('dA', 171)
    read('dA', 174)
    inventory(VISITED | MET_TECH | WEST, 4)

    walk(24, 11)
    walk(24, 10)
    read('uA', 172)
    read('uA', 174)
    inventory(VISITED | MET_TECH | WEST | EAST, 6)
    walk(26, 10)
    walk(26, 4)
    walk(23, 4)
    press('u')
    at(7, 8, NEST)
    walk(2, 8)
    walk(2, 6)
    read('uA', 173)
    read('uA', 174)
    walk(3, 6)
    walk(3, 4)
    read('uA', 177)
    walk(10, 4)
    read('uA', 164)
    read('uA', 169)
    before = VISITED | MET_TECH | WEST | EAST | NEST_BOX | FUSE
    inventory(before, 6)
    walk(7, 4)
    walk(7, 8)
    press('d')
    at(23, 4)
    walk(23, 11)
    walk(6, 11)
    walk(6, 4)
    press('u')
    at(7, 8, SHOP)
    walk(7, 5)
    read('lA', 188)
    walk(7, 4)
    read('uA', 165, 4)
    done = before | LIVE | LOCK_OPEN
    inventory(done, 8)
    read('uA', 170)
    walk(7, 5)
    read('lA', 178)
    inventory(done, 8)

    # A room reset remembers the installation and cannot duplicate rewards.
    press('S')
    press('s')
    at(1, 8)
    inventory(done, 8)
    press('l')
    assert val('room') == REFUGE and mode() == TALK and val('idx') == 178, state()
    press('A')
    press('r')
    at(1, 8)
    walk(1, 6)
    walk(14, 6)
    play('420')  # Repairing the radio disables the upper-bridge scanner.
    at(14, 6)
    chart()
    walk(28, 6)
    walk(28, 8)
    press('r')
    assert val('room') == DRAIN and mode() == FIELD, state()
    inventory(done, 8)
    print('PASS cat, transmitter, salvage, stores, remote lock, safe upper bridge, persistence')


if __name__ == '__main__':
    harness()
    routes = {'quiet': quiet, 'radio': radio}
    for i, name in enumerate(routes if case == 'all' else [case]):
        if i:
            emu.L.retro_reset()
        routes[name]()
