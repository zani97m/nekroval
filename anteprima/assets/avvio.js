const query = new URLSearchParams(location.search)
if (query.get('da') === 'mappa' && query.get('sfida')) {
  const arena = document.getElementById('arena')
  document.body.replaceChildren(arena.content)
  document.querySelectorAll('link[rel=stylesheet],style').forEach(el => el.remove())
  const css = document.createElement('link')
  css.rel = 'stylesheet'
  css.href = './assets/main-DKNS0hG9.css'

window.startupIssue=function(reason){
 const box=document.getElementById('loading');
 if(!box||box.dataset.failed)return;
 box.dataset.failed='1';
 box.style.cssText='position:fixed;inset:0;display:grid;place-content:center;text-align:center;padding:24px;gap:18px;background:#100b15;color:#ffdfb3;z-index:99999;pointer-events:auto';
 box.innerHTML='<strong></strong><a style="color:white;padding:12px" href="">Riprova in 3D</a><a style="color:white;padding:12px" href="./?ritorno=1">Torna alla mappa</a>';
 box.firstChild.textContent=reason;
};
const failed=()=>window.startupIssue('Avvio del duello interrotto. Verifica la connessione e riprova.');
addEventListener('unhandledrejection',failed);
addEventListener('error',failed);
setTimeout(failed,20000);

  css.onerror = failed
  css.onload = () => import('./battle.js?v=7.2').catch(err => {
    console.error(err)
    failed()
  })
  document.head.append(css)
} else {
  import('./rad.js?v=7.3')
}

let checking=false
async function updates(){
 if(checking || document.hidden || document.getElementById('update-game')) return
 checking=true
 try{
  const result=await fetch('./versione.txt',{cache:'no-store'})
  if(!result.ok || !(Number(await result.text())>7.3))return
  const btn=document.createElement('button')
  btn.id='update-game';btn.textContent='Aggiorna Nekrovahl'
  btn.style.cssText='position:fixed;left:50%;top:12%;transform:translateX(-50%);z-index:99999;background:#211427;color:#ffdf91;padding:12px;border:1px solid #bc9951'
  btn.onclick=()=>{if(confirm("Hai salvato la partita? L’aggiornamento riaprirà il menu."))location.replace('./?v='+Date.now())}
  document.body.append(btn)
 }catch{}finally{checking=false}
}
addEventListener('pageshow',updates)
document.addEventListener('visibilitychange',updates)
