"""Read-only mGBA proof of target lock, release, cancelling and protected footing."""
from pathlib import Path
import sys
sys.argv=['test_tide15.py','choice']
exec(Path('test_tide15.py').read_text().split('def test():')[0])
hold(80);tap('d',16);tap('A',14);pages(0,1)
assert boards()==[(2,8),(4,8)] and point('pip')==(2,6)
idle=boards()
hold(12);snap('available')
hold(14,'b')
assert v('choice')==1 and v('lockAge')>0 and v('load')==0
hold(6,'bl');hold(10,'b');snap('choose-left')
assert v('choice')==0 and boards()==idle and point('pip')==(2,6)
hold(8,'br');hold(6,'b');snap('choose-right')
assert v('choice')==1 and boards()==idle
hold(4,'bL');hold(3)
assert v('lockAge')==0 and v('load')==0 and boards()==idle and val('face')==2
hold(12,'bl');hold(4,'bA');hold(6)
assert not v('lockAge') and not v('load') and boards()==idle
hold(12,'bl');hold(4,'b');hold(4,'bS')
assert mode()==3 and v('lockAge')==0
hold(10);tap('b',19)
assert mode()==FIELD and not v('load') and boards()==idle
hold(12,'bl');hold(12,'b');hold(1)
until(lambda:v('load')==1)
assert v('slot')==0 and not v('lockAge')
hold(7);snap('incoming')
until(lambda:v('load')==2)
assert point('pip')==(2,6)
hold(13,'r')
assert point(t('floatAt'))==(62,112)
last=point(t('floatAt'))
for n in range(16):
    hold(1,'l')
    cur=point(t('floatAt'))
    assert abs(last[0]-cur[0])<=8 and abs(last[1]-cur[1])<=6
    last=cur
assert last==(18,112),last
tap('b');until(lambda:v('load')==0)
assert boards()==idle
hold(12,'br');until(lambda:v('load')==2,'r')
hold(4,'rA')
assert val('face')==2 and v('aim')>0
hold(4,'rAL');until(lambda:v('load')==0)
assert boards()==idle
walk(3,6);cast('r',4,6);walk(4,6)
ground=boards();free=ground.index((4,8))
hold(15,'bu');hold(10,'b');snap('underfoot')
assert v('choice')==free
hold(12,'bl');hold(7,'br');hold(12,'b');hold(1)
until(lambda:v('load')==2)
assert v('slot')==free and point('pip')==(4,6)
tap('L');until(lambda:v('load')==0)
assert boards()==ground and not flag('hasSave')
print('PASS pull preview, steering, release, cancel, grip motion and protected footing')
