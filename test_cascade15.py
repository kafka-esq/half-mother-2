"""Check the five-command battle menu using only mGBA controller input.

Run python3 test_cascade15.py [brace|chain|rescue|locked]. CAPTURE_DIR optionally
enables native-resolution screenshots and prints record.py input sequences.
The paired ELF is read for assertions only. No state loads or memory writes.
"""
from itertools import groupby
from pathlib import Path
import sys

if len(sys.argv) == 1:
    sys.argv.append('all')
source = Path('test_rom.py').read_text().split("if case=='rooms':", 1)
assert len(source) == 2, 'test_rom.py harness boundary changed'
exec(compile(source[0], 'test_rom.py', 'exec'), globals())

RHYTHM = 5
inputs = []
send = frame


def frame(key=''):
    inputs.append(key)
    send(key)


def until(condition, budget=360, key=''):
    for _ in range(budget):
        if condition():
            return
        frame(key)
    assert condition(), ('timeout', mode(), val('turn'), val('selected'),
                         val('hp'), val('target'), val('foe'), val('stun'))


def capture(name):
    if os.getenv('CAPTURE_DIR'):
        emu.snap(name)


def setup():
    play('80 ' + title_path(ARENA, 16) + '4:A 30 36:br 32:b 30')
    assert val('room') == ARENA and mode() == FIGHT
    assert flag('patrol') and flag('armed') and flag('rehearsal')
    assert val('foe') == 22 and val('hp') == val('target') == 48
    assert not flag('hasPistol') and val('ammo') == 0 and val('tea') == 1
    assert val('selected') == val('turn') == 0 and not flag('focusReady')


def choose(index):
    assert mode() == FIGHT and val('selected') == 0
    for i in range(index):
        play('5:r 10')
        assert val('selected') == i + 1


def leave():
    play('5:b 10')
    assert mode() == FIGHT and val('selected') == 4
    play('1:A 8')
    assert mode() == RESULT and flag('ran') and not flag('win')
    until(lambda: mode() == FIELD)
    assert not flag('sentryGone') and not flag('listening')


def brace(chain=False):
    if chain:
        play('20')
        capture('menu-settled')
    else:
        capture('menu')
    choose(2)
    capture('brace')
    play('1:A 8')
    assert mode() == RESULT and flag('bracing') and flag('guardWindow')
    assert not flag('focusReady') and not flag('guarded')
    assert val('stun') == 12 and val('target') == 48 and not val('damage')
    # No shoulder input here. The committed Brace absorbs a real attack.
    until(lambda: not flag('guardWindow'))
    assert flag('focusReady') and flag('guarded') and val('stun') == 1
    assert val('target') == 47 and val('hp') == 48 and val('foe') == 22
    play('10')
    capture('guard')
    until(lambda: mode() == FIGHT)
    play('24')
    assert val('selected') == 0 and val('hp') == 47 and flag('focusReady')
    capture('focused')
    # Enter near the start of the beat so the whole opener is visible.
    until(lambda: val('pulseTick') % 24 == 1, 80)
    opener = len(inputs)
    frame('A')
    until(lambda: mode() == RHYTHM, 12)
    assert flag('critical') and not flag('focusReady')
    assert val('hits') == 1 and val('damage') == val('hitValue') == 18
    until(lambda: val('hitAge') >= 13, 24)
    assert mode() == RHYTHM
    capture('cascade')
    if chain:
        # Keep the input metronome independent of the game's next-hit timer.
        for index in range(1, 16):
            while len(inputs) - opener < index * 30:
                frame()
            assert mode() == RHYTHM and val('hits') == index
            frame('A')
        play('14')
        assert val('hits') == 16 and val('damage') == 54
        capture('full-chain')
        until(lambda: mode() == RESULT, 80)
        assert flag('win') and val('hp') == 47 and not val('stun')
        until(lambda: mode() == FIELD, 480)
        assert flag('sentryGone') and not flag('listening')
        play('44')
        print('PASS charged 16-hit chain reaches 54 damage')
        return
    until(lambda: mode() == RESULT, 80)
    assert val('foe') == 4 and val('damage') == 18 and val('stun') == 0
    until(lambda: mode() == FIGHT)
    play('14 1:A')
    until(lambda: mode() == RHYTHM, 12)
    assert not flag('critical') and val('damage') == 9
    until(lambda: mode() == RESULT, 80)
    assert flag('win') and val('hp') == 47
    until(lambda: mode() == FIELD, 480)
    assert flag('sentryGone') and not flag('listening')
    print('PASS Brace absorbs 12 for 1, one 18-point critical, then 9')


def rescue():
    # Fight, take a full baton hit and retreat. The same officer remains
    # in the field. Three such rounds reach 12 HP without editing the save.
    for remaining in (36, 24, 12):
        frame('A')
        until(lambda: mode() == RESULT, 80)
        assert val('stun') == 12 and not flag('guarded')
        until(lambda: mode() == FIGHT and val('hp') == remaining)
        assert val('target') == remaining and val('tea') == 1
        leave()
        until(lambda: mode() == FIGHT, 65, 'r')
        play('16')
        assert flag('patrol') and val('hp') == remaining and val('foe') == 34
        assert val('selected') == 0
    frame('A')
    until(lambda: val('target') == 0)
    assert mode() == RESULT and val('hp') == 12 and not flag('guarded')
    until(lambda: mode() == FIGHT)
    assert 0 < val('hp') < 12
    choose(3)
    capture('pocket')
    assert val('target') == 0 and 0 < val('hp') < 12
    play('1:A 12')
    # The dose pays the pending hit before the balance appears on screen.
    assert mode() == RESULT and flag('sipping') and val('healed') == 24
    assert val('tea') == 0 and val('hp') == val('target') == 24
    capture('tea')
    until(lambda: mode() == FIGHT)
    choose(3)
    play('1:A 12')
    assert mode() == FIGHT and val('turn') == 2
    assert not val('tea') and val('hp') == val('target') == 24
    capture('empty')
    leave()
    assert val('hp') == 24 and not flag('hasSave')
    print('PASS Pocket rescues a lethal roll, spends one tea and rejects reuse')


def locked():
    choose(1)
    play('1:A 12')
    assert mode() == FIGHT and val('selected') == 1
    assert not val('turn') and not val('ammo') and val('foe') == 22
    capture('locked')
    play('5:r 10 5:r 10 1:A 12')
    assert mode() == FIGHT and val('selected') == 3
    assert not val('turn') and val('tea') == 1 and val('hp') == 48
    leave()
    assert val('hp') == 48 and val('tea') == 1 and not flag('hasSave')
    print('PASS unavailable pistol and full-health tea do not spend a turn, B picks Run')


if __name__ == '__main__':
    checks = {'brace': brace, 'chain': lambda: brace(True),
              'rescue': rescue, 'locked': locked}
    for i, name in enumerate(checks if case == 'all' else [case]):
        if i:
            emu.L.retro_reset()
        inputs.clear()
        setup()
        checks[name]()
        if os.getenv('CAPTURE_DIR'):
            print(name, ' '.join(str(len(list(group))) + (':' + key if key else '')
                                 for key, group in groupby(inputs)))
