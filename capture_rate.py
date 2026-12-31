"""Use the loaded core's audio sample rate when encoding raw stereo data."""
import ctypes as c
import record as core
class AV(c.Structure):
    _fields_ = [(key,c.c_uint) for key in ('w','h','max_w','max_h')] + [
        ('aspect',c.c_float),('fps',c.c_double),('sample_rate',c.c_double)]
av=AV()
core.L.retro_get_system_av_info(c.byref(av))
assert abs(av.fps-16777216/280896)<0.01 and 8000<=av.sample_rate<=192000
print(round(av.sample_rate))
