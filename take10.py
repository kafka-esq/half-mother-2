"""Continuous mGBA input for Water Hazard. Units are hardware refreshes."""
from room_keys import HAZARD, title_path
print(f"""
80 {title_path(HAZARD,13)}4:A 8 +film10 58 !wStart 4:s 99 !wMap 4:b 20 52:u 26 4:A 132 !wLoft 4:A 15 49:d 18 4:d 45 !wBoat 25:dA 16
66:rA 16 !wChannel 52:dA 16 52:rA 33 !wFloat 4:b 50 !wPontoon 18:u 17 3:l 19 4:lA 34 !wLift 4:r
35 35:u 38 !wThrow 4:A 14 !wArc 102 !wOne 4:A 14 18:d 18 4:r 17 4:rA 32 4:l 34 35:u 26 4:A 130
!wTwo 4:A 16 55:d 18 4:d 42 !wRide 45:rA 16 50:uA 16 40:rA 2 !wJump 106:rA 16 30:u 33 !wGate 4:b
36 33:u 40 !wDepot 75 4:A 54 !wCop 6:r 39 !wGun 4:A 16 !wStrike0 1 4:L 58 !wGuard 88 31 4:A 16
!wStrike1 150 6:l 28 31 4:A 16 !wStrike2 258 31 !wPost 22:u 28 4:A 110 !wDrum 4:A 115 4:A 42
!wReady 4:R 39 !wBlast 149 !wBreach 4:A 15 52:d 22 4:d 29 !wLeave 26:dA 16 108:rA 16 !wChase
38:rA 16 60:u 26 !wLookout 4:b 43 35:u 23 35:r 18 4:rA 105 !wCoil 4:A 19 36:l 17 36:d 21 4:d 31
!wBack 63:r 16 84:dA 16 54:rA 27 !wGarage 4:b 43 52:u 26 4:A 124 !wShop 4:A 89 4:A 54 !wInstall
157 4:A 124 !wArmed 4:A 21 52:d 22 4:d 36 !wTurret 61:rA 16 60:uA 16 !wMine 12:R 18 !wShot
84:rRA 18 26:u 31 !wWreck 4:b 42 37:u 19 50:l 16 4:lA 111 !wPlate 4:A 17 4:r 18 4:u 21 4:uA 91
!wCat 4:A 16 35:r 19 52:d 23 4:d 34 !wThird 30:d 16 98:rAR !wFire 62:rAR 106 !wAmbush 4:A 64
!wBoss 7:r 39 5:A 57 !wSalvo0 117 !wCounter0 99 30 7:r 39 5:A 57 !wSalvo1 117 !wCounter1 99 30
7:r 39 5:A 57 !wSalvo2 117 !wCounter2 99 30 7:r 39 5:A 57 !wSalvo3 117 !wCounter3 99 30 7:r 39
5:A 57 !wSalvo4 117 !wCounter4 228 139 !wSky 4:A 24 85:rA 16 32:u 39 !wDam 4:b 58 52:u 35 4:A 67
!wValve 128 4:A 97 4:A 16 55:d 19 4:d 30 !wFinal 34:d 16 96:r 134 !wEast 4:A 103 !wFinish
""".strip())
