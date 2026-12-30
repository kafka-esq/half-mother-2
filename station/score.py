"""Original note sequences and sound patches. Exports simultaneous MIDI and GBA Direct Sound streams."""
import numpy as np, struct,pathlib
from scipy.signal import butter,sosfilt
R=16777216/1596
rng=np.random.default_rng(183)
tau=np.pi*2
s=np.sin
def start(frames,tempo=96):
 global n,y,bpm,events
 n=frames*176;y=np.zeros(n);bpm=tempo;events=[]
def mix(t,a):
 k=round(t*R)
 if k<n:y[k:min(n,k+len(a))]+=a[:n-k]
def tm(sec):return np.arange(round(R*sec))/R
def noise(x,hz):return sosfilt(butter(2,hz,fs=R,output='sos'),rng.standard_normal(len(x)))
def tone(at,m,d,g,inst=0):
 f=440*2**((m-69)/12);x=tm(d);z=tau*f*x
 if inst==0:a=(s(z)+.48*s(z*1.006)+.24*s(z*1.997)+.09*s(z*3))*np.minimum(x/.48,1)*np.exp(-x*.25)
 elif inst==1:a=(s(z+1.2*s(2.004*z)*np.exp(-x*10))+.34*s(3.02*z)*np.exp(-x*4))*np.exp(-x*2.1)
 else:a=np.tanh(1.4*s(z)+.42*s(z*2)+.25*s(z*3))*np.exp(-x*2)
 a*=np.clip(x*200,0,1)*np.clip((d-x)*6,0,1)
 mix(at,a*g)
 if inst==1:
  mix(at+.283,a*g*.29);mix(at+.565,a*g*.13)
 events.extend([(at,144+inst,m,min(122,int(g*320+26))),(at+d,128+inst,m,0)])
def drum(at,kind,g):
 x=tm(.4);a=noise(x,3500)
 if kind==0:a=s(tau*(49*x-1.7*np.exp(-40*x)))*np.exp(-x*12)
 if kind==1:a=(a*.73+s(tau*179*x)*.4)*np.exp(-x*20)
 if kind==2:a=np.diff(a,prepend=0)*np.exp(-x*58)
 mix(at,a*g);m=[36,38,42][kind];events.extend([(at,153,m,68),(at+.07,137,m,0)])
def vl(n):
 b=[n&127]
 while n>127:n>>=7;b.insert(0,128|(n&127))
 return bytes(b)
def midi(name):
 data=b'\0\xff\x51\x03'+round(60000000/bpm).to_bytes(3,'big')+bytes([0,192,89,0,193,10,0,194,38]);prev=0
 for t,c,m,v in sorted(events):
  z=round(t*bpm*8);data+=vl(z-prev)+bytes([c,m,v]);prev=z
 data+=b'\0\xff\x2f\0'
 pathlib.Path('midi/'+name+'.mid').write_bytes(b'MThd'+struct.pack('>IHHH',6,0,1,480)+b'MTrk'+struct.pack('>I',len(data))+data)
def save(name,vol=.57,fade=.04):
 y[:40]*=np.linspace(0,1,40);k=int(R*fade);y[-k:]*=np.linspace(1,0,k)
 data=np.rint(118*vol*np.tanh(y/max(.03,np.max(np.abs(y)))*1.25)).astype(np.int8).tobytes()
 pathlib.Path('pcm/'+name+'.raw').write_bytes(data+b'\0'*1024)  # over five VBlanks of guard at 176 bytes per tick
 asm.write('.balign 4\n.global '+name+'\n'+name+':\n.incbin "../pcm/'+name+'.raw"\n')
 header.write('extern "C" const unsigned char '+name+'[];\nconstexpr int '+name+'Frames='+str(n//176)+';\n')
 if events:midi(name)
pathlib.Path('pcm').mkdir(exist_ok=True);pathlib.Path('midi').mkdir(exist_ok=True)
asm=open('src/audio.s','w');asm.write('.section .rodata\n')
header=open('include/audio.h','w')
# Rail joints and a low ventilation hum
start(720);x=tm(n/R);y+=noise(x,550)*.12+noise(x,95)*.37+.035*s(tau*68*x+.8*s(x))
for t in np.arange(.25,11.8,.92):
 for delay in [0,.145]:
  x=tm(.22);mix(t+delay,(noise(x,900)*.3+s(x*480)*.12)*np.exp(-x*21))
save('rails',.29,.23)
# Sparse modal arrival cue
start(1440,80)
for i,ch in enumerate([(38,45,53,64),(34,41,52,57),(41,48,55,60),(36,43,51,62)]):
 for j,m in enumerate(ch):tone(i*6+.083*j,m,6.56,.14 if j<2 else .08)
for t,m in [(1.5,69),(2.625,64),(4.5,65),(7.5,60),(8.25,67),(11.625,64),(13.5,72),(14.25,69),(16.5,62),(19.875,63),(21,55)]:
 tone(t,m,2.1,.11,1)
save('arrival',.49,1.3)
start(960,120)
for bar,m in enumerate([38,38,41,36,38,34,36,37]):
 for off,v in [(0,0),(.75,12),(1,0),(1.625,7)]:tone(bar*2+off,m+v,.41,.26,2)
 for i in range(8):
  drum(bar*2+i/4,2,.092)
  if i%2==0:drum(bar*2+i/4,i//2%2,.31)
 if bar%2:tone(bar*2+.25,m+26,.85,.14,1);tone(bar*2+.625,m+19,.8,.12,1)
save('pursuit',.52)
start(420,100)
for i,m in enumerate([33,40,47,55,62,68,76]):
 tone(.145*i,m,4.6,.22 if i<3 else .145,0 if i<3 else 1)
for t,m in [(1.2,33),(1.95,45),(2.4,38),(3.3,43),(3.6,38)]:
 drum(t,0,.38);tone(t,m,.81,.32,2)
tone(2.4,57,4,.21);tone(3.6,64,3.2,.22)
save('suit',.66,.6)
for name,f,g,d in [('cursorFx',800,1080,.05),('useFx',490,960,.16),('closeFx',720,310,.13),('tickFx',1000,700,.055),('acceptFx',690,1350,.17),('failFx',221,83,.35),('stepFx',91,52,.135),('clickFx',560,370,.07),('hitFx',165,52,.24)]:
 start(round(60*d)+2);x=tm(d)
 a=(s(tau*(f*x+(g-f)*x*x/(2*d)))+.22*s(tau*2*f*x))*np.exp(-x*4/d)
 if name in ('stepFx','hitFx'):a+=noise(x,1480)*np.exp(-x*16)
 if name in ('useFx','acceptFx'):mix(.054,.8*s(tau*g*x)*np.exp(-x*29))
 mix(0,a);save(name,.32 if f>260 else .43,.012)
start(600);x=tm(n/R)
y+=.16*noise(x,300)+.04*noise(x,1700)+.025*s(tau*51*x+.4*s(x*2))
for t in [1.2,1.48,4.38,6.6,6.85,7.5]:
 x=tm(.6);mix(t,.1*(s(tau*(890*x+9*x*x))+s(tau*1358*x)*.55)*np.exp(-x*18))
save('air',.17,.2)
start(23)
for t,v in [(0,1),(.095,.48),(.15,.25)]:
 x=tm(.19);mix(t,v*(s(tau*741*x)+.6*s(tau*1147*x)+noise(x,3300))*np.exp(-x*29))
save('tin',.37)

exec(open('foley.py').read())
