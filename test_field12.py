"""Directional input, interactions and pocket tests on the actual ROM.
Only the emulated controller writes to the game. All symbol access is read-only.
"""
from pathlib import Path
import sys
if len(sys.argv)<2:sys.argv.append('field12')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])

def room_test(scene):
    emu.L.retro_reset()
    play('85 '+'4:R 12 '*(scene+1)+'4:A 32')
    assert val('room')==scene and flag('rehearsal')
def step(key):
    n=4 if val('room')>=2 or 'L' in key else 22 if len(key)==2 else 16
    play(f'{n}:{key} 16')
    return point('pip')
def check(x,y):
    assert point('pip')==(x,y),(point('pip'),(x,y),mode())
    assert point('player')==(x,y)

room_test(0)
play('4:L 19')
assert mode()==FIELD
# A tap moves a few pixels, then stops, without a forced 16-pixel stride.
play('4:r 14')
check(2,6)
assert point('player',24)==(4,0)
play('4:l 12')
assert point('player',24)==(0,0)
for face,key,x,y in [(2,'ur',3,5),(0,'dr',4,6),(1,'dl',3,7),(3,'ul',2,6)]:
    step(key)
    check(x,y)
    assert val('diagonalPose')==face
# A blocked adjacent footprint forbids a diagonal, even with a free destination.
room_test(0)
play('4:A 16')
step('ur');step('r')
check(4,5)
step('ur')
check(4,4)
step('r')
check(5,4)
step('dL')
assert mode()==TALK and val('idx')==4
play('4:L 14')
assert mode()==FIELD
# Return to the train, find the paper on the seat, then use the field book.
room_test(0)
play('4:A 15 43:d 19 4:L 20')
assert mode()==TALK and val('idx')==275
play('4:L 18')
assert mode()==TALK and val('pageAge')>=100
play('4:L 18 4:S 18 4:r 16 4:A 16')
assert mode()==3 and flag('pocketOpen') and val('hp')==48 and val('tea')==1 and val('teaMessage')==1
play('4:b 18 4:s 12')
assert mode()==FIELD and not flag('pocketOpen')
room_test(0)
play('4:A 20 10:b 22')
check(2,6)
play('14:br 10:ur')
assert val('diagonalPose')==2 and val('stride')==4 and point('pip')==(3,5)
play('4:b 24')
check(3,5)
# Test occupancy at the station. Both corners must be reserved until landing.
room_test(1)
play(advance(3)+'14:ur 2')
assert point('pip')==(3,5)
def claim(x,y):
    return val('crowd',claim_start+45*y+x)&255
# The claims array follows the walkers. Its offset comes from the ABI via
# the exported crowd symbol size minus the 45x16 u8 map and two int fields.
size=next(int(v.split()[1],16) for v in subprocess.check_output([nm,'-S','station/station.elf'],text=True).splitlines() if v.endswith(' crowd'))
claim_start=size-45*16-8
assert [claim(x,y) for x,y in [(2,6),(2,5),(3,6),(3,5)]]==[1,1,1,1]
play('10:ur 15')
check(3,5)
assert [claim(x,y) for x,y in [(2,6),(2,5),(3,6),(3,5)]]==[0,0,0,1]
# On the roof, deliberately stand in the searchlight until it lands a hit.
room_test(7)
play('4:A 16')
step('d')
for i in range(6):step('r')
check(7,7)
for _ in range(430):
    if val('hp')<48:break
    frame()
assert val('hp')==42
play('4:S 12 4:r 12 4:A 16')
assert val('hp')==48 and val('tea')==0 and val('teaMessage')==3
play('4:A 14')
assert val('tea')==0 and val('teaMessage')==2 and val('hp')==48
play('4:s 22')
assert val('tea')==1 and val('hp')==48
assert not flag('hasSave')
print("PASS all diagonal poses, slide, dash brake, crowd corners, L, newspaper, pocket, roof damage and healing")

# Let two discoveries complete one another in either order. Use the same
# controller as a player and go around the moving luggage carts.
for first,second,index,answer,seen in (
    ('380:r 235:d 4:dA 143','68:u 115:l 195:d 4:dA 162',279,286,1),
    ('274:r 185:d 4:dA 153','146:u 112:r 219:d 4:dA 162',280,285,2)):
    emu.L.retro_reset()
    play('85 4:R 15 4:R 15 4:A 40 '+advance(3)+first)
    assert mode()==TALK and val('idx')==index and val('threadSeen')==seen
    play(advance(1)+second)
    assert mode()==TALK and val('idx')==answer and val('threadSeen')==3
    play('4:A 14 4:S 14 4:s 35')
    assert val('threadSeen')==0 and not flag('hasSave')
print("PASS newspaper or luggage first, linked reply, reset and save isolation")
