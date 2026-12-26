#!/bin/bash
# measure.sh <label> <command...>: runs the command, prints wall time and the lowest free memory seen;
# kills it if free memory falls under 1200 MB (the laptop's safety line).
label=$1; shift
start_avail=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo)
"$@" > "/tmp/claude-1000/measure-$label.log" 2>&1 &
pid=$!; min=$start_avail; t0=$(date +%s.%N)
while kill -0 $pid 2>/dev/null; do
  a=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo); [ $a -lt $min ] && min=$a
  if [ $a -lt 1200 ]; then echo "GUARD: free memory $a MB, stopping"; pkill -TERM -P $pid; kill $pid; fi
  sleep 0.5
done
wait $pid; rc=$?; t1=$(date +%s.%N)
printf '%s: exit %s, %.1f s, free memory %s MB before, lowest %s MB (used up to %s MB)\n' "$label" $rc $(echo "$t1-$t0"|bc) $start_avail $min $((start_avail-min))
tail -3 "/tmp/claude-1000/measure-$label.log"
