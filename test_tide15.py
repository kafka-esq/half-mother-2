"""Resolve three beaches with real mGBA input. Run with "detour" for
sand recovery, a combat shortcut, a missed bell, a locked gate and a reset.
The matching ELF is only used for read-only assertions.
"""
from pathlib import Path
import sys
from itertools import groupby
if len(sys.argv)<2:sys.argv.append('quiet')
exec(Path('test_rom.py').read_text().split("if case=='rooms':")[0])
extras=case=='detour'
buttons=[]
def t(k):return '_ZN4tide%d%sE'%(len(k),k)
def v(k):return val(t(k))
def boards():return [point(t('boards'),n*8) for n in range(2)]
def state():return [mode(),v('site'),val('idx'),point('pip'),val('face'),boards(),v('load'),v('aim'),v('lit'),v('warning'),v('phase'),v('paused')]
def snap(label):
    emu.snap(label)
    print(label,state(),flush=True)
def hold(n,k=''):
    for _ in range(n):
        buttons.append(k)
        frame(k)
def until(test,k='',limit=190):
    for _ in range(limit):
        if test():return
        hold(1,k)
    snap('error')
    raise AssertionError((k,state()))
def tap(k='A',n=7):
    hold(4,k);hold(n)
def pages(*ids):
    for j in ids:
        assert mode()==TALK and val('idx')==376+j, state()
        hold(125 if j<=4 or j>=11 else 98)
        snap('call'+str(j))
        tap()
    assert mode()==(7 if ids[-1]==12 else FIELD), state()
def walk(x,y):
    a,b=point('pip')
    assert mode()==1 and (a==x or b==y),state()
    if (x,y)==(a,b):return
    d='r' if x>a else 'l' if x<a else 'd' if y>b else 'u'
    until(lambda: point('pip')==(x,y) or mode()!=FIELD,d)
    hold(7)
    if (x,y)!=(a,b) and point('pip')!=(x,y):
        assert mode()==TALK and v('site') in [1,2],state()
    assert not v('warning'), state()
def pull():
    tap('b',0);until(lambda:v('load')==2)
    hold(7)
    assert boards()[v('slot')]!=point('pip')
def cast(d,x,y,n=1,tag=''):
    pull()
    # Minimum throw, two intermediate steps, then the saturated charge.
    hold([0,8,19,34,57][n],'A'+d)
    if tag:snap(tag+'-aim')
    hold(1)
    until(lambda:v('load')==3)
    assert point(t('goal'))==(x,y),state()
    hold(7)
    if tag:snap(tag+'-flight')
    until(lambda:v('load')==0)
    assert (x,y) in boards() and len(set(boards()))==2,state()
    hold(11)
    if tag:snap(tag+'-land')
def test():
    hold(80);tap('d',16);tap('A',14)
    assert val('room')==29 and flag('rehearsal') and not flag('hasSave')
    assert flag('suited') and flag('hasPistol') and v('site')==0
    pages(0,1)
    hold(26);snap('pier')
    walk(3,6)
    if extras:
        hold(12,'r');assert v('warning')>0
        hold(8);assert not v('warning')
        until(lambda:mode()==TALK,'r')
        pages(5)
        pull();tap('Al');assert v('load')==2
        tap('b');until(lambda:v('load')==0);hold(10)
        assert set(boards())=={(4,8),(2,8)}
    cast('r',4,6,1,'first')
    walk(7,6)
    if not extras:
        cast('u',7,5)
        walk(7,4);pages(8)
        assert val('tea')==2
        walk(7,6)
    walk(7,7);walk(8,7)
    cast('r',9,7);walk(9,7);cast('r',10,7);walk(13,7);walk(13,6)
    assert v('site')==1
    pages(2)
    hold(40);snap('wreck')
    walk(3,7)
    if extras:
        # Release in the warning window, then deliberately stay on the edge.
        until(lambda:v('warning')>=10,'r');snap('warning');hold(14)
        assert mode()==1 and point('pip')==(3,7)
        until(lambda:mode()==4,'r')
        hold(40);snap('antlion')
        tap('b');tap('A');wait=lambda:until(lambda:mode()==1,'',350)
        wait();hold(9);assert not flag(t('quiet'))
        until(lambda:mode()==4,'r')
        hold(34);tap('r');tap('A');wait();hold(20);snap('shell')
        assert flag(t('quiet')) and point(t('alarm'))==(4,7)
        walk(4,7);cast('r',5,7);walk(7,7);walk(7,6)
        cast('u',7,5);assert not v('lit')
        walk(8,6);cast('r',9,6);walk(9,6);cast('r',10,6)
        walk(12,6);walk(12,5);pages(6)
        tap('S');tap('s');hold(18);assert mode()==TALK and v('site')==1
        pages(2);walk(3,7)
    cast('r',4,7);walk(4,7);cast('r',5,7);walk(7,7);walk(7,6)
    cast('u',7,4,2,'trawler')
    assert v('lit')==1
    walk(8,6);cast('r',9,6);walk(9,6);cast('r',10,6)
    walk(12,6);walk(12,5)
    assert v('site')==2
    pages(3);hold(28);snap('dusk')
    walk(1,5);cast('d',1,8,3,'west')
    assert v('lit')==2
    walk(3,5)
    for x in range(4,7):
        cast('r',x,5)
        walk(x,5)
    walk(7,5);walk(7,4);cast('r',11,4,4,'east')
    assert v('lit')==3
    walk(7,6);walk(9,6);cast('r',10,6);walk(10,6);cast('r',11,6)
    walk(13,6);pages(11,12);hold(90);snap('shore-end')
    assert not flag('hasSave') and val('hp')==48
    if path:=os.getenv('WRITE_TIDE'):
        Path(path).write_text(' '.join(str(len(list(g)))+(':'+k if k else '') for k,g in groupby(buttons)))
    print('PASS Low Tide',case,len(buttons),'mGBA video frames')
test()
