# lettere-torre: gli stessi disegni, tagliati a 505 e pronti da allungare. Piu' i simboli delle persone.
import json,re,os
from make import G
o={}
for ch in 'ABCDEFGHIJLMNOPQRSTUVYZ0123456789À%':
    s,w=G[ch];s=s.simplify(.5);rs=[]
    for p in(s.geoms if hasattr(s,'geoms') else[s]):
        for r in[p.exterior,*p.interiors]:rs.append([v for x,y in list(r.coords)[:-1] for v in(round(x),round(y))])
    o[ch]=[w,rs]
P='jason:sunglasses lucia:boxing-glove brian:boat lori:martini donnie:airplane-tilt cal:eye joey:wrench mandy:heart shirley:armchair peggy:scooter kenton:treasure-chest kirk:footprints kat:sailboat mattia:watch andy:coffee mendez:police-car linda:bed vicki:champagne dunk:pill moses:garage wyman:engine bret:binoculars billy:jeep kyle:tractor drequan:vinyl-record boobie:crown vanessa:newspaper dimez:microphone-stage tyrone:cat halifax:detective evelyn:lamp maryam:swimming-pool mia:house-line charles:signpost randy:car-profile yasmani:diamond raul:bank karim:laptop valentina:briefcase felipe:steering-wheel nicole:vault monty:bird gil:film-slate yago:speedometer santiago:flag-checkered manuel:chat-circle-dots papa:parachute yvonne:paw-print bermudez:medal-military merle:toilet-paper freddie:fallout-shelter pete:airplane-in-flight eddie:coins shayna:handshake nate:barbell'
U='oggi:sun-horizon missioni:flag-pennant mappa:map-trifold raccolta:treasure-chest persone:users-three foto:camera mappin:map-pin storie:chat-teardrop-text lavori:briefcase commissioni:handbag-simple auto:car-profile poten:heartbeat segreti:key bottino:vault attivita:trophy comandi:game-controller trucchi:magic-wand cento:percent account:user-circle list:bookmark-simple'
B='search:magnifying-glass menu:list back:arrow-left next:arrow-right x:x'
def ph(n,w):
    s=open(f'node_modules/@phosphor-icons/core/assets/{w}/{n}-{w}.svg').read();return re.sub(r'<rect width="256" height="256" fill="none"\s*/>','',re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1))
em={a:ph(b,'fill') for a,b in(x.split(':') for x in P.split())};ui={a:ph(b,'fill') for a,b in(x.split(':') for x in U.split())};ui.update({a:ph(b,'bold') for a,b in(x.split(':') for x in B.split())})
ids=re.findall(r"^ (\w+):\['",open('../leonida/who.js').read().split('const GANGS')[0],re.M);print('senza simbolo',[i for i in ids if i not in em],'in piu',[i for i in em if i not in ids])
open('../leonida/glyphs.js','w').write("/* Lettere-torre disegnate per Leonida. Simboli: Phosphor Icons, licenza MIT. */\nconst TOWER="+json.dumps(o,separators=(',',':'))+";\nconst EMB="+json.dumps(em,ensure_ascii=False,separators=(',',':'))+";\nconst ICO="+json.dumps(ui,ensure_ascii=False,separators=(',',':'))+";\n")
print(os.path.getsize('../leonida/glyphs.js')//1024,'KB')
