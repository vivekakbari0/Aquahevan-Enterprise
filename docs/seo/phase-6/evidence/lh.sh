#!/bin/bash
set -eu
phase=$1
port=$2
export CHROME_PATH=/usr/bin/chromium
for mode in slow4g mobile desktop; do
 args=()
 case "$mode" in
 slow4g) args=(--throttling-method=devtools --throttling.requestLatencyMs=150 --throttling.downloadThroughputKbps=1600 --throttling.uploadThroughputKbps=750 --throttling.cpuSlowdownMultiplier=4);;
 desktop) args=(--preset=desktop);;
 esac
 for run in 1 2 3; do
 for route in home products catalogue products/brass-door-handles; do
 out="$phase-${route//\//_}-$mode-$run.json"
 test -s "$out" && continue
 /workspace/scratch/performance-audit/node_modules/.bin/lighthouse "http://localhost:$port/${route/home/}" --only-categories=performance,accessibility,best-practices,seo --quiet --output=json --output-path="$out" '--chrome-flags=--headless=new --no-sandbox --ignore-certificate-errors' "${args[@]}"
 done
 done
done
