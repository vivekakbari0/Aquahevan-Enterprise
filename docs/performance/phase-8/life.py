from playwright.sync_api import sync_playwright
from pathlib import Path
import json,re,sys
phase,port=sys.argv[1:];out=Path('/workspace/work/p8');rows=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 pg=b.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True)
 def instrument(r):
  resp=r.fetch();s=resp.text();m=re.findall(r'(\w+)\.registerPlugin\((\w+)\);const \w+="IntersectionObserver"',s)[-1]
  r.fulfill(response=resp,body=s+f';globalThis.motionCounts=()=>[ {m[1]}.getAll().length,{m[0]}.globalTimeline.getChildren(true,false,true).length ];')
 pg.route('**/homeMotion-*.js',instrument);cd=pg.context.new_cdp_session(pg);cd.send('DOM.enable')
 pg.add_init_script("""new MutationObserver(()=>{if(!window.initTime&&document.querySelector('[data-cinematic]'))window.initTime=performance.now()}).observe(document,{subtree:true,attributes:true,attributeFilter:['data-cinematic']})""")
 for i in range(11):
  pg.goto(f'http://localhost:{port}/');pg.wait_for_selector('[data-cinematic]');pg.wait_for_timeout(350);cd.send('HeapProfiler.collectGarbage');metrics=cd.send('Memory.getDOMCounters');det=cd.send('DOM.getDetachedDomNodes');rows.append(dict(visit=i,**metrics,heap=cd.send('Runtime.getHeapUsage')['usedSize'],detached=len(det['detachedNodes']),counts=pg.evaluate('motionCounts()'),init_ms=pg.evaluate('initTime'),fcp=pg.evaluate("performance.getEntriesByName('first-contentful-paint')[0].startTime")))
  if i<10:
   for path in ['products','catalogue','manufacturing','contact']:pg.goto(f'http://localhost:{port}/{path}');pg.locator('h1').wait_for()
 (out/f'{phase}-lifecycle.json').write_text(json.dumps(rows,indent=1))
