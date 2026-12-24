#!/bin/bash
# rig.sh out.png px view stage pose [who] [fat] : rig-look.mjs in three strips at once, put together (env X, Y: the window, in cm)
D=$(dirname "$(realpath "$0")"); o=$1; shift; for i in 1 2 3; do PART=$i/3 node "$D/rig-look.mjs" "$o.$i.png" "$@" > "$o.$i.log" 2>&1 & done; wait
python3 - "$o" <<'P'
import sys,os; from PIL import Image
o=sys.argv[1]; I=[Image.open(f'{o}.{i}.png') for i in (1,2,3)]; I=[i.crop((0,4 if k else 0,i.width,i.height-(4 if k<2 else 0))) for k,i in enumerate(I)]; R=Image.new('RGBA',(I[0].width,sum(i.height for i in I))); y=0
for i in I: R.paste(i,(0,y)); y+=i.height
R.save(o); [os.remove(f'{o}.{i}.{e}') for i in (1,2,3) for e in ('png','log')]; print(o,R.size)
P
