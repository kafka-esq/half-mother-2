"""Armed campaign fights, using ordinary mGBA controller input only.

Run python3 test_intent.py [rail|hideout|scanner|parry|interrupt|blades|lens]. The ordinary
routes tap A just once per command and wait for all rolling HP to settle.
"""
from pathlib import Path
import sys

HIDEOUT, REACH, RHYTHM = 18, 21, 5


def harness():
    if len(sys.argv) == 1:
        sys.argv.append('all')
    source = Path('test_rom.py').read_text().split("if case=='rooms':", 1)
    assert len(source) == 2, "test_rom.py harness boundary changed"
    exec(compile(source[0], 'test_rom.py', 'exec'), globals())


def until(condition, frames=260, key=''):
    for _ in range(frames):
        if condition():
            return
        frame(key)
    assert condition(), ('timeout', val('room'), mode(), val('idx'),
                         val('turn'), val('foe'), val('hp'), val('stun'))


def enter_battle(scene):
    play('80 ' + title_path(scene) + '4:A 26')
    assert val('room') == scene and flag('rehearsal') and flag('armed')
    if scene == HIDEOUT:
        assert mode() == TALK and val('idx') == 143
        play(advance(1))
    if scene == REACH:
        # Take the upper bridge and stop in the open to let the scanner
        # finish focusing. The lower towpath would evade it entirely.
        play('25:u 17 194:r')
        until(lambda: mode() == FIGHT, 600)
    else:
        until(lambda: mode() == TALK, 410, 'r')
        assert val('idx') == (132 if scene == RAIL else 144)
        play('15 ' + advance(2))
        until(lambda: mode() == FIGHT, 260)
    play('26')
    assert mode() == FIGHT and val('selected') == 0
    assert flag('patrol') == (scene == RAIL)
    assert flag('blade') == (scene == HIDEOUT)
    assert val('foe') == {RAIL: 34, HIDEOUT: 36, REACH: 24}[scene]
    assert val('target') == val('hp') == 48


def attack():
    assert mode() == FIGHT and val('selected') == 0
    frame('A')
    until(lambda: mode() == RHYTHM, 12)
    until(lambda: mode() == RESULT, 80)
    expected = {RAIL: 9, HIDEOUT: 11, REACH: 8}[val('room')]
    assert val('hits') == 1 and val('damage') == expected


def settle(health):
    until(lambda: mode() == FIGHT)
    assert val('target') == health
    until(lambda: val('hp') == health, 360)
    assert mode() == FIGHT and not flag('guardWindow')


def ordinary(scene):
    enter_battle(scene)
    loss = {RAIL: (12, 0, 6), HIDEOUT: (5, 8, 0), REACH: (0, 5)}[scene]
    health = 48
    rounds = val('ammo')
    for amount in loss:
        attack()
        # Damage must wait for the enemy's impact animation.
        assert val('target') == health and val('stun') == amount
        assert bool(flag('guardWindow')) == bool(amount)
        health -= amount
        settle(health)
        assert not flag('guarded') and not flag('interrupted')
    attack()
    assert flag('win') and not val('foe') and val('turn') == len(loss) + 1
    assert val('ammo') == rounds and val('hp') == health
    until(lambda: mode() in (FIELD, TALK), 410)
    assert val('hp') == health and not flag('hasSave')
    label = {RAIL: 'rail', HIDEOUT: 'hideout', REACH: 'scanner'}[scene]
    print('PASS A-only', label, health, 'HP left')


def parry():
    enter_battle(HIDEOUT)
    attack()
    assert flag('guardWindow') and val('stun') == 5
    play('9 1:L 5')
    assert flag('guardReady') and val('target') == 48
    settle(47)
    assert flag('guarded') and val('stun') == 1
    attack()
    # A deflected flyby forces the blades to coast instead of diving.
    assert not flag('guardWindow') and val('stun') == 0
    settle(47)
    attack()
    assert flag('guardWindow') and val('stun') == 5
    until(lambda: not flag('guardWindow'), 170, 'L')
    settle(46)
    assert flag('guarded') and val('stun') == 1
    print('PASS tapped and held guard, forced recovery')


def blades():
    # The charged rotor is especially vulnerable at close range. It only
    # takes two timed taps to knock a Manhack off course.
    enter_battle(HIDEOUT)
    until(lambda: val('pulseTick') % 24 == 0, 65)
    play('1:A 29 ' * 2)
    until(lambda: mode() == RESULT, 100)
    assert val('hits') == 2 and val('damage') > 11
    assert flag('interrupted') and not flag('guardWindow') and not val('stun')
    settle(48)
    attack()
    assert not val('stun') and not flag('guardWindow')
    settle(48)
    print('PASS two-hit Manhack interrupt and recovery')


def lens():
    # A round can break the whole lens while the scanner is focusing.
    enter_battle(REACH)
    before = val('ammo')
    play('4:d 14')
    assert val('selected') == 1 and before > 0
    frame('A')
    until(lambda: mode() == RESULT, 70)
    assert val('damage') == 24 and flag('win') and not val('foe')
    assert val('ammo') == before - 1 and val('target') == 48
    until(lambda: mode() == FIELD, 410)
    assert val('found') & 32  # clear sky, no repeated patrol
    print('PASS one-shot scanner lens and patrol removal')


def interrupt():
    enter_battle(RAIL)
    until(lambda: val('pulseTick') % 24 == 0, 65)
    play('1:A 29 ' * 4)
    until(lambda: mode() == RESULT, 100)
    assert val('hits') == 4 and val('damage') == 16
    assert flag('interrupted') and not flag('guardWindow') and not val('stun')
    assert val('foe') == 18
    settle(48)
    attack()
    assert not val('stun') and not flag('guardWindow')
    settle(48)
    print('PASS four-hit interrupt, no damage through recovery')


if __name__ == '__main__':
    harness()
    routes = {'rail': lambda: ordinary(RAIL), 'hideout': lambda: ordinary(HIDEOUT),
              'scanner': lambda: ordinary(REACH), 'parry': parry, 'interrupt': interrupt,
              'blades': blades, 'lens': lens}
    for i, name in enumerate(routes if case == 'all' else [case]):
        if i:
            emu.L.retro_reset()
        routes[name]()
