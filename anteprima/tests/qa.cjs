const fs=require('fs'),assert=require('assert'),s=fs.readFileSync('../assets/battle.js','utf8'),get=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const file=path=>fs.readFileSync('../'+path,'utf8');
const use=new Function('nn','fetch','Il','Bd','zd','setTimeout',get('function basic','import {')+get('const m_ = new W1()', 'const Il =').replace('new W1()','{}')+get('let opening=null;', 'function __(n)')+';const Mn=true,yi="",Yn=0;return async()=>{await x_();return [opening,basic]}');
(async()=>{let min=500,max=0;
for(let key of ['alba','brace','selva'])for(let i=0;i<40;i++){
let seen=[];let [decks,basic]=await use(new URLSearchParams('tutorial=1&mazzo='+key),async path=>({json:()=>JSON.parse(file(path))}),async path=>{seen.push(path);return {}},require('./mazzi.json'),[],()=>{})();
assert(decks[0].deck.slice(0,5).some(basic));min=Math.min(min,seen.length);max=Math.max(max,seen.length)
}console.log({min,max})})()
