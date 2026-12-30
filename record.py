import ctypes as c,sys,os
from PIL import Image
from pathlib import Path
folder=Path(os.environ.get('CAPTURE_DIR','captures'))
L=c.CDLL(os.environ['MGBA_CORE'])
P=c.c_void_p;I=c.c_int;U=c.c_uint;B=c.c_bool
callbacks=[]
def cb(name,ret,*args):
 def wrap(f):
  a=c.CFUNCTYPE(ret,*args)(f);callbacks.append(a);getattr(L,'retro_set_'+name)(a);return f
 return wrap
fmt=0
@cb('environment',B,U,P)
def env(k,p):
 global fmt
 if k&65535==36:
  global ram
  class Desc(c.Structure):_fields_=[("flags",c.c_uint64),("ptr",P),("off",P),("start",P),("select",P),("disconnect",P),("len",P),("addr",P)]
  desc=c.cast(p,c.POINTER(c.POINTER(Desc)))[0]
  for z in range(c.cast(p+8,c.POINTER(U))[0]):
   if desc[z].start==0x3000000:ram=desc[z].ptr
  return True
 if k==10:fmt=c.cast(p,c.POINTER(I))[0];return True
 if k==3:c.cast(p,c.POINTER(B))[0]=True;return True
 return False
@cb('video_refresh',None,P,U,U,c.c_size_t)
def video(p,w,h,s):
 global frame
 if p:frame=c.string_at(p,s*h),w,h,s
@cb('input_poll',None)
def poll():pass
@cb('input_state',c.c_int16,U,U,U,U)
def inp(a,b,d,i):return int(i in keys)
@cb('audio_sample_batch',c.c_size_t,P,c.c_size_t)
def audio(p,n):
 if output:output.write(c.string_at(p,n*4))
 return n
@cb('audio_sample',None,c.c_int16,c.c_int16)
def single(*a):pass
output=None
L.retro_init()
class Game(c.Structure):_fields_=[('path',c.c_char_p),('data',c.c_char_p),('size',c.c_size_t),('meta',P)]
rom=open('station/station.gba','rb').read();game=Game(b'game.gba',rom,len(rom),None)
assert L.retro_load_game(c.byref(game))
def snap(path):
 data,w,h,s=frame
 im=Image.frombytes('RGB',(w,h),data,'raw',['BGR;15','BGRX','BGR;16'][fmt],s,1);folder.mkdir(exist_ok=True,parents=True);im.save(folder/(path+'.png'))
if __name__=='__main__':
 for arg in sys.argv[1:]:
  if arg.startswith("+"):folder.mkdir(exist_ok=True,parents=True);videoFile=open(folder/'movie.rgb','wb');output=open(folder/(arg[1:]+'.pcm'),'wb');continue
  if arg.startswith('!'):snap(arg[1:]);continue
  if arg=='reset':L.retro_reset();continue
  t,*cmd=arg.split(':');keys=['bysSudlrAXLR'.index(x) for x in ''.join(cmd)]
  for _ in range(int(t)):
   L.retro_run()
   if output:
    data,w,h,s=frame
    videoFile.write(Image.frombytes("RGB",(w,h),data,"raw",["BGR;15","BGRX","BGR;16"][fmt],s,1).tobytes())
