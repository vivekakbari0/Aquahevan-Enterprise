import json
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path('/workspace/work/p8')
rows=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for phase,port in [('before',4251),('after',4252)]:
  pg=b.new_page()
  for route in ['','products','catalogue','about','manufacturing','contact','products/overhead-showers','products/hand-showers','products/health-faucets','products/brass-door-handles']:
   pg.goto(f'http://localhost:{port}/{route}')
   rows.append(dict(phase=phase,route=route,seo=pg.evaluate("""()=>({title:document.title,canonical:document.querySelector('link[rel=canonical]')?.href,description:document.querySelector('meta[name=description]')?.content,h1:document.querySelectorAll('h1').length,missingAlt:document.querySelectorAll('img:not([alt])').length})""")))
  for width in [320,360,390,430,768,1024,1440,1920]:
   pg.set_viewport_size(dict(width=width,height=900))
   for route in ['','products','catalogue','about','manufacturing','contact']:
    pg.goto(f'http://localhost:{port}/{route}');pg.wait_for_timeout(400)
    pg.screenshot(path=str(out/f'{phase}-{width}-{route or "home"}.png'),full_page=True)
    rows.append(dict(phase=phase,width=width,route=route,overflow=pg.evaluate('document.documentElement.scrollWidth>innerWidth')))
 b.close()
(out/'qa.json').write_text(json.dumps(rows,indent=2))
