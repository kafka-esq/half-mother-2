"""Drive Highway 17 in mGBA. Controller input only. The extra run uses
some detours and a second route through the gunships and railway.
Set WRITE_TAKE=1 when re-recording the standard controller sequence.
"""
from pathlib import Path
from room_keys import HIGHWAY
import sys
if len(sys.argv)<2:sys.argv.append('movie')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
extra=case=='extra'
def cval(s):
    k='_ZN5coast'+str(len(s))+s+'E'
    return flag(k) if s in ('flying','driving','high') else val(k)
def info():
    return [mode(),val('idx')-323,val('hp'),val('found')&0xffffff]+[cval(n) for n in 'site job timer x y cx cy hook cargo driving'.split()]
def movie(n,k=''):
    script.append(str(n)+(':'+k if k else ''))
def key(k='',n=4):
    movie(n,k)
    for _ in range(n):frame(k)
def wait(n):key('',n)
def tap(k='A',n=12):key(k);wait(n)
def snap(s):
    emu.snap(s)
    print(s,info(),flush=True)
    script.append('!'+s)
def until(condition,k='',limit=1050):
    i=0
    while not condition() and i<limit:
        frame(k);i+=1
    if i:movie(i,k)
    if not condition():
        snap('error')
        raise RuntimeError(k,info())
def walk(x):
    if cval('x')<x:until(lambda:cval('x')>=x,'r')
    elif cval('x')>x:until(lambda:cval('x')<=x,'l')
def to(n):until(lambda:cval('site')==n,'r')
def line(i):return mode()==2 and val('idx')==323+i
def pages(i,j=None):
    for page in range(i,(j if j!=None else i)+1):
        until(lambda:line(page))
        wait(22 if extra else min(158,45+len(lines[page])))
        if not extra:snap('p'+str(page))
        tap()
        if line(page):tap()
def shoot():
    until(lambda:mode()==4)
    assert cval('flying')
    n=0
    while mode()==4:
        target=cval('pattern')
        if extra and not n:target=1-target
        if val('selected')!=target:tap('r' if (target-val('selected'))%3==1 else 'l')
        wait(38);snap('sky%d-%d'%(cval('site'),n));tap()
        wait(19);snap('path%d-%d'%(cval('site'),n))
        until(lambda:mode()!=6)
        n+=1
        assert n<=6
    assert mode()==1 and cval('job')==7
def hook(x):
    if cval('hook')<x:until(lambda:cval('hook')>=x,'r')
    else:until(lambda:cval('hook')<=x,'l')
    wait(12);tap()
    until(lambda:cval('job') in (0,4))
    wait(16)
lines=Path('station/highway.txt').read_text().splitlines()
script=['80 '+title_path(HIGHWAY)+'4:A 24','+film14']
play(script[0]);wait(22)
snap('start')
assert mode()==1 and val('room')==HIGHWAY
until(lambda:line(0),'r');pages(0,4)
walk(234);wait(24);snap('pier');tap();pages(5)
until(lambda:cval('timer')>=29);snap('hoist')
pages(6,7);wait(20);snap('flip');tap('b')
until(lambda:cval('job')==0);wait(13);walk(245);tap();snap('ride')
to(1)
if extra:
    walk(157);tap('b');until(lambda:mode()==4)
    wait(18);snap('antlion');tap('r');tap();until(lambda:mode() in (1,4))
    if mode()==4:tap();until(lambda:mode()==1)
    assert val('found')&524288
    tap('b')
walk(298);tap('b');key('u',11);snap('beach');tap();snap('cottage')
assert cval('site')==6
key('u',34);tap();pages(11,12)
if extra:
    tap();pages(46)
    walk(46);tap();pages(13);walk(190);tap();pages(14);walk(120)
until(lambda:cval('site')==1,'d');wait(10);tap('b')
walk(498);tap('b');key('u',11);tap();pages(15);snap('quiet');tap('b')
to(2);until(lambda:line(17),'r');pages(17,18);walk(212);key('u',14);snap('odessa');tap()
assert cval('site')==7
wait(24);snap('cellar')
if extra:
    walk(52);key('u',25);tap();pages(29);key('d',35);walk(123)
key('u',27);tap();pages(19,24)
if extra:
    tap("S");tap("s");assert cval("site")==2 and cval("job")==3
else:until(lambda:cval("site")==2,"d")
until(lambda:cval("timer")>28);snap("flyby")
pages(25);shoot();pages(26,28)
walk(cval('cx')+24);key('d',10);tap('b')
assert cval('driving')
to(3);walk(186);tap('b');walk(146);snap('yard')
tap();pages(31,32)
if extra:
    tap();assert cval('cargo')==0
    tap('b');assert cval('job')==0
    wait(10);tap()
hook(263);snap('steel');hook(390);snap('lowered')
assert val('found')&1024
hook(cval('cx'));snap('car');hook(461);snap('dropped')
assert val('found')&2048
walk(435);wait(12);tap('b')
to(4);until(lambda:mode()==2,'r');pages(34)
walk(146);key('u',10);tap();snap('under')
assert cval('site')==5
walk(230);key('d',12);tap();pages(47)
key('u',20);walk(350);tap();pages(35)
if extra:walk(477);tap();pages(38)
walk(629);snap('breaker');tap();pages(36,37);shoot();pages(39,40)
until(lambda:cval('site')==4,'l')
walk(125);tap('b');snap('rail')
assert cval('driving')
walk(244)
if not extra:key('rd',22)
walk(316);wait(18);snap('freight')
if extra:
    key('r',90);assert cval('cx')<318
until(lambda:mode()==2,'rA')
pages(41)
until(lambda:mode()==7);wait(113);snap('end')
if os.environ.get('WRITE_TAKE') and not extra:
    Path('take14.py').write_text('"""Recorded, uninterrupted mGBA controller input at native refresh."""\nprint("""'+' '.join(script)+'""")\n')
old=val('found')&(7<<24)
tap()
assert mode()==TALK and val('room')==29 and val('idx')==376 and val('found')==old, info()
print('Highway 17 passed',case)
