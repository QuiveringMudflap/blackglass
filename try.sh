#!/bin/bash
# try.sh 3.35 [20 21 24]: run that build through every check, or only those. Do this BEFORE publish.sh.
cd /home/claude/bgtest; V=$1; shift; echo "$V" > versions.txt; echo "$*" > only.txt
rm -f dylibs/*; cp /home/claude/blackglass/BlackGlass-$V.dylib dylibs/
git add -A && git commit -qm "Try $V $*" --allow-empty && git push -q origin test && git rev-parse HEAD
