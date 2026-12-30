"""Build 0.9 mGBA input. One number is one run of LCD frames."""
from room_keys import RIVER, title_path
print(f"""
80 {title_path(RIVER,13)}4:A 8 +film09 53 !rrStart 4:s 104 !rrMap 4:b 22 50:rA 16 !rrBump 70:u
46 !rrBeacon 80:dA 16 64:rA 38 !rrPier 4:b 34 !rrOut 25:u 21 3:r 22 3:u 21 4:A 68 !rrTin 4:A 22
4:l 17 25:d 17 4:A 37 !rrBack 77:rA 16 58:d 42 !rrTwo 64:uA 16 116:rA 22 !rrLock 16:u 34
!rrDock 4:b 45 !rrHouse 69:u 26 4:A 83 !rrOpen 4:A 16 57:d 19 4:A 46 !rrOut2 25:d 16 94:r 34
!rrPass 46:rA 16 54:uA 16 64:rA 112 !rrThree 4:A 28 4:s 78 !rrDoneMap 4:b 23 47:rA 16 86:d 16
176:r 108 !rrEnd 4:A 66 !rrBarn
""".strip())
