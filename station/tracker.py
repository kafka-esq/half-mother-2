"""Minimal FastTracker II 1.04 writer for the Butano / Maxmod audio bank."""
import math
from pathlib import Path
from struct import pack
import numpy as np

def instrument(name, pcm, rate, root=60, loop=False, pan=128):
    pitch = 60 - root + 12 * math.log2(rate / 8363)
    coarse = round(pitch)
    fine = round((pitch - coarse) * 128)
    assert 0 < len(pcm) <= 65535
    name = name.encode('ascii')
    header = pack('<I22sBHI', 263, name, 0, 1, 40).ljust(263, b'\0')
    sample = pack('<IIIBbBBbB22s', len(pcm), 0, len(pcm) if loop else 0,
                  64, fine, int(loop), pan, coarse, 0, name)
    return header + sample + np.diff(pcm, prepend=0).astype(np.int8).tobytes()

def module(name, tempo, speed, channels, rows, instruments, notes):
    # Each note carries its volume envelope in the pattern's volume column.
    # C-4 is XM note 49 (MIDI 60). The order list plays each pattern once.
    grid = [[b'\x80'] * channels for _ in range(rows)]
    for row, lane, inst, key, levels in sorted(notes):
        assert 0 <= lane < channels and 0 <= row < rows and 1 <= inst <= len(instruments)
        assert len(grid[row][lane]) < 5, (name, row, lane)
        for i, volume in enumerate(levels[:rows-row]):
            v = 16 + max(0, min(round(volume), 64))
            grid[row+i][lane] = bytes([key-11, inst, v, 0, 0]) if not i else bytes([0x84,v])
    count = (rows+63)//64
    data = b'Extended Module: ' + pack('<20sB20sHI8H', name.encode(), 26, b'Platform 17', 0x0104,
        276, count, 0, channels, count, len(instruments), 1, speed, tempo)
    data += bytes(range(count)).ljust(256,b'\0')
    for row in range(0,rows,64):
        part = grid[row:row+64]
        raw = b''.join(b''.join(line) for line in part)
        data += pack('<IBHH',9,0,len(part),len(raw)) + raw
    Path('audio',name+'.xm').write_bytes(data + b''.join(instruments))
