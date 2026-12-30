"""Rail siding through the airboat, including a 16-hit chain and the two weapons.
Each number is a count of GBA display refreshes. Exclamation marks capture frames.
"""
from room_keys import TRACKS, title_path
print(f"""
80 {title_path(TRACKS,10)}4:A 24 +film08 95 4:A 32
74:r 16 26:u 41 4:A 120 4:A 143 4:A 71 4:A 115 4:A 53 102 22:d 51 !canalPickup 125 4:A 18 86:r
23 20:u 24 52:b 22 !canalSmash 106 4:A 36 4:u 31 !canalTrain 49 84:r 25 !canalWait 75
!canalCross 76:r 64 !canalArrest 4:A 93 4:A 82 !canalBattle 8 2:A 7 !canalBar0 21 2:A 7 21 2:A
7 21 2:A 7 21 2:A 7 21 2:A 7 21 2:A 7 !canalBar6 21 2:A 7 21 2:A 7 21 2:A 7 21 2:A 7 21 2:A 7
21 2:A 7 21 2:A 7 21 2:A 7 21 2:A 7 !canalBar15 21 410 !canalPistol 4:A 106 4:A 100 54:r 76
!canalRefuge 4:A 109 4:A 130 4:A 36 118:r 26 3:u 37 !canalVort 4:A 118 4:A 49 !canalJolt 108
4:A 107 4:A 41 69:r 52 !canalReach 41:d 19 451:r 22 40:u 19 4:r 26
!canalTunnel 11:r 36 4:A 55 !canalGrip 48:r 28 !canalMove 4:A 42
!canalFeed 87 62:r 25 5:u 24 4:uA 61 !canalLift 4:d 39 4:A 122 !canalDigest 24:r 38 !canalFire
4:R 12 !canalHit 110 73:r 59 !canalHome 4:A 29 60:r 61 !canalMatt 4:A 70 4:A 42 !canalSaw 105
!canalManhack 5:d 47 4:A 10 !canalShot 232 56 4:A 10 !canalShot2 278 4:A 312 4:A 450 !canalThanks 4:A 148 4:A
24 150:r 20 !canalPump 24:r 19 30:u 41 !canalValve 4:A 144 4:A 72 !canalGauge 4:L 48 4:L 48
4:R 48 4:A 48 4:A 48 4:A 48 !canalBridge 27:d 19 165:r 92 !canalRadio 4:A 38 89:r 20 4:u 27
!canalQuay 4:A 131 4:A 155 4:A 40 26:r 36 !canalBoard 4:A 102 4:A 28 !canalHop 54 !canalDrive
69 !canalLeave 132 !canalEnd
""".strip())
