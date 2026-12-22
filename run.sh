#!/bin/bash
# run.sh <version>: load that build into the stand-in app, run every test, keep the results.
V=$1; O=/tmp/bgout; R=results/$V; rm -rf $O $R; mkdir -p $O $R
python3 forsim.py dylibs/BlackGlass-$V.dylib $O/BlackGlass.dylib && codesign -f -s - $O/BlackGlass.dylib
xcodebuild test-without-building -project BGTest.xcodeproj -scheme StandIn -destination "id=$SIM" -derivedDataPath dd -parallel-testing-enabled NO -test-iterations 2 > $O/full.log 2>&1
grep -E "Test Case.*(passed|failed)|error:|Executed" $O/full.log > $R/summary.txt
cp $O/*.png $O/timings.txt $O/log.json $R/ 2>/dev/null
tail -60 $O/full.log > $R/tail.txt
for c in ~/Library/Logs/DiagnosticReports/StandIn*; do [ -f "$c" ] && head -c 15000 "$c" > "$R/$(basename "$c").txt"; done
cat $R/summary.txt $R/timings.txt; true
