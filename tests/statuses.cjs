const fs=require('fs'),assert=require('assert/strict');
const script=fs.readFileSync('../assets/battle.js','utf8'),cards=require('../assets/carte_db.json').carte,idx=require('../assets/carte/indice.json');
const code=script.slice(script.indexOf('async function lo(n)'),script.indexOf('const he = (n) => Math.max',script.indexOf('async function lo(n)')));
const run=Function('_','const Ye=x=>x==="me"?"opp":"me",he=u=>u.card.atk,rn=s=>_.hands[s],hr=s=>_.decks[s],noop=()=>{},pt={fx_damage:noop,fx_heal:noop,flash:noop},Bt=noop,Bn=noop,mt=noop,Ge=noop,Ve=noop,Zn=t=>t.dead=true,xh=()=>true,fn=noop;'+code+';return lo');
const unit=card=>({card,fig:{chest:()=>0},pos:'A',atkTemp:0});
;(async()=>{
for(const side of ['me','opp']){
 const other=side==='me'?'opp':'me'
 for(const name of ["Cervo dell'Alba","Lupo delle Forche","Strega dei Rovi","Manticora Abissale"]){
 const u=unit(cards.find(c=>c.nome===name)),enemy=unit({atk:1550,tipo:['TERRA']})
 u.side=side;u.pos="D"
 const state={an:{me:6000,opp:6000},field:{[side]:[u],[other]:[enemy]}}
 await run(state)(u)
 if(name.startsWith("Cervo"))assert(u.shield&&u.dawnShield)
 else assert.equal(enemy.poison,3)
 if(name.startsWith('Lupo'))assert.equal(enemy.wolfVenom,3)
 if(name.startsWith('Strega'))assert(u.shield)
 }
}
console.log("8 effetti simmetrici verificati")
})()
