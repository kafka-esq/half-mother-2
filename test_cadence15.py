"""Hold right in the arrivals hall, checking the time between field steps.
The mGBA core supplies the clock. All state access is read-only.
"""
from pathlib import Path
from collections import Counter
import sys
sys.argv=['test_rom.py','cadence']
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
play('80 4:A 12 4:S 12 '+advance(1)+'402:r 10 '+advance(4))
assert mode()==FIELD and val('room')==1
hist=Counter()
last=None
prev=val('frameNo')
for tick in range(790):
    frame('r')
    if mode()!=FIELD:break
    if prev==val('frameNo'):continue
    if last is not None:hist[tick-last]+=1
    prev=val('frameNo')
    last=tick
assert mode()==TALK and val('idx')==11
print('Arrivals in',tick+1,'refreshes. Samples per update',sorted(hist.items()))
assert sum(hist.values())>=320 and max(hist)<=2, hist
print('PASS no long frames while crossing the ticket hall')
