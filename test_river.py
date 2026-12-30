"""Play River Run with the mGBA core. Only controller input changes game state."""
import sys
import subprocess
from pathlib import Path

if len(sys.argv)<2:sys.argv.append('all')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
RIVER=22
LOCK=1<<14
BEACONS=7<<15
WEST=1<<18
EAST=1<<19

def position():
    return val('boat')//4,val('boat',4)//4

def until(condition,buttons='',limit=640):
    for _ in range(limit):
        if condition():return
        frame(buttons)
    raise AssertionError((position(),mode(),val('idx'),val('shore'),val('found')))

def capture():
    seq=subprocess.check_output([sys.executable,'river09.py'],text=True)
    expected={'rrOut':0,'rrHouse':1,'rrBack':-1,'rrOut2':-1}
    pages={'rrTin':186,'rrOpen':182,'rrThree':184,'rrEnd':185}
    seen=set()
    for cmd in seq.split():
        if cmd.startswith('+'):continue
        if not cmd.startswith('!'):
            play(cmd)
            continue
        name=cmd[1:]
        seen.add(name)
        assert flag('rehearsal') and not flag('hasSave')
        if name=='rrBarn':
            assert val('room')==HAZARD and mode()==FIELD and point('pip')==(7,8)
            assert val('ammo')==5 and val('hp')==48
            continue
        assert val('room')==RIVER
        if name in expected:assert val('shore')==expected[name],(name,val('shore'))
        if name in pages:assert mode()==TALK and val('idx')==pages[name],(name,mode(),val('idx'))
        if name=='rrMap':
            assert flag('chart')
            before=position(),[val('gnats',n*4) for n in range(30)]
            play('84:r 12')
            assert before==(position(),[val('gnats',n*4) for n in range(30)])
        if name=='rrBump':assert val('gnats',16)>0
        if name=='rrPass':assert position()[0]>1000 and val('found')&LOCK
        if name=='rrDoneMap':assert flag('chart') and val('found')==LOCK|BEACONS|WEST
        if name=='rrEnd':assert position()==(1453,189) and val('hp')==48 and val('ammo')==5
    assert seen.issuperset(set(expected)|set(pages)|{'rrMap','rrBump','rrPass','rrDoneMap','rrBarn'})
    print('PASS chart freeze, ram, pier, lock, all beacons, mooring and Station 7 arrival')

def short():
    play('80 '+title_path(RIVER,13)+'4:A 34')
    assert val('room')==RIVER
    play('4:b 56')
    assert flag('anchored') and position()==(80,232)
    play('4:A 10')
    assert not flag('anchored')
    def steer(axis,target):
        d=1 if position()[axis]<target else -1
        button=('rd' if d>0 else 'lu')[axis]
        until(lambda:d*(position()[axis]-target)>=0,button)
        play('14')
    steer(1,309)
    steer(0,675)
    steer(1,238)
    until(lambda:mode()==TALK,'r')
    assert val('idx')==180 and position()[0]<979
    play('4:A 14 64:r 15')
    assert position()[0]<=978 and val('hp')==48
    steer(0,862)
    steer(1,211)
    play('4:b 23')
    assert val('shore')==1
    play('69:u 26 4:A 40 4:A 25 57:d 19 4:A 46')
    assert val('shore')==-1 and val('found')&LOCK
    steer(1,240)
    steer(0,1112)
    steer(1,328)
    steer(0,1254)
    play('4:b 18')
    assert val('shore')==2,position()
    play('25:u 21 3:r 22 3:u 21 4:A 38')
    assert val('idx')==186 and val('ammo')==5 and val('found')&EAST
    play('4:A 22 4:uA 22')
    assert val('idx')==174 and val('ammo')==5
    play('4:A 22 4:l 17 25:d 17 4:A 37')
    assert val('shore')==-1
    steer(0,1380)
    steer(1,238)
    until(lambda:mode()==TALK,'r')
    assert val('idx')==185 and not val('found')&BEACONS
    play('4:A 40')
    assert val('room')==HAZARD and mode()==FIELD and point('pip')==(7,8)
    print('PASS parking, closed lock hint, east pier, single-use tin and no-beacon finish')

if case in ('all','capture'):capture()
if case=='all':emu.L.retro_reset()
if case in ('all','short'):short()
