from playwright.sync_api import sync_playwright
from pathlib import Path
import json
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 pg=b.new_page(viewport=dict(width=390,height=844));calls=[]
 def mock(r):
  calls.append(r.request.url);r.fulfill(json={'success':True})
 pg.route('https://api.web3forms.com/**',mock)
 pg.goto('http://localhost:4254/');pg.locator('button.editorial-text-link').first.click()
 pg.locator('dialog[open]').wait_for()
 pg.locator('dialog input[name=name]').fill('Mock QA')
 pg.locator('dialog input[name=phone]').fill('9876543210')
 pg.locator('dialog input[name=email]').fill('qa@example.invalid')
 pg.get_by_role('button',name='Send enquiry').click()
 pg.get_by_role('heading',name='Enquiry received.').wait_for()
 pg.screenshot(path='/workspace/work/p8/enquiry-success-mobile.png')
 d=pg.locator('dialog[open]').bounding_box()
 pg.get_by_role('button',name='Continue exploring').click()
 assert pg.locator('dialog[open]').count()==0
 Path('/workspace/work/p8/enquiry.json').write_text(json.dumps(dict(mockCalls=len(calls),dialog=d,viewport=844,closed=True)))
