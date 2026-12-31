"""Controller-only campaign from the train to Low Tide with real SRAM resumes.
Run the shorter room tests first to make any timing failure easier to trace.
"""
import sys
from pathlib import Path
sys.argv=['test_kanal.py','campaign']
exec(compile(Path('test_kanal.py').read_text(),'test_kanal.py','exec'),globals())
assert val('room')==RAVEN and not flag('rehearsal')
run(take('take13').split('+film13')[1])
check(RAVEN,7)
play('4:A 30')
check(HIGHWAY,1)
# Steer by landmarks. The highway clock and ammunition depend on arrival.
road=Path('test_highway.py').read_text()
road=road[road.index("extra=case=="):].replace("play(script[0]);wait(22)","wait(22)")
exec(compile(road,'test_highway.py','exec'),globals())
check(29,TALK,376)
inv=(val('hp'),val('ammo'),val('tea'),val('found'))
resume()
check(29,TALK,376)
assert inv==(val('hp'),val('ammo'),val('tea'),val('found'))
# Reuse the inputs for the normal coast crossing with the story inventory.
source=Path('test_tide15.py').read_text()
exec(source[source.index('extras=case'):source.index('def test():')])
test_part=source[source.index('    pages(0,1)'):source.index('    assert not flag(\'hasSave\')')]
test_part=test_part.replace("assert val('tea')==2","assert val('tea')==min(9,inv[2]+1)")
test_part=test_part.replace('    pages(2)\n    hold(40)', '    resume();check(29,TALK,378)\n    pages(2)\n    hold(40)')
test_part=test_part.replace('    pages(3);hold(28)', '    resume();check(29,TALK,379)\n    pages(3);hold(28)')
exec('def shore():\n'+test_part+'\nshore()')
assert mode()==7 and flag('hasSave') and not flag('rehearsal')
print('PASS train to final Low Tide gate with SRAM resumes')
