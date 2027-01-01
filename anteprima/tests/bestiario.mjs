import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as T from '../piazza/three.mjs'
global.fetch=async url=>({ok:true,json:async()=>JSON.parse(await fs.readFile(url,'utf8'))})
const {summon,names}=await import('../piazza/bestiario.mjs')
const scene=new T.Scene()
for(const name of names)for(const side of ['me','opp']){
 const a=summon(scene,name,side)
 let tris=0
 a.root.traverse(m=>{if(m.isMesh){tris+=m.geometry.index.count/3;assert(m.geometry.attributes.normal.array.every(Number.isFinite))}})
 for(let i=0;i<120;i++){
  a.tick(i/60,1,1,i<60?0:1,Math.sin(i*.1),0)
  scene.updateMatrixWorld()
  scene.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 }
 const b=new T.Box3().setFromObject(a.root)
 console.log(name,side,tris,b.min.y.toFixed(2),b.max.y.toFixed(2))
 a.tick(3,1,0,0,0,0);assert(!a.root.visible)
 a.dispose();assert.equal(scene.children.length,0)
}
assert.equal(summon(scene,'altro','me'),null)
