"""Dalla base OpenGTAMap (ODbL 1.0) ai pezzi di mappa usati dall'app.
Uso: python3 mappa.py leonida.geojson T.npy land.json cartella_di_uscita
T.npy porta i metri di gioco nelle unità della mappa (1 unità = 32 m).
land.json è la costa di fbritoferreira/gta6 (CC BY 4.0), usata solo come controprova."""
import sys,os,json,math,collections as C,numpy as np,orjson
from shapely.geometry import Polygon,LineString,MultiLineString,Point,box
from shapely.ops import unary_union as U,linemerge
from shapely import make_valid,STRtree
SRC,TF,LANDF,OUT=sys.argv[1:5]
K=111320;T=np.load(TF);CELL=48;Q=100
D=orjson.loads(open(SRC,'rb').read())['features']
W=lambda c:np.c_[np.array(c,float)[:,0]*K,np.array(c,float)[:,1]*K,np.ones(len(c))]@T
def only(g,t):
    if g.is_empty:return []
    return [q for q in(g.geoms if hasattr(g,'geoms') else [g]) for q in(only(q,t) if hasattr(q,'geoms') else [q]) if q.geom_type==t and not q.is_empty]
def ring(r):return U(only(make_valid(Polygon(W(r))),'Polygon'))
def poly(ge):
    c=ge['coordinates'];c=[c] if ge['type']=='Polygon' else c;o=[]
    for p in c:
        p=[r for r in p if len(r)>3]
        if p:
            q=ring(p[0])
            for h in p[1:]:q=q.difference(ring(h))
            o.append(q)
    return U(o)
def sa(r):
    r=np.array(r,float)[:,:2];x,y=r.T;return ((x[:-1]*y[1:]-x[1:]*y[:-1]).sum())/2
P=lambda f:f['properties'];is_poly=lambda f:'olygon' in f['geometry']['type']
D=[f for f in D if f['geometry'] and f['geometry']['coordinates']]

# ---- costa: anelli orientati (terra a sinistra), dal più grande al più piccolo
co=[f for f in D if P(f).get('natural')=='coastline'];segs=[[tuple(q[:2]) for q in f['geometry']['coordinates']] for f in co if f['geometry']['type']=='LineString'];R=[]
while segs:
    c=segs.pop();go=True
    while go and c[0]!=c[-1]:
        go=False
        for i,s in enumerate(segs):
            if s[0]==c[-1]:c=c+s[1:];segs.pop(i);go=True;break
            if s[-1]==c[0]:c=s+c[1:];segs.pop(i);go=True;break
    R.append((sa(c)>0,ring(c)))
for f in co:
    if f['geometry']['type']=='Polygon':
        for r in f['geometry']['coordinates'][:1]:
            if len(r)>3:R.append((sa(r)>0,ring(r)))
R.sort(key=lambda z:-z[1].area);land=Polygon();buf=[];st=None
for s,g in R:
    if s!=st and buf:land=land.union(U(buf)) if st else land.difference(U(buf));buf=[]
    st=s;buf.append(g)
if buf:land=land.union(U(buf)) if st else land.difference(U(buf))
lj=json.load(open(LANDF));lj=lj['polygons'] if isinstance(lj,dict) else lj
old=U([Polygon(p[0],p[1:]).buffer(0) for p in lj])
print('terra',round(land.area),'riferimento',round(old.area),'in comune',round(land.intersection(old).area))
for n,q in(('manca',old.difference(land).buffer(-.8)),('in più',land.difference(old).buffer(-.8))):print(n,[(round(z.area),[round(v) for v in z.bounds]) for z in sorted(only(q,'Polygon'),key=lambda z:-z.area)[:7]])

# ---- strati
def lay(t):return [poly(f['geometry']) for f in D if is_poly(f) and t(P(f))]
A={'park':U(lay(lambda p:p.get('landuse')=='grass')),'scrub':U(lay(lambda p:p.get('natural')=='scrub')),'wet':U(lay(lambda p:p.get('natural')=='wetland')),
 'farm':U(lay(lambda p:p.get('landuse')=='farmland')),'sand':U(lay(lambda p:p.get('natural') in('beach','sand'))),'res':U(lay(lambda p:p.get('landuse')=='residential')),
 'com':U(lay(lambda p:p.get('landuse')=='commercial')),'ind':U(lay(lambda p:p.get('landuse')=='industrial')),'water':U(lay(lambda p:p.get('natural')=='water')),
 'paved':U(lay(lambda p:p.get('highway')=='pedestrian' or p.get('amenity')=='parking'))}
land=land.difference(A['water']);A={k:v.intersection(land) if k!='water' else v for k,v in A.items()};A.pop('water');A['land']=land
print({k:round(v.area) for k,v in A.items()})
B=[(b,P(f).get('name')) for f in D if is_poly(f) and 'building' in P(f) for b in only(poly(f['geometry']),'Polygon')];print('edifici',len(B))
CL={'motorway':'mw','motorway_link':'lk','trunk':'pr','primary':'pr','primary_link':'lk','secondary':'se','secondary_link':'lk','tertiary':'te','unclassified':'rs','residential':'rs','service':'sv','track':'tr','path':'tr'}
L=C.defaultdict(list)
# una strada numerata che è quasi tutta autostrada lo è per intero: niente toppe di classe diversa
quota=C.defaultdict(C.Counter)
for f in D:
    p=P(f)
    if p.get('ref') and p.get('highway') and f['geometry']['type']=='LineString' and len(f['geometry']['coordinates'])>1:quota[p['ref']][p['highway'][:8]]+=LineString(W(f['geometry']['coordinates'])).length
auto={r for r,c in quota.items() if c['motorway']>.85*sum(c.values())}
for f in D:
    p=P(f);h=p.get('highway');g=f['geometry']
    if g['type']!='LineString' or len(g['coordinates'])<2:continue
    c=CL.get(h) if h else {'rail':'ra','light_rail':'mo','monorail':'mo'}.get(p.get('railway')) or ('ry' if p.get('aeroway')=='runway' else None)
    if c in('pr','se','te','rs') and p.get('ref') in auto:c='mw'
    if c:L[c+('B' if p.get('bridge') else '')].append((LineString(W(g['coordinates'])),p.get('name'),p.get('ref')))
print({k:len(v) for k,v in L.items()})
# interruzioni: si ricuciono solo dove la seconda fonte (roads.json) mostra la strada continua
oldr=STRtree([LineString(np.array(f['geometry']['coordinates'])[:,:2]) for f in json.load(open(os.path.join(os.path.dirname(LANDF),'roads.json')))['features'] if f['geometry']['type']=='LineString' and len(f['geometry']['coordinates'])>1])
alls=[l for k,v in L.items() if k[:2] in('mw','lk','pr','se','te','rs') for l,_,_ in v];tr0=STRtree(alls);ends=[]
for k,v in list(L.items()):
    if k[:2] not in('mw','lk','pr','se','te'):continue
    for l,n,r in v:
        for e in(0,1):
            p=Point(l.coords[0 if e==0 else -1])
            if len(tr0.query(p.buffer(.1),'intersects'))>1 or l.length<.3:continue
            q=l.interpolate(min(.6,l.length*.9) if e==0 else max(l.length-.6,l.length*.1));d=np.array([p.x-q.x,p.y-q.y]);ends.append((k,n,r,np.array([p.x,p.y]),d/np.linalg.norm(d)))
pairs=[]
for i,a in enumerate(ends):
    for j in range(i+1,len(ends)):
        b=ends[j];v=b[3]-a[3];h=np.linalg.norm(v)
        if not .1<h<6:continue
        v=v/h
        if a[4]@v<.93 or b[4]@-v<.93:continue
        g=LineString([a[3],b[3]]);near=lambda x:len(oldr.query(x.buffer(.55),'intersects'))>0
        if all(near(g.interpolate(t,True)) for t in(.2,.4,.6,.8)):pairs.append((h,i,j,g))
used=set();cuc=[]
for h,i,j,g in sorted(pairs,key=lambda z:z[0]):
    if i in used or j in used:continue
    used|={i,j};a=ends[i];wet=not land.contains(g);L[a[0][:2]+('B' if wet or 'B' in a[0]+ends[j][0] else '')].append((g,a[1],a[2]));cuc.append((a[0],round(h,1),[round(x) for x in a[3]]))
print('capi liberi',len(ends),'ricuciti',len(cuc),cuc[:30])

# ---- nomi delle strade e scudetti: punti dove la strada è abbastanza dritta
def anchors(key,every,span):
    out=[];G=C.defaultdict(list);rank={}
    for k,v in L.items():
        for l,n,r in v:
            x=n if key=='n' else r
            if x:G[x].append(l);rank[x]=max(rank.get(x,0),{'mw':4,'pr':3,'se':2,'te':1}.get(k[:2],0))
    for x,ls in G.items():
        m=linemerge(ls);m=only(m,'LineString');kept=[]
        for l in sorted(m,key=lambda l:-l.length):
            if l.length<(.5 if key=='n' else 1):continue
            n=max(1,round(l.length/every))
            for i in range(n):
                best=None
                for j in(-.3,-.15,0,.15,.3) if key=='n' else (0,):
                    d=(i+.5+j)*l.length/n
                    # tratto dritto più lungo attorno al punto
                    h=.25;ok=.0
                    while h<=span and d-h>=0 and d+h<=l.length:
                        a,b,c=l.interpolate(d-h),l.interpolate(d+h),l.interpolate(d)
                        ch=a.distance(b)
                        if ch<1.94*h or LineString([a,b]).distance(c)>.06+.035*h:break
                        ok=h;h*=1.25
                    if best is None or ok>best[0]:best=(ok,d)
                ok,d=best;p=l.interpolate(d)
                if any(math.hypot(p.x-a,p.y-b)<every*.45 for a,b in kept):continue
                if key=='n' and not ok:continue
                kept.append((p.x,p.y));a,b=l.interpolate(max(0,d-max(ok,.2))),l.interpolate(min(l.length,d+max(ok,.2)));an=math.atan2(b.y-a.y,b.x-a.x)
                if an>math.pi/2:an-=math.pi
                if an<-math.pi/2:an+=math.pi
                out.append([x,rank[x],round(p.x,2),round(p.y,2)]+([round(an,3),round(2*ok,2)] if key=='n' else []))
    return out
N=anchors('n',9,6);SH=anchors('r',22,0);print('nomi',len(N),len({n[0] for n in N}),'scudetti',len(SH))

# ---- scrittura
def enc(c):
    a=np.round(np.asarray(c)[:,:2]*Q).astype(int);k=np.r_[True,(np.diff(a,axis=0)!=0).any(1)];a=a[k]
    return np.r_[a[:1],np.diff(a,axis=0)].ravel().tolist() if len(a)>1 else None
def pol(gs):
    o=[]
    for p in gs:
        e=[enc(r.coords) for r in[p.exterior,*p.interiors]];e=[x for x in e if x and len(x)>6]
        if e:o.append(e)
    return o
def lin(gs):return [e for e in(enc(l.coords) for l in gs) if e]
def build(tol,amin,clip,layers,roads,bld):
    o={}
    for k in layers:
        g=S[tol][k];g=g.intersection(clip.buffer(.04,join_style=2)) if clip else g
        x=pol([p for p in only(g,'Polygon') if p.area>amin])
        if x:o[k]=x
        if k=='land':
            b=g0.intersection(clip) if clip and (g0:=S[tol]['_shore']) else S[tol]['_shore'];x=lin(only(b,'LineString'))
            if x:o['shore']=x
    for k in roads:
        for kk in(k,k+'B'):
            g=S[tol].get('L'+kk)
            if g is None:continue
            x=lin(only(g.intersection(clip) if clip else g,'LineString'))
            if x:o[kk]=x
    if bld is not None:
        x=pol(bld)
        if x:o['bld']=x
    return o
S={}
for tol in(.012,.14):
    S[tol]={}
    for k,v in A.items():
        g=v.buffer(tol*1.2).buffer(-tol*1.2) if tol>.1 and k!='land' else v
        S[tol][k]=make_valid(g.simplify(tol))
    S[tol]['_shore']=U([p.boundary for p in only(S[tol]['land'],'Polygon') if p.area>(.35 if tol>.1 else 0)])
    for k,v in L.items():
        m=only(linemerge([l for l,_,_ in v]),'LineString');S[tol]['L'+k]=U([]) if not m else MultiLineString([l.simplify(tol) for l in m if l.length>(.05)])
ALL=['mw','lk','pr','se','te','rs','sv','tr','ra','mo','ry'];LY=['land','scrub','wet','park','farm','res','com','ind','sand','paved']
wr=lambda n,o:open(os.path.join(OUT,n),'wb').write(orjson.dumps(o,option=orjson.OPT_SERIALIZE_NUMPY,default=float))
[os.remove(os.path.join(OUT,f)) for f in os.listdir(OUT) if f.endswith('.json')]
tot=wr('0.json',{'Q':Q,**build(.14,.35,None,[k for k in LY if k!='paved'],['mw','lk','pr','se','te','rs','ra','mo','ry'],None)});print('insieme KB',tot//1024)
idx=[];cen=[b.representative_point() for b,_ in B];tr=STRtree(cen);bs=[b.simplify(.012) for b,_ in B]
for cy in range(200//CELL,800//CELL+1):
    for cx in range(200//CELL,640//CELL+1):
        c=box(cx*CELL,cy*CELL,(cx+1)*CELL,(cy+1)*CELL);b=[bs[i] for i in tr.query(c,'contains')]
        o=build(.012,.0004,c,LY,ALL,b)
        if o:
            n=wr(f'{cx}_{cy}.json',{'Q':Q,**o});tot+=n;idx.append(f'{cx}_{cy}')
hills=[[P(f)['name'],*[round(v,1) for v in W([f['geometry']['coordinates'][:2]])[0]],int(P(f)['ele'])] for f in D if P(f).get('natural') in('peak','hill')]
sta=[[P(f)['name'],*[round(v,2) for v in W([f['geometry']['coordinates'][:2]])[0]]] for f in D if P(f).get('railway')=='station' and P(f).get('name')]
bn=[[n,round(b.centroid.x,2),round(b.centroid.y,2),round(b.bounds[2]-b.bounds[0],2)] for b,n in B if n]
isl=[[P(f)['name'],*[round(v,1) for v in W([f['geometry']['coordinates'][:2]])[0]],P(f)['place']] for f in D if P(f).get('place') and P(f).get('name') and f['geometry']['type']=='Point']
acq=[[P(f)['name'],*[round(v,2) for v in poly(f['geometry']).representative_point().coords[0]]] for f in D if P(f).get('natural')=='water' and is_poly(f) and P(f).get('name') not in(None,'Lake','Waterfall','Park')]
aer=[[P(f)['name'],*[round(v,2) for v in W([f['geometry']['coordinates'][:2]])[0]]] for f in D if P(f).get('aeroway')=='aerodrome' and f['geometry']['type']=='Point' and P(f).get('name') not in(None,'Airfield','VCIA Control Tower')]
tot+=wr('nomi.json',{'acque':acq,'aeroporti':aer,'cell':CELL,'pezzi':idx,'strade':N,'scudi':SH,'colline':hills,'stazioni':sta,'edifici':bn,'luoghi':isl})
print('pezzi',len(idx),'totale KB',tot//1024,'max KB',max(os.path.getsize(os.path.join(OUT,i+'.json')) for i in idx)//1024,'stazioni',len(sta),'edifici con nome',len(bn))
import subprocess;subprocess.run([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'mappa_nomi.py'),OUT,os.path.join(os.path.dirname(LANDF),'surface.json')],check=True)
