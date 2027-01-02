"""Original sequences as XM and MIDI, plus one-shot effects for Maxmod."""
from tracker import instrument,module
from scipy.signal import resample_poly
import wave
import numpy as np, struct,pathlib
from scipy.signal import butter,sosfilt
R=16777216/1596
rng=np.random.default_rng(183)
tau=np.pi*2
s=np.sin
def start(frames,tempo=96):
 global n,y,bpm,events,sequence
 sequence=[]
 n=frames*176;y=np.zeros(n);bpm=tempo;events=[]
def mix(t,a):
 k=round(t*R)
 if k<n:y[k:min(n,k+len(a))]+=a[:n-k]
def tm(sec):return np.arange(round(R*sec))/R
def noise(x,hz):return sosfilt(butter(2,hz,fs=R,output='sos'),rng.standard_normal(len(x)))
def tone(at,m,d,g,inst=0):
 sequence.append((at,m,d,g,inst))
 events.extend([(at,144+inst,m,min(122,int(g*320+26))),(at+d,128+inst,m,0)])
def drum(at,kind,g):
 sequence.append((at,60,.4,g,3+kind))
 m=[36,38,42][kind];events.extend([(at,153,m,68),(at+.07,137,m,0)])
def vl(n):
 b=[n&127]
 while n>127:n>>=7;b.insert(0,128|(n&127))
 return bytes(b)
def midi(name):
 data=b'\0\xff\x51\x03'+round(60000000/bpm).to_bytes(3,'big')+bytes([0,192,89,0,193,10,0,194,38]);prev=0
 if name=='squall':data+=bytes([0,198,62]) # synthetic brass on channel 7
 for t,c,m,v in sorted(events):
  z=round(t*bpm*8);data+=vl(z-prev)+bytes([c,m,v]);prev=z
 data+=b'\0\xff\x2f\0'
 pathlib.Path('midi/'+name+'.mid').write_bytes(b'MThd'+struct.pack('>IHHH',6,0,1,480)+b'MTrk'+struct.pack('>I',len(data))+data)
def patch(name, a, root, loop=False, rate=R):
 return instrument(name, np.rint(a*116/max(abs(a))).astype(np.int8),rate,root,loop)

def score(name,vol):
 # All cues draw on the same small set of patches. mmutil shares identical samples.
 speed=3
 rowtime=2.5*speed/bpm
 rows={'saltair':256,'vespers':256,'fetch':256,'arrival':256,'pursuit':256,'impeller':256,'downstream':256,'squall':256,'suit':94}[name]
 # 168 whole cycles, with two other oscillators exactly one cycle detuned.
 f=440*2**((48-69)/12)
 length=round(R*168/f)
 z=tau*168*np.arange(length)/length
 pad=patch('Glass',s(z)+.48*s(z*169/168)+.24*s(z*335/168)+.09*s(3*z),48,True,length*f/168)
 x=tm(1.87);z=tau*440*2**(-5/12)*x
 a=(s(z+1.2*s(2.004*z)*np.exp(-x*10))+.34*s(3.02*z)*np.exp(-x*4))*np.exp(-x*2.1)
 bell=a.copy()
 for sec,gain in [(.283,.29),(.565,.13)]:
  k=round(R*sec);bell[k:]+=a[:-k]*gain
 x=tm(.86);z=tau*440*2**(-29/12)*x
 bass=np.tanh(1.4*s(z)+.42*s(2*z)+.25*s(3*z))*np.exp(-x*2)*np.clip((.86-x)*9,0,1)
 x=tm(.4);noise0=sosfilt(butter(2,3500,fs=R,output='sos'),np.random.default_rng(700).standard_normal(len(x)))
 samples=[pad,patch('Bell',bell,64),patch('Bass',bass,40),
          patch('Kick',s(tau*(49*x-1.7*np.exp(-40*x)))*np.exp(-x*12),60),
          patch('Snare',(noise0*.73+s(tau*179*x)*.4)*np.exp(-x*20),60),
          patch('Hat',np.diff(noise0,prepend=0)*np.exp(-x*58),60)]
 if name=='squall':
  # A detuned pair of short horn stabs. The bite closes down to a hollow
  # fifth harmonic, leaving space for the next drum and the input chime.
  x=tm(.46);z=tau*(220*x-.12*np.exp(-x*55))
  air=np.exp(-x*13)
  reed=s(z+.71*air*s(2*z))+.64*s(z*1.007)+.31*s(2*z)+.13*s(5*z)
  horn=np.tanh(reed*(.85+air))*np.minimum(1,x*165)*np.exp(-x*6)*np.minimum(1,(.46-x)*16)
  samples.append(patch('Horn',horn,57))
 ids=sorted(set(q[4] for q in sequence));notes=[];count=[0]*len(samples)
 for t,m,d,g,i in sequence:
  row=round(t/rowtime)
  if name=='arrival':lane=count[i]%4 if i==0 else 4+count[i]%2
  elif name=='squall':lane={1:4,6:5}.get(i,i-2)
  elif name in ('pursuit','impeller','downstream','fetch'):lane=4+count[i]%2 if i==1 else i-2
  else:lane=count[i]%3 if i==0 else 3+count[i]%3 if i==1 else 4 if i==2 else 5
  count[i]+=1
  levels=np.array([g*(192 if name=="arrival" else 168)*vol/.5])
  if i==0:
   time=np.arange(min(rows-row,round(d/rowtime)+1))*rowtime
   length=min(d,(rows-row-1)*rowtime)
   levels=g*(270 if name=="arrival" else 225)*vol/.5*np.minimum((time+.025)/.48,1)*np.exp(-.25*time)*np.clip((length-time)/.52,0,1)
  elif i in (2,6):
   time=np.arange(0,d+rowtime,rowtime)
   levels=levels*np.clip((d-time)*10,0,1)
  notes.append((row,lane,ids.index(i)+1,m,levels))
 module(name,bpm,speed,6,rows,[samples[i] for i in ids],notes)

def save(name,vol=.57,fade=.04):
 if events:
  midi(name);score(name,vol);return
 y[:40]*=np.linspace(0,1,40);k=int(R*fade);y[-k:]*=np.linspace(1,0,k)
 data=np.tanh(y/max(.03,np.max(abs(y)))*1.25)*vol
 if name in ('air','rails','limbo'):
  pcm=np.rint(165*resample_poly(data,1,2)).clip(-127,127).astype(np.int8)
  module(name,150,4,2,n//704,[instrument(name,pcm,R/2)],[(0,0,1,60,[64])])
 else:
  with wave.open('audio/'+name.lower()+'.wav','wb') as wav:
   wav.setparams((1,1,round(R),0,'NONE','NONE'))
   wav.writeframes(np.rint(148*data+128).clip(0,255).astype(np.uint8).tobytes())
pathlib.Path('audio').mkdir(exist_ok=True);pathlib.Path('midi').mkdir(exist_ok=True)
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
# Keep quarters audible under a double-time mechanical chatter.
start(960,120)
for bar,m in enumerate([40,39,40,34,40,39,35,36]):
 for off,v in [(0,0),(.375,12),(.625,7),(1,0),(1.25,7),(1.875,12)]:
  tone(2*bar+off,m+v,.124,.20 if v else .29,2)
 for i in range(16):
  if i%4!=1:drum(bar*2+i/8,2,.074 if i%2 else .117)
  if i%4==0:drum(bar*2+i/8,i//4%2,.33)
 for off,v in [(.25,31),(.875,30),(1.5,19)]:
  tone(2*bar+off,m+v,.53,.092,1)
save('impeller',.54)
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

# Short one-shots for the pulse, baton, canals and pistol. No streaming.
start(18);x=tm(.28)
mix(0,(s(tau*330*x)+.45*s(tau*661*x)+.18*s(tau*1390*x)+.3*noise(x,3300)*np.exp(-x*95))*np.exp(-x*16))
save('chime',.45)
start(25);x=tm(.39)
mix(0,(noise(x,3300)+.3*s(tau*(120*x+45*x*x)))*(.5+.5*s(tau*61*x)) * np.exp(-x*6))
save('zap',.59)
start(25);x=tm(.38)
mix(0,(noise(x,3600)*np.exp(-x*37)+.5*noise(x,600)*np.exp(-x*17)+.6*s(tau*(59*x-1.2*np.exp(-x*70)))*np.exp(-x*20)))
mix(.103,.28*noise(x,1700)*np.exp(-x*19))
save('sidearm',.72)
start(45);x=tm(.72)
mix(0,(.37*noise(x,2700)+.15*s(tau*(250*x+410*x*x)))*(.63+.37*s(tau*(31*x+9*x*x))))
save('cutter',.28)
start(50);x=tm(.80)
mix(0,noise(x,1100)*np.exp(-x*3.5))
for i in range(16):
 x=tm(.2);mix(i*.029,.32*s(tau*((175+20*(i%7))*x+860*x*x))*np.exp(-x*32))
save('splash',.46)
start(116);x=tm(1.91)
mix(0,(.37*noise(x,900)+.25*s(tau*(41*x+9*x*x)+1.3*s(x*20)))*(.58+.42*s(tau*(15*x+6*x*x))))
save('motor',.51,.3)

# Prop wash, short enough to pitch-shift and stop between traversals.
start(16);x=tm(.26)
mix(0,(.18*noise(x,1300)+.18*s(tau*87*x+.5*s(tau*14*x))+.08*s(tau*171*x))*(.72+.28*s(tau*28*x)))
save('prop',.34,.05)
# Downstream. The motor and the bass trade low pulses under a sparse bell line.
start(1200,104)
for bar,m in enumerate([36,43,41,38,36,39,41,43]):
 for off,v in [(0,0),(3,12),(6,7),(8,0),(11,12),(14,7)]:
  tone((bar*16+off)*15/104,m+v,.22,.17 if v else .25,2)
 for i in range(8):
  at=(bar*8+i)*30/104
  drum(at,2,.06 if i%2 else .085)
  if i in (0,4,7):drum(at,0,.19)
  if i in (2,6):drum(at,1,.11)
 for off,v in [[(1,24),(5,31),(12,26)],[(3,19),(10,24)],[(0,28),(4,24),(11,31)],[(7,29),(13,24)]][bar%4]:
  tone((bar*16+off)*15/104,m+v,.59,.12,1)
save('downstream',.51)

# Squall. A stuttering low riff and two answering voices chase each other
# around a very literal backbeat. One sixteenth = two rows at 120 BPM.
# Keeping the main kick or snare on every quarter is part of combat timing.
start(960,120)
for bar,root in enumerate([40,40,34,33,40,36,41,35]):
 beat=2*bar
 def when(step):return beat+step/8
 # The bass jumps an octave, ducks for the backbeat and comes back low.
 riff=[
  [(0,0,3),(3,12,1),(6,7,2),(8,0,2),(11,6,1),(12,7,1),(15,12,1)],
  [(0,0,2),(2,7,1),(5,12,2),(8,0,3),(11,12,1),(14,7,1)],
  [(0,0,3),(3,12,1),(6,7,1),(7,12,1),(8,0,3),(12,7,2),(15,-1,1)],
  [(0,0,2),(3,12,1),(5,7,2),(8,0,3),(11,7,1),(14,12,1)]
 ][bar%4]
 if bar==7:riff=riff[:4]+[(11,12,1),(12,0,1),(13,2,1),(14,3,1),(15,4,1)]
 for step,v,dur in riff:tone(when(step),root+v,dur/8,.23 if v else .305,2)
 for i in range(4):drum(when(i*4),i%2,.35)
 for i in [(6,11),(3,10),(7,14),(5,11)][bar%4]:drum(when(i),0,.20)
 for i in ([10,13,15] if bar==7 else [7,14] if bar%2 else [9]):
  drum(when(i),1,.16 if bar==7 else .092)
 for i in range(16):
  if i%2==0 or i in (3,11) or (bar%4==3 and i>12):
   drum(when(i),2,[.102,.055,.136,.067][i%4])
 # The two calls share an E-F-E turn. The second one climbs over a
 # changing bass, then cuts out for the last half-bar of the turnaround.
 calls=[
  [(2,64,2),(5,65,1),(7,64,3),(13,58,2)],
  [(2,59,3),(7,62,1),(10,59,2)],
  [(2,65,2),(5,64,1),(7,62,3),(13,58,2)],
  [(2,57,3),(6,60,1),(10,64,2),(14,63,1)],
  [(2,64,2),(5,65,1),(7,64,3),(13,70,2)],
  [(2,67,3),(7,63,1),(10,60,2)],
  [(2,65,2),(5,67,1),(7,68,3),(13,65,2)],
  [(0,66,3),(3,62,1),(6,59,2)]
 ][bar]
 for step,m,dur in calls:tone(when(step),m,dur/8,.175 if dur>1 else .145,6)
 for step,m in [[(10,71),(15,70)],[(5,67),(12,64)],[(10,70),(15,65)],[(4,64),(12,67)],
                [(10,71),(15,76)],[(5,70),(12,67)],[(10,72),(15,68)],[(3,69),(8,71)]][bar]:
  tone(when(step),m,.52,.115,1)
save('squall',.53)

# Scrapyard game. A loping phrase, a rest for the catch and a higher reply.
start(1200,96)
for bar,root in enumerate([38,43,35,40,38,43,42,33]):
 for j,v in [(0,0),(6,7),(8,12),(14,7)]:
  tone((16*bar+j)*15/96,root+v,.24,.19 if not j else .118,2)
 for j in [0,3,6,8,11,14]:
  at=(16*bar+j)*15/96
  drum(at,2,.048)
  if j in (0,8):drum(at,0,.126)
  if j==11:drum(at,1,.065)
 answer=[[(1,64),(3,66),(6,69)],[(0,71),(5,69),(8,66),(11,62)],
         [(4,59),(7,62),(11,66)],[(2,64),(5,62),(6,59)],
         [(1,64),(3,66),(6,69),(12,73)],[(0,74),(5,71),(8,69),(11,66)],
         [(3,61),(6,66),(11,69)],[(1,64),(5,61),(8,57)]]
 for j,m in answer[bar]:tone((16*bar+j)*15/96,m,.55,.116 if j!=11 else .072,1)
save('fetch',.49)
# Dog speaks through an upward servo and a pair of worn contactors.
for name,a0,a1 in [('wag',215,545),('whine',436,160),('siphon',109,718),('eject',580,56)]:
 start(31 if name in ('wag','whine') else 18)
 x=tm(n/R)
 z=tau*np.cumsum(a0+(a1-a0)*x/x[-1]+13*s(tau*12*x))/R
 if name in ('wag','whine'):
  y+=(s(z+.54*s(2*z))+.34*s(z*.499)+.2*noise(x,800))*np.sin(np.pi*x/x[-1])**2*(.62+.38*s(37*x))
  for at in [.37,.44]:
   v=tm(.05);mix(at,(noise(v,2750)+s(4870*v))*.55*np.exp(-v*65))
 else:
  y+=(s(z+1.5*s(z*.49))+.45*noise(x,1700)+.21*s(2*z))*np.exp((-11 if name=='eject' else -3)*x)
  if name=='eject':y+=noise(x,850)*1.25*np.exp(-x*12)
 save(name,.47)

# Two bells answer across the cut, sometimes a bar late. Leave space
# after the dissonance for doors, distant voices and the cable drums.
start(1440,80)
for i,root in enumerate([38,38,34,33,38,41,34,33]):
 t=i*3
 tone(t,root,2.95,.084,0)
 tone(t+.1875,root+7,2.55,.051,0)
 if i in [0,2,4,6]:tone(t+.75,root+12,1.7,.06,0)
 for delay,m,g in [[(0,69,.116),(1.5,65,.060)],[],[(.375,64,.061)],[(2.25,61,.036)],
                   [(0,69,.092),(1.5,65,.074)],[(.75,72,.053)],[(1.125,70,.065),(1.5,69,.045)],[]][i]:
  tone(t+delay,m,.96,g,1)
save('vespers',.48)

# One shell, followed by the fore-end and a quieter return spring.
start(42)
x=tm(n/R)
y+=np.tanh(1.4*noise(x,3280)+.85*s(tau*(66*x-1.8*np.exp(-39*x))))*np.exp(-x*12)
for at in [.23,.31,.365]:
 v=tm(.112);mix(at,(noise(v,3600)+.41*s(tau*1027*v))*np.exp(-v*40)*.48)
save('buckshot',.82)
start(37)
x=tm(n/R);z=tau*(103*x+3*s(5*x)+.22*s(29*x))
y+=np.tanh(.7*s(z)+s(2*z)+.35*noise(x,820))*np.sin(np.pi*x/x[-1])**2
save('growl',.41)

# A slow six-channel XM. A short answer on the bell is deliberately
# missing on the third phrase, leaving a bar for the surf and the engine.
start(1200,96)
for bar,(lo,third,top) in enumerate([(38,54,61),(45,56,64),(42,57,61),(40,55,62),
                                     (38,54,61),(45,56,64),(47,54,62),(43,57,62)]):
 t=bar*2.5
 for i,note in enumerate([lo,third,top]):tone(t+i*.078125,note,2.43-i*.078125,.074-i*.012,0)
 seq=[[(1,69),(6,73),(9,76)],[(2,71),(7,69)],[(4,66),(5,69),(12,73)],[(0,67),(5,64)],
      [(1,69),(6,73),(9,78)],[],[(1,74),(4,73),(8,69),(14,66)],[(2,67),(7,69),(11,62)]][bar]
 for step,key in seq:tone(t+step*.15625,key,.72,.090 if step<8 else .067,1)
save('saltair',.50)
for label,length in [('ignite',28),('searush',89),('trucker',72),('guidance',27),('piston',29)]:
 start(length)
 x=tm(n/R)
 if label=='searush':
  y+=noise(x,1250)*np.sin(np.pi*x/x[-1])**2*(.9+.16*s(16*x))
 elif label=='ignite':
  z=tau*(55*x+45*x*x+.11*s(39*x))
  y+=np.tanh(2*s(z)+s(2*z)+noise(x,1800))*(.45+.4*s(13*x)**2)*np.minimum(1,40*x)
 elif label=='trucker':
  z=tau*(244*x-19*x*x)
  y+=np.tanh(s(z)+.65*s(z*1.196)+.35*s(3*z)+noise(x,700)*.35)*np.sin(np.pi*x/x[-1])**.55
 elif label=='guidance':
  y+=(noise(x,2500)+.28*s(tau*(295*x+440*x*x)))*np.sin(np.pi*x/x[-1])**1.1
 else:
  y+=np.tanh(2*s(tau*(58*x+.7*s(21*x)))+noise(x,1600))*np.exp(-11*x)
  y+=.23*s(2117*x)*np.exp(-6*x)
 save(label,dict(ignite=.30,searush=.24,trucker=.48,guidance=.54,piston=.51)[label])

# 0.16. Public-address foley. Each mouth sound has a moving vowel,
# a different consonant attack and a short wall reflection. The little
# speaker loses the fundamental before the harmonics. Nothing is looped.
def pa_bank():
 # Keep all earlier banks byte-stable, including the noise sequence.
 generator=np.random.default_rng(1607)
 def air(x,lo,hi):
  return sosfilt(butter(2,[lo,hi],btype='bandpass',fs=R,output='sos'),generator.normal(size=len(x)))
 def emit(label,waveform,gain):
  # The speaker cone compresses the low mids. Decaying reflections
  # are part of each waveform, so the room costs no extra mixer voices.
  cone=sosfilt(butter(2,[180,3230],btype='bandpass',fs=R,output='sos'),waveform)
  direct=np.tanh(1.32*cone/max(.0001,abs(cone).max()))
  for seconds,level in [(.018,.16),(.037,-.103)]:
   k=round(seconds*R)
   direct[k:]+=cone[:-k]*level/max(.0001,abs(cone).max())
  mix(0,direct)
  save('zpa'+label,gain,.023)
 # Soft relay and breath of a microphone opening.
 start(7)
 x=tm(n/R)
 hiss=.07*air(x,540,2540)*np.exp(-x*26)
 tap=(.5*air(x,400,2730)+.3*s(tau*498*x))*np.exp(-x*159)
 emit('key',hiss+tap+np.roll(tap,round(R*.013))*.47,.19)
 # label, glottal rate, mouth position at onset and release,
 # number of refreshes, length of initial breath, pressure and lift.
 for name,pitch,onset,release,frames,consonant,pressure,lift in [
  ('wu',191,(305,880,2070),(480,1540,2490),8,.014,.12, .048),
  ('um',183,(555,1260,2430),(280,895,2100),8,.009,.08,-.098),
  ('eh',204,(390,1670,2360),(585,1860,2590),7,.011,.21, .021),
  ('ah',188,(465,1160,2450),(750,1240,2400),7,.013,.43,-.032),
  ('sho',201,(455,1820,2480),(420,910,2250),8,.025,.68,-.055),
  ('ih',208,(320,1390,2300),(312,2140,2620),6,.009,.19, .077),
  ('or',182,(645,1090,2110),(460,1170,1680),8,.013,.31,-.086),
  ('en',173,(496,1760,2440),(288,1410,2290),9,.010,.13,-.109)
 ]:
  start(frames)
  x=tm(n/R)
  breath=air(x,1350,3360)
  d=x[-1]-.025-consonant
  ramp=np.clip((x-consonant)/d,0,1)
  morph=ramp*ramp*(3-2*ramp)
  rate=pitch*(1.0+lift*ramp+.054*s(ramp*np.pi)-.046*np.exp(-ramp*18))
  phase=tau*np.cumsum(rate)/R
  vowel=np.zeros_like(x)
  for harmonic in range(1,19):
   f=harmonic*rate
   shape=.032/harmonic
   for a,b,width,g in zip(onset,release,[105,152,215],[.89,.43,.18]):
    centre=a+(b-a)*morph
    shape=shape+g*np.exp(-.5*((f-centre)/width)**2)
   vowel+=shape*s(phase*harmonic+.03*harmonic*harmonic)/(1+.07*harmonic)
  amp=np.minimum(1,ramp*7)*np.minimum(1,(1-ramp)*3.2)*(.93+.07*s(21*x))
  syllable=amp*(vowel+.026*breath)
  syllable+=.43*pressure*breath*np.exp(-((x-consonant*.68)/(.007+consonant*.32))**2)
  emit(name,syllable,.49)
pa_bank()

# 0.17. Mechanical impacts, recorded as short mono events. The suit latch
# opens and closes the same space. A pinned bar dies in the glove, while
# a clean catch frees the steel to vibrate. One mixer voice per event.
def contact_bank():
 generator=np.random.default_rng(17034)
 def grit(t,lo,hi):
  return sosfilt(butter(2,[lo,hi],fs=R,btype='bandpass',output='sos'),generator.normal(size=len(t)))
 def onset(t,seconds):
  return np.minimum(1,t/seconds)
 def body(offset,force,hz):
  # A struck plate settles rapidly as the hand damps it. Its higher
  # modes carry the strike on the original console's small speaker.
  t=tm(.19)
  phi=tau*(hz*t+.71*(1-np.exp(-t*45)))
  a=s(phi)+.58*s(phi*2.24+.37)+.39*s(phi*3.55+.86)
  felt=grit(t,165,975)*1.45*np.exp(-t*17)
  mix(offset,force*np.tanh(1.12*(a+felt))*np.exp(-t*25)*onset(t,.002))
 def latch(offset,force,hz=658):
  t=tm(.067)
  a=.68*grit(t,960,3860)+.64*s(tau*hz*t)+.38*s(tau*(2.54*hz)*t)
  mix(offset,force*a*onset(t,.001)*np.exp(-77*t))
 def steel(offset,force,hz,decay):
  t=tm(.39)
  modes=[(1,1,1),(1.143,.56,1.24),(1.733,.72,1.31),(2.54,.47,2.5),(3.17,.27,2.75)]
  a=np.zeros_like(t)
  for ratio,g,damping in modes:
   phi=tau*hz*ratio*t+.07*s(tau*t*51)*np.exp(-t*23)
   a+=g*s(phi+ratio)*np.exp(-t*damping*decay)
  a+=.9*grit(t,1050,3870)*np.exp(-t*88)
  mix(offset,a*force*onset(t,.0013))
 def vent(offset,seconds,force,low,high):
  # Descending band centre. Time-varying air pressure without a pitched tone.
  t=tm(seconds);u=t/t[-1]
  wind=grit(t,*high)*(1-u)+grit(t,*low)*u
  mix(offset,np.sin(np.pi*u)**1.4*force*wind*(.91+.09*s(tau*t*37)))
 def finish(name,peak):
  # Small early reflection, no added channels. Fade to digital silence.
  k=round(.017*R)
  y[k:]+=.104*y[:-k]
  y[:]=sosfilt(butter(2,[83,4190],btype='bandpass',fs=R,output='sos'),np.tanh(.96*y))
  save('zq'+name,peak,.031)
 start(19)
 latch(0,.66,925)
 vent(.002,.15,1.15,(135,1050),(1530,3760))
 body(.093,.91,119)
 latch(.103,.41,476)
 steel(.107,.148,787,24)
 finish('enter',.61)
 start(13)
 body(0,1.42,127)
 latch(.004,.84,545)
 steel(.007,.42,1007,40)
 latch(.034,.3,442)
 finish('guard',.61)
 start(23)
 body(0,.92,134)
 latch(.002,.78,899)
 steel(.002,.71,1132,10.6)
 # A short scraping release and the snap of the displaced electrical arc.
 vent(.014,.089,.62,(1750,3560),(460,1870))
 for offset,force in ((.051,.41),(.057,.39),(.082,.28)):
  t=tm(.034)
  mix(offset,grit(t,1220,4300)*np.exp(-t*136)*force)
 steel(.055,.21,881,18)
 finish('counter',.71)
 start(17)
 body(.002,1.28,108)
 latch(.001,.81,488)
 steel(.006,.46,784,16.4)
 mix(.008,grit(tm(.113),210,1390)*np.exp(-tm(.113)*27)*.71)
 body(.035,.32,160)
 finish('strike',.64)
 start(12)
 latch(0,.42,545)
 vent(.002,.156,.84,(150,920),(740,2560))
 latch(.086,.35,321)
 body(.089,.29,125)
 finish('exit',.35)
 start(14)
 vent(0,.098,1.17,(146,1620),(770,3060))
 body(.02,1.16,89)
 latch(.024,.52,387)
 latch(.071,.24,596)
 finish('dash',.54)
contact_bank()
