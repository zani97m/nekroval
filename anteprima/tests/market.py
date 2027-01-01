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
    p.add_init_script("""window.doors=0
    const original=HTMLMediaElement.prototype.play
    HTMLMediaElement.prototype.play=function(){
      if(this.src.endsWith('/porta.mp3'))this.addEventListener('playing',()=>window.doors++,{once:true})
      return original.call(this)
    }""")
    p.emulate_media(reduced_motion='reduce')
    p.goto(url)
    p.locator('#btn-start').wait_for()
    p.emulate_media(reduced_motion='no-preference')
    tap=lambda selector:p.locator(selector).tap()
    def shot(name):
        p.wait_for_timeout(450)
        if os.getenv('SHOTS'): p.screenshot(path=os.environ['SHOTS']+'/'+name+'.png')
    tap('#btn-start')
    p.locator('input[placeholder="Nome"]').fill("QA Matteo")
    p.get_by_role('button',name='verde spettrale').tap()
    p.get_by_role('button',name='CONFERMA').tap()
    p.locator('#veglia .skip').tap()
    tap('[data-spirit=demone]')
    assert p.locator('#veglia [data-spirit]').count()==4
    shot('patto')
    tap('.oath-confirm')
    tap('[data-dk=alba]')
    p.wait_for_function('!!window.__M')
    shot('radura')
    tap('#minimap')
    shot('atlas')
    tap('#atlas nav button:nth-child(7)')
    shot('route')
    tap('#minimap')
    tap('#atlas .zoom')
    shot('wide')
    p.evaluate('Object.assign(__M.P,{x:1545,y:735})')
    p.keyboard.down('ArrowDown')
    p.wait_for_function('__M.P.y>1260')
    p.keyboard.up('ArrowDown')
    shot('crossing')
    for x,y,name in [(1251,1287,'south'),(2184,1596,'dock'),(615,1635,'garden'),(2460,1290,'east')]:
        assert p.evaluate('([x,y])=>__M.canStand(x,y)',[x,y])
        p.evaluate('([x,y])=>Object.assign(__M.P,{x,y})',[x,y])
        p.wait_for_timeout(1450)
        shot(name)
    tap('#btn-salva')
    tap('#btn-mercato')
    tap('#mn-buy-btn')
    saved='JSON.parse(localStorage.nekrovahl_save_v1)'
    p.wait_for_function(saved+'.pendingPack?.names.length===5')
    before=p.evaluate(saved)
    p.reload()
    tap('#btn-cont')
    tap('#mn-reveal-all')
    p.locator('#mn-claim:enabled').wait_for()
    tap('#mn-claim')
    p.wait_for_function('!'+saved+'.pendingPack')
    after=p.evaluate(saved)
    for name in before['pendingPack']['names']:
        count=before['collezione'].get(name,0)
        assert after['collezione'][name]==count+(count<3)
    assert before['oboli']<150
    print('Pack resume and claim OK',errors)
    assert not errors
