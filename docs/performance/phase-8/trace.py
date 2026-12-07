from playwright.sync_api import sync_playwright
from pathlib import Path
import gzip,json,sys,math,statistics,collections
phase,port=sys.argv[1:3];out=Path('/workspace/work/p8');out.mkdir(parents=True,exist_ok=True)
scenarios=[('desktop',1,False),('mobile4',4,False),('mobile6',6,False),('reduced',4,True)]
rows=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for name,cpu,reduced in scenarios:
  for run in range(3):
   mobile=name!='desktop';pg=b.new_page(viewport=dict(width=390 if mobile else 1440,height=844),is_mobile=mobile,has_touch=mobile,reduced_motion='reduce' if reduced else 'no-preference')
   cd=pg.context.new_cdp_session(pg);cd.send('Emulation.setCPUThrottlingRate',{'rate':cpu});cd.send('Network.enable')
   if mobile:cd.send('Network.emulateNetworkConditions',dict(offline=False,latency=150,downloadThroughput=200000,uploadThroughput=93750))
   pg.add_init_script("""window.reads=0;const rect=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){if(this.classList.contains('editorial-showcase-image'))reads++;return rect.call(this)};window.tasks=[];window.loaf=[];for(const [type,arr] of [['longtask',tasks],['long-animation-frame',loaf]])new PerformanceObserver(l=>arr.push(...l.getEntries().map(e=>[e.startTime,e.duration,(e.scripts||[]).reduce((s,x)=>s+x.forcedStyleAndLayoutDuration,0)]))).observe({type});""")
   pg.goto(f'http://localhost:{port}/');pg.evaluate('document.fonts.ready')
   if not reduced:pg.wait_for_selector('[data-cinematic]')
   pg.wait_for_timeout(500);trace=[];done=[];layers=[]
   cd.send('LayerTree.enable');cd.on('LayerTree.layerTreeDidChange',lambda e:layers.append(len(e.get('layers',[]))))
   cd.on('Tracing.dataCollected',lambda e:trace.extend(e['value']));cd.on('Tracing.tracingComplete',lambda _:done.append(True))
   cd.send('Performance.enable');metrics=lambda:{x['name']:x['value'] for x in cd.send('Performance.getMetrics')['metrics']}
   cd.send('Tracing.start',{'categories':'devtools.timeline,blink.user_timing,cc,disabled-by-default-devtools.timeline.frame','transferMode':'ReportEvents'})
   pre=metrics()
   result=pg.evaluate("""async()=>{const t=performance.now(),ys=[0,260,0,850,0,390,0],ds=[900,400,350,250,210,210],frames=[];let last;reads=0;for(let i=0;i<ds.length;i++){let start;await new Promise(resolve=>{function tick(now){start??=now;if(last!==undefined)frames.push(now-last);last=now;let k=Math.min(1,(now-start)/ds[i]);scrollTo({top:ys[i]+(ys[i+1]-ys[i])*k,behavior:'instant'});if(k<1)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)})}return {frames,reads,t,elapsed:performance.now()-t}}""")
   post=metrics();cd.send('Tracing.end')
   while not done:pg.wait_for_timeout(25)
   f=result['frames'];pct=lambda n:sorted(f)[math.ceil(n*len(f))-1]
   tasks,loaf=pg.evaluate('t=>[tasks,loaf].map(a=>a.filter(e=>e[0]>=t))',result['t'])
   cnt=collections.Counter(e['name'] for e in trace if e.get('ph')=='X')
   row=dict(phase=phase,scenario=name,run=run+1,frames=len(f),median_ms=statistics.median(f),p95_ms=pct(.95),over16_7=sum(v>16.7 for v in f),over33_3=sum(v>33.3 for v in f),missed_pct=100*sum(max(0,round(v/(1000/60))-1) for v in f)/(len(f)+sum(max(0,round(v/(1000/60))-1) for v in f)),long_tasks=len(tasks),long_task_ms=sum(x[1] for x in tasks),long_frames=len(loaf),forced_ms=sum(x[2] for x in loaf),showcase_reads=result['reads'],layout=post['LayoutCount']-pre['LayoutCount'],style=post['RecalcStyleCount']-pre['RecalcStyleCount'],script_ms=(post['ScriptDuration']-pre['ScriptDuration'])*1000,layout_ms=(post['LayoutDuration']-pre['LayoutDuration'])*1000,paint_ms=sum(e.get('dur',0) for e in trace if e['name']=='Paint')/1000,composites=cnt['CompositeLayers'],peak_layers=max(layers,default=None))
   rows.append(row)
   if run==0:
    with gzip.open(out/f'{phase}-{name}.json.gz','wt') as stream:json.dump({'traceEvents':trace},stream,separators=(',',':'))
   pg.close();print(name,run,row['showcase_reads'],row['p95_ms'],flush=True)
   (out/f'{phase}-runs.json').write_text(json.dumps(rows,indent=1))
