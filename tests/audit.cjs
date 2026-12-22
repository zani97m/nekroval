const fs=require('fs'),assert=require('assert/strict'),es=require('esbuild');
const read=f=>fs.readFileSync(f,'utf8');
let s=read('../assets/rad.js'),part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const code=part('const story','function Ti(').split('import {')[0]+s.match(/import .*? from .*?;/)[0]+part('const Oi =','function A(')+part('const Ca =','function ai(')+part('const so =','function ni(')+'export {Ia,$e,unlocks,Ce,Ja,Xi,lo,ia,thresholds,story,He,Ya,Ta,ca,Ra,Ma};';
let js=es.buildSync({stdin:{contents:code,resolveDir:require('path').resolve('../assets')},bundle:true,format:'cjs',platform:'node',write:false}).outputFiles[0].text
const dummy=new Proxy(function(){return dummy},{get:(t,p)=>dummy,construct:()=>dummy});
const {Ia,$e,unlocks,Ce,Ja,Xi,lo,ia,thresholds,story,He,Ya,Ta,ca,Ra,Ma}=Function('document','window','navigator','let module={};'+js+';return module.exports')(dummy,dummy,dummy);
console.log(Ce.length,Object.keys(Ra).length,Ma.map(c=>[c.id,c.stadi[2].img?.length]));
let save=Ja(); assert.equal(save.zone,'radura_alba');assert.equal(Ce.filter(z=>Ta(save,z.id)).length,1)
let count=0,fails=0;
for(const z of [...Ce,...thresholds.map(d=>lo('radura_alba',d.tipo))]){
 const w=z.worldW,queue=[z.spawn.y*w+z.spawn.x],seen=new Uint8Array(w*z.worldH);
 if(!ia(z,z.spawn.x,z.spawn.y))console.log('spawn',z.id);
 for(let j=0;j<queue.length;j++)for(const p of [queue[j]+4,queue[j]-4,queue[j]+4*w,queue[j]-4*w]){
  if(seen[p])continue;seen[p]=1;if(ia(z,p%w,Math.floor(p/w)))queue.push(p)
 }
 const pts=z.exit?[z.exit,z.chest,...z.npcs,...z.loreProps]:[...z.exits,...z.npcs,...z.lapidi,...z.scrigni,...z.inspectables||[],...z.id==='radura_alba'?thresholds:[]];
 for(const p of pts){count++;if(!queue.some(q=>Math.hypot(q%w-p.x,Math.floor(q/w)-p.y)<(p.tipo?59:70))){console.log('blocked',z.id,p.id||p.tipo);fails++}}
 if(!z.exit){assert(Ta(save,z.id));const req=z.exits.find(e=>e.need)?.need||'arcimago_eclissi';assert(story[req]);save.sconfitti[req]=true}
}
for(const c of Ma){
 save.compagni.attivo=c.id;save.compagni.sbloccati=[c.id];save.compagni.stati[c.id].xp=250;save.started=true;save.zone='valbruma';save.coordSpace='native1280';const saved=Xi(JSON.parse(JSON.stringify(save)));assert.equal(saved.zone,'valbruma');assert.equal(He(saved,c.id).stage,3);assert.equal(saved.compagni.attivo,c.id);assert.equal(Object.keys(saved.sconfitti).length,10)
}
console.log({count,fails});assert.equal(fails,0)
const state=Ja(),result={sfida:'novizio_tutorial',esito:'sconfitta',t:Date.now()+1};
const sim=Function('p','Ra','Ce','Ta','Ia','He','$e','unlocks','story','localStorage','const k=Ce[0],_a="test",Me=()=>{},ee=Me,re=Me,ce=Me,clearReceipt=Me;'+part('async function po()', 'function uo(')+';return po')(state,Ra,Ce,Ta,Ia,He,$e,unlocks,story,{getItem:()=>JSON.stringify(result)});
(async()=>{
 await sim();assert(!state.tutorialDone);assert.equal(state.vittorie,0);
 result.t++;result.esito='vittoria';await sim();assert(state.tutorialDone);const coins=state.oboli;assert.equal(state.vittorie,1);
 await sim();assert.equal(state.oboli,coins);assert.equal(state.vittorie,1);
 result.t++;await sim();assert.equal(state.oboli,coins+Math.round(Ra[result.sfida].oboli/2));const updated=state.oboli;state.updatedAt=result.t+1;result.t--;await sim();assert.equal(state.oboli,updated);console.log('Duel rewards OK (including stale and duplicate receipts)');
})();
