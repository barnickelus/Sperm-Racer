// Run with node tools/atlantic-city/check-names.mjs. No packages or browser needed.
// All the parts are one function, and in a function a second "function x" quietly replaces the first: the birds' talk was once
// called birdsTick, as their flight was, and Tony and Vinny were gone from the picture with no error anywhere. In a strict block
// the same thing is a mistake in the grammar, so the world's own code is read here as one.
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const page=readFileSync(new URL('../../atlantic-city.html',import.meta.url),'utf8'), a='const ACW=(function(){', i=page.indexOf(a), j=page.indexOf('/* ACW:END */',i), e=page.lastIndexOf('})();',j);
if(i<0 || j<0 || e<i) throw new Error('Rebuild: the world was not found in the page');
const body=page.slice(i+a.length,e);
try{ new vm.Script("const ACW=(function(){ 'use strict'; {"+body+'}})();',{filename:'world.js'}); }
catch(x){ console.error('Broken rule: No two parts of the world give one name to two things.\n  '+x.message+' ('+String(x.stack).split('\n').slice(0,2).join(' ').slice(0,200)+')'); process.exit(1); }
console.log('no name is used twice among the '+(body.match(/\n  (?:async )?function /g)||[]).length+' functions of the world');
