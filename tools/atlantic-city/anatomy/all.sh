#!/bin/bash
# The study of the figure from the bones out: makes every panel and the five sheets in the folder it is run from (an empty one, not
# this one). About six minutes on four processors. The pictures are for judging; nothing here goes into the game.
D=$(dirname "$(realpath "$0")"); [ "$PWD" = "$D" ] && { echo 'run this from an empty folder'; exit 1; }
set -e; mkdir -p cells heads; node "$D/today.mjs" ntrunks,nbikini
B="m_.4_.92 m_2.2_1 m_3.2_.95 w_.45_.95 w_1.9_1 w_2.8_.95"   # who_fat_muscle
{ echo m sk-m.json; echo w sk-w.json; for j in $B; do echo $j sk-$j.json 1560 1; done; } | xargs -P3 -L1 node "$D/skin.mjs"
{ for w in m w; do for v in front left back; do for s in bones fat skin simple today; do echo cells/$w-$s-$v.png 6 $w $s $v; done; done; echo cells/$w-net-front.png 6 $w net front; echo cells/$w-simple-q.png 6 $w simple q; done; echo cells/m-net-back.png 6 m net back; for j in $B; do echo cells/$j.png 6 $j simple q; done
  for w in m w; do for s in bones flesh simple today; do for v in front q left; do echo heads/$w-$s-$v.png 14 $w $s $v head; done; done; done; } | xargs -P4 -L1 node "$D/cell.mjs" > cells.log
python3 "$D/sheet.py"
