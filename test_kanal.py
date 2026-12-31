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
    play('80 '+title_path(scene)+'4:A 24')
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
    wait_state(TALK,300)
    check(15,2,134)
    assert val('hits')==16 and val('damage')==45 and val('ammo')==3
    run(seq.split('!canalPistol')[1].split('!canalReach')[0])
    check(21,1)
    run(seq.split('!canalReach')[1].split('!canalTunnel')[0])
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
    run(seq.split('!canalHome')[1].split('!canalShot ')[0])
    wait_state(FIGHT,330)
    assert val('foe')==28 and val('ammo')==1 and val('selected')==1
    play('4:A 18')
    # The two cartridges only chip the Manhack. Once empty, the cursor
    # must return to the crowbar. Two single strikes finish the fight.
    for remaining in (20,9):
        wait_state(FIGHT,340)
        assert val('selected')==0 and not val('ammo')
        assert val('foe')==remaining
        play('4:A 18')
    wait_state(TALK,580)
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
    # beacons, moor and check that progress survives entry to Station 7.
    controls=take('river09').split('+film09')[1]
    run(controls.split('!rrThree')[0])
    check(22,TALK,184)
    run(controls.split('!rrThree')[1].split('!rrEnd')[0])
    check(22,TALK,185)
    run(controls.split('!rrEnd')[1])
    check(HAZARD,FIELD)
    assert point('pip')==(7,8)
    assert val('ammo')==2 and val('hp')==48
    bits=val('found')
    resume()
    check(HAZARD,FIELD)
    assert point('pip')==(7,8)
    assert val('found')==bits and val('ammo')==2 and val('hp')==48
    # Stay on the same save through the two floats. Reset the core and
    # make sure they stay in the basket on return to the pontoon.
    tape=take('take10').split('+film10')[1]
    run(tape.split('!wTwo')[0])
    check(HAZARD,TALK,198)
    resume()
    check(HAZARD,FIELD)
    assert val('shore')==1 and val('found')&3==3
    run('4:d 42 '+tape.split('!wRide')[1].split('!wCop')[0])
    check(HAZARD,FIGHT)
    assert val('ammo')==2
    # Spend both cartridges. The officer drops one for the gate.
    play('6:r 32 4:A 19')
    wait_state(FIGHT,400)
    play('4:A 19')
    wait_state(FIGHT,400)
    assert val('selected')==0 and val('foe')==2 and val('ammo')==0
    play('4:A 19')
    wait_state(FIELD,600)
    assert val('ammo')==1
    run('31 '+tape.split('!wPost')[1].split('!wLeave')[0])
    check(HAZARD,FIELD)
    assert val('ammo')==0 and val('found')&15==15
    # Skip the lookout and drive straight from the open checkpoint to
    # the workshop. Skip the wreck too. Clear the mines and fight with
    # base equipment and a single repeated command.
    def steer(test,key):
        for _ in range(450):
            if test():break
            frame(key)
        assert test(),(key,mode(),val('boat')//4,val('boat',4)//4)
        play('22')
    steer(lambda:val('boat',4)//4>=224,'dA')
    steer(lambda:val('boat')//4>=1325,'rA')
    steer(lambda:val('boat',4)//4>=346,'dA')
    steer(lambda:val('boat')//4>=1448,'rA')
    run(tape.split('!wGarage')[1].split('!wArmed')[0])
    check(HAZARD,TALK,208)
    resume()
    check(HAZARD,FIELD)
    assert val('shore')==4 and val('found')&112==32
    play('4:d 30')
    steer(lambda:val('boat')//4>=1604,'rAR')
    steer(lambda:val('boat',4)//4<=243,'uAR')
    steer(lambda:mode()==TALK,'rAR')
    check(HAZARD,TALK,211)
    play('4:A 25')
    for turn in range(6):
        check(HAZARD,FIGHT)
        assert flag('hunterFight') and not flag('plated') and not flag('boostCoil')
        assert val('turn')==turn and val('selected')==0
        play('5:A 15')
        wait_state(FIGHT if turn<5 else FIELD,640)
    wait_state(TALK,90)
    check(HAZARD,TALK,212)
    assert val('hp')==8
    resume()
    check(HAZARD,FIELD)
    assert val('shore')==6 and val('found')&128
    run(tape.split('!wDam 4:b')[1])
    check(MESA,FIELD,215)
    assert not val('found')
    # Continue the story through the lab, saving after the return sprint.
    ammo_left=val('ammo')
    section=take('take11').split('+film11')[1]
    run(section.split('!eBack')[0])
    check(MESA,FIELD,259)
    assert val('found')==6399 and val('ammo')==ammo_left
    resume()
    check(MESA,FIELD)
    assert val('found')==6399 and val('ammo')==ammo_left
    run('310:l 50')
    check(MESA,TALK,260)
    run(section.split('!eFall260')[1].split('!eDoor')[0])
    check(MESA,FIELD,264)
    assert val('found')==8191
    resume()
    check(MESA,FIELD)
    assert point('pip')==(7,8) and val('found')==8191
    run(section.split('!eDoor')[1])
    check(RAVEN,FIELD,265)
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
    play('2:A 28 '*16)
    wait_state(TALK,540)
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
