"""Check the station's public address in mGBA with ordinary controller input.

Run after building the ROM. Capture the mixed channels rather than assuming a
successful bank build means the speech is audible in the game.
"""
import io
from pathlib import Path
import sys, wave
import numpy as np
from scipy.signal import butter, sosfilt
sys.argv=['test_rom.py','pa16']
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
from capture_rate import av
rate=round(av.sample_rate)
files=sorted(Path('station/audio').glob('zpa*.wav'))
assert len(files)==9
for sample in files:
    with wave.open(str(sample),'rb') as w:
        assert w.getnchannels()==w.getsampwidth()==1
        assert .085<=w.getnframes()/w.getframerate()<=.155

play('80 4:R 16 4:R 16')
capture=io.BytesIO()
emu.output=capture
for script,page in [('4:A 78',6),('4:A 148',7),('4:A 76',8)]:
    play(script)
    assert mode()==TALK and val('room')==1 and val('idx')==page
play('4:A 40')
assert mode()==FIELD and val('room')==1
emu.output=None
out=np.frombuffer(capture.getvalue(),dtype='<i2').reshape(-1,2)/32768
assert .25 < np.abs(out).max() < .96
assert 5.95 < len(out)/rate < 6.04
voice=sosfilt(butter(3,[450,1990],fs=rate,btype='bandpass',output='sos'),out.mean(axis=1))
def db(a,b):
    return 10*np.log10((voice[int(rate*a):int(rate*b)]**2).mean()+1e-12)
# Check that each onset is audible above the following pause. The music
# continues through those pauses so absolute silence is never expected.
contrasts=[round(float(db(a,b)-db(c,d)),1) for a,b,c,d in
           [(0,.65,.69,1.31),(1.46,2.78,3.25,3.87),(3.97,4.20,4.60,5.40)]]
assert min(contrasts)>4.0,contrasts
emu.L.retro_reset()
play('80 4:R 16 4:R 16 4:A 16 4:A 10 4:A 10 4:A 20')
assert mode()==FIELD and val('room')==1
print('PASS PA announcement, relay, pauses and rapid advance. Speech-band contrast in dB',contrasts)
