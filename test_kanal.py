"""Controller-only regression tests, including the transitions between chapters."""
import subprocess
from pathlib import Path
import sys
if len(sys.argv)<2:sys.argv.append('campaign')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
def take(path):
    return subprocess.check_output([sys.executable,path+'.py'],text=True)
def run(s):
    play(' '.join(k for k in s.split() if k[0] not in '!+'))
def check(scene,state,idx=None):
    assert val('room')==scene and mode()==state and (idx is None or val('idx')==idx),(
        val('room'),mode(),val('idx'),point('pip'),val('ammo'),val('hp'),scene,state,idx)
    if scene>=15:assert flag('armed') and flag('suited')
    if scene<14:assert not flag('armed')
    if scene<16 and scene!=15:assert not flag('hasPistol')
    print('checked',scene,state,val('idx'),point('pip'),val('ammo'),val('hp'),flush=True)
def boot(scene):
    play('80 '+'4:L 12 '*(25-scene)+'4:A 24')
def resume():
    assert not flag('rehearsal') and flag('hasSave')
    saved=save_bytes()
    emu.L.retro_reset()
    play('85 4:S 30')
    assert saved==save_bytes() and not flag('rehearsal')
def campaign():
    play('80 4:A 12 4:S 12 '+advance(1)+'402:r 10 '+advance(4))
    check(1,1)
    play('690:r 10 '+advance(10)+'3:r 17 3:u 17 4:A 15 '+advance(15))
    check(2,1,17)
    climb_puzzle('shortest')
    play('4:A 12 45:r 15 4:A 33 4:A 12 3:u 16 3:u 16 3:r 16 3:r 16 3:r 16 3:r 16 4:A 75')
    check(3,2,20)
    play('4:A 12 3:d 16 3:d 16 95:r 12')
    check(4,1)
    play('232:r 26')
    check(5,2,63)
    run(take('take06').split('!takeMiscount')[1])
    check(10,2,83)
    run(take('take07').split('!passage07')[1].split('!track07')[0])
    check(14,2,119)
    assert not flag('armed')
    resume()
    check(14,2,119)
    assert not flag('armed')
    seq=take('take08')
    run(seq.split('+film08')[1].split('!canalTrain')[0])
    check(15,1)
    assert not flag('hasPistol')
    run(seq.split('!canalTrain')[1].split('!canalPistol')[0])
    check(15,2,134)
    assert val('hits')==16 and val('damage')==45 and val('ammo')==3
    run(seq.split('!canalPistol')[1].split('!canalTunnel')[0])
    check(21,1)
    play("41:d 19 451:r 22 40:u 19 4:r 26")
    check(17,1)
    assert val('hp')==48 and val('ammo')==3
    run(seq.split('!canalTunnel')[1].split('!canalHome')[0])
    check(18,2,143)
    assert val('ammo')==2
    resume()
    check(18,2,143)
    assert val('ammo')==2 and flag('hasPistol')
    # A reboot shifts the LCD phase. Synchronize the conversation to
    # the actual end of battle instead of racing the next button press.
    run(seq.split('!canalHome')[1].split('!canalShot2')[0])
    for _ in range(440):
        if mode()==TALK:break
        frame()
    check(18,TALK,146)
    play('12')
    run(seq.split('!canalThanks')[1].split('!canalPump')[0])
    check(19,1)
    assert val('ammo')==0
    resume()
    check(19,1)
    assert val('ammo')==0
    run(seq.split('!canalPump')[1].split('!canalBridge')[0])
    check(19,1)
    assert flag('connected') and not flag('operating')
    run(seq.split('!canalBridge')[1])
    check(22,TALK,179)
    play("4:A 44")
    resume()
    check(22,1)
    # Start from the launch again after a real SRAM reload. Finish all
    # beacons, moor and check that progress survives the end card.
    controls=take('river09').split('+film09')[1]
    run(controls.split('!rrThree')[0])
    check(22,TALK,184)
    run(controls.split('!rrThree')[1])
    check(22,7,185)
    assert val('ammo')==2 and val('hp')==48
    bits=val('found')
    resume()
    check(22,1)
    assert val('found')==bits and val('ammo')==2 and val('hp')==48
def alternate():
    boot(17)
    # Walking and dashing cannot cross a live tongue. A barrel can be
    # lifted, placed, picked up again and sent into the first tongue.
    play('21:r 22 4:A 39 4:L 25 4:A 39 61:r 65')
    check(17,1)
    assert point('pip')==(4,6) and val('carrying')==4 and val('stride')==1
    play('4:A 128 61:r 26 4:u 26 4:uA 44 4:d 41 4:A 120 25:r 26')
    check(17,1)
    assert point('pip')==(9,6)
    play('4:d 17 4:dA 44 4:u 39 4:A 126')
    assert [val('fed',i)&255 for i in range(3)]==[1]*3
    assert val('ammo')==3
    play('82:r 27')
    check(18,2,143)
    assert val('ammo')==3
    # Exit the shelter with a crowbar combo and a full magazine.
    q=take('take08')
    run(q.split('!canalHome')[1].split('!canalManhack')[0])
    assert mode()==4 and flag('blade')
    for _ in range(60):
        if val('pulseTick')%24==0:break
        frame()
    assert val('pulseTick')%24==0
    play('2:A 28 '*16+'305')
    check(18,2,146)
    assert val('ammo')==3 and val('hits')==16
def dry():
    boot(17)
    # Walk around the first loose drum and spend all the rounds here.
    play('4:u 18 52:r 31 4:R 117 24:r 21 4:R 117 25:r 24 4:R 117')
    check(17,1)
    assert val('ammo')==0
    play('4:S 16 4:s 23')
    check(17,1)
    assert val('ammo')==3 and not (flag('fed') or val('carrying'))
    play('4:S 16 4:R 16 4:R 16 4:R 16 4:A 23')
    check(19,1)
    play('121:r 27')
    assert point('pip')==(5,6)
    play('25:l 18 24:u 23 4:A 26 4:A 26')
    assert flag('operating')
    play('4:L 38 4:b 18')
    assert not flag('operating') and not flag('connected')
    play('4:A 32 4:L 38 4:R 38 '+'4:A 38 '*3)
    assert flag('connected')
    assert not flag('hasSave')
{'campaign':campaign,'alternate':alternate,'dry':dry}[case]()
print('PASS Route Kanal',case)
