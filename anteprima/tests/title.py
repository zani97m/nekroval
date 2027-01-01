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
        if os.getenv('SHOTS'):p.screenshot(path=os.environ['SHOTS']+'/'+name+'.png')
    p.goto(url)
    p.wait_for_function('document.querySelector(".rolling video")?.currentTime>1')
    shot('eclipse')
    p.wait_for_function('document.querySelector(".rolling video")?.currentTime>6')
    shot('last')
    p.locator('.film').wait_for(state='detached')
    shot('home')
    p.locator('.replay').tap()
    p.locator('.film button').tap()
    p.locator('#btn-start').tap()
    p.locator('input[placeholder="Nome"]').fill('Matteo')
    p.get_by_role('button',name='CONFERMA').tap()
    for sel in ['#veglia .skip','[data-spirit=corvo]','.oath-confirm','[data-dk=alba]']:
        p.locator(sel).tap()
    p.wait_for_function('!!window.__M')
    p.reload()
    p.locator('#btn-cont').wait_for()
    assert not p.locator('.film').count()
    p.set_viewport_size(dict(width=667,height=375))
    shot('saved')
    p.locator('#btn-new').tap()
    shot('confirm')
    p.locator('#btn-no-new').tap()
    p.locator('#btn-cont').tap()
    p.wait_for_function('window.__M?.save().nome==="Matteo"')
    assert not errors,errors
    print('Video, replay, skip, cancel, continue OK')
