// Run with node tools/atlantic-city/check-voices.mjs. No packages or network needed.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const read=path=>readFileSync(new URL(path,import.meta.url));
const assets='../../ac-voices/';
const table=JSON.parse(read(assets+'cast-v1.json'));
const blobs=new Map(), ends=new Map();
let count=0;
for (const [actor,lines] of Object.entries(table)) {
  for (const [line,[pack,start,n]] of Object.entries(lines)){
    assert.ok(line && /^[a-z0-9-]+$/.test(pack));
    if (!blobs.has(pack)){
      const bytes=read(assets+pack+'.bin');
      assert(pack.endsWith('-'+createHash('sha256').update(bytes).digest('hex').slice(0,8)));
      blobs.set(pack,bytes);
    }
    const bytes=blobs.get(pack);
    assert.equal(start,ends.get(pack)||0);
    assert(n>0 && start+n<=bytes.length && bytes[start]===255 && (bytes[start+1]&224)===224,actor+' '+line);
    ends.set(pack,start+n);count++;
  }
}
for(const [pack,data] of blobs) assert.equal(ends.get(pack),data.length);
assert.equal(readdirSync(new URL(assets,import.meta.url)).filter(p=>p.endsWith('.bin')).length,blobs.size);
assert.deepEqual(Object.keys(table.local_m),Object.keys(table.local_f));
const drivers=read('g_drives.js').toString().split('// and what the birds')[0];
const lines=vm.runInNewContext(drivers+'\nNPC_LINES');
for(const [who,bank] of Object.entries(lines))
  for(const s of Object.values(bank).flatMap(o=>Object.values(o).flat()))
    assert.ok(table[who][s.replace(/^[^|]{1,12}\|/,'')],who+' '+s);
const game=read('../../atlantic-city.html').toString();
for(const p of ['g_voice_tone.js','g_voice.js','g_life.js','g_mind.js','g3_mob.js','g_drives.js','h_tail.js'])
  assert(game.includes(read(p).toString().trim()),'Rebuild after editing '+p);
new vm.Script(game.slice(game.lastIndexOf('<script>')+8,game.lastIndexOf('</script>')));
console.log(count+' takes, '+blobs.size+' packs. Dialogue, offsets, hashes and game script checked.');
