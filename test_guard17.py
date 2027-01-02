"""Verify the two guard responses, including a three-hit interrupt and a parry."""
from pathlib import Path
exec(Path('test_late17.py').read_text().split("if __name__=='__main__':")[0])
def hollow():
    emu.L.retro_reset()
    hold(88);pulse('u');pulse();read();step(6,6);hold(36)
    assert mode()==4 and val('foe')==68 and flag('enemyMove')==14
def nextturn():
    seek(lambda:mode()==FIGHT)
    hold(15);assert flag('enemyMove')==12
hollow()
pulse('r');pulse()
seek(lambda:mode()==RESULT)
assert val('foe')==54
seek(lambda:val('delay')<=22)
pulse('L');seek(lambda:not flag('guardWindow'))
assert flag('reversed') and flag('focusReady')
nextturn();snap('joint')
pulse('l');pulse()
assert val('damage')==36 and flag('critical')
print('PASS blocked ram opens the shell and a reversal doubles the exposed hit')
hollow()
seek(lambda:val('pulseTick')%24==1,limit=120)
hold(1,'A');hold(29);hold(1,'A');hold(29);hold(1,'A');hold(8)
assert mode()==5 and val('hits')==3,info()
hold(4,'b');seek(lambda:mode()==RESULT)
assert flag('interrupted')
nextturn();pulse('r');pulse()
assert val('damage')==36
print('PASS three-beat break and exposed buckshot')
hollow()
pulse('r');pulse()
seek(lambda:mode()==RESULT);seek(lambda:mode()==FIGHT)
assert flag('enemyMove')==13 and val('target')==34
print('PASS missed guard costs 14 HP and leads to the claw follow-up')
