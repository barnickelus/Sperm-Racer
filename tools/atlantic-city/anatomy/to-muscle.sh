#!/bin/bash
# to-muscle.sh : every key pose of the man and the woman, three at a time, then the maps (../e3_muscle.js). Run it from an empty folder. About four minutes.
D=$(dirname "$(realpath "$0")"); [ "$PWD" = "$D" ] && { echo 'run this from an empty folder'; exit 1; }
for k in ${WHO:-m w}; do for p in ${POSES:-rest back fwd side up elbow knee}; do echo $k $p; done; done | xargs -P3 -L1 bash -c 'node '"$D"'/to-muscle.mjs pose $0 $1 .' && node "$D/to-muscle.mjs" pack . $1
