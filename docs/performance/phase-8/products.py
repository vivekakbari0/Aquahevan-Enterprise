from playwright.sync_api import sync_playwright
from pathlib import Path
import json
rows=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 pg=b.new_page();pg.route('https://api.web3forms.com/**',lambda r:r.fulfill(json={'success':True}))
 pg.goto('http://localhost:4252/products');assert pg.locator('.showroom-card-image').count()==48
 for i in range(48):
  card=pg.locator('.showroom-card-image').nth(i);card.click()
  dialog=pg.locator('dialog[open]');dialog.wait_for()
  title=dialog.inner_text()[:120]
  pg.get_by_role('button',name='Enlarge image').click();pg.wait_for_timeout(30)
  images=pg.locator('dialog[open] img').evaluate_all('(a)=>a.map(i=>({src:i.currentSrc,loaded:i.complete&&i.naturalWidth>0}))')
  pg.keyboard.press('Escape');pg.keyboard.press('Escape')
  rows.append(dict(index=i,title=title,images=images))
 Path('/workspace/work/p8/products.json').write_text(json.dumps(rows,indent=2))
 b.close()
