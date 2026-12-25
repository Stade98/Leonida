"""Aggiorna i punti di map.json con la raccolta di fbritoferreira/gta6 (CC BY 4.0).
Uso: python3 punti.py map.json locations.json cartella_app"""
import json,sys,re,collections as C,glob,math
mp,loc,app=sys.argv[1:4];d=json.load(open(mp));G={l['id']:l for l in json.load(open(loc))}
KN={k['k']:i for i,k in enumerate(d['kinds'])};used=''.join(open(f).read() for f in glob.glob(app+'/*.js'))
NEW=[('kittylab','Laboratori Kitty Litter','#b86bd6'),('bret','Zone di caccia di Bret','#7f9a5b'),('doubloon','Dobloni d’oro','#d99a1c'),('underwater','Scoperte subacquee','#2a86c9'),('scoop','Container SCOOP','#d9731a'),('loot','Casse gialle','#c9a400')]
for k,n,c in NEW:
    if k not in KN:KN[k]=len(d['kinds']);d['kinds'].append({'k':k,'n':n,'c':c})
tr=C.defaultdict(C.Counter)
for p in d['pts']:
    if p[0] in G:tr[G[p[0]]['type']][p[5]]+=1
tr={k:v.most_common(1)[0][0] for k,v in tr.items()}
MAN={'Kitty Litter Lab':'Laboratorio Kitty Litter','Target deck':'Zona di caccia','Doubloon':'Doblone','Scoop Container':'Container SCOOP','Underwater discovery':'Scoperta subacquea','Yellow Loot Box':'Cassa gialla'}
reg=lambda x,y:min(range(len(d['districts'])),key=lambda i:math.hypot(d['districts'][i]['x']-x,d['districts'][i]['y']-y))
def inside(r,x,y):
    s=False;j=len(r)-1
    for i in range(len(r)):
        a,b=r[i],r[j]
        if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:s=not s
        j=i
    return s
byname={x['n']:i for i,x in enumerate(d['districts'])}
keep=[p for p in d['pts'] if p[0] in G or p[0] in used];gone=len(d['pts'])-len(keep);ids={p[0] for p in keep};miss=C.Counter();mv=0
for p in keep:
    g=G.get(p[0])
    if g and math.hypot(g['x']-p[2],g['y']-p[3])>.5:p[2],p[3]=g['x'],g['y'];mv+=1
add=C.Counter()
for i,g in G.items():
    if i in ids or g['kind'] not in KN:continue
    t=tr.get(g['type']) or MAN.get(g['type'])
    if not t:miss[g['type']]+=1;t=d['kinds'][KN[g['kind']]]['n']
    keep.append([i,KN[g['kind']],g['x'],g['y'],g['name'],t,g.get('description') or '',byname.get(g.get('area'),reg(g['x'],g['y']))]);add[g['kind']]+=1
d['pts']=keep;json.dump(d,open(mp,'w'),ensure_ascii=False,separators=(',',':'))
print('tolti',gone,'spostati',mv,'aggiunti',sum(add.values()),dict(add),'\nsenza traduzione',miss.most_common(40),'\ntotale',len(keep))
