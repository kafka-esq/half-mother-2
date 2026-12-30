# Synthesised sound design, generated using the same Maxmod bank as score.py.
# Continuous breathing of a transformer with brief flutter in each return.
start(540)
x=tm(n/R)
flutter=.6+.3*s(2.11*x)+.1*s(8.1*x)
y+=noise(x,154)*.64+.14*noise(x,780)*flutter+.064*s(tau*57*x+2.2*s(1.9*x))
for t,d,rate in [(.1,3.8,13),(2.26,2,18),(5.08,2.9,12),(7.52,1.41,24)]:
 x=tm(d)
 whine=0.06*s(tau*(403*x+28*s(x*1.72)))+.04*s(tau*(789*x-39*s(x*1.65)))
 flutter=(.54+.46*s(tau*rate*x+3*s(3*x)))**4
 mix(t,(whine+.39*noise(x,2650)*flutter)*np.sin(np.pi*x/d)**2)
for delay in [.62,3.62,6.62]:
 x=tm(2.2);mix(delay, .09*noise(x,1900)*s(x*1.39)**4)
save("limbo",.40,.15)
# Filter switch: a relay, rotary feedback, a falling hiss and the metal latch.
start(51)
x=tm(.62)
mix(.02,(.19*s(tau*120*x)+.18*s(tau*716*x)+.35*noise(x,2950))*(.36+.64*(s(31*x)>0))*np.exp(-x*3))
for t in [0,.52,.563]:
 x=tm(.19);mix(t,(s(3040*x)*.36+noise(x,3430))*np.exp(-x*43))
save('unmask',.43)
start(58)
for t in [0,.26,.45]:
 x=tm(.44)
 mix(t,(s(tau*(85*x-.95*np.exp(-32*x)))+.44*s(tau*133*x)+.9*noise(x,1320))*np.exp(-x*16))
save('pounding',.64)
# Lensed flash. The attack should be much sharper than the flash envelope.
start(34)
x=tm(.48);mix(0,((noise(x,3560)*.62+s(tau*(1980*x-1544*x*x))*.2)*np.exp(-x*8)))
for t in [0,.039,.112]:
 x=tm(.14);mix(t,(noise(x,4200)+.6*s(tau*748*x))*np.exp(-x*47))
save('shutter',.51)
start(35)
for t,f in [(0,843),(.075,1460),(.29,680)]:
 x=tm(.19);mix(t, (.6*s(tau*f*x)+.23*noise(x,3050))*np.exp(-x*24))
save('radio',.3)
start(75)
x=tm(1.18)
mix(0, .43*noise(x,3460)*np.exp(-3*x)+.35*s(tau*(367*x+232*(1-np.exp(-5*x))))*np.exp(-x*4))
mix(.04,noise(x,490)*np.exp(-x*6))
save('wash',.45)
start(175)
x=tm(2.84)
# A slow pressure build then the beats of two neighbouring rail horns.
for f in [188,225,272.5]:
 mix(.04,(s(tau*f*x+1.3*s(8*x))+.4*s(tau*2*f*x))*.22*np.minimum(1,4*x)*np.exp(-1.5*x))
mix(.9,noise(x,560)*np.exp(-1.65*x)*.98)
mix(1.17,noise(x,3450)*np.exp(-1.9*x)*.21)
save('whistle',.45)
# The rush reaches the player before the helicopter crosses the gap.
start(235);x=tm(n/R)
blade=tau*(11.7*x-.17*x*x)
swell=np.sin(x*np.pi/x[-1])**1.12
y+=swell*((noise(x,530)+.11*s(9*blade))*(.4+.6*np.cos(blade)**6)+.18*s(5*blade)+.065*s(10*blade))
save('rotor',.47,.12)
start(70)
for i in range(5):
 x=tm(.39);mix(i*.175,(noise(x,3100)+s(tau*(100*x-.88*np.exp(-55*x)))*.6)*np.exp(-x*15))
save('rattle',.49)
start(62)
x=tm(.8);mix(.01,noise(x,360)*np.exp(-x*2.2)+s(tau*(107*x-26*x*x))*.11)
for i in range(7):
 x=tm(.1);mix(.1*i,(noise(x,2850)+.3*s(8021*x))*np.exp(-x*35))
mix(.71,noise(x,610)*np.exp(-x*11)*3)
save('gate',.45)
start(74)
x=tm(1.15);mix(0,(s(tau*824*x)+.6*s(tau*1232*x)+.27*s(tau*2490*x))*np.exp(-x*4))
save('ding',.30)
start(110)
x=tm(n/R)
y+=(.3*s(tau*(1580*x-28*s(x*3)))+noise(x,3100)*.14)*np.sin(np.pi*x/x[-1])**2
save('kettle',.13)
start(29)
for t in [0,.028,.09,.21]:
 x=tm(.21)
 mix(t,(noise(x,3050)+.35*s(tau*182*x))*np.exp(-x*31)*(1-t*3))
save('crack',.55)
