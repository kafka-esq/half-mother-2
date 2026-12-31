"""A distracted step at the wreck, then a single shotgun round.
Capture a continuous take with a controller and the normal Low Tide test.
"""
from pathlib import Path
import sys
sys.argv=['test_tide15.py','detour']
source=Path('test_tide15.py').read_text()
exec(source[:source.index('        tap(\'b\');tap(\'A\');wait=lambda')]+'''
        print("start",len(buttons)-135)
        hold(44);tap('r');hold(47);snap('weapon');tap('A',0);hold(9);snap('salvo')
        until(lambda:mode()==1,'',350)
        assert flag(t('quiet')) and point(t('alarm'))==(4,7)
        hold(36);snap('step');walk(4,7);hold(51)
        print('keys',' '.join(str(len(list(g)))+(':'+k if k else '') for k,g in groupby(buttons)))
test()
''')
