"""Controller-only checks for range, turning and cancelled releases in the ROM."""
from pathlib import Path
import sys

if len(sys.argv)==1:sys.argv.append('aim')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])

def ready():
    emu.L.retro_reset()
    play('80 '+'4:R 15 '*4+'4:A 32 4:A 20 41:r 20 4:A 35 4:A 18')
    assert point('pip')==(5,6) and val('carrying')==1 and mode()==FIELD

def landed(x,y):
    play('54')
    assert mode()==FIELD and not flag('tinAction') and not val('carrying')
    assert point('canTile')==(x,y)
    assert point('pip')==(5,6) and not val('fieldAim')

for duration,cell in [(4,6),(28,8),(60,10),(180,10)]:
    ready()
    play(f'{duration}:A')
    assert val('carrying')==1 and 1<=val('fieldAim')<=24
    if duration>=60:assert val('fieldAim')==24
    landed(cell,6)

ready()
play('70:A 14:Au')
assert val('face')==1 and val('fieldAim')==24
landed(5,4)  # The north wall stops a full throw.

ready()
play('60:A 4:AS 24')
assert mode()==3 and not val('fieldAim')
play('4:b 28')
assert mode()==FIELD and val('carrying')==1
play('60:A 4:AL')
landed(6,6)  # L lowers, even after a full charge.
print('PASS tap, intermediate throw, range cap, turn, wall, menu cancel and lower')

# Inspect the rim in world coordinates. Hold until the charge stops, then
# change direction at full reach and release against the north wall.
ready()
track={}
for _ in range(60):
    frame('A')
    ticks=val('fieldAim')
    if ticks:track[ticks]=point('reticle')
assert len(track)==24
assert track[4]==(104,112) and track[24]==(168,112)
assert all(3<=track[t][0]-track[t-1][0]<=4 and track[t][1]==112 for t in range(5,25))
play('12:Au')
assert point('reticle')==(88,80)
landed(5,4)
print('PASS mGBA cursor glide and exact throw after charged turn')
