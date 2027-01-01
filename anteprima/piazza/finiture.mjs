import * as T from './three.mjs'
// Material semantics independent of renderer. Original colour codes are retained
// as tags, so the layout generator and its random sequence remain unchanged.
export const kinds=['stone','roof','bark','pave',null,null,null,'cloth','earth',null]
const wallColors=new Set([0x49516b,0x535975,0x3e4961,0x586079,0x424761,0x814749,0x594652,0x444761,0x45495f,0x584145,0x674f56,0x70728b,0x777e93,0x87919b,0x727893,0x364663])
const roofColors=new Set([0x184258,0x1d5265,0x205065,0x80213b,0xa03141,0x302438,0x493448,0x37534c,0x295a72,0x854431,0x814749])
const earthColors=new Set([0x182737,0x243d49,0x293f4c,0x354858])
const clothColors=new Set([0xa12743,0x263e9c,0xb8427b,0xc68a62,0x80624c,0x6d354e])
const foliageColors=new Set([0x26392c,0x344a35,0x43583e,0x421f49,0x802459,0xb32c69,0xe75586,0xa52b49,0x205d45,0x30716a,0x2d6762,0x184b4e])
export function finishFor(c,obj,x,y,z,n){
 if(c===0xffcf73||c===0x65ffed||c===0xff4816)return 5
 if(c===0x192039||c===0xd49d54||c===0xf9aa5d)return 4
 if(c===0x452a35||c===0x714338)return 2
 if(clothColors.has(c))return 7
 if(foliageColors.has(c))return 9
 if(n.y>.55&&y<.18)return earthColors.has(c)?8:3
 if(c===0x814749&&obj.scale.y>1.3)return 0
 if(roofColors.has(c))return 1
 if(wallColors.has(c))return 0
 if(earthColors.has(c))return 8
 return 6
}
const original=new T.Color(),neutral=new T.Color(),grey=new T.Color(),cache=new Map()
function calculate(c,k,base,pbr){
 original.setHex(c)
 const palette=[0x88847b,0x4d4a47,0x665b4b,0x8c867b,0x55504a,0xffffff,0x77736b,0x745a55,0x625e4f,0x33452f]
 if(k===5){
  base.setHex(c===0x65ffed?0x87cdc7:c===0xff4816?0xd98b4c:0xf0c07b)
  pbr.copy(base);return
 }
 let v=.85+.25*(original.r*.2126+original.g*.7152+original.b*.0722)
 // True colour is taken from the texture; the vertex tint carries a small
 // regional variation, rather than multiplying a bright blue cartoon colour.
 base.setHex(palette[k]);base.multiplyScalar(v)
 pbr.setRGB(v,v,v)
 if(k===4){base.setHex(c===0xd49d54?0x9a7951:0x48433d);pbr.copy(base)}
 else if(k===6){
  neutral.setHex(c);let lum=neutral.r*.2126+neutral.g*.7152+neutral.b*.0722
  neutral.lerp(grey.setRGB(lum,lum,lum),.58);base.copy(neutral).multiplyScalar(.87);pbr.copy(base)
 }
 else if(k===7){neutral.setHex(c);base.lerp(neutral,.34);pbr.setHex(c===0x263e9c?0x777c91:0xa98278)}
 else if(k===9){base.setHex(c===0xa52b49||c===0x802459||c===0xe75586||c===0xb32c69||c===0x421f49?0x685044:0x3c5138);base.lerp(original,.25).multiplyScalar(v);pbr.copy(base)}
 else if(k===8){pbr.setRGB(.68,.75,.66)}
}
export function colours(c,k,base,pbr){
 const id=c*16+k
 let row=cache.get(id)
 if(!row){calculate(c,k,base,pbr);row=[base.clone(),pbr.clone()];cache.set(id,row)}
 else{base.copy(row[0]);pbr.copy(row[1])}
}
export function planarUV(k,p,n,out){
 const ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z)
 const flat=ay>=ax&&ay>=az,s=[.48,.46,.54,.42,1,1,1,.75,.34,1][k]
 out[0]=(flat||az>=ax?p.x:p.z)*s;out[1]=(flat?p.z:p.y)*s
 return out
}
export const roughness=[.79,.72,.92,.44,.49,.5,.87,.94,.89,.98]
