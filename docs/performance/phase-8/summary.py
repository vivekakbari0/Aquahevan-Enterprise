import json,csv,statistics
from pathlib import Path
d=Path('/workspace/work/p8')
rows=[]
for f in d.glob('*-[123].json'):
 phase,*parts,profile,run=f.stem.split('-');route='-'.join(parts);j=json.loads(f.read_text());a=j['audits']
 if j.get('runtimeError'):continue
 r=dict(phase=phase,route=route,profile=profile,run=run)
 for k in ['performance','accessibility','best-practices','seo']:r[k]=j['categories'][k]['score']*100
 for name in ['largest-contentful-paint','first-contentful-paint','cumulative-layout-shift','total-blocking-time','speed-index','mainthread-work-breakdown']:r[name]=a[name].get('numericValue',0)
 requests=a['network-requests']['details']['items'];r['requests']=len(requests);r['bytes']=sum(x.get('transferSize',0) for x in requests)
 for kind in ['Script','Stylesheet','Image','Font']:r[kind]=sum(x.get('transferSize',0) for x in requests if x.get('resourceType')==kind)
 r['thirdparty']=sum(x.get('transferSize',0) for x in requests if not x['url'].startswith(('http://localhost','data:')))
 r['lastResponseMs']=max((x.get('networkEndTime',0) for x in requests),default=0)
 rows.append(r)
with (d/'individual-runs.csv').open('w') as f:
 w=csv.DictWriter(f,rows[0]);w.writeheader();w.writerows(rows)
lines=['# Cumulative performance measurements','','Original 6ea2f3c compared with optimized 3b61d45. Values are medians of three cold runs. Local production builds, Lighthouse 13.7.0, identical installed dependencies. Laboratory results do not establish real-user INP or device performance.','','| Route | Profile | Performance | LCP ms | CLS | TBT ms | Bytes |','|---|---|---:|---:|---:|---:|---:|']
for route in sorted(set(r['route'] for r in rows)):
 for profile in ['mobile','desktop','slow4g']:
  cells=[]
  for key in ['performance','largest-contentful-paint','cumulative-layout-shift','total-blocking-time','bytes']:
   values=[]
   for phase in ['before','after']:
    v=[r[key] for r in rows if (r['phase'],r['route'],r['profile'])==(phase,route,profile)]
    values.append(f'{statistics.median(v):.3f}' if v else 'pending')
   cells.append(' → '.join(values))
  lines.append('| '+' | '.join([route,profile,*cells])+' |')
(d/'performance.md').write_text('\n'.join(lines)+'\n')
print(len(rows),'valid runs')
