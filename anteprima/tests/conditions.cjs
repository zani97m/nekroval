const assert=require('node:assert/strict'),fs=require('fs')
const src=fs.readFileSync('../assets/battle.js','utf8')
const db=require('../assets/carte_db.json').carte
const card=name=>db.find(c=>c.nome.startsWith(name))
const part=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)))
const state={turn:2,an:{me:6000,opp:6000},field:{me:[],opp:[]},trap:{me:[],opp:[]},hand:[]}
const {resolveSummon,lo,returnArcane,Q_}=Function('_',`
const Ye=n=>n==='me'?'opp':'me',he=n=>n.card.atk,rn=()=>_.hand,noop=()=>{},Ge=noop,mt=noop,Bt=noop,Bn=noop,
fn=noop,pt={flash:noop,fx_heal:noop},ae={remove:noop},Ed=(u,r)=>u.relics.splice(u.relics.indexOf(r),1),
Hi=()=>false,bn=u=>u.card.tipo,xh=()=>_.hit,Ve=noop,gn=(n,i)=>_.trap[n][i]=null,fo=noop
`+part('async function lo(n)','const he = (n) => Math.max')+part('function mn(n,','async function gn(')+part('async function resolveSummon','async function fo(')+part('function returnArcane','async function t2(')+'return {resolveSummon,lo,returnArcane,Q_}')(state)
const unit=name=>({card:card(name),side:'me',pos:'A',fig:{chest:()=>0},relics:[]})
;(async()=>{
 const deer=unit('Cervo dell')
 state.field.me=[deer]
 state.trap.opp=[{turn:1,card:card('Sigillo della Cripta')}]
 await resolveSummon(deer)
 assert.equal(state.an.me,5700);assert(deer.locked)
 state.trap.opp=[{turn:2,card:card('Sigillo della Cripta')}]
 const other=unit('Cervo dell');state.field.me=[other]
 await resolveSummon(other)
 assert.equal(state.an.me,6000);assert(!other.shield)
 const victim=unit('Serakoth');victim.relics=[{card:{categoria:'RELIQUIA'}}];state.field.opp=[victim]
 await lo(unit('Caelith'));assert(!victim.frozen);assert.equal(victim.relics.length,0)
 victim.pos='A';await lo(unit('Serakoth'));assert(victim.frozen)
 const book=unit('Divoratore di Pergamene')
 await lo(book);assert(!book.atkMod)
 state.hit=true;await lo(book);assert.equal(book.atkMod,300)
 state.trap.me=[{card:card('Valanga')}]
 assert(!returnArcane('me'));assert(state.trap.me[0])
 state.trap.me.push({card:card('Bagliore')})
 assert(returnArcane('me'));assert.equal(state.hand[0],card('Bagliore'))
 const trap={card:card('Sentenza dell'),turn:1}
 state.trap.opp=[trap]
 const attacker={...book,card:{occhi:4,tipo:[]}}
 assert.equal(await Q_(attacker,null),false);assert(state.trap.opp[0])
 attacker.card.occhi=5;assert(await Q_(attacker,null));assert.equal(state.an.me,5500)
 console.log('Conditional triggers OK')
})()
