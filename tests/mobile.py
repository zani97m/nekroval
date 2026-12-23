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
    if p.locator('#btn-audio').get_attribute('aria-pressed')=='true':
        tap('#btn-audio')
    assert p.evaluate('__M.music.isMuted()')
    p.evaluate('Object.assign(__M.P,{x:1020,y:705,dir:"right"})')
    p.keyboard.down('ArrowRight')
    p.wait_for_function('__M.P.x>1060')
    p.keyboard.up('ArrowRight')
    for x,y,room in [(1434,663,'accademia'),(564,663,'santuario'),(2256,663,'locanda'),(729,1245,'forgia'),(1908,1245,'archivio'),(2478,1245,'serra')]:
        p.evaluate('([x,y])=>Object.assign(__M.P,{x,y})',[x,y])
        p.evaluate('()=>__M.interact()')
        assert p.evaluate('__M.interior()?.tipo')==room,room
        shot(room)
        if room=='accademia':
            assert p.evaluate('doors')==0
            tap('#btn-audio')
            assert not p.evaluate('__M.music.isMuted()')
        if room=='santuario':
            p.wait_for_function('doors>=1')
        if room in ('archivio','serra'):
            for attempt in range(2):
                p.evaluate('Object.assign(__M.P,{x:640,y:329})')
                p.evaluate('()=>{__M.interact()}')
                p.locator('#dlg:not(.hidden)').wait_for()
                p.keyboard.press('Enter')
                p.locator('#dlg').wait_for(state='hidden')
            assert p.evaluate('__M.save().oboli')==(175 if room=='serra' else 150)
        p.evaluate('Object.assign(__M.P,{x:640,y:641})')
        p.evaluate('()=>__M.interact()')
        assert p.evaluate('[__M.P.x,__M.P.y]')==[x,y]
    assert p.evaluate('__M.save().flags.fioreLuna')
    p.evaluate('Object.assign(__M.P,{x:564,y:706})')
    shot('roof')
    tap('#btn-salva')
    p.reload()
    tap('#btn-cont')
    p.wait_for_function('!!window.__M')
    assert p.evaluate('__M.save().pers.occhi')=='verde spettrale'
    assert p.evaluate('__M.save().compagni.attivo')=='demone'
    p.evaluate('Object.assign(__M.P,{x:1466,y:725})')
    p.evaluate('()=>{__M.interact()}')
    tap('.pk-btn-go')
    p.wait_for_function('typeof window.__S==="function"&&!!__S()',timeout=40000)
    assert p.evaluate('__S().hand.length')==5
    shot('duel')
    print('Touch, 4 spirits, movement, 6 rooms, reload, WebGL duel OK',errors)
    # Simulate the receipt only, after the actual duel has started.
    p.evaluate("""localStorage.nekrovahl_esito=JSON.stringify({
        sfida:'novizio_tutorial',esito:'vittoria',t:Date.now()})""")
    p.goto(url.split('?')[0]+'index.html?ritorno=1')
    p.wait_for_function('JSON.parse(localStorage.nekrovahl_save_v1).tutorialDone')
    assert p.evaluate('JSON.parse(localStorage.nekrovahl_save_v1).oboli')==230
    assert p.evaluate('!localStorage.nekrovahl_esito')
    p.reload()
    tap('#btn-cont')
    p.wait_for_function('!!window.__M')
    assert p.evaluate('__M.save().vittorie===1 && __M.save().oboli===230')
    print("Return and reload OK")
    assert not errors,errors
    br.close()
