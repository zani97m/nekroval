import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as T from '../piazza/three.mjs'
import {town} from '../piazza/world.mjs'
for(const a of Object.values(town.geometry.attributes))assert(a.array.every(Number.isFinite))
global.fetch=async url=>({ok:true,json:async()=>JSON.parse(await fs.readFile(url,'utf8'))})
const {makeWolf,followerMotion}=await import('../piazza/lupo.mjs')
const wolf=makeWolf(new T.Scene()),move=followerMotion(wolf)
for(let i=0;i<120;i++){
 assert(move({id:'lupo',x:1440+i,y:960,face:1,stage:1},i/60,null))
 wolf.root.updateMatrixWorld(true)
 wolf.root.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
}
assert(!move({id:'demone'},3,null))
assert(!wolf.root.visible)
console.log('OK lupo 120 frames')
