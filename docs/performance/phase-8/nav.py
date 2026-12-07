import json,time,statistics
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path('/workspace/work/p8');out.mkdir(parents=True,exist_ok=True)
rows=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for run in range(10):
  phases=[('before',4251),('after',4252)]
  for phase,port in phases[::1 if run%2==0 else -1]:
   pg=b.new_page(viewport=dict(width=1440,height=900),reduced_motion='reduce')
   for cache in ['first','repeat']:
    for route in ['/','/products','/catalogue','/products/overhead-showers','/manufacturing','/contact']:
     url=f'http://127.0.0.1:{port}'+route
     if route=='/':pg.goto(url)
     else:
      link=pg.locator(f'a[href="{route}"]:visible').first
      link.evaluate("a=>a.scrollIntoView({block:'center',behavior:'instant'})");link.hover();pg.wait_for_timeout(175)
      link.evaluate("a=>{sessionStorage.setItem('click',performance.timeOrigin+performance.now());a.click()}")
      pg.wait_for_url(url);pg.wait_for_load_state()
     pg.wait_for_function("performance.getEntriesByName('first-contentful-paint').length")
     v=pg.evaluate("""()=>{let f=performance.getEntriesByName('first-contentful-paint')[0].startTime,r=performance.getEntriesByType('resource');return {fcp:f,click:performance.timeOrigin+f-Number(sessionStorage.click||performance.timeOrigin),cached:r.filter(x=>x.transferSize===0&&x.decodedBodySize>0).length,lastChunk:Math.max(...r.filter(x=>x.name.endsWith('.js')).map(x=>x.responseEnd)),waterfall:r.map(x=>[x.name.split('/').pop(),Math.round(x.startTime),Math.round(x.responseEnd),x.transferSize])}}""")
     if route=='/':v.pop('click')
     if route=='/products':
      pg.locator('.showroom-card-image').first.evaluate("e=>{window.t=performance.now();e.click()}");pg.wait_for_function("document.querySelector('dialog[open]')");v['detail']=pg.evaluate('performance.now()-t');pg.keyboard.press('Escape')
     rows.append(dict(phase=phase,run=run,cache=cache,route=route,**v))
    for method,path in [('go_back','/manufacturing'),('go_forward','/contact')]:
     start=time.monotonic();getattr(pg,method)();assert pg.url.endswith(path);pg.locator('h1').wait_for();rows.append(dict(phase=phase,run=run,cache=cache,route=method,elapsed=(time.monotonic()-start)*1000))
   pg.close()
  (out/'navigation.json').write_text(json.dumps(rows))
 print('completed',len(rows))
