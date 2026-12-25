# Carattere "Leonida": maiuscole strette, archi al posto delle punte, contropunzoni a fessura.
import math
from shapely.geometry import Polygon,box,Point
from shapely.ops import unary_union as U
from shapely import affinity as AF
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
H,S,T,W=720,142,112,404   # altezza, asta, orizzontale, larghezza
# ogni forma conserva angoli veri: rr = rettangolo con raggi (alto-sin, alto-des, basso-des, basso-sin)
def rr(x0,y0,x1,y1,tl=0,tr=0,br=0,bl=0,n=22):
    p=[];w,h=x1-x0,y1-y0;m=min(w,h)
    tl,tr,br,bl=[min(r,w,h) for r in(tl,tr,br,bl)]
    def arc(cx,cy,r,a0,a1,sq=2.25):
        if r<=0:p.append((cx,cy));return
        for i in range(n+1):
            a=math.radians(a0+(a1-a0)*i/n);c,s=math.cos(a),math.sin(a)
            p.append((cx+r*math.copysign(abs(c)**(2/sq),c),cy+r*math.copysign(abs(s)**(2/sq),s)))
    arc(x1-tr,y1-tr,tr,0,90);arc(x0+tl,y1-tl,tl,90,180);arc(x0+bl,y0+bl,bl,180,270);arc(x1-br,y0+br,br,270,360)
    return Polygon(p).buffer(0)
def pl(*a):return Polygon(a).buffer(0)
def bowl(x0,y0,x1,y1,R=200,s=S,t=T,**k):
    o=rr(x0,y0,x1,y1,**{c:R for c in('tl','tr','br','bl')});r=max(8,(x1-x0-2*s)/2)
    return o-rr(x0+s,y0+t,x1-s,y1-t,r,r,r,r)
G={}
def g(ch,shape,w,l=26,r=26):G[ch]=(AF.translate(shape,l,0),w+l+r)
R=202;c=(W-2*S)/2
O=rr(0,0,W,H,R,R,R,R)-rr(S,T,W-S,H-T,c,c,c,c)
g('O',O,W,22,22)
g('Q',U([O,pl((W-S-20,120),(W-S+70,150),(W+44,-70),(W-70,-70))]),W+20,22,16)
g('C',O-box(W-S-30,250,W+9,470),W,22,18)
g('G',U([O-box(W-S-30,372,W+9,490),box(W/2+6,262,W,372),box(W-S,200,W,330)]),W,22,24)
g('D',rr(0,0,W,H,0,R,R,0)-rr(S,T,W-S,H-T,0,c,c,0),W,30,22)
g('U',rr(0,0,W,H,0,0,R,R)-rr(S,T,W-S,H+9,0,0,c,c),W,28,28)
arch=rr(0,0,W,H,R,R,0,0)-rr(S,-9,W-S,H-T,c,c,0,0)
g('A',U([arch,box(S-5,176,W-S+5,176+T-12)]),W,24,24)
g('N',rr(0,0,W,H,0,R,0,0)-rr(S,-9,W-S,H-T,0,c,0,0),W,30,26)
wm=S*3+2*104
g('M',U([rr(0,0,2*S+104,H,0,R,0,0)-rr(S,-9,S+104,H-T,0,52,0,0),rr(S+104,0,wm,H,110,R,0,0)-rr(2*S+104,-9,2*S+208,H-T,30,52,0,0)]),wm,30,26)
g('W',U([rr(0,0,2*S+104,H,0,0,R,R)-rr(S,T,S+104,H+9,0,0,52,52),rr(S+104,0,wm,H,0,0,R,R)-rr(2*S+104,T,2*S+208,H+9,0,0,52,52)]),wm,28,28)
g('I',box(0,0,S,H),S,32,32)
g('J',U([rr(0,0,340,300,0,0,R,R)-rr(S-20,T,340-S,309,0,0,30,30),box(340-S,240,340,H)])-box(-9,236,S-15,320),340,16,30)
g('L',U([box(0,0,S,H),box(0,0,330,T)]),330,30,14)
g('E',U([box(0,0,S,H),box(0,0,342,T),box(0,H-T,342,H),box(0,H/2-44,300,H/2+62)]),342,30,18)
g('F',U([box(0,0,S,H),box(0,H-T,336,H),box(0,H/2-62,292,H/2+44)]),336,30,12)
g('H',U([box(0,0,S,H),box(W-S,0,W,H),box(0,H/2-48,W,H/2+58)]),W,30,30)
g('T',U([box(0,H-T,376,H),box(188-S/2,0,188+S/2,H)]),376,12,12)
P=rr(0,292,W-6,H,0,R,R,0)-rr(S,292+T-6,W-6-S,H-T,0,c,c,0)
g('P',U([box(0,0,S,H),P]),W-6,30,14)
g('R',U([box(0,0,S,H),rr(0,300,W-4,H,0,R,130,0)-rr(S,300+T-8,W-4-S,H-T,0,c,c,0),rr(W-S,0,W,372,0,130,0,0),box(S,300,W-90,300+T-8)]),W,30,24)
B1=rr(0,340,W-18,H,0,180,120,0)-rr(S,340+T-26,W-18-S,H-T+8,0,40,40,0);B2=rr(0,0,W,426,0,120,190,0)-rr(S,T-8,W-S,426-T+26,0,46,46,0)
g('B',U([B1,B2]),W,30,20)
def S_(w=W-10,t=T):
    m=H/2;h=t
    top=rr(0,m-h/2,w,H,R,R,0,R-20)-rr(S,m+h/2,w-S,H-t,44,44,0,44)
    top=top-box(S+1,m+h/2-1,w+9,H-t-118) if False else top
    top=U([top-box(w-S-1,m-h/2-9,w+9,H-t-92),box(R,m-h/2,w-150,m+h/2)])
    bot=AF.rotate(top,180,origin=(w/2,m))
    return U([top,bot])
g('S',S_(),W-10,20,20)
def dia(x0,x1,s=S*1.06,y0=0,y1=H):return pl((x0,y0),(x0+s,y0),(x1+s,y1),(x1,y1))
vs=S*1.04
g('V',U([pl((0,H),(vs,H),(212+48,0),(212-62,0)),pl((424-vs,H),(424,H),(212+62,0),(212-48,0))]),424,8,8)
g('X',U([dia(0,424-vs,vs),dia(424-vs,0,vs)]),424,8,8)
g('Y',U([pl((0,H),(vs,H),(212+66,300),(212+66,240),(212-71,250),(212-71,290)),pl((424-vs,H),(424,H),(212+71,290),(212+71,250),(212-66,240),(212-66,300)),box(212-71,0,212+71,330)]),424,4,4)
g('K',U([box(0,0,S,H),pl((S-8,250),(S+30,440),(W-150+8,H),(W+16,H),(S+130,300)),pl((S+20,420),(S+146,470),(W+24,0),(W-136,0))]),W+20,30,6)
g('Z',U([box(0,H-T,366,H),box(0,0,366,T),pl((0,T-40),(0,T+16),(212,H-T),(366,H-T+30),(366,H-T-12),(156,T),(120,T-10))]),366,18,18)
# cifre: tutte larghe uguali
D=392
def f(ch,s):g(ch,s,D,20,20)
cd=(D-2*S)/2
f('0',rr(0,0,D,H,196,196,196,196)-rr(S,T,D-S,H-T,cd,cd,cd,cd))
f('1',AF.translate(U([box(0,0,S,H),pl((-96,H-150),(-96,H-32-T+90),(20,H),(60,H),(60,H-140))]),180,0))
f('2',U([rr(0,250,D,H,196,196,150,0)-rr(S,240,D-S,H-T,46,46,0,0)-box(-9,200,S+9,H-T-84)-box(-9,200,D-S,330),box(0,0,D,T),pl((0,T-10),(0,150),(D-S-6,372),(D,372),(D-26,268),(196,T))]))
t3=rr(0,H/2-54,D-12,H,170,190,110,0)-rr(S-20,H/2+52,D-12-S,H-T,40,46,46,0)
f('3',U([t3-box(-9,0,S-10,H-T-70)-box(-9,0,120,H/2+54),AF.translate(AF.scale(t3-box(-9,0,S-10,H-T-70)-box(-9,0,120,H/2+54),1,-1,origin=(0,H/2)),12,0),box(120,H/2-54,250,H/2+54)]))
f('4',U([box(D-S-40,0,D-40,H),box(0,140,D,140+T-6),pl((0,140),(0,262),(150,H),(D-S-20,H),(D-S-20,H-T*0.2),(140,240),(120,140))]))
b5=rr(0,0,D,456,0,R,R,R)-rr(S,T,D-S,456-T,0,46,46,46)
f('5',U([box(0,H-T,D-16,H),box(0,330,S-6,H),b5-box(-9,150,S+4,344)]))
b6=rr(0,0,D,456,0,R,R,R)-rr(S,T,D-S,456-T,46,46,46,46)
f('6',U([b6,rr(0,200,D,H,196,196,0,0)-rr(S,190,D-S,H-T,46,46,0,0)-box(D-S-9,190,D+9,H-T-70)]))
f('7',U([box(0,H-T,D,H),pl((D-S-26,H-T),(D,H-T+6),(D-4,H-T-70),(236,0),(84,0))]))
u8=rr(14,H/2-50,D-14,H,176,176,120,120)-rr(S+4,H/2+46,D-S-4,H-T+6,44,44,44,44);l8=rr(0,0,D,H/2+50,130,130,190,190)-rr(S,T-6,D-S,H/2-46,48,48,48,48)
f('8',U([u8,l8]));f('9',AF.rotate(G['6'][0],180,origin=(D/2+20,H/2)));G['9']=(G['9'][0],D+40);G['9']=(AF.translate(G['9'][0],-20,0),D+40)
q=S*.94
g('.',box(0,0,q,q),q,24,24);g(',',U([box(0,0,q,q),pl((q-70,2),(q,2),(q-44,-120),(q-116,-120))]),q,24,24)
g(':',U([box(0,0,q,q),box(0,330,q,330+q)]),q,24,24);g(';',U([box(0,0,q,q),box(0,330,q,330+q),pl((q-70,2),(q,2),(q-44,-120),(q-116,-120))]),q,24,24)
ap=pl((0,H),(q,H),(q-34,H-240),(34,H-240));g("'",ap,q,16,16);G['’']=G["'"];g('"',U([ap,AF.translate(ap,q+30,0)]),2*q+30,16,16)
g('!',U([box(0,0,q,q),pl((-4,H),(q+4,H),(q-18,206),(18,206))]),q,28,28)
g('?',U([rr(0,300,D-20,H,180,190,150,0)-rr(S-8,H-T-150,D-20-S,H-T,40,40,40,0)-box(-9,290,S+4,H-T-60)-box(-9,290,120,440),box(122,206,122+q,420)])|box(122,0,122+q,q),D-20,12,12)
g('-',box(0,276,210,276+T),210,26,26);g('–',box(0,276,360,276+T),360,26,26);g('+',U([box(0,276,330,276+T),box(165-T/2,276+T/2-165,165+T/2,276+T/2+165)]),330,24,24)
g('/',pl((0,-60),(118,-60),(330,H+40),(212,H+40)),330,6,6)
g('(',rr(0,-80,230,H+60,210,0,0,210)-rr(S-14,20,300,H-40,90,0,0,90),230,24,4);g(')',AF.scale(G['('][0],-1,1,origin=(115,0)),230,4,24)
g('%',U([AF.translate(AF.scale(O,.5,.5,origin=(0,0)),0,H/2),AF.translate(AF.scale(O,.5,.5,origin=(0,0)),330,0),pl((90,0),(180,0),(442,H),(352,H))]),532,18,18)
def dollar():
    s=AF.scale(S_(),1,.86,origin=(0,H/2));m=(W-10)/2;return U([s,box(m-44,H-70,m+44,H+36),box(m-44,-36,m+44,70)])
g('$',dollar(),W-10,20,20)
g('&',U([S_(),box(200,H/2-56,W+50,H/2+56)]),W+50,20,10)
def chev(x):return pl((x,320),(x+130,530),(x+240,530),(x+110,320),(x+240,110),(x+130,110))
g('«',U([chev(0),chev(170)]),410,20,20);g('»',AF.scale(G['«'][0],-1,1,origin=(225,0)),410,20,20)
g('·',box(0,300,q,300+q),q,24,24);G['•']=G['·']
g('#',U([box(0,180,430,270),box(0,440,430,530),dia(60,130,92),dia(230,300,92)]),430,12,12)
# accenti: un taglio obliquo, come una vela
gr=pl((0,0),(104,0),(20,150),(-140,150));ac=AF.scale(gr,-1,1,origin=(0,0))
for ch,b,a in[('À','A',gr),('È','E',gr),('É','E',ac),('Ì','I',gr),('Ò','O',gr),('Ù','U',gr)]:
    s,w=G[b];x0,_,x1,_=s.bounds;mx=(x0+x1)/2;G[ch]=(U([s,AF.translate(a,mx+(-10 if a is gr else 10),H+34)]),w)
tl=pl((-120,0),(-120,70),(-60,110),(30,70),(120,110),(120,40),(60,0),(-30,40));s,w=G['N'];G['Ñ']=(U([s,AF.translate(tl,w/2,H+34)]),w)
for ch,b,a in[('Á','A',ac),('Í','I',ac),('Ó','O',ac),('Ú','U',ac)]:
    s,w=G[b];x0,_,x1,_=s.bounds;G[ch]=(U([s,AF.translate(a,(x0+x1)/2+10,H+34)]),w)
g('…',U([box(0,0,q,q),box(q+44,0,2*q+44,q),box(2*q+88,0,3*q+88,q)]),3*q+88,24,24);g('°',bowl(0,440,230,H,115,66,62),230,14,14);G['“']=G['”']=G['"']
NAMES={'Á':'Aacute','Í':'Iacute','Ó':'Oacute','Ú':'Uacute','…':'ellipsis','°':'degree','“':'quotedbl','”':'quotedbl','.':'period',',':'comma',':':'colon',';':'semicolon',"'":'quotesingle','’':'quoteright','"':'quotedbl','!':'exclam','?':'question','-':'hyphen','–':'endash','+':'plus','/':'slash','(':'parenleft',')':'parenright','%':'percent','$':'dollar','&':'ampersand','«':'guillemotleft','»':'guillemotright','·':'periodcentered','•':'bullet','#':'numbersign','À':'Agrave','È':'Egrave','É':'Eacute','Ì':'Igrave','Ò':'Ograve','Ù':'Ugrave','Ñ':'Ntilde'}
for i,n in enumerate('zero one two three four five six seven eight nine'.split()):NAMES[str(i)]=n
def slits(s):
    y=0;cuts=[]
    for yy,h in[(44,30),(112,26),(178,22),(242,18),(304,14),(364,10)]:cuts.append(box(-300,yy,2000,yy+h))
    return s-U(cuts)
def build(name,fam,tr,out):
    order=['.notdef','space'];cmap={32:'space',160:'space'};gl={};mt={'.notdef':(400,0),'space':(170,0)}
    p=TTGlyphPen(None);gl['.notdef']=p.glyph();gl['space']=TTGlyphPen(None).glyph()
    for ch,(s,w) in G.items():
        n=NAMES.get(ch,ch)
        cmap[ord(ch)]=n
        if ch.lower()!=ch and len(ch.lower())==1:cmap[ord(ch.lower())]=n
        if n in gl:continue
        s=tr(s).simplify(.35);p=TTGlyphPen(None)
        for poly in(s.geoms if hasattr(s,'geoms') else[s]):
            if poly.is_empty or poly.geom_type!='Polygon' or poly.area<30:continue
            for i,ring in enumerate([poly.exterior,*poly.interiors]):
                c=[(round(x),round(y)) for x,y in ring.coords][:-1]
                cw=not ring.is_ccw
                if(i==0)!=cw:c=c[::-1]
                c=[q for j,q in enumerate(c) if q!=c[j-1]]
                if len(c)<3:continue
                p.moveTo(c[0]);[p.lineTo(q) for q in c[1:]];p.closePath()
        order.append(n);gl[n]=p.glyph();mt[n]=(round(w),round(s.bounds[0]))
    fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(order);fb.setupCharacterMap(cmap);fb.setupGlyf(gl)
    fb.setupHorizontalMetrics({k:(v[0],gl[k].xMin if hasattr(gl[k],'xMin') and gl[k].numberOfContours else 0) for k,v in mt.items()});fb.setupHorizontalHeader(ascent=900,descent=-130)
    fb.setupNameTable({'familyName':fam,'styleName':'Regular','fullName':fam,'psName':fam.replace(' ',''),'version':'1.0','copyright':'Disegnato per Leonida, 2026'})
    fb.setupOS2(sTypoAscender=900,sTypoDescender=-130,sTypoLineGap=0,usWinAscent=930,usWinDescent=140,sCapHeight=H,sxHeight=H,usWeightClass=700);fb.setupPost()
    from fontTools.feaLib.builder import addOpenTypeFeaturesFromString as fea
    k=[('L','T',-70),('L','V',-70),('L','Y',-90),('L','O',-12),('L','quoteright',-40),('L','quotesingle',-40),('T','A',-34),('T','O',-16),('T','period',-90),('T','comma',-90),('A','T',-30),('A','V',-18),('A','Y',-30),('V','A',-20),('Y','A',-40),('V','O',-14),('O','V',-14),('Y','O',-24),('P','A',-40),('P','period',-100),('P','comma',-100),('F','A',-44),('F','period',-90),('R','T',-14),('R','V',-10),('K','O',-20),('Z','O',-8),('quoteright','A',-24),('quotesingle','A',-24),('D','A',-8),('O','A',-6),('T','Agrave',-20),('L','Agrave',0)]
    fea(fb.font,'languagesystem DFLT dflt;languagesystem latn dflt;feature kern {'+''.join(f'pos {a} {b} {v};' for a,b,v in k)+'} kern;')
    fb.font.flavor='woff2';fb.save(out)
if __name__=='__main__':
    build('a','Leonida Display',lambda s:s,'leonida.woff2');build('b','Leonida Riga',slits,'leonida-riga.woff2')
    import os;print([os.path.getsize(f) for f in('leonida.woff2','leonida-riga.woff2')])
