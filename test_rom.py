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
        for _ in range(230):
            if mode()!=6:
                break
            frame()
    assert mode()==1 and val('hp')==48

if case=='rooms':
    play('80')
    for j in range(6):
        play('4:R 15 4:A 30')
        assert flag('rehearsal') and val('room')==j
        play(advance([1,3,8,1,0,1][j]))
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
    play('80 4:L 13 4:A 26 4:A 36 3:d 15 3:d 15 70:r 17 90:u 18 70:r 16 45:d 16 104:r 22')
    assert val('idx')==33
    play('4:A 42')
    assert val('whiteout')>0
    play('108 '+advance(4))
    assert mode()==7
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
        play('4:A 12 4:A 12 45:r 15 4:A 14')
        assert val('room')==3 and val('carrying')==1
        if case=='bin':
            play('4:A 12 3:u 16 3:u 16 3:r 16 3:r 16 3:r 16 3:r 16 4:A 65')
            assert val('idx')==20 and mode()==2
            play('4:A 12 3:d 16 3:d 16 95:r 12')
        else:
            play('4:A 12 85:r 12 4:A 46 4:A 60')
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
