# Which checks this machine runs: the ones named in only.txt (or all), dealt out evenly.
import re, os
all = re.findall(r'func (test\d+_\w+)', open('UITests/Tests.swift').read())
only = open('only.txt').read().split() if os.path.exists('only.txt') else []
if only: all = [t for t in all if any(t.startswith('test' + o) for o in only)]
for t in all[int(os.environ['PART'])::int(os.environ['PARTS'])]: print('-only-testing:StandInUITests/BlackGlassTests/' + t)
