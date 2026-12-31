"""Use the actual controller recording to check the Black Mesa East build."""
from pathlib import Path
import subprocess
import sys
if len(sys.argv)<2:sys.argv.append('east')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
route=subprocess.check_output([sys.executable,'take11.py'],text=True)
def east(name):
    return val('_ZN4east'+str(len(name))+name+'E')
def load_coord(axis):
    return (val('_ZN4east3gunE',axis*4)+128)//256
def held():
    return bool(val('_ZN4east3gunE',36)&0xff00)
def missed_catches():
    # Approach the boards with a drop and a second lift. Reset in motion.
    play(' '.join(t for t in route.split('!eYard')[0].split() if t[0] not in '+!'))
    play('4:b 46 4:L 48 4:b 32 56:A 74')
    assert val('idx')==248 and mode()==TALK
    play('4:A 24 4:b 34 22:r 19 4:S 29')
    assert mode()==3
    play('4:s 36')
    assert val('found')&16 and point('pip')==(3,6) and mode()==FIELD
    assert not held()
    play('4:b 34 53:r 20 4:L 164 97:r 69')
    assert val('found')&32
    play('77:r 23')
    assert val('idx')==250 and mode()==TALK
    play('4:A 134 '+advance(3)+'121')
    assert val('idx')==254 and mode()==TALK
    # Wait through each bounce, then throw up and left. Dog must chase.
    play('4:A 230 4:b 40 4:L 60 4:b 42 3:u 23 4:A 400')
    play('4:b 53 4:l 18 4:A 280')
    assert val('idx')==255 and mode()==TALK and east('returns')==2
    assert not (east('caught')&255)
    play('4:A 110 '+advance(4)+'156')
    assert val('room')==MESA and flag('rehearsal') and not flag('hasSave')
    assert val('idx')==259 and mode()==FIELD and val('found')&128
    print('PASS drop and relift, checkpoint reset mid-carry, off-axis returns, both catches missed')

if case=='misses':
    missed_catches()
    sys.exit(0)

expected={
    'eStart':(0,FIELD,0),'eMoss':(0,TALK,224),'eTalk228':(1,TALK,228),
    'eTalk234':(1,TALK,234),'eFamily':(1,TALK,237),'eNews':(1,TALK,238),
    'eHall':(2,FIELD,244),'eHere':(3,TALK,245),'eYard':(3,FIELD,247),
    'eBroken':(3,TALK,248),'eHold':(3,FIELD,248),'eStack':(3,FIELD,248),
    'eDog251':(3,TALK,251),'eFetch':(3,TALK,254),'eCatch':(3,FIELD,254),
    'eDogCatch':(3,FIELD,254),'eBall':(3,FIELD,254),'ePraise':(3,TALK,269),
    'eBack':(3,FIELD,259),'eFall264':(4,TALK,264),'eCabinet':(4,FIELD,264),
    'eWay':(4,FIELD,264),'eDoor':(5,FIELD,264),'eFinish':(5,FIELD,265)
}
for token in route.split():
    if token.startswith('+'):continue
    if not token.startswith('!'):
        play(token)
        continue
    label=token[1:]
    assert val('room')==(RAVEN if label=='eFinish' else MESA) and flag('rehearsal') and not flag('hasSave')
    assert val('hp')==48 and val('ammo')==3 and flag('suited')
    if label in expected:
        state=east('site')&255,mode(),val('idx')
        assert state==expected[label],(label,state,expected[label])
        del expected[label]
    if label=='eBroken':assert val('found')&16
    if label=='eHold':assert held() and point('pip')==(3,6)
    if label=='eStack':
        assert held() and point('pip')==(7,6)
        assert load_coord(2)>=19 and val('stride')==2
    if label=='eGo':assert val('found')&32
    if label=='ePrime':assert east('dogKey')==15 and load_coord(2)==41
    if label=='eThrow':assert load_coord(2)>34
    if label=='eCatch':assert held() and east('caught')&255
    if label=='eDogCatch':assert east('dogKey') in (10,11,12,13)
    if label=='eBall':assert not held() and load_coord(2)==0
    if label=='ePraise':assert east('returns')==2
    if label=='eCabinet':assert held() and load_coord(1)>95
    if label=='eWay':assert east('dogKey')==24 and val('found')&512
    if label=='eFinish':assert val('found')==0
assert not expected
print('PASS airlock, optional memories, full speed lift, steps, catch, miss, recovery, gate and ladder')
