from playwright.sync_api import sync_playwright
from pathlib import Path
from PIL import Image,ImageChops,ImageStat
import json
out=Path('/workspace/work/p8')
rows=[]
with sync_playwright() as p:
 for engine in ['chromium','webkit','firefox']:
  try:
   browser=getattr(p,engine).launch(executable_path='/usr/bin/chromium' if engine=='chromium' else getattr(p,engine).executable_path,timeout=12000,args=['--no-sandbox'] if engine=='chromium' else [])
   for phase,port in [('before',4251),('after',4252)]:
    for w in [320,360,390,430,768,1024,1440,1920]:
     pg=browser.new_page(viewport={'width':w,'height':844},has_touch=w<900,is_mobile=w<900);pg.goto(f'http://localhost:{port}/');pg.wait_for_selector('[data-cinematic]');pg.evaluate('document.fonts.ready')
     def check():
      pg.wait_for_timeout(300)
      seq=[]
      for frac,expected in [(0,'01'),(.51,'02'),(.86,'03'),(.51,'02'),(0,'01')]:
       pg.evaluate("""f=>{let h=document.querySelector('.cinematic-hero'),y=h.getBoundingClientRect().top+scrollY;scrollTo({top:y+f*Math.min(180,.3*document.querySelector('.cinematic-stage').offsetHeight),behavior:'instant'})}""",frac)
       pg.wait_for_function("n=>getComputedStyle(document.querySelector('[data-chapter=\"'+n+'\"]')).visibility==='visible'",arg=expected)
       seq.append(expected)
       if engine=='chromium' and w in [390,1440] and len(seq)<=3 and pg.viewport_size['height']==844:
        pg.locator('.cinematic-composition').screenshot(path=out/f'{phase}-{w}-{expected}.png')
      assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth')
     check()
     if w==390:
      pg.set_viewport_size({'width':844,'height':390});check();pg.set_viewport_size({'width':390,'height':844});check()
      pg.emulate_media(reduced_motion='reduce');pg.wait_for_function("!document.querySelector('[data-cinematic]')");assert pg.get_by_role('link',name='Explore collections',exact=True).first.is_visible()
      pg.emulate_media(reduced_motion='no-preference');pg.wait_for_selector('[data-cinematic]')
     pg.close();rows.append([engine,phase,w,'pass'])
   browser.close()
  except Exception as e:rows.append([engine,'error',str(e)[:500]])
  (out/'browser-results.json').write_text(json.dumps(rows,indent=1))
