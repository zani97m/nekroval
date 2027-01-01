import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import * as T from '../piazza/three.mjs'
global.fetch=async url=>({ok:true,json:async()=>JSON.parse(await fs.readFile(url,'utf8'))})
global.innerWidth=844
const {court}=await import('../piazza/chiostro.mjs')
const scene=new T.Scene(),updates=[],camera=new T.PerspectiveCamera()
camera.position.set(0,8.7,9)
court(scene,new T.MeshStandardMaterial(),new T.MeshStandardMaterial(),updates,camera)
for(let i=0;i<120;i++)updates.forEach(fn=>fn(i/60))
scene.updateMatrixWorld(true)
let count=0
scene.traverse(o=>{if(o.isMesh){assert(o.geometry.attributes.position.array.every(Number.isFinite));count++}assert(o.matrixWorld.elements.every(Number.isFinite))})
assert(count>75);console.log(count,'meshes, 120 frames')
