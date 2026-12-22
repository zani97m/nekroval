const fs=require('fs'),assert=require('assert/strict');
const script=fs.readFileSync('../assets/battle.js','utf8'),cards=require('../assets/carte_db.json').carte,idx=require('../assets/carte/indice.json');
const code=script.slice(script.indexOf('async function lo(n)'),script.indexOf('const he = (n) => Math.max',script.indexOf('async function lo(n)')));
const run=Function('_','const Ye=x=>x==="me"?"opp":"me",he=u=>u.card.atk,rn=s=>_.hands[s],hr=s=>_.decks[s],noop=()=>{},pt={fx_damage:noop,fx_heal:noop,flash:noop},Bt=noop,Bn=noop,mt=noop,Ge=noop,Ve=noop,Zn=t=>t.dead=true,xh=()=>true,fn=noop;'+code+';return lo');
const unit=card=>({card,fig:{chest:()=>0},pos:'A',atkTemp:0});
(async()=>{
let trials=0;
for(const c of cards){
 assert(idx[c.nome]&&fs.existsSync('../assets/carte/'+idx[c.nome]+'.webp'),c.nome);
 for(const side of ['me','opp'])for(const enabled of [false,true]){
 const foe=side==='me'?'opp':'me',t=unit({atk:1200,tipo:['FUOCO']}),u=unit(c),s={hands:{me:[],opp:[]},decks:{me:[c],opp:[c]},an:{me:6000,opp:6000},field:{[side]:[u],[foe]:enabled?[t]:[]}};
 u.side=side;await run(s)(u);trials++;
 const clause=(c.effetto||'').split('.')[0];
 if(!clause.startsWith('Se Evocato:'))continue;
 const dmg=clause.match(/infliggi (\d+) danni all'Anima/);
 if(dmg)assert.equal(s.an[foe],6000-Number(dmg[1]),c.nome);
 if(clause.includes('pesca 1 carta'))assert.equal(s.hands[side].length,1);
 if(enabled&&clause.includes('Brucia 1 mostro'))assert.equal(t.burn,2);
 if(c.nome==="Cervo dell'Alba")assert.equal(s.an[side],6300);
 }}
 console.log({trials,art:cards.length});
})();
const state={cr:{me:['A','B']},field:{me:[]}};
const {zo,mh}=Function('_','const Ah=()=>{};'+script.slice(script.indexOf('function mh(n,'),script.indexOf('const cu = (n) => n.offer'))+';return {zo,mh}')(state);
const dual={occhi:5,tipo:['A','B']};assert.equal(zo('me',dual).length,0);state.cr.me.push('B');const plan=zo('me',dual)[0];assert.equal(plan.type,'B');assert(mh('me',plan.type,2,0));assert.deepEqual(state.cr.me,['A']);assert(!mh('me','A',2,0));assert.deepEqual(state.cr.me,['A']);
