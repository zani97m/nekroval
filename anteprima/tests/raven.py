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
    for i in range(8):
        if i in (0,5):shot("story"+str(i))
        if i>=5:p.wait_for_function('document.querySelector("#veglia img").naturalWidth>0')
        tap("#veglia .next")
    assert p.locator("#veglia .next").is_disabled()
    for key in ("drago","lupo","demone"):
        tap("[data-spirit="+key+"]")
        assert p.locator("[data-spirit="+key+"]").get_attribute("aria-pressed")=="true"
    tap('[data-spirit=corvo]')
    assert p.locator('#veglia [data-spirit]').count()==4
    shot('patto')
    tap('.oath-confirm')
    tap('[data-dk=alba]')
    p.wait_for_function('!!window.__M')
    assert p.evaluate('__M.save().compagni.attivo')=='corvo'
    p.wait_for_function('__M.COMP.idle>1.5 && __M.COMP.altitude===0')
    shot('perched')
    p.keyboard.down('ArrowLeft')
    p.wait_for_function('__M.COMP.moving && __M.COMP.altitude>=25')
    if os.getenv('SHOTS'):p.screenshot(path=os.environ['SHOTS']+'/flight.png')
    p.keyboard.up('ArrowLeft')
    p.wait_for_function('__M.COMP.idle>1.5 && __M.COMP.altitude===0')
    tap('#btn-salva')
    # Load a pre-update slot with the previous companion already at stage 3.
    p.evaluate("""()=>{
      const save=JSON.parse(localStorage.nekrovahl_save_v1)
      save.compagni={attivo:'nonmorto',sbloccati:['nonmorto','lupo'],stati:{nonmorto:{xp:275,stage:3},lupo:{xp:106,stage:2}}}
      localStorage.nekrovahl_save_v1=JSON.stringify(save)
    }""")
    p.reload()
    tap('#btn-cont')
    p.wait_for_function('window.__M?.save().compagni.attivo==="corvo"')
    tap('#btn-salva')
    c=p.evaluate('JSON.parse(localStorage.nekrovahl_save_v1).compagni')
    assert c['attivo']=='corvo' and c['stati']['corvo']['xp']==275 and c['stati']['lupo']['xp']==106
    shot('crown')
    tap('#btn-zaino')
    p.locator('.z-tab').nth(2).tap()
    tap('#replay-prologue')
    tap('#veglia .skip')
    p.locator('.z-tab').last.tap()
    p.locator('.z-comp-card.active').filter(has_text='Corvo dell’Eclissi').wait_for()
    p.wait_for_function('[...document.querySelectorAll(".z-comp-img")].every(i=>i.naturalWidth)')
    shot('bag')
    p.locator('.z-comp-card').filter(has_text='Lupo').locator('button').tap()
    p.wait_for_function('__M.save().compagni.attivo==="lupo"')
    assert not errors,errors
    print('Pact, takeoff, landing, legacy save, final stage and switch OK')
    br.close()
