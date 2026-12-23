"""Run from the repository root with CHROMIUM set to the Chromium executable."""
import http.server, os, threading
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p=browser.new_page(viewport=dict(width=844,height=390),has_touch=True,is_mobile=True)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(f'http://127.0.0.1:{server.server_port}/')
    print(p.evaluate("""async()=>{
      const {relief,openDoor}=await import('./assets/rilievo.js')
      const img=new Image()
      img.src='./mappe/radura_vespro.webp'
      await img.decode()
      const canvas=document.createElement('canvas'),s=2880/1536
      canvas.width=1536;canvas.height=1024
      const ctx=canvas.getContext('2d',{willReadFrequently:true})
      ctx.scale(1/s,1/s)
      function frame(time,marker){
        const queue=[]
        relief(ctx,img,queue,()=>true,time)
        if(marker)queue.push(marker)
        queue.sort((a,b)=>a.y-b.y).forEach(o=>o.draw())
        return queue.length
      }
      function pixel(x,y){return ctx.getImageData(x,y,1,1).data.join()}
      const planes=frame(0)
      for(const [x,y,z] of [[329,875,962],[640,448,614],[475,420,455],[207,850,874],[1018,412,655]]){
        const dot={y:(z-1)*s,draw(){ctx.fillStyle='#00ff00';ctx.fillRect((x-2)*s,(y-2)*s,5*s,5*s)}}
        frame(0,dot)
        if(pixel(x,y)==='0,255,0,255')throw Error('Missing cover '+x)
        dot.y=(z+1)*s
        frame(0,dot)
        if(pixel(x,y)!=='0,255,0,255')throw Error('Incorrect foreground '+x)
      }
      for(const [id,x,y] of [['accademia',764,294],['locanda',1203,312],['santuario',301,300],['forgia',386,610],['archivio',1017,615],['serra',1320,602]]){
        frame(0)
        const closed=pixel(x,y)
        openDoor(id);frame(performance.now()+300)
        if(pixel(x,y)===closed)throw Error('Door '+id)
        frame(performance.now()+800)
        if(pixel(x,y)!==closed)throw Error('Reset '+id)
      }
      return {planes,depthPairs:5,doors:6}
    }"""))
    p.emulate_media(reduced_motion='reduce')
    assert p.evaluate("async()=> (await import('./assets/rilievo.js')).openDoor('locanda')")==0
    p.emulate_media(reduced_motion='no-preference')
    p.locator('.film button').tap()
    p.locator('#btn-start').tap()
    p.locator('input[placeholder="Nome"]').fill('Prova')
    p.get_by_role('button',name='CONFERMA').tap()
    p.locator('#veglia .skip').tap()
    p.locator('[data-spirit=demone]').tap()
    p.locator('.oath-confirm').tap()
    p.locator('[data-dk=alba]').tap()
    p.wait_for_function('!!window.__M')
    for x,y,name in [(615,1695,'arch'),(1200,796,'moon'),(1434,663,'gate')]:
        assert p.evaluate('([x,y])=>__M.canStand(x,y)',[x,y])
        p.evaluate('([x,y])=>Object.assign(__M.P,{x,y})',[x,y])
        p.wait_for_timeout(1450)
        if os.getenv('SHOTS'):p.screenshot(path=os.environ['SHOTS']+'/'+name+'.png')
    p.evaluate('()=>{__M.interact()}')
    p.wait_for_function('__M.interior()?.tipo==="accademia"')
    assert not errors,errors
    browser.close()
