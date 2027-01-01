import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {walls,town} from '../piazza/world.mjs'
import {conifer} from '../piazza/conifere.mjs'
// Regression hash of the collision rectangles from Vespro 7 before the visual replacement.
assert.equal(createHash('sha256').update(JSON.stringify(walls)).digest('hex'),'11fa619fd94935a01fdc02199e9f54d87a8427b8fcc8e864e33a762b69955f4d')
for(let i=0;i<5;i++)for(const p of conifer(i)){
 const a=p.geometry.attributes
 assert(a.position.count>0 && a.position.count%3===0)
 assert(a.position.array.every(Number.isFinite))
 assert(a.normal.array.every(Number.isFinite))
}
assert(town.geometry.attributes.position.count/3<350000)
console.log('OK: 5 varianti, '+walls.length+' ostacoli invariati, '+town.geometry.attributes.position.count/3+' triangoli in Radura')
