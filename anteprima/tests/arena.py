"""Install playwright, then run from repository root with CHROMIUM set if needed."""
import os, threading, http.server
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=os.getenv('GAME_URL',f'http://127.0.0.1:{server.server_port}/')
errors=[]
with sync_playwright() as pw:
    br=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    p=br.new_page(viewport=dict(width=int(os.getenv('WIDTH','844')),height=int(os.getenv('HEIGHT','390'))),has_touch=True,is_mobile=True)
    p.set_default_timeout(15000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append(r.url[:100]) if r.status>=400 else None)
    def shot(name):
        p.wait_for_timeout(450)
        if os.getenv('SHOTS'): p.screenshot(path=os.environ['SHOTS']+'/'+name+'.png')
    p.goto(url+'duello.html?da=mappa&sfida=novizio_tutorial&mazzo=alba&zona=radura_alba')
    p.wait_for_function('window.__ready===true',timeout=45000)
    p.evaluate("""async()=>{
      const db=Object.values(__DB()),units=db.filter(c=>c.atk>0)
      const board=db.find(c=>c.categoria==='TERRENO')
      await __duel.playTerreno('opp',board)
      window.a=__dbg.placeUnit('me',4,units[0],'A')
      window.b=__dbg.placeUnit('opp',4,units[1],'A')
      __refresh()
    }""")
    shot('table')
    assert p.evaluate("Array.from(document.querySelectorAll('#hand .card')).every(c=>c.getBoundingClientRect().bottom<=innerHeight+1)")
    p.evaluate('()=>{window.attack=__dbg.attack(a,b)}')
    p.wait_for_function('a.fig.scale>1.2')
    if os.getenv('SHOTS'): p.screenshot(path=os.environ['SHOTS']+'/attack.png')
    p.evaluate('async()=>await window.attack')
    assert p.evaluate("!__S().busy && !document.querySelector('#hud').classList.contains('action')")
    p.evaluate("""()=>{
      for(const row of Object.values(__S().field))for(const u of [...row])if(u)__dbg.removeUnit(u,true)
      const units=Object.values(__DB()).filter(c=>c.atk>0)
      window.a=__dbg.placeUnit('opp',4,units[0],'A')
      window.b=__dbg.placeUnit('me',4,units[1],'A')
      window.attack=__dbg.attack(a,b)
    }""")
    p.wait_for_function('a.fig.scale>1.2')
    assert p.evaluate("!a.fig.mat.depthTest && !b.fig.mat.depthTest")
    if os.getenv('SHOTS'): p.screenshot(path=os.environ['SHOTS']+'/reverse.png')
    p.evaluate('async()=>await window.attack')
    assert p.evaluate('!__S().busy && Object.values(__S().field).flat().every(u=>!u||u.fig.mat.depthTest)')
    shot('end')
    p.evaluate('()=>{window.nextTurn=__dbg.endTurn("me")}')
    p.wait_for_function('__S().turn===3 && __S().active==="me" && !__S().busy',timeout=120000)
    assert p.evaluate('document.querySelectorAll("#hand .card").length===__S().hand.length')
    shot('turn3')
    print(errors)
    assert not errors
