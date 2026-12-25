"""Pulizia dei nomi (voci incerte e case dei personaggi fuori, voci generiche in italiano) e fondali bassi.
Uso: python3 mappa_nomi.py cartella_mappa surface.json"""
import sys,os,json,numpy as np
from shapely.geometry import Polygon
from shapely import make_valid
OUT,SURF=sys.argv[1:3];ap=os.path.join(OUT,'..','map.json')
IT={'Warehouse':'Magazzino','Church':'Chiesa','Water Tower':'Torre idrica','Gas Station':'Distributore','Fire Station':'Vigili del fuoco','Construction Site':'Cantiere','Parking Garage':'Parcheggio','Car Park':'Parcheggio','Parking Lot':'Parcheggio','Bus Parking Lot':'Deposito autobus','Park':'Parco','Radio Mast':'Antenna','Cell Tower':'Antenna','Broadcast Tower':'Antenna','Supermarket':'Supermercato','Hospital':'Ospedale','Tennis court':'Campo da tennis','Tennis Court':'Campo da tennis','Liquor Store':'Liquori','Train Station':'Stazione','Metro Station':'Metro','Metro Mover Station':'Metromover','Trailer Park':'Campo di case mobili','Railyard':'Scalo ferroviario','Transformer Station':'Centrale elettrica','Grandstands':'Tribune','Covered Grandstands':'Tribune','Farm':'Fattoria','Bus Stop':'Fermata autobus','Fence':'Ricettatore','Canal':'Canale','Lake':'Lago','Waterfall':'Cascata','Lighthouse':'Faro','Beach':'Spiaggia','Bridge':'Ponte','Train Bridge':'Ponte ferroviario','Train Tunnel':'Galleria ferroviaria','Tunnel':'Galleria','Prison Building':'Edificio del carcere','Main Prison Building':'Carcere','Lifeguard Tower':'Torretta dei bagnini','Marina':'Porto turistico','River':'Fiume','Tank':'Serbatoio','Clothes shop':'Negozio di vestiti','Hair salon':'Parrucchiere','Airfield':'Pista di volo','Street vendor':'Ambulante','Radio Tower':'Antenna','Food':'Cibo','Guard Booth':'Garitta','Pier':'Molo','Gun shop':'Armeria','Footbridge':'Passerella','Lock':'Chiusa','Turn':'Curva','Sewage Treatment Plant':'Depuratore'}
VIA={'Tank','Water Tank','Public Restrooms','Cabin','Service Gate','Beacon','"House B"',"Dunk's Trailer","Brian's Lockup","Brian's Marina Workshop","Heder's Residence","Cecilia Richardson's Mansion","Jason's House",'Vercetti Estate'}
def nome(n):
    n=n.strip()
    return None if '?' in n or n in VIA else IT.get(n,n)
p=os.path.join(OUT,'nomi.json');d=json.load(open(p));m=json.load(open(ap))
import re
for q in m['places']:q[0]=re.sub(r'^Container Crane','Gru',re.sub(r'^Prison Tower','Torre di guardia',IT.get(q[0],q[0])))
json.dump(m,open(ap,'w'),ensure_ascii=False,separators=(',',':'))
have={(q[0],round(q[1]/3),round(q[2]/3)) for q in m['places']};near=lambda n,x,y:any((n,round(x/3)+i,round(y/3)+j) in have for i in(-1,0,1) for j in(-1,0,1))
d['edifici']=[[nome(n),x,y,w] for n,x,y,w in d['edifici'] if nome(n) and not near(nome(n),x,y)]
d['stazioni']=[[nome(n) or 'Stazione',x,y] for n,x,y in d['stazioni']]
d['strade']=[s for s in d['strade'] if s[0] not in('Metromover','Metrorail','CR 62','SR 27')]
sc=[]
for s in d['scudi']:
    s[0]=s[0].split(';')[0].replace('SR-41','SR 41')
    if '/' not in s[0]:sc.append(s[:4])
d['scudi']=sc;json.dump(d,open(p,'w'),ensure_ascii=False,separators=(',',':'))
o=json.load(open(os.path.join(OUT,'0.json')));Q=o['Q'];sh=[]
for f in json.load(open(SURF))['features']:
    if f['properties']['layer']!='shallow':continue
    g=f['geometry']
    for c in([g['coordinates']] if g['type']=='Polygon' else g['coordinates']):
        r=[]
        for k in c:
            a=np.round(np.array(k)[:,:2]*Q).astype(int);r.append(np.r_[a[:1],np.diff(a,axis=0)].ravel().tolist())
        sh.append(r)
o['shallow']=sh;json.dump(o,open(os.path.join(OUT,'0.json'),'w'),separators=(',',':'));print('fondali bassi',len(sh),'nomi edifici',len(d['edifici']),'strade',len(d['strade']),'scudi',len(sc))
