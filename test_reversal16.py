"""Fresh L close to contact, early guard, banking and a voluntary finish.
Read the ELF for assertions. All simulated actions go through controller pins.
"""
import sys
from pathlib import Path
from itertools import groupby
sys.argv=['test_rom.py','counter']
exec(Path('test_cascade15.py').read_text().split("if __name__ == '__main__':")[0])
def run(n,k=''):
    for _ in range(n):frame(k)
def arm():
    run(95)
    capture('choose')
    frame('A')
    until(lambda:flag('guardWindow'),95)
def waitcue():
    until(lambda:val('delay')<=32,65)
    capture('close')
def live():
    until(lambda:mode()==FIGHT)
    run(62)
def tape(name):
    if os.getenv('CAPTURE_DIR'):
        print(name,' '.join(str(len(list(group)))+(':'+key if key else '') for key,group in groupby(inputs)))
def double():
    until(lambda:val('pulseTick')%24==1,80)
    frame('A');run(29);frame('A');run(10)
    assert mode()==5 and val('hits')==2
setup();arm();waitcue();frame('L')
until(lambda:not flag('guardWindow'))
assert flag('reversed') and flag('focusReady') and val('stun')==0 and val('target')==48
run(12);capture('reversal');live();capture('focus')
frame('A');run(14);capture('critical')
assert val('foe')==13 and val('damage')==18 and flag('critical')
frame('b');run(4)
until(lambda:mode()==RESULT)
assert flag('banked') and flag('win')
until(lambda:mode()==FIELD)
assert val('hp')==48
run(25);tape('counter');print('PASS late L stops the baton, empowers one opener and B seals the finish')
emu.L.retro_reset();inputs.clear()
setup();arm();frame('L');run(2)
waitcue();frame('L')
until(lambda:not flag('guardWindow'))
assert not flag('reversed') and flag('guarded') and val('target')==47
print('PASS early tap and second press keep the safe guard')
emu.L.retro_reset();inputs.clear()
setup();arm();until(lambda:val('target')==36)
run(9);capture('hurt');live()
until(lambda:val('hp')==36)
double();capture('two')
assert val('damage')==11 and val('foe')==13
frame('b');run(4)
assert mode()==RESULT and flag('banked') and val('bankHeal')==4 and val('hp')==40
run(12);capture('bank')
until(lambda:mode()==FIGHT)
assert val('target')==val('hp')==40 and val('foe')==2 and val('tea')==1
run(36);tape('recovery')
print('PASS two-hit bank recovers 4 HP without spending tea')
