const assert=require("node:assert/strict"),fs=require("fs")
const script=fs.readFileSync("../assets/battle.js","utf8")
const db=require("../assets/carte_db.json").carte,mazzi=require("./mazzi.json").mazzi
const cards=Object.fromEntries(db.map(c=>[c.nome,c]))
const slice=(from,to)=>script.slice(script.indexOf(from),script.indexOf(to,script.indexOf(from)))
const {hd,basic,dealLesson}=Function('_e',slice("function basic","import {")+slice("function Uc(n)","function g_()")+"return {hd,basic,dealLesson}")(cards)
for(const name of ["alba","brace","selva"]){
 const pile=Object.entries(mazzi[name].mazzo).flatMap(([key,n])=>Array(n).fill(cards[key]))
 assert.equal(pile.length,40)
 const ids=deck=>deck.map(c=>c.id).sort().join(',')
 const original=ids(pile)
 let fail=0
 for(let k=0;k<10000;k++){
  const deck=hd([...pile])
  if(!deck.slice(0,5).some(basic))fail++
  const hand=dealLesson(deck)
  assert.equal(hand.length,5)
  assert(hand.some(basic))
  assert.equal(ids([...hand,...deck]),original)
 }
 console.log(name,fail,"=> 0 / 10000")
}
const custom=db.filter(c=>!basic(c)).slice(0,20)
assert.deepEqual(dealLesson([...custom]),custom.slice(0,5))
