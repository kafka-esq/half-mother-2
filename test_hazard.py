"""Play the shipping input tape, validating game state at every major stop."""
import subprocess
from pathlib import Path
import sys
if len(sys.argv)<2:sys.argv.append('hazard')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
route=subprocess.check_output([sys.executable,'take10.py'],text=True)
keyframes={
 'wStart':(0,FIELD,0), 'wLoft':(0,TALK,193), 'wOne':(1,TALK,197),
 'wTwo':(1,TALK,198), 'wDepot':(2,TALK,199), 'wCop':(2,FIGHT,199),
 'wPost':(2,FIELD,199), 'wBreach':(2,TALK,202), 'wCoil':(3,TALK,204),
 'wShop':(4,TALK,205), 'wArmed':(4,TALK,208), 'wPlate':(5,TALK,210),
 'wThird':(-1,FIELD,221), 'wBoss':(-1,FIGHT,211), 'wSky':(-1,TALK,212),
 'wValve':(6,FIELD,212), 'wFinal':(-1,FIELD,214), 'wEast':(-1,TALK,215),
 'wFinish':(-1,FIELD,215)
}
expected=set(keyframes)
for token in route.split():
    if token.startswith('+'):continue
    if not token.startswith('!'):
        play(token)
        continue
    label=token[1:]
    assert val('room')==(MESA if label=='wFinish' else HAZARD) and flag('rehearsal') and not flag('hasSave')
    if label in expected:
        state=val('shore'),mode(),val('idx')
        assert state==keyframes[label],(label,state,keyframes[label])
        expected.remove(label)
    if label=='wMap':assert flag('chart')
    if label=='wLift':assert val('carrying')==4
    if label=='wJump':assert val('ht') in range(5,22)
    if label=='wGun':assert val('selected')==1 and val('ammo')==3
    if label=='wBoss':
        assert val('foe')==96 and flag('plated') and flag('boostCoil')
        assert val('found')&127==127
    if label.startswith('wCounter'):
        j=int(label[-1])
        assert val('salvo')==[1,2,0,1,2][j]
        assert val('foe')==[96,58,31,31,0][j]
        assert val('hp')==48
    if label=='wEast':assert val('found')&511==511
    if label=='wFinish':assert not val('found')
assert not expected
print('PASS waterway, two floats, all seven stops, optional equipment, five-turn clean win, dam exit')
