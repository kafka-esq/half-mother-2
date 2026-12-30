"""mGBA controller checks for the optional HEV monitor and rolling HP.

No patched values or save states. The timer reads logic frames because
an intricate background can span multiple display refreshes.
"""
from pathlib import Path
import sys
if len(sys.argv)<2:sys.argv.append('combat12')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
RHYTHM=5

def wait(condition, key='', budget=380):
    for _ in range(budget):
        if condition():return
        frame(key)
    assert condition(),(mode(),val('hp'),val('target'),val('foe'),val('reelPhase'))

def setup():
    play('80 '+title_path(ARENA,16)+'4:A 30 36:br 32:b 30')
    assert mode()==FIGHT and val('foe')==22 and val('hp')==48
    assert flag('armed') and flag('patrol') and flag('rehearsal')
    assert not flag('hearing') and not flag('hasSave')

setup()
play('120:R')
assert flag('hearing') and val('turn')==0 and val('selected')==0
assert val('hits')==0 and val('hp')==48
play('5:rR 18:R')
assert val('selected')==1 and not flag('hearing')
play('5:lR 18:R')
assert val('selected')==0 and flag('hearing')
play('16')
assert not flag('hearing')
# Intentionally take an unguarded blow. A new roll starts from rest.
play('1:A')
wait(lambda:val('target')==36)
assert val('hp')==48 and val('reelPhase')==0
# Starting a brace after impact cannot rewrite the damage already taken.
wait(lambda:flag('braking'),'L')
assert not flag('guarded') and val('target')==36
before=val('frameNo')
def progress():
    return (48-val('hp'))*16+val('reelPhase')
p=progress()
wait(lambda:val('frameNo')>=before+18,'L')
ticks=val('frameNo')-before
assert progress()-p==ticks,(progress(),p,ticks)
wait(lambda:mode()==FIGHT,'L')
assert val('target')==36 and val('hp')>36 and not flag('guarded')
# Listen through the next attack. This is ordinary held R plus deliberate
# one-refresh A taps, with L kept down to slow the still-falling number.
wait(lambda:val('pulseTick')%24==0,'RL')
for hit in range(1,4):
    play('1:ARL 29:RL')
    assert val('hits')==hit and flag('hearing')
assert mode()==RHYTHM and val('damage')==13
rescued=val('hp')
assert rescued>val('target')
wait(lambda:mode()==RESULT)
assert flag('win') and val('hp')==rescued
wait(lambda:mode()==FIELD,budget=540)
assert val('hp')==rescued and not flag('hasSave')
print('PASS listen, cursor changes, delayed guard, slowed HP and finisher at',rescued,'HP')
