"""Track action-frame cost on an independent mGBA display clock."""
from collections import Counter
from pathlib import Path
exec(Path('test_cascade15.py').read_text().split("def choose(")[0])
setup()
hist=Counter()
prev=val('frameNo')
last=None
for n in range(650):
    frame('A' if n in (130,160,580) else '')
    step=val('frameNo')
    if step==prev:continue
    if last is not None:hist[(mode(),n-last)]+=1
    prev=step
    last=n
print('State, refreshes per update, count',sorted(hist.items()))
assert set(k for k,d in hist)=={FIGHT,5,RESULT}
assert sum(hist.values())>=320 and all(d==2 for k,d in hist)
print('PASS metrocop command, follow-up and enemy response at two refreshes per update')
