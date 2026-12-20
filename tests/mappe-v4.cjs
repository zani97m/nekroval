const fs=require('fs'),vm=require('vm'),s=fs.readFileSync(require('path').join(__dirname,'../assets/mappa-percorsi-v4.js'),'utf8');
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
for(const step of [4,5,7]) {
let code=part('const Oi={worldW','const xa="nekrovahl_save')+'const '+part('Ce=[{id:"radura_alba"','function Ta(e,a)')+part('const Ca={locanda','function ai(e,a)')+part('function landing(','function ni(')+part('function ua(){','async function Je()')+
`let b={},k,M,p={scrigni:{},oboli:120,mapVer:3},count=0;
for(const z of [...Ce,...Object.keys(Ca).map(a=>lo("valbruma",a))]){
 k=z;M=z.exit?z:null;
 const found=new Set, targets=[...z.npcs,...(M?[...z.loreProps,z.chest,z.exit]:[...z.lapidi,...z.scrigni,...z.inspectables,...z.exits])];
 const q=[z.spawn], seen=new Set;
 if(!ia(z,z.spawn.x,z.spawn.y))throw Error(z.id);
 for(let j=0;j<q.length;j++){
  b=q[j];const target=ua();if(target)found.add(target.obj);
  for(const [x,y] of [[b.x+${step},b.y],[b.x-${step},b.y],[b.x,b.y+${step}],[b.x,b.y-${step}]]){
    const ix=y*2000+x;if(seen.has(ix))continue;seen.add(ix);if(ia(z,x,y))q.push({x,y});
  }
 }
 for(const t of targets)if(!found.has(t))throw Error('Unreachable '+z.id+' '+t.id);
 for(const t of z.exits||[])if(!ia(fe[t.to],t.tx,t.ty))throw Error('Bad arrival '+t.id);
 console.log(z.id,q.length,found.size,targets.length);count+=found.size;
}
let actor={x:100,y:100};landing(Ce[0],actor,p);if(p.mapVer!==4||p.oboli!==120||actor.x!==890)throw Error('migration');
actor={x:1590,y:460};landing(Ce[7],actor,p);if(!ia(Ce[7],actor.x,actor.y)||actor.x<1500)throw Error('recovery');
console.log('Total',count);`;
try{vm.runInNewContext(code,{console})}catch(e){console.error(e.message,e.stack.split('\n').filter(l=>l.length<170).slice(0,5));process.exit(1)}

}
