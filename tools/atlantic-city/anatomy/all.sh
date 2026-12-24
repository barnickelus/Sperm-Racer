#!/bin/bash
# The study of the figure from the bones out: makes every panel and the five sheets in the folder it is run from (an empty one, not
# this one). About four minutes on four processors. The pictures are for judging. What goes
# into the game is a table of numbers: node to-game.mjs <this run's folder> cuts the four skins into slices and writes ../e3_tables.js.
D=$(dirname "$(realpath "$0")"); [ "$PWD" = "$D" ] && { echo 'run this from an empty folder'; exit 1; }
set -e; mkdir -p cells heads; node "$D/today.mjs" ntrunks,nbikini
B="m_.4_.92 m_2.2_1 m_3.4_1 w_.45_.85 w_2.1_1 w_3.4_1"   # who_fat_muscle
{ echo m sk-m.json; echo w sk-w.json; for j in $B; do echo $j sk-$j.json 1640 1; done; } | xargs -P3 -L1 node "$D/skin.mjs"
{ for w in m w; do for v in front left back; do for s in bones fat skin simple today; do echo cells/$w-$s-$v.png 6 $w $s $v; done; done; echo cells/$w-net-front.png 6 $w net front; echo cells/$w-simple-q.png 6 $w simple q; done; echo cells/m-net-back.png 6 m net back; for j in $B; do echo cells/$j.png 6 $j simple q; done
  for w in m w; do for s in bones flesh simple today; do for v in front q left; do echo heads/$w-$s-$v.png 14 $w $s $v head; done; done; done; } | xargs -P4 -L1 node "$D/cell.mjs" > cells.log
python3 "$D/sheet.py"
