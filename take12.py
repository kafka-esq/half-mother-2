"""A continuous mGBA controller take from the title through an Ambush win.

Durations count GBA refreshes. ! labels are stills captured on that refresh.
The room switch uses the rehearsal menu. No reset or save state is involved.
"""
from room_keys import ARENA, title_path

print("""
80 +film12 69 !title 4:R 62 !car 4:A 120 !meet 4:A 27
2:d 14 !tap 2:d 14 !nudge 39:d 19 !south 4:L 182 !paper 4:b 28 4:S 86 !menu 4:r 114 !pocket 4:b 25
23:ur !diagonal 23:ur 10 !walk 128:r 12 !walk2 56:br !charge 18 !dash 20 !occlusion 54 !out 93 !next
4:A 117 !arrival 4:A 220 !broadcast 4:A 106 !safe 4:A 25 !concourse
112:r 23 !scarf 4:dA 133 !woman 4:A 14 144:r 22 !ticket 4:uA 181 !bags 4:A 13
48:r 58 !hall 64:r 36 !crowd 48:dr 39 !people
""".strip())

# Open Notes, return to Rooms, back out of the selection, and step left twice.
print(f"""
9:S 42 !options 9:R 27 !selector 9:b 19 !start {title_path(ARENA,24)}33 !ambush
9:A 42 !sentinel 36:br 32:b !windup 73 !op 1:A 10 !single 46 !counter 52 !impact 31 !hurt 57:L !slowing 115:RL !tempo
""".strip())

# Hold L after impact. Add R to hear the pulse, release both after tap four.
# A tap every 30 refreshes is the natural 120 BPM pulse of the score.
for hit in range(1,17):
    monitor = "RL" if hit <= 4 else ""
    rest = ":RL" if monitor else ""
    print(f"1:A{monitor} 10{rest} !hit{hit:02d} 19{rest}")
print("44 !victory 71 !baton 134 !return 60 !clear")
