#!/usr/bin/env python3
"""Build Atlantic City as a game of its own: atlantic-city.html.

The page is the race game's engine (index.html as it stood at one commit, ENGINE below: three.js set-up, the Lucy kit, Tony's and Vinny's rigs)
with the world spliced in and switched to its own start: a cover card, no races, no race menus.

    python3 tools/atlantic-city/build.py [path/to/index.html] [out.html]

With no arguments it takes that index.html and writes atlantic-city.html at the top of the repo.
The two are separate games (the steward, 2026-12-22: "Dont combine sperm racer with Atlantic city game"). The race game's own
index.html never holds the world, and what is changed in the race game does not come into this page: the engine stays as it was
at ENGINE until somebody has a reason to move it, for this game's sake, and tests it.

The world's source is the parts beside this script (a_head.js ... h_tail.js), joined in order. g6_mapdata.js is made by
make_map.py, and g8_landdata.js by make_land.py, from OpenStreetMap data (see their headers); never edit them by hand.
"""
import hashlib, json, pathlib, re, subprocess, sys

ENGINE = '861c2273ab36a3eb4a6cb574108153554dd59a0b'   # (the commit whose index.html this game is drawn with)

here = pathlib.Path(__file__).resolve().parent
repo = here.parent.parent
src = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
out = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else repo / 'atlantic-city.html'
parts = ['a_head.js', 'a2_letters.js', 'g_fresh.js', 'g_birds_lines.js', 'g_tour_lines.js', 'g_scheme_lines.js', 'g_events_lines.js', 'g_near.js', 'b_world.js', 'g_surf.js', 'g_hours.js', 'c_build.js', 'd1_horse.js', 'd_piers.js', 'd2_details.js', 'd3_street.js', 'd3b_cars.js', 'd4_corners.js', 'd5_shore.js', 'd6_chairs.js', 'd7_stairs.js', 'd8_worn.js', 'd9_records.js', 'd10_avenues.js', 'e3_muscle.js', 'e2b_paint87.js', 'e2_paint.js', 'e3_tables.js', 'e3_body.js', 'e3_figure.js', 'e5_slim.js', 'e6_base.js', 'e6_cora.js', 'g_body.js', 'g_knock.js', 'g_vital.js', 'e_people.js', 'e4_cast.js', 'f_birds.js', 'g_attention.js', 'g_frame.js', 'g_life.js', 'g2_finds.js', 'g3a_flock.js', 'g3_mob.js', 'g4_now.js', 'g4b_87.js', 'g4f_wear87.js', 'g4c_29.js', 'g4e_32.js', 'g4d_site27.js', 'g_road.js', 'g5_time.js', 'g6_mapdata.js', 'g6_map.js', 'g7_tales.js', 'g7b_road.js', 'g_cora.js', 'g8_landdata.js', 'g8_land.js', 'g9_inside.js', 'g9a_trim.js', 'g9b_pawn.js', 'g9c_ways.js', 'g9d_marigold.js', 'g9h_arcade.js', 'g9e_trade.js', 'g_averages.js', 'g9f_market.js', 'g9g_land.js', 'g_mind.js', 'g_rest.js', 'g_room.js', 'g_drives.js', 'g_voice_tone.js', 'g_casting.js', 'g_cameo.js', 'g_voice.js', 'g_air.js', 'g_almanacdata.js', 'g_almanac.js', 'g_weather.js', 'g_scene_lines.js', 'g_threads_lines.js', 'g_flock_lines.js', 'g_scene.js', 'g_town_lines.js', 'g_town.js', 'g_walks.js', 'g_street.js', 'g_play.js', 'g_windows.js', 'g_aside.js', 'g_pace.js', 'g_flock.js', 'g_know.js', 'g_birds.js', 'g_slap.js', 'g_slam.js', 'g_perch.js', 'g_events.js', 'g_focus.js', 'g_lamps.js', 'g_sun.js', 'g_music.js', 'g_radio.js', 'g_noise.js', 'g_song.js', 'g_score.js', 'h_tail.js']
mod = ''.join((here / p).read_text() for p in parts)
if src:
    s = src.read_text()
else:
    show = ['git', 'show', ENGINE + ':index.html']
    if subprocess.run(show, cwd=repo, capture_output=True).returncode:   # (a shallow copy of the repository may not hold it yet)
        subprocess.run(['git', 'fetch', '-q', '--depth', '1', 'origin', ENGINE], cwd=repo, check=True)
    s = subprocess.run(show, cwd=repo, capture_output=True, text=True, check=True).stdout
if '/* ACW:BEGIN */' in s:
    sys.exit('the engine page already holds the world: build from the race game alone')


def once(old, new, label):
    global s
    n = s.count(old)
    if n != 1:
        sys.exit(f'{label}: expected 1 match, found {n}')
    s = s.replace(old, new)


# 1. the world, after the select stage's IIFE (before courseArt)
once('\nfunction courseArt(t){', '\n' + mod.strip() + '\nfunction courseArt(t){', 'module')
# 2. the frame hook: while the world is open it has the canvas
once("  if(SEL3D.vis){ last=now; try{ SEL3D.frame(now); }catch(e){ fault('stage', e); } diagTick(now, performance.now()-_f0); return; }",
     "  if(SEL3D.vis){ last=now; try{ SEL3D.frame(now); }catch(e){ fault('stage', e); } diagTick(now, performance.now()-_f0); return; }\n"
     "  if(ACW.on){ last=now; try{ ACW.frame(now); }catch(e){ fault('world', e); } diagTick(now, performance.now()-_f0); return; }   // Atlantic City has the canvas (see ACW)",
     'frame hook')
# 3. the races' deferred course preview waits while the world is open (it would build a course into the borrowed scene)
once("    if(PREBUILD.job!==steps){ loop(); return; }                             // (previewNow took over, or a race built its own field)\n    if(!alive()){",
     "    if(PREBUILD.job!==steps){ loop(); return; }                             // (previewNow took over, or a race built its own field)\n"
     "    if(ACW.on){ loop(); requestAnimationFrame(()=>setTimeout(run,0)); return; }   // the world is open: the build waits (the loop runs: the world draws in it; see ACW)\n"
     "    if(!alive()){", 'preview wait')

# 4. the page's own head: its name, no race-game install or link cards, the switch to its own start, and the cover's look
m = re.search(r'<meta name="apple-mobile-web-app-capable".*?<meta name="twitter:image:alt"[^\n]*\n', s, flags=re.S)
if not m:
    sys.exit('head block')
# the game's own typefaces, for what people say and for the lettering of each year (ac-fonts/, with their licences; Fredoka is in fonts/)
FACES = [('Goudy Bookletter 1911', 400, 'ac-fonts/goudy-bookletter-1911-400'), ('Josefin Sans', 600, 'ac-fonts/josefin-sans-600'), ('Jost', 600, 'ac-fonts/jost-600'),
         ('Fredoka', 600, 'fonts/fredoka-600'), ('Righteous', 400, 'ac-fonts/righteous-400'), ('Limelight', 400, 'ac-fonts/limelight-400'), ('Rye', 400, 'ac-fonts/rye-400'),
         ('League Gothic', 400, 'ac-fonts/league-gothic-400'), ('Yellowtail', 400, 'ac-fonts/yellowtail-400'), ('Alfa Slab One', 400, 'ac-fonts/alfa-slab-one-400'),
         ('Abril Fatface', 400, 'ac-fonts/abril-fatface-400'), ('Cinzel', 700, 'ac-fonts/cinzel-700'), ('Mr Dafoe', 400, 'ac-fonts/mr-dafoe-400'), ('Racing Sans One', 400, 'ac-fonts/racing-sans-one-400')]
for _, _, f in FACES:
    if not (repo / (f + '.woff2')).exists():
        sys.exit('a typeface is missing: ' + f)
FACE_CSS = ''.join("  @font-face{font-family:'%s';font-style:normal;font-weight:%d;font-display:swap;src:url(%s.woff2) format('woff2');}\n" % f for f in FACES)
head = '''<meta name="theme-color" content="#2c3a6b">
<meta name="description" content="Atlantic City, 1987: fly Tony the gull and Vinny the crow over the boardwalk, the beach and the piers, listen to them size everybody up, and find out where the old pipe goes.">
<title>Atlantic City</title>
<meta name="claude:search" content="A 3D flying game: play a seagull or a crow over a 1920s seaside resort, its boardwalk, beach, piers and hotels, drawn in a flat-colour cartoon style with ink outlines. Fly, land anywhere, watch thousands of people in period clothes walk, swim and talk, and collect 24 sights through day and night. A free-roam bird flight sandbox.">
<script>window.ACW_SOLO=1;window.ACW_EDITION='@EDITION@';window.ACW_CAST='@CAST@';</script>
<style>
@FACES@  /* Atlantic City as a game of its own: the races' screens never show; the canvas shows once the world is drawn in it */
  html.acw-solo #ui, html.acw-solo #fx, html.acw-solo #loading, html.acw-solo #start, html.acw-solo #hzdeck, html.acw-solo #diag,
  html.acw-solo .screen, html.acw-solo .sheet{display:none !important;}
  html.acw-solo:not(.acw-live) #app{visibility:hidden;}
  html.acw-solo, html.acw-solo body{background:#2c3a6b;}
  #acwcover{position:fixed;inset:0;z-index:80;display:none;align-items:center;justify-content:center;
    padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));
    background:#2c3a6b;font-family:"Bodoni Moda",Georgia,serif;color:#141016;-webkit-user-select:none;user-select:none;}
  #acwcover.on{display:flex;}
  html.acw-live #acwcover{background:rgba(26,22,40,.22);}
  #acwcover .card{background:#f3e3c0;border:3px solid #141016;border-radius:16px;box-shadow:6px 6px 0 #141016;padding:22px 26px 20px;
    width:min(540px,100%);text-align:center;transform:rotate(-1deg);}
  #acwcover .t{display:block;font:400 clamp(30px,7.4vw,54px)/1.05 Monoton,"Bodoni Moda",serif;color:#a3301f;letter-spacing:.02em;}
  #acwcover .s{display:block;font:italic 700 clamp(16px,3.6vw,23px)/1.2 "Bodoni Moda",serif;color:#2c3a6b;margin-top:6px;}
  #acwcover p{font:400 16px/1.45 "Bodoni Moda",Georgia,serif;margin:14px auto 0;max-width:30em;}
  #acwcover .wait{font-style:italic;opacity:.75;}
  #acwcover.ready .wait{display:none;}
  #acwcover .bar{position:relative;height:16px;max-width:21em;margin:12px auto 0;border:2.5px solid #141016;border-radius:999px;background:#fbf4e4;box-shadow:3px 3px 0 #141016;overflow:hidden;}
  #acwcover .bar i{position:absolute;inset:0;background:#a3301f;transform-origin:0 50%;transform:scaleX(.03);transition:transform .35s ease-out;}
  #acwcover .bar u{position:absolute;top:0;bottom:0;left:0;width:34%;background:linear-gradient(90deg,transparent,rgba(251,244,228,.5),transparent);animation:acwbar 1.5s linear infinite;}
  @keyframes acwbar{from{transform:translateX(-100%);}to{transform:translateX(300%);}}
  #acwcover.ready .bar{display:none;}
  #acwcover .go{display:none;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:18px;}
  #acwcover.ready .go{display:flex;}
  #acwcover button{font:700 17px/1 "Bodoni Moda",Georgia,serif;color:#141016;background:#fbf4e4;border:2.5px solid #141016;border-radius:999px;
    padding:12px 22px;min-height:48px;box-shadow:3px 3px 0 #141016;cursor:pointer;}
  #acwcover button.crow{background:#2c3a6b;color:#f3e3c0;}
  #acwcover button:focus-visible{outline:3px solid #a3301f;outline-offset:3px;}
  #acwcover button:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #141016;}
  #acwcover small{display:block;margin-top:14px;font:italic 400 14px/1.4 "Bodoni Moda",Georgia,serif;color:#2c3a6b;letter-spacing:0;text-transform:none;}
  #acwcover .yrs{display:none;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:14px;font:italic 400 15px/1 "Bodoni Moda",Georgia,serif;color:#2c3a6b;}
  #acwcover.ready.been .yrs{display:flex;} #acwcover .yrs button{font-size:15px;padding:8px 14px;min-height:40px;border-width:2px;box-shadow:2px 2px 0 #141016;}
  #acwcover .yrs button[aria-pressed=true]{background:#e8b93a;} #acwcover.busy{cursor:progress;} #acwcover.busy .go,#acwcover.busy .yrs{opacity:.55;}
  #acwcover .ed{margin-top:8px;font-style:normal;font-size:12px;opacity:.6;} #acwcover .newer{display:none;margin:14px auto 0;background:#e8b93a;} #acwcover.newer .newer{display:inline-block;}
  #acwcover .again{display:none;} #acwcover.back .again{display:block;} #acwcover.back .first{display:none;}
  @media (pointer:coarse){ #acwcover .keys{display:none;} }
  @media (max-height:460px){ #acwcover .card{padding:12px 18px 12px;} #acwcover p{margin-top:8px;font-size:14.5px;} #acwcover .go{margin-top:10px;} #acwcover small{margin-top:8px;} }
</style>
'''
s = s.replace(m.group(0), head, 1)
once('<html lang="en">', '<html lang="en" class="acw-solo">', 'html class')

# 5. the cover card, first thing in the body: it is up before the engine has loaded a byte of its script
cover = '''<div id="acwcover" class="on" role="dialog" aria-label="Atlantic City">
  <div class="card">
    <b class="t">Atlantic City</b>
    <i class="s">on the wing, 1987</i>
    <p class="first">Summer, 1987. Tony Gabbiano is a gull. Vinny Corvo is a crow. They live on the boardwalk, they eat what you drop, and they have an opinion about everybody, starting with each other. Fly where you like, land anywhere (softly, if you can), and listen. And there is a lady by the rail with a bag of bread who talks to birds. Hear her out.</p>
    <p class="again">The boardwalk carries on without you.</p>
    <p class="wait">Fetching the town&hellip;</p>
    <div class="bar" role="progressbar" aria-label="Setting out the town" aria-valuemin="0" aria-valuemax="100"><i></i><u></u></div>
    <div class="go"><button type="button" data-b="0">Fly as Tony</button><button type="button" class="crow" data-b="1">Fly as Vinny</button></div>
    <div class="yrs"><span>Set out from</span><button type="button" data-y="1987">1987</button><button type="button" data-y="now">2027</button><button type="button" data-y="1927">1927</button><button type="button" data-y="1929">1929</button><button type="button" data-y="1932">1932</button></div>
    <button type="button" class="newer">A newer version is up. Load it</button>
    <small class="keys">W A S D to fly &middot; Space to flap &middot; E to land &middot; G for the map &middot; Esc for this card</small>
    <small class="ed">Version of @DAY@ &middot; @EDITION@</small>
  </div>
</div>
<script>
/* The bar on the card (the steward, 31 December 2026: "There should be a load bar on the initial start-up image. It takes about
   25 seconds sometimes."). While the game's own file is still arriving nothing of it runs and nothing can be counted, so the bar
   creeps, to a third at most; from then on the game reports each thing it has set out, and the bar shows that. It never goes back. */
(function(){ var c=document.getElementById('acwcover'), b=c&&c.querySelector('.bar i'), w=c&&c.querySelector('.wait'), at=.03, t0=Date.now();
  window.acwLoad=function(f,word){ if(!b) return; if(f>at){ at=Math.min(1,f); b.style.transform='scaleX('+at.toFixed(3)+')'; b.parentNode.setAttribute('aria-valuenow',Math.round(at*100)); } if(word&&w) w.textContent=word; };
  var id=setInterval(function(){ if(window.acwLoadOn){ clearInterval(id); return; } window.acwLoad(.03+.27*(1-Math.exp(-(Date.now()-t0)/6000))); },300); })();
</script>
<script>
/* A tablet may keep a page for days, and its old files with it. So the page asks what the latest edition is (a file of a few bytes,
   never from the browser's own store): on opening, an older page fetches the new one, once; later on it only offers to, on the card. */
(function(){ var c=document.getElementById('acwcover'), last=0;
  function go(e){ location.replace(location.pathname+'?v='+e); }
  function ask(first){ if(!window.fetch || Date.now()-last<120000) return; last=Date.now();
    fetch('ac-edition.json?t='+last,{cache:'no-store'}).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
      if(!d || !/^[0-9a-f]{8}$/.test(d.edition) || d.edition===window.ACW_EDITION) return;
      if(first && !document.documentElement.classList.contains('acw-live') && location.search.indexOf('v='+d.edition)<0) return go(d.edition);
      c.classList.add('newer'); c.querySelector('.newer').onclick=function(){ go(d.edition); }; }).catch(function(){}); }
  if(/^https?:$/.test(location.protocol)){ ask(true); document.addEventListener('visibilitychange',function(){ if(!document.hidden) ask(false); }); } })();
</script>
'''
once('<body>\n', '<body>\n' + cover, 'cover')
# 6. which edition this is: a name made from the page itself and from the list of recorded lines, so that the same sources give the same name
# (its day is that of the newest entry in the notes: typed by hand, it stood at 23 December through three rounds)
_y, _m, _d = re.search(r'^## (\d{4})-(\d\d)-(\d\d)', (here / 'NOTES.md').read_text(encoding='utf-8'), re.M).groups()
DAY = f"{int(_d)} {'January February March April May June July August September October November December'.split()[int(_m) - 1]} {_y}"
cast = hashlib.sha256(b''.join((repo / 'ac-voices' / f).read_bytes() for f in ('cast-v2.json', 'cast-old.json') if (repo / 'ac-voices' / f).exists())).hexdigest()[:8]
s = s.replace('@CAST@', cast).replace('@DAY@', DAY).replace('@FACES@', FACE_CSS)
edition = hashlib.sha256(s.encode()).hexdigest()[:8]
s = s.replace('@EDITION@', edition)
out.write_text(s)
out.with_name('ac-edition.json').write_text(json.dumps({'edition': edition, 'day': DAY}) + '\n')
print('ok', out, len(s.encode()))
