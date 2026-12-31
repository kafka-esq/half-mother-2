"""Continuous mGBA input for Black Mesa East. Units are hardware refreshes."""
from room_keys import MESA, title_path
print(f"""
80 {title_path(MESA,13)}4:A 8 +film11 64 !eStart 65:r 85 !eLock 4:A 15 33 !eMist 63 116 !eMoss 4:A 15 116 4:A 15 116 4:A 15 116 4:A 15
136:r 40 66:r 116 !eTalk228 4:A 15 116 !eTalk229 4:A 15 66 116 !eTalk230 4:A 15 82 !eTalk231 4:A
15 116 !eTalk232 4:A 15 116 !eTalk233 4:A 15 82 !eTalk234 4:A 15 116 !eTalk235 4:A 15 44 !eBench
22:l 19 23:u 19 4:A 8 !ePhoto 131 4:A 15 140 !eFamily 4:A 15 114:r 26 4:uA 8 116 !eNews 4:A 15
116 4:A 15 20:d 16 !eLab 50:r 40 66:r 116 !eTurn 4:A 15 116 4:A 15 116 4:A 15 95 !eHall 130:r 64
!eHere 4:A 15 5 !eGive 44 116 !eReady 4:A 15 116 !eUse 4:A 15 56 !eYard 4:A 11 !eFire 14 !eBurst
25 116 !eBroken 4:A 15 36 4:b 7 !ePull 42 !eHold 53:r 23 !eStack 4:L 8 !eDrop 100 !eGo 56 25:r
24 !eOver 68 33:r 116 !eCall 4:A 15 38 !eRun 61 116 !eDog251 4:A 15 116 !eDog252 4:A 15 116
!eDog253 4:A 15 24 !eGrab 52 88 !eFetch 4:A 15 10 !ePrime 20 !eThrow 14:b 46 !eCatch 58:A 23
!eReturn 50 !eDogCatch 162 !eRound2 156 !eBall 4:b 54 58:A 129 !eHappy 14 123 !ePraise 4:A 15 65
84 !eAlarm256 4:A 15 84 !eAlarm257 4:A 15 84 !eAlarm258 4:A 15 84 !eAlarm259 4:A 15 111 !eBack
45:l 42 213:l 116 !eFall260 4:A 15 116 !eFall261 4:A 15 116 !eFall262 4:A 15 116 !eFall263 4:A
15 116 !eFall264 4:A 15 54 !eWall 4:b 42 !eCabinet 4:A 27 !ePress 33 !eOpen 92 !eWay 59:u 25
!eDoor 42 53:u 22 !eLadder 2:u 116 !eChime 4:A 15 24 !eUp 232 !eFinish
""".strip())
