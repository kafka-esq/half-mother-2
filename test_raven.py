"""Replay Ravenholm in mGBA. All actions use controller input.

The default run checks take13.py's complete movie. Run with "miss" to
drop the shotgun, recover it, swap weapons and escape the roof battle.
"""
from pathlib import Path
import subprocess
import sys

if len(sys.argv) < 2:
    sys.argv.append('movie')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
route = subprocess.check_output([sys.executable, 'take13.py'], text=True)
LANE, YARD, ROOFS, CROSSING, GRAVES, SHAFT, KITCHEN = range(7)
WALK, TOSS, MISS, BOARD, RIDE, FAREWELL, EXIT = range(7)
ENDING = 7
DOOR, CHAIN, POWER, GIFT, CROSSED = 8, 16, 32, 64, 128
GATE, BRAKE, CART, TOAST = 512, 1024, 2048, 16384
SAW, TANK, RUNNER, WATCHER, FIRST, LAST, CRATE, INTRODUCED = (
    1 << bit for bit in range(16, 24)
)


def rv(name, offset=0):
    return val('_ZN5raven' + str(len(name)) + name + 'E', offset)


def got(mask):
    return val('found') & mask == mask


def inventory(rounds, shells):
    # The high bits of the checkpoint word hold shells independently.
    actual = val('ammo'), (val('found') >> 24) & 7
    assert actual == (rounds, shells), (actual, (rounds, shells))


def scene(label, site, state, page=None):
    assert val('room') == RAVEN and flag('rehearsal') and not flag('hasSave'), label
    assert flag('suited') and flag('armed') and flag('hasPistol'), label
    assert (rv('site'), mode()) == (site, state), (label, rv('site'), mode(), val('idx'))
    if page is not None:
        assert val('idx') == page, (label, val('idx'), page)


def miss():
    # Leave both buttons up while the gift is airborne.
    play(' '.join(t for t in route.split('!roof')[0].split() if t[0] not in '!+'))
    scene('roof', ROOFS, TALK, 293)
    play('132 4:A 78 4:A 170')
    scene('dropped', ROOFS, TALK, 296)
    assert not got(GIFT) and not rv('caught') & 255
    inventory(3, 0)
    play('4:A 30')
    assert mode() == FIELD and rv('act') == MISS
    # Too far for hand pickup. The gravity gun can still reach the gift.
    assert 34 < abs(231 - rv('x')) <= 67
    play('4:b 97')
    scene('recovered', ROOFS, TALK, 297)
    assert got(GIFT) and rv('act') == WALK and rv('buck') & 255
    inventory(3, 4)
    play('4:A 167:r 90 4:r 29')
    scene('runner', ROOFS, FIGHT)
    assert val('selected') == 1 and rv('buck') & 255
    play('4:R 25')
    assert val('selected') == 1 and not rv('buck') & 255
    play('4:A 27 118:L 184')
    scene('pistol', ROOFS, FIGHT)
    assert val('foe') == 7 and flag('guarded') and val('hp') == 47
    inventory(2, 4)
    play('4:b 24')
    assert val('selected') == 4  # Escape follows Guard and the tea flask.
    play('4:A 130')
    scene('escape', ROOFS, FIELD)
    assert flag('ran') and not got(RUNNER) and rv('pause') > 0
    inventory(2, 4)
    print('PASS missed catch, gravity pickup, separate pistol rounds, guard and escape')


if case == 'miss':
    miss()
    sys.exit(0)
assert case == 'movie'
expected = {
    'warm': (KITCHEN, FIELD), 'table': (KITCHEN, TALK, 315),
    'bear': (KITCHEN, TALK, 316), 'door': (LANE, FIELD),
    'saw': (LANE, FIELD), 'broke': (LANE, FIELD),
    'meet': (LANE, TALK, 288), 'wire': (LANE, TALK, 289),
    'yard': (YARD, FIELD), 'tank': (YARD, FIELD), 'fire': (YARD, FIELD),
    'wall': (YARD, FIELD), 'switch': (YARD, TALK, 292),
    'roof': (ROOFS, TALK, 293), 'toss': (ROOFS, FIELD),
    'caught': (ROOFS, TALK, 295), 'fight': (ROOFS, FIGHT),
    'gun': (ROOFS, FIGHT), 'win': (ROOFS, RESULT),
    'lift': (CROSSING, FIELD), 'ride': (CROSSING, FIELD),
    'far': (CROSSING, FIGHT), 'graves': (GRAVES, TALK, 300),
    'escort': (GRAVES, FIELD), 'blast': (GRAVES, FIELD),
    'carrier': (GRAVES, FIGHT), 'next': (GRAVES, FIGHT),
    'again': (GRAVES, FIGHT), 'out': (GRAVES, FIELD),
    'leave': (GRAVES, TALK, 302), 'bye': (GRAVES, TALK, 305),
    'shaft': (SHAFT, FIELD), 'cart': (SHAFT, FIELD),
    'crash': (SHAFT, FIELD), 'tracks': (SHAFT, TALK, 307),
    'end': (SHAFT, ENDING)
}
for token in route.split():
    if token.startswith('+'):
        continue
    if not token.startswith('!'):
        play(token)
        continue
    label = token[1:]
    if label not in expected:
        continue
    scene(label, *expected.pop(label))
    if label == 'bear':
        assert got(TOAST)
    elif label == 'broke':
        assert got(DOOR | SAW)
    elif label == 'tank':
        assert rv('gun', 36) & 0xff00
    elif label == 'wall':
        assert got(CHAIN | TANK) and not got(POWER)
    elif label == 'switch':
        assert got(POWER)
    elif label == 'toss':
        assert rv('act') == TOSS and rv('caught') & 255 and not got(GIFT)
        inventory(3, 0)
    elif label == 'caught':
        assert got(GIFT) and rv('buck') & 255
        inventory(3, 5)
    elif label == 'fight':
        assert val('foe') == 31 and val('hp') == 48
    elif label == 'gun':
        assert val('selected') == 1 and rv('buck') & 255
    elif label == 'win':
        assert flag('win') and val('damage') == 35 and val('turn') == 1
        inventory(3, 4)
    elif label == 'lift':
        assert got(RUNNER) and rv('lift') == 126
    elif label == 'ride':
        assert rv('act') == RIDE and rv('x') == rv('lift')
        assert 126 < rv('lift') < 365 and not got(CROSSED)
    elif label == 'far':
        assert got(CROSSED) and rv('lift') == 365 and val('foe') == 31
    elif label == 'graves':
        assert got(WATCHER) and not got(INTRODUCED)
        inventory(3, 3)
    elif label == 'blast':
        assert got(INTRODUCED | FIRST) and rv('priestX') > 68
        inventory(3, 3)
    elif label == 'carrier':
        # Grigori has already wounded this carrier.
        assert rv('cur') == 1 and val('base') == 54 and val('foe') == 44
    elif label == 'next':
        assert flag('guarded') and val('hp') == 47 and val('foe') == 22
        inventory(3, 2)
    elif label == 'again':
        assert val('selected') == 0 and val('foe') == 11
    elif label == 'out':
        assert got(LAST) and flag('win') and val('turn') == 3
    elif label == 'bye':
        assert rv('act') == FAREWELL and not got(GATE)
    elif label == 'shaft':
        assert got(GATE) and not got(BRAKE)
    elif label == 'cart':
        assert got(BRAKE) and rv('x') < rv('cartX') == 142
    elif label == 'crash':
        assert got(CRATE) and not got(CART) and rv('cartRolling') & 255
        assert 318 < rv('cartX') < 410
    elif label == 'tracks':
        assert got(CART) and rv('cartX') == 419 and rv('x') == 468
    elif label == 'end':
        assert rv('act') == EXIT and val('hp') == 47
        inventory(3, 2)
assert not expected, list(expected)
# Crossing the chapter boundary consumes the old objectives but carries
# both ammunition counts and current health into the coastal chapter.
play('4:A 30')
assert val('room') == HIGHWAY and mode() == FIELD
assert flag('rehearsal') and not flag('hasSave') and val('hp') == 47
inventory(3, 2)
assert val('found') == 2 << 24
print('PASS kitchen, saw, fence, catch, shotgun, crossing, escort, carrier, mine and Highway 17 handoff')
