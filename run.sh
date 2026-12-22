#!/bin/bash
# run.sh <version>: load that build into the stand-in app, run this machine's share of the checks, keep the results.
V=$1; O=/tmp/bgout; R=results/$V; rm -rf $O $R; mkdir -p $O $R
python3 forsim.py dylibs/BlackGlass-$V.dylib $O/BlackGlass.dylib && codesign -f -s - $O/BlackGlass.dylib
xcodebuild test-without-building -xctestrun $(ls dd/Build/Products/*.xctestrun | head -1) -destination "id=$SIM" -parallel-testing-enabled NO $(cat mine.txt) > $O/full.log 2>&1
grep -E "Test Case.*(passed|failed)|error:|Executed" $O/full.log > $R/summary.txt
cp $O/*.png $O/timings.txt $R/ 2>/dev/null; cp $O/log.json $R/log$PART.json 2>/dev/null; tail -60 $O/full.log > $R/tail$PART.txt
for c in ~/Library/Logs/DiagnosticReports/StandIn*; do [ -f "$c" ] && head -c 15000 "$c" > "$R/$(basename "$c").txt"; done
cat $R/summary.txt $R/timings.txt; true
