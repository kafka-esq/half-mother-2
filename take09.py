"""Build 0.9 mGBA input. One number is one run of LCD frames."""
from room_keys import REACH, title_path
print(f"""
80 {title_path(REACH,13)}4:A 8 +film09 59 !ssHere 4:s 105 !ssMap 4:b 19 65:r 18 50:u 18
4:u 58 !ssShop 34:u 18 4:lA 87 !ssTech0 4:A 104 !ssTech1 4:A 104 !ssTech2 4:A 14 1:d 18 18:l 18
4:lA 87 !ssCat0 4:A 14 17:r 18 18:d 18 4:d 20 98:d 18 50:r 18 4:dA 87 !ssTin0 4:A 14 49:r 49
!ssQuiet 129:r 18 98:u 18 4:u 51 !ssTower 49:u 18 34:r 18 4:uA 87 !ssFuse0 4:A 14 33:l 18 50:d
18 4:d 22 98:d 18 258:l 18 98:u 18 4:u 26 50:u 18 4:uA 87 !ssLive0 4:A 104 !ssLive1 4:A 104
!ssLive2 4:A 104 !ssLive3 4:A 14 4:s 78 !ssMap2 4:b 19 4:S 23 4:R 27 4:b 19
{title_path(REACH)}4:A 27 !ssReturn 25:u 17 194:r !ssUpper !ssDanger 20 94 !ssFocus 1:A 37 38 !ssLook
111 85 !ssFlash 1:A 31 18 !ssLight 4:L 63 !ssGuard 65 38 14 1:A 29 1:A 29 1:A 29 1:A 29 !ssFour
219 59 !ssAfter
""".strip())
