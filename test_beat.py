"""Ambush rhythm regressions for the mGBA libretro core.

Run python3 test_beat.py [chain|loop|miss|early|held|opener]. The menu, attack
and follow-up inputs all use the emulated controller. ELF symbols are
observed only. No emulator memory writes or save-state shortcuts.
"""
from pathlib import Path
import sys

# Use the same libretro harness and symbol reader as the other ROM tests.
def harness():
    source=Path('test_rom.py').read_text().split("if case=='rooms':",1)
    assert len(source)==2, "test_rom.py harness boundary changed"
    if len(sys.argv)==1:
        sys.argv.append('all')
    exec(compile(source[0],'test_rom.py','exec'),globals())

RHYTHM=5
LOOP,PERIOD,CENTRE=768,24,1


def wait_until(check,limit=100,key=''):
    for i in range(limit+1):
        if check():
            return i
        if i<limit:
            frame(key)
    raise AssertionError(('timeout',limit,mode(),val('pulseTick'),val('beatDue'),val('hits')))


def setup():
    play('80 4:L 16 4:L 16 4:A 30 36:br 32:b 30')
    assert val('room')==ARENA and flag('armed') and flag('patrol')
    assert mode()==FIGHT and val('foe')==22 and val('selected')==0
    assert val('hp')==48 and flag('listening')


def run(name):
    setup()
    # Pick a bar from the module, independently of the engine's beatDue.
    start=(30 if name=='loop' else 2)*PERIOD+CENTRE
    wait_until(lambda:val('pulseTick')==start,1030)
    if name=='opener':
        # Sweep consecutive display refreshes. The battle UI can span
        # multiple refreshes, but every one-refresh A tap must be retained.
        for offset in range(6):
            if offset:
                emu.L.retro_reset()
                setup()
                wait_until(lambda:val('pulseTick')==start,120)
                play(str(offset))
            play('1:A 7')
            assert mode()==RHYTHM and val('hits')==1,('opener missed',offset)
            assert val('damage')==9 and val('beatDue')==start+PERIOD
        print('PASS Ambush opener on six consecutive refreshes')
        return
    frame('A')
    elapsed=1+wait_until(lambda:mode()==RHYTHM,8,'A' if name=='held' else '')
    assert val('hits')==1 and val('damage')==9
    due=(start+PERIOD)%LOOP
    assert val('beatDue')==due,(name,val('pulseTick'),val('beatDue'),due)
    if name in ('chain','loop'):
        for hit in range(2,17):
            # Use a fixed 120 BPM metronome after the opener. The game
            # must not drag the test controller along if the clock drifts.
            play(str(30-elapsed))
            offset=(val('pulseTick')-due+LOOP//2)%LOOP-LOOP//2
            assert abs(offset)<=3,('XM drift',hit,offset)
            assert mode()==RHYTHM and val('hits')==hit-1
            frame('A')
            elapsed=1+wait_until(lambda:val('hits')==hit,8)
            due=(due+PERIOD)%LOOP
            assert val('beatDue')==due
        wait_until(lambda:mode()==RESULT,80)
        assert flag('win') and val('damage')==45 and val('hits')==16 and val('foe')==0
        assert val('hp')==48 and val('stun')==0
        wait_until(lambda:mode()==FIELD,520)
        assert flag('sentryGone') and not flag('listening')
    else:
        if name=='early':
            play('2 1:A')
        wait_until(lambda:mode()==RESULT,70,'A' if name=='held' else '')
        assert not flag('win') and val('hits')==1 and val('damage')==9
        assert flag('early')==(name=='early') and val('foe')==13 and val('stun')==12
        wait_until(lambda:mode()==FIGHT,300)
        assert val('turn')==1 and val('target')==36
    print('PASS Ambush',name)


if __name__=='__main__':
    harness()
    names=['chain','loop','miss','early','held','opener']
    assert case in names+['all'],case
    for index,name in enumerate(names if case=='all' else [case]):
        if index:
            emu.L.retro_reset()
        run(name)
