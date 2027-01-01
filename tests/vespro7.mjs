import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as T from '../piazza/three.mjs'
import {town,scene,lights,walls} from '../piazza/world.mjs'
global.fetch=async url=>({ok:true,json:async()=>JSON.parse(await fs.readFile(url,'utf8'))})
global.innerWidth=1024;global.devicePixelRatio=1;global.document={createElement:()=>({style:{}}),body:{append(){}}}
const {install}=await import('../piazza/vespro7.mjs')
const r={setPixelRatio(){},shadowMap:{},info:{render:{triangles:0}}}
let s=install(scene,town,r,new T.DirectionalLight(),lights)
let hero=scene.getObjectByName('Custode')
assert(hero)
for(let i=0;i<180;i++)assert(s.tick({x:1440+Math.sin(i/30)*90,y:1100},i/60,null,null,false))
hero.updateMatrixWorld(true)
hero.traverse(o=>{assert(o.matrixWorld.elements.every(Number.isFinite));if(o.geometry)assert(o.geometry.attributes.position.array.every(Number.isFinite))})
assert.equal(town.geometry.index.count,town.geometry.attributes.position.count)
assert(walls.length>0)
console.log('OK',town.geometry.groups.length,walls.length)
