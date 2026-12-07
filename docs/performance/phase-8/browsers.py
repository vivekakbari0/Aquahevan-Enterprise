import json
from pathlib import Path
from playwright.sync_api import sync_playwright
rows=[]
with sync_playwright() as p:
 for engine in ['webkit','firefox']:
  try:
   b=getattr(p,engine).launch(timeout=15000)
   for w in [320,360,390,430,768,1024,1440,1920]:
    pg=b.new_page(viewport=dict(width=w,height=900),device_scale_factor=2)
    for route in ['','products','catalogue','about','manufacturing','contact','products/overhead-showers','products/hand-showers','products/health-faucets','products/brass-door-handles']:
     pg.goto('http://localhost:4252/'+route);pg.locator('h1').first.wait_for()
     rows.append(dict(engine=engine,width=w,route=route,overflow=pg.evaluate('document.documentElement.scrollWidth>innerWidth')))
    pg.close()
   b.close()
  except Exception as e: rows.append(dict(engine=engine,error=str(e)))
Path('/workspace/work/p8/browsers.json').write_text(json.dumps(rows,indent=2))
