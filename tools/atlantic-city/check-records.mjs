// The old records (public domain, 1927 and 1929 only): node tools/atlantic-city/check-records.mjs
// Every record file is listed in ac-music/pd/records.json with its sources; each is a United States record first published
// in 1925 or earlier, of a tune published in 1930 or earlier; the file is the one named (its hash) and the game's table
// matches the list; the radios and phonographs play them only in the old years; and the page names no one who made them.
import {readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const here=p=>fileURLToPath(new URL(p,import.meta.url));
const bad=[], rule=(ok,text)=>{ if(!ok) bad.push(text); };
const dir=here('../../ac-music/pd/');
const man=JSON.parse(readFileSync(dir+'records.json','utf8')).records;
const files=readdirSync(dir).filter(f=>f.endsWith('.mp3'));
const KINDS=['dance','jazz','band','hawaii','waltz'];
for(const r of man){
  rule(Number.isInteger(r.published) && r.published<=1925, r.id+': first published '+r.published+', after 1925');
  rule(Number.isInteger(r.tune_year) && r.tune_year<=1930, r.id+': tune published '+r.tune_year+', after 1930');
  for(const k of ['title','composers','performers','recorded','label','source','rights']) rule(typeof r[k]==='string' && r[k].length>2, r.id+': no '+k);
  rule(/^https:\/\//.test(r.source), r.id+': source is not a link');
  rule(KINDS.includes(r.kind), r.id+': kind '+r.kind);
  rule(files.includes(r.file), r.id+': file missing '+r.file);
  if(files.includes(r.file)){ const h=createHash('sha256').update(readFileSync(dir+r.file)).digest('hex').slice(0,8);
    rule(r.file===r.id+'-'+h+'.mp3', r.id+': file name does not carry its hash ('+h+')'); }
}
for(const f of files) rule(man.some(r=>r.file===f), f+': a record file not in records.json');
// the game's table
const mus=readFileSync(here('g_music.js'),'utf8'), m=mus.match(/const RECORDS=(\{.*?\});/);
rule(!!m, 'g_music.js: no RECORDS table');
const T=m ? JSON.parse(m[1]) : {};
for(const r of man){ const t=T[r.id]; rule(!!t, r.id+': not in the game\'s table');
  if(t){ rule(t.f===r.file, r.id+': the game names '+t.f); rule(Math.abs(t.L-r.seconds)<0.02, r.id+': length differs'); rule(t.k===r.kind, r.id+': kind differs'); } }
for(const id of Object.keys(T)) rule(man.some(r=>r.id===id), id+': in the game\'s table but not in records.json');
// who plays them: the radios' station and the tea room's pile name only records there are, and only in the old years
const rad=readFileSync(here('g_radio.js'),'utf8');
for(const [name,re] of [['STATION',/const STATION=\[([^\]]*)\]/], ['PILES',/const PILES=\{([^}]*)\}/]]){ const q=rad.match(re);
  rule(!!q, 'g_radio.js: no '+name); if(q) for(const id of q[1].replace(/\b\w+:\[/g,'[').match(/'([^']+)'/g).map(s=>s.slice(1,-1))) rule(!!T[id], name+': '+id+' is not a record'); }
{ const used=new Set((rad.match(/const (STATION|PILES)=[^;]*;/g)||[]).join(' ').replace(/\b\w+:\[/g,'[').match(/'([^']+)'/g).map(s=>s.slice(1,-1)));
  for(const id of Object.keys(T)) rule(used.has(id), id+': a record no set plays'); }
const pl=rad.slice(rad.indexOf('function place()'), rad.indexOf('// ---- one set, sounding ----'));
const late=pl.slice(pl.indexOf('} else {'));
rule(pl.includes("'station'") && pl.includes("'disc'"), 'g_radio.js: the old years play no records');
rule(!late.includes("'station'") && !late.includes("'disc'"), 'g_radio.js: records are played after 1929');
rule(pl.indexOf("E==='1927'")>=0 && pl.indexOf("E==='1927'")<pl.indexOf("'station'"), 'g_radio.js: records outside the 1927 and 1929 branches');
// the page names none of the people or firms who made the records
const page=readFileSync(here('../../atlantic-city.html'),'utf8');
for(const w of ['Whiteman','King Oliver','Wolverine','Edison','Victor','Gennett','Silvertone','Ferera','Franchini',"Prince's Band",'Rodemich','Memphis Five','Golden Gate','Friars Society','California Ramblers','Library of Congress','archive.org','Specht','Selvin','Troubadours','Benson Orchestra','Goldkette','Waring','Novelty Orchestra','Dance Orchestra','Cavaliers'])
  rule(!new RegExp('\\b'+w.replace(/[.']/g,'\\$&')+'\\b').test(page), 'the page names '+w);
rule(page.includes(Object.values(T)[0]?.f||'?'), 'the page does not carry the records table');
// and the game's own music: every piece the page names is a file that is there, and every one that is played has a name
// (when home moved from 1989 to 1987 the pieces were renamed and their files were not: the lounges, the arcade and the record shop fell silent)
{ const own=page.match(/const PIECES=(\{.*?\}\});/), here2=new Set(readdirSync(here('../../ac-music/')).filter(f=>f.endsWith('.mp3'))); rule(own,'the page has no table of its music');
  if(own){ const P=JSON.parse(own[1]); for(const [k,v] of Object.entries(P)){ rule(here2.has(v.f), 'music '+k+': no file '+v.f); here2.delete(v.f); } const sc=page.match(/const P=(\{"27".*?\}\});/); rule(sc,'the page has no table of its theme'); if(sc) for(const [k,v] of Object.entries(JSON.parse(sc[1]))) for(const f of [v.bed,v.tune]){ rule(here2.has(f),'theme '+k+': no file '+f); here2.delete(f); }   // (g_score.js)
    { const al=page.match(/const ALT=(\{.*?\}\]\});/); rule(al,'the page has no table of the theme\'s other dresses'); if(al){ const seen=new Set(); for(const [k,v] of Object.entries(JSON.parse(al[1]))) for(const d of v) for(const f of [d.bed,d.tune]){ rule(here2.has(f) || seen.has(f),'theme '+k+' as '+d.n+': no file '+f); here2.delete(f); seen.add(f); } } }
    for(const f of here2) rule(false,'music: nothing plays '+f);
    const src=readFileSync(here('./g_music.js'),'utf8'); for(const m of src.matchAll(/\bat\('([a-z0-9]+)'/g)) rule(P[m[1]], 'g_music.js plays '+m[1]+', which is not in the table'); } }
if(bad.length){ for(const b of bad) console.log('Broken rule: '+b); process.exit(1); }
const yrs=man.map(r=>r.published);
console.log('records: '+man.length+' records, published '+Math.min(...yrs)+' to '+Math.max(...yrs)+', '+(files.reduce((s,f)=>s+readFileSync(dir+f).length,0)/1e6).toFixed(1)+' MB; old years only; no maker named in the page');
