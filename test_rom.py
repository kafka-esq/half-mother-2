"""Run fixed input on the mGBA libretro core and inspect the matching ELF's symbols.

Run a fresh process for each case. The game gets input through the controller,
including the test crowbar. No state writes, save states or memory patches.
"""
import ctypes as c
import os
import subprocess
import sys
import record as emu

case=sys.argv[1]
nm=os.environ.get('ARM_NM','arm-none-eabi-nm')
symbols={}
for line in subprocess.check_output([nm,'station/station.elf'],text=True).splitlines():
    pieces=line.split()
    if len(pieces)==3 and pieces[0].startswith('03'):
        symbols[pieces[2]]=int(pieces[0],16)-0x03000000

def val(name,off=0):
    return emu.I.from_address(emu.ram+symbols[name]+off).value

def flag(name):
    return val(name)&255

def mode():
    return flag('mode')

def frame(key=''):
    emu.keys=['bysSudlrAXLR'.index(k) for k in key]
    emu.L.retro_run()

def play(script):
    for arg in script.split():
        count,_,buttons=arg.partition(':')
        for _ in range(int(count)):
            frame(buttons)

def advance(count):
    return '4:A 10 '*count

def save_bytes():
    emu.L.retro_get_memory_data.restype=emu.P
    emu.L.retro_get_memory_size.restype=c.c_size_t
    size=emu.L.retro_get_memory_size(0)
    assert size>=24
    return c.string_at(emu.L.retro_get_memory_data(0),size)

def win(cop):
    assert mode()==4 and flag('patrol')==cop and flag('armed')
    play('4:d 8')
    for _ in range(2):
        assert mode()==4 and val('selected')==1
        play('3:A')
        assert mode()==5
        for _ in range(360):
            if mode()!=5:
                break
            frame('A' if val('beat') in (10,11,25,26,40,41,55,56) else '')
        assert mode()==6 and val('hits')==4 and val("damage")==18, (mode(),val("hits"),val("damage"),val("beat"))
        for _ in range(390):
            if mode()!=6:
                break
            frame()
    assert mode()==1 and val('hp')==48

if case=='rooms':
    play('80')
    for j in range(17):
        play('4:R 15 4:A 30')
        assert flag('rehearsal') and val('room')==j
        if j==9:
            play('42 '+advance(3))
            assert val('room')==10 and val('idx')==83
            play(advance(2)+'125 '+advance(1)+'4:S 18 4:R 18 4:L 18')
            assert mode()==0
            continue
        if j==10:play(advance(2)+'125 '+advance(1))
        elif j==11:play(advance(8)+'155 '+advance(6))
        elif j==12:play(advance(3)+'69 '+advance(2))
        else:play(advance([1,3,8,1,0,1,1,1,0,0,0,0,0,2,1,0,0][j]))
        assert mode()==1
        play('4:S 21 4:R 21')
        assert mode()==0
    play('4:b 12 4:A 20 4:S 24 4:A 22 402:r 20 4:A 20')
    assert val('room')==1 and flag('hasSave')
    original=save_bytes()
    emu.L.retro_reset()
    play('85 4:R 12 4:R 12 4:R 12 4:R 12 4:A 28')
    assert val('room')==3 and flag('rehearsal') and original==save_bytes()
    play('4:A 18 4:S 15 4:R 14 4:b 10 4:S 35')
    assert val('room')==1 and not flag('rehearsal') and original==save_bytes()
elif case=='ending':
    play('80 '+'4:L 12 '*12+'4:A 26')
    assert val('room')==5 and val('idx')==63
    take=subprocess.check_output([sys.executable,'take06.py'],text=True)
    tail=take.split('!takeMiscount')[1].split()
    check={'Entry':68,'Set':77,'Kettle':78,'Doorway':70,'Warning':72,'Officers':33,'Rescue':28,'Presume':29,'Lift':30,'Map':74,'Goodbye':75}
    for arg in tail:
        if arg.startswith('!take'):
            tag=arg[5:]
            if tag in check:
                assert mode()==2 and val('idx')==check[tag],(tag,mode(),val('room'),val('idx'))
        else:
            play(arg)
    assert mode()==2 and val('room')==10 and val('idx')==83 and val('hp')==48
elif case=='letter':
    script=subprocess.check_output([sys.executable,'take07.py'],text=True)
    stops={'passage07':(10,83),'lab07':(11,86),'cabinet07':(11,99),'online07':(11,100),
           'trans07':(12,104),'cable07':(12,108),'connect07':(12,109),'yard07':(13,117),
           'track07':(14,119),'barney07':(14,120),'ending07':(14,125)}
    for arg in script.split():
        if arg.startswith('!'):
            key=arg[1:]
            if key in stops:
                assert (val('room'),val('idx'))==stops[key],(arg,val('room'),val('idx'))
            if key=='mark07':assert flag('cue')==3 and not flag('suited')
            if key=='gloves07':assert flag('suited') and val('hp')==48
            if key=='eli07':assert val('redStep')==3 and flag('cue')==5
            if key=='deep07':assert flag('cue')==7
            if key=='throw07':assert not flag('armed')
            if key=='crowbar07':assert flag('armed') and flag('suited')
        elif not arg.startswith('+'):play(arg)
    assert mode()==7 and flag('splintered') and not flag('hasSave')
elif case=='gates':
    play('80 '+'4:L 12 '*6+'4:A 20 '+advance(8)+'155 '+advance(6)+'166:r 24 43:u 30')
    assert val('room')==11 and val('idx')==103 and not flag('suited')
    play('4:A 24 4:S 18 4:R 18 4:R 18 4:A 18 '+advance(3)+'75 '+advance(2)+'182:r 19 22:u 21 4:A 17')
    assert val('room')==12 and val('idx')==126 and val('redStep')==0 and flag('suited')
    play('4:A 15 19:l 16 4:L 18')
    assert val('redStep')==1
    play('3:d 17')
    assert val('redStep')==0
    play('4:S 18 4:s 18')
    assert val('redStep')==0 and val('idx')==104 and not flag('hasSave')
elif case=='practice':
    play('80 4:L 16 4:A 30')
    assert flag('rehearsal') and val('room')==16 and flag('armed')
    play('10:b 20')
    assert val('pip')==1
    play('48:b 14')
    assert 2<=val('pip')<5
    play('4:b 25')
    stopped=val('pip')
    play('30')
    assert val('pip')==stopped and stopped<6
    play('48:b 144')
    assert val('pip')==13
    reset='4:S 10 4:s 24 '
    play(reset+'110:r 16 3:d 16 54:b 28:bl 28:b')
    assert flag('tool')==2 and val('magnetHeight')==10 and val('magnetX')==128 and val('pip')==6
    play('4:bA 52')
    assert flag('tool')==0 and val('magnetX')==192 and val('pip')==6
    play('60:b 20')
    assert val('magnetX')==128 and val('magnetHeight')==0 and val('pip')==6
    play(reset+'3:d 15 16:b 37:br 24:b 55')
    assert flag('splintered') and mode()==2 and val('idx')==82
    play('4:A 16 '+reset+'107:r 16 3:u 15 4:L 28')
    assert val('carrying')==1
    play('4:L 20')
    assert val('carrying')==0 and val('canTile')==8
    play(reset+'35:r 15 3:u 16 4:A 39')
    assert val('cells')==4 and val('cells',4)==4
    play('4:L 43')
    assert val('cells',4)==5 and val('pip',4)==6
    assert not flag('hasSave')
elif case=='ambient':
    play('80 4:R 18 4:A 127 4:A 46 17:r')
    bubble='_ZN7ambient6speechE'
    assert mode()==1 and val(bubble,24)==0
    old=val('pip')
    play('26:r')
    assert val('pip')>old and mode()==1
    play('165')
    assert val(bubble,24)==-1
    for _ in range(300):
        frame()
        assert val(bubble,24)!=0 and mode()==1
elif case=='heavy':
    play('80 4:L 18 4:A 24 151:r 22 3:d 20 4:L 25')
    assert val('pip')==11 and flag('tool')==4 and val('carrying')==3
    play('4:l 15')
    assert val('stride')==1 and val('pip')==10
    play('27 4:L 24')
    assert flag('tool')==0 and val('magnetX')==176
    play('4:L 22 3:l 39 4:A 32')
    assert val('magnetX')==176 and val('pip')==9 and not val('carrying')
    play('65:b 8:bl')
    assert flag('tool')==2 and val('stride')==2
    play('25:b 4:bA 45')
    assert val('magnetX')==192 and flag('tool')==0
elif case=='can':
    play('80 '+'4:R 15 '*4+'4:A 32 4:A 20 41:r 20 4:A 6')
    assert flag('tinAction')==1 and not val('carrying')
    play('26 4:A 16 4:A 58')
    assert mode()==1 and val('canTile')==8 and not val('carrying')
    play('22:r 24 4:A 33 4:A 18 4:L 25')
    assert val('canTile')==8 and mode()==1 and not val('carrying')
    play('4:A 32 4:A 18 3:r 20 4:A 75')
    assert val('idx')==21
    play('4:A 45')
    assert mode()==4 and flag('patrol') and not flag('armed')
elif case.startswith('trial'):
    play('80 4:L 16 4:L 16 4:A 30')
    assert val('room')==15 and flag('armed') and val('levelTrial')==1
    if case=='trial':
        play('36:br 32:b')
        assert val('loadTime')==30 and val('pip')==7 and val('pip',4)==6
        play('30')
        assert mode()==4 and flag('patrol') and val('foe')==22 and val('base')==34
        play('4:A 115')
        assert mode()==1 and not flag('sentryGone')
    elif case=='trial_short':
        play('3:r 18 10:b 28')
        assert mode()==4 and flag('patrol') and val('foe') in (29,30)
    elif case=='trial_intercept':
        play('175:b')
        assert mode()==4 and not flag('patrol') and val('foe')==15 and val('openingDamage')==0
    elif case=='trial_clear':
        play('4:s 13 5:lb 69:b 53')
        assert mode()==1 and flag('scoutGone') and val('levelTrial')==3
    else:
        raise ValueError(case)
elif case=='bridge':
    play('80 '+'4:L 15 '*10+'4:A 24 4:A 9 3:d 16 92:r 130')
    assert val('room')==7 and val('hp')==42 and val('pip')==7
    play('370')
    assert val('hp')==36
elif case=='intro':
    play('80 4:A')
    last=0
    for t in range(2800):
        frame()
        step=val('reel')
        if step and step!=last:
            if last>1:
                assert t-last_t<=2, (step,'slow frame')
            last=step
            last_t=t
        if step>=1148:
            break
    play('30')
    assert mode()==2 and val('room')==0 and val('idx')==3
else:
    play('80 4:A 12 4:S 12 '+advance(1)+'402:r 10 '+advance(4))
    if case=='evade':
        play('3:l 16 3:u 16')
        for _ in range(800):
            if val('focusTime')>=20:
                break
            frame()
        assert val('focusTime')>=20
        play('3:d 19')
        assert val('focusId')==-1 and mode()==1
        play('630 3:d 8 3:r 12')
        assert mode()==4 and val('selected')==0 and not flag('armed')
        play('4:A 111')
        assert mode()==1 and val('focusId')==-1
    elif case in ('cheat','bin','run'):
        if case=='cheat':
            play('4:LRs 12 4:b 10 570')
            win(0)
        play('690:r 10 '+advance(10)+'3:r 17 3:u 17 4:A 15 '+advance(15))
        assert val('room')==2 and flag('called')
        play(subprocess.check_output([sys.executable,'puzzle05.py','--one-pull','--inputs'],text=True))
        play('4:A 86 4:A 12 45:r 15 4:A 33')
        assert val('room')==3 and val('carrying')==1
        if case=='bin':
            play('4:A 12 3:u 16 3:u 16 3:r 16 3:r 16 3:r 16 3:r 16 4:A 75')
            assert val('idx')==20 and mode()==2
            play('4:A 12 3:d 16 3:d 16 95:r 12')
        else:
            play('4:A 12 85:r 12 4:A 79 4:A 60')
            if case=='cheat':
                win(1)
            else:
                play('4:d 8')
                assert mode()==4 and val('selected')==0 and not flag('armed') and flag('patrol')
                play('4:A 110')
            play('85:r 15')
        assert val('room')==4 and mode()==1
    else:
        raise ValueError(case)
print('PASS',case)
