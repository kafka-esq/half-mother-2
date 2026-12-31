"""Capture each rehearsal entrance in mGBA using the controller only."""
from pathlib import Path
s=Path('test_rom.py').read_text().replace("        if j==9:", "        emu.snap('entry%02d'%j)\n        if j==9:").replace("        play('4:S 21 4:R 21')","        play('8'); emu.snap('room%02d'%j)\n        play('4:S 21 4:R 21')")
import sys
sys.argv=['test_rom.py','rooms']
exec(s)
