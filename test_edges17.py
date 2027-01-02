"""Extra controller paths. No patches, save-state loads or debug menus."""
from pathlib import Path
exec(Path('test_late17.py').read_text().split("if __name__=='__main__':")[0])
def start(n):
    emu.L.retro_reset();hold(88)
    for _ in range(n):pulse('u')
    pulse();read()
    assert v('site17')==[3,5,8,11][n-1],info()
def away():
    assert mode()==FIGHT
    hold(12);pulse('b');pulse()
    seek(lambda:mode()==FIELD)
    hold(15)
start(1)
step(6,6);away()
assert not v('progress17') and hero()==(6,6)
pulse();fight17('retry')
print('PASS escape and re-engage')
start(2)
throw(4,6,'miss')
assert v('progress17')==0
hold(14,'b');hold(8,'br');pulse('bL')
assert not yes('lifting') and not yes('shoot')
step(2,8);read();assert yes('looted')
pulse('S');assert mode()==3
pulse('s');read();assert hero()==(2,6) and not yes('looted')
print('PASS missed throw, cancellation and checkpoint reset')
start(3)
step(11,6);pulse('u');step(4,6);pulse('d');hold(43)
assert yes('guarding') and hero()!=(12,6)
step(11,6);pulse('r');away()
assert yes('guarding')
pulse('r');fight17('stop');forward();read()
assert v('site17')==9
throw(5,4,'too-far')
assert v('progress17')==0
pulse('S');timer=v('age17');hold(100);assert v('age17')==timer
pulse('S');hold(8);assert v('age17')>timer
seek(lambda:mode()==8,limit=5400)
pulse();read()
assert mode()==FIELD and v('site17')==9 and val('hp')==48
print('PASS reversed radio order, flee, rooftop reach, menu pause and KO recovery')
start(4)
step(5,6);hold(10,'b');hold(6);assert not yes('holding')
pull17(5,6);fire17('east1');pull17(10,6);fire17('east2')
forward();read();step(9,6);pulse('r');hold(8);read()
step(9,7);step(11,7);forward();read()
step(11,6);hold(35,'b');hold(6);assert not yes('holding')
pull17(4,6)
seek(lambda:v('age17')%112<20)
pulse();assert yes('holding') and v('progress17')==0
fire17('reactor')
assert v('progress17')==1 and not flag('hasSave')
print('PASS interrupted pull, cold column, closed shield, retry and isolated rehearsal')
