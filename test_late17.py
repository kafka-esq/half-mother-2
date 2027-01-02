"""Play all the new scenes with the mGBA controller. No state edits.
Run with 'story' to start at the train, or 'film' to keep the longer takes.
"""
from pathlib import Path
from itertools import groupby
import sys
story='story' in sys.argv
film='film' in sys.argv
if story:
    exec(Path('test_story15.py').read_text())
else:
    if len(sys.argv)<2:sys.argv.append('test')
    exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
buttons=[]
def t(k):return '_ZN6late17%d%sE'%(len(k),k)
def v(k):return val(t(k))
def yes(k):return flag(t(k))!=0
def hero():return point('pip')
def info():return [mode(),v('site17'),val('idx')-390,hero(),v('progress17'),val('hp'),val('face'),point(t('aim')),v('age17'),val('selected'),val('foe')]
def snap(s):
    if os.getenv('CAPTURE_DIR'):emu.snap(s)
    print(s,info(),'frame',len(buttons),flush=True)
def hold(n,k=''):
    for _ in range(n):
        frame(k)
        buttons.append(k)
def pulse(k='A',gap=6):
    hold(4,k);hold(gap)
def seek(pred,k='',limit=360):
    for _ in range(limit):
        if pred():return
        hold(1,k)
    snap('failed')
    raise AssertionError((k,info()))
def read():
    for i in range(10):
        if mode()!=TALK:return
        j=val('idx')-390
        if film:hold(112);snap('line%02d'%j)
        else:pulse()
        if val('idx')-390==j and mode()==TALK:pulse()
    raise AssertionError(info())
def arrive(i):
    assert mode()==TALK and v('site17')==i,info()
    if story:
        before=info()[:9]+[val(n) for n in ("ammo","tea","found")]
        resume()
        assert info()[:9]+[val(n) for n in ("ammo","tea","found")]==before, (before,info())
    read();hold(22 if not film else 159)
    snap('site%02d'%i)
def step(x,y):
    a,b=hero()
    if (x,y)==(a,b):return
    assert (a==x or b==y) and mode()==FIELD,info()
    d='r' if x>a else 'l' if x<a else 'u' if y<b else 'd'
    seek(lambda:hero()==(x,y) or mode()!=FIELD,d)
    hold(5)
    assert hero()==(x,y),info()
def forward():
    x,y=hero()
    step(x,6)
    seek(lambda:mode()==TALK,'r')
    hold(8)
def fight17(label):
    assert mode()==FIGHT,info()
    hold(105 if film else 39)
    snap(label)
    for turn in range(8):
        if v('site17')==3 and turn==1:
            snap('joint')
        if val('selected')==0 and val('ammo') and not flag('blade'):pulse('r')
        if v('site17')==3 and turn==1:hold(42 if film else 4)
        pulse()
        hold(8)
        if not turn:snap(label+'-hit')
        seek(lambda:mode()==RESULT)
        hold(6)
        if flag('win'):
            hold(50);snap(label+'-win')
            seek(lambda:mode()==TALK)
            read();return
        seek(lambda:mode()==FIGHT,'L')
        hold(20 if film else 7)
    raise AssertionError(info())
def throw(x,y,tag):
    hold(5,'b')
    assert yes('lifting'),info()
    for i,n in enumerate((x,y)):
        start=point(t('aim'))[i]
        if start!=n:
            k=('r' if n>start else 'l') if not i else ('d' if n>start else 'u')
            seek(lambda:point(t('aim'))[i]==n,'b'+k)
            hold(6,'b')
    hold(27 if film else 7,'b')
    snap(tag)
    hold(19);snap(tag+'-flight')
    seek(lambda:not yes('shoot') and not v('wind'))
    hold(11)
    read()
def pull17(x,y):
    step(x,y)
    hold(31,'b');hold(6);assert yes('holding'),info()
def fire17(tag):
    if v('site17')==13:seek(lambda:52<=v('age17')%112<80)
    snap(tag)
    pulse();hold(8);snap(tag+'-shot');hold(29)
    read()
def join():
    if story:
        assert mode()==7
        pulse()
    else:
        hold(85);pulse('u',24);snap('select');pulse()
    arrive(3)
    step(6,6);fight17('guard');forward()
    arrive(4)
    throw(6,5,'scent');throw(10,7,'drill');forward()
    arrive(5)
    throw(6,7,'yard1');throw(11,4,'yard2');forward()
    arrive(6)
    step(4,6);pulse('u')
    assert v('progress17')==1,info()
    step(6,6);step(6,7);pulse('d');read()
    assert val('found')&64,info()
    step(6,6);step(7,6);pulse('d');read()
    assert v('progress17')==7,info()
    forward()
    arrive(7);step(7,6);pulse('r');fight17('blade');forward()
    arrive(8)
    step(4,6);pulse('d');step(6,6);step(6,7);pulse('d');read()
    step(6,6);step(11,6);pulse('u')
    assert yes('guarding'),info()
    hold(38);pulse('r')
    fight17('officer');forward()
    arrive(9)
    step(5,6);throw(5,4,'roof1');step(11,6);throw(11,4,'roof2');forward()
    arrive(10);step(7,6);step(4,6);step(4,5);fire17('rocket1')
    step(4,6);step(7,6);step(10,6);step(10,7);fire17('rocket2');hold(21);snap('collapse');seek(lambda:mode()==TALK);read();forward()
    arrive(11)
    pull17(5,6);fire17('lock1');pull17(10,6);fire17('lock2');forward()
    arrive(12)
    step(9,6);pulse('r');hold(8);read();step(9,7);step(11,7);forward()
    arrive(13)
    pull17(4,6);fire17('core1');pull17(11,6);fire17('core2')
    assert v('progress17')==3,info()
    seek(lambda:mode()==TALK)
    read()
    assert mode()==7,info()
    for clock,tag in [(32,'frozen'),(197,'clock'),(278,'visitor'),(425,'door'),(529,'home'),(720,'credits')]:
        seek(lambda:v('endingAge')>=clock,limit=1200);snap(tag)
    hold(100)
    assert story==bool(flag('hasSave'))
    pulse('S');assert mode()==0,info()
    print('PASS','full story' if story else 'rehearsal','to credits',len(buttons),'post-lighthouse refreshes')
    if filename:=os.getenv('WRITE_LATE'):
        Path(filename).write_text(' '.join(str(len(list(g)))+(':'+k if k else '') for k,g in groupby(buttons)))
if __name__=='__main__':join()
