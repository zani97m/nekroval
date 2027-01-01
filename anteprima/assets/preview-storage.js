// Independent storage namespace for the public development preview.
(()=>{
 const p=Storage.prototype, prefix='nekrovahl-preview7:';
 const get=p.getItem, set=p.setItem, remove=p.removeItem, key=p.key;
 const length=Object.getOwnPropertyDescriptor(p,'length').get;
 function ns(k){return prefix+String(k)}
 p.getItem=function(k){return get.call(this,ns(k))};
 p.setItem=function(k,v){return set.call(this,ns(k),v)};
 p.removeItem=function(k){return remove.call(this,ns(k))};
 p.clear=function(){for(let i=length.call(this)-1;i>=0;i--){const k=key.call(this,i);if(k?.startsWith(prefix))remove.call(this,k)}};
 p.key=function(i){const keys=[];for(let n=0;n<length.call(this);n++){const k=key.call(this,n);if(k?.startsWith(prefix))keys.push(k.slice(prefix.length))}return keys[i]??null};
 Object.defineProperty(p,'length',{configurable:true,get(){let count=0;for(let i=0;i<length.call(this);i++){if(key.call(this,i)?.startsWith(prefix))count++}return count}});
})();
