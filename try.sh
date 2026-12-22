#!/bin/bash
# try.sh "3.33 3.34": run those builds through every test on the simulated iPhone. Do this BEFORE publish.sh.
cd /home/claude/bgtest; echo "$1" > versions.txt
for v in $1; do cp /home/claude/blackglass/BlackGlass-$v.dylib dylibs/; done
git add -A && git commit -qm "Try $1" && git push -q origin test && git log --oneline -1
