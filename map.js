/* ================= MAPPA ================= */
/* il disegno sta in tiles.js; qui si chiedono i tasselli e si mettono sopra nomi e punti */
let MD=null,mapP=null,NM=null,LBL=[];
const RQ=new Map();let rqN=0,wk=null,wkP=null;
const worker=()=>wkP||(wkP=new Promise(ok=>{if(!window.Worker||!window.OffscreenCanvas)return ok(null);try{const w=new Worker('tiles.js'),t=setTimeout(()=>ok(null),4000);w.onerror=()=>{clearTimeout(t);ok(null)};w.onmessage=e=>{const d=e.data;if('ok' in d){clearTimeout(t);wk=d.ok?w:null;ok(wk);return}const r=RQ.get(d.id);RQ.delete(d.id);if(r)d.err?r[1](d.err):r[0]({c:d.b,rough:d.rough})}}catch(e){ok(null)}}));
const ask=q=>worker().then(w=>w?new Promise((a,b)=>{const id=++rqN;RQ.set(id,[a,b]);w.postMessage({id,q})}):renderMap(q));
const GEN=/^(Fermata|Ponte|Gru|Torre di guardia|Edificio del|Parcheggio|Antenna|Torretta|Galleria|Lago|Fiume|Canale|Serbatoio|Chiusa|Passerella|Curva|Garitta|Cibo)/;
function buildLabels(){if(!MD||!NM)return;const seen=new Set(),add=(k,t,x,y,a,b,o)=>LBL.push({k,t,x,y,a,b,...o});LBL=[];
 MD.districts.forEach(d=>{seen.add(d.n);add('d',d.n.toUpperCase(),d.x,d.y,0,2.6)});
 NM.luoghi.forEach(([n,x,y,t])=>{if(seen.has(n)||t==='state'||t==='county'||t==='city')return;seen.add(n);t==='town'||t==='island'?add('t',n,x,y,1.15,11):add('h',n.toUpperCase(),x,y,2.2,11)});
 MD.districts.forEach(d=>add('t',d.n,d.x,d.y,2.6,9));
 MD.hoods.forEach(h=>{if(seen.has(h.n)||h.n==='Leonida')return;seen.add(h.n);add('h',h.n.toUpperCase(),h.x,h.y,2.4,11)});
 NM.acque.forEach(a=>add('w',a[0],a[1],a[2],2.6,40));NM.aeroporti.forEach(a=>add('a',a[0],a[1],a[2],3,60));
 NM.colline.forEach(h=>add('m',h[0],h[1],h[2],2.4,60,{e:h[3]}));NM.stazioni.forEach(h=>add('s',h[0],h[1],h[2],7,99));
 NM.scudi.forEach(h=>add('r',h[0],h[2],h[3],h[1]>=4?1.9:h[1]>=3?2.8:5,60));
 MD.places.forEach(p=>add('p',p[0],p[1],p[2],GEN.test(p[0])?26:9,99));NM.edifici.forEach(p=>add('p',p[0],p[1],p[2],14,99));
 NM.strade.forEach(n=>add('n',n[0],n[2],n[3],6,99,{an:n[4],L:n[5]}));
 const o='dtrwhamspn';LBL.sort((a,b)=>o.indexOf(a.k)-o.indexOf(b.k))}
function loadMap(){if(mapP)return mapP;const j=f=>fetch(f).then(r=>r.json());
 mapP=j('map.json').then(d=>{MD=d;MD.byId={};MD.pts.forEach(p=>MD.byId[p[0]]=p);PICKS.forEach(c=>{if(MD.byId[c.pt])MD.byId[c.pt][4]=c.n});buildLabels();drawMini(true)});
 j('mappa/nomi.json').then(d=>{NM=d;NM.has=new Set(d.pezzi);buildLabels();drawMap();drawMini();
  /* il resto si salva con calma, così la mappa funziona anche senza rete */
  if('serviceWorker' in navigator&&!(navigator.connection&&navigator.connection.saveData)){let i=0;const nx=()=>{if(i<d.pezzi.length)fetch('mappa/'+d.pezzi[i++]+'.json').then(r=>r.arrayBuffer()).then(()=>setTimeout(nx,250),()=>0)};navigator.serviceWorker.ready.then(()=>setTimeout(nx,9000))}});
 overview();return mapP}
const MV={s:1,tx:0,ty:0,w:0,h:0,dpr:1,ctx:null,sel:null,hits:[]};
const BOUNDS={x0:180,y0:180,x1:640,y1:800};
const kindOn=k=>{const v=S.mapKinds[k.k];return v===undefined?!!k.on:v};
function pinsFor(s){
 if(s.boost!=null){const q=QP.filter(z=>z.b===s.boost);if(q.length)return q.map(z=>({x:z.x,y:z.y,r:z.r,item:s,stop:z}))}
 const ids=s.ptIds||(s.ms!=null&&MS[s.ms].pins?MS[s.ms].pins.map(p=>p[0]):[]);
 if(ids.length&&MD){const r=ids.map(id=>MD.byId[id]).filter(Boolean).map(p=>({x:p[2],y:p[3],item:s}));if(r.length)return r}
 return s.x!=null?[{x:s.x,y:s.y,r:s.r,item:s}]:(ids.length&&!MD?[{x:0,y:0,item:s,pending:1}]:[])}
function ctxFromView(v){
 if(v==='oggi'){const its=todayItems(),pts=planPts();return its.length||pts.length?{t:'Da non perdere e la tua lista',from:'oggi',items:its,pts}:null}
 if(v==='missioni'){if(S.misTab==='storia')return{t:'Da non perdere, capitolo '+(curCh()+1),from:'missioni',items:ITEMS.filter(s=>s.ms!=null&&state(s)!=='locked'),kinds:['safehouse']};
  return{t:'Secondarie',from:'missioni',items:sideList().filter(s=>state(s)!=='locked')}}
 if(v==='raccolta'&&racc){const r=RACC.find(x=>x.k===racc);if(racc==='attivita')return{t:r.n,from:'raccolta',kinds:XACT.map(z=>z[0])};if(racc==='auto')return{t:'Auto da prendere',from:'raccolta',pts:CARDS().map(c=>c.pt)};return{t:r.n,from:'raccolta',items:r.items()}}
 return null}

/* veduta d'insieme pronta prima di aprire la mappa: sotto i tasselli non c'è mai il vuoto */
let overC=null,overT='';const OV={x:40,y:40,w:760,h:900,k:1.5};
function overview(){if(overT===THEME)return overC;const th=overT=THEME;ask({s:OV.k,TX:-OV.x*OV.k,TY:-OV.y*OV.k,W:OV.w*OV.k,H:OV.h*OV.k,ls:OV.k,th}).then(({c})=>{if(th!==THEME)return;overC=c;drawMap();if(cur==='oggi')drawHero();drawMini(true)}).catch(()=>setTimeout(()=>{overT='';drawMap()},3000));return overC}
const vtc=new Map(),vtq=new Set();
function askTile(f,ty,tx,k){if(vtq.size>=3||vtq.has(k))return;vtq.add(k);const T=256/2**f,sc=512/T,th=THEME;
 ask({s:sc,TX:-tx*T*sc,TY:-ty*T*sc,W:512,H:512,ls:sc/MV.dpr,th}).then(({c,rough})=>{vtq.delete(k);vtc.set(k,{c,t:performance.now()});if(rough)setTimeout(()=>vtc.delete(k),6000);
  if(vtc.size>110){const it=vtc.entries();for(let i=0;i<30;i++){const[n,o]=it.next().value;vtc.delete(n);if(o.c.close)o.c.close()}}drawMap()}).catch(()=>setTimeout(()=>{vtq.delete(k);drawMap()},3000))}
function paintBase(g,s){g.fillStyle=VST.water;g.fillRect(0,0,MV.w,MV.h);const oc=overview();if(oc)g.drawImage(oc,OV.x*s+MV.tx,OV.y*s+MV.ty,OV.w*s,OV.h*s);const z=s*MV.dpr,f=Math.max(1,Math.min(7,Math.ceil(Math.log2(z))-1)),T=256/2**f,now=performance.now(),q=[];
 const ux0=-MV.tx/s,uy0=-MV.ty/s,ux1=(MV.w-MV.tx)/s,uy1=(MV.h-MV.ty)/s,cx=(ux0+ux1)/2/T-.5,cy=(uy0+uy1)/2/T-.5,K=(f,y,x)=>THEME+f+'/'+y+'/'+x;let live=false;
 for(let ty=Math.floor(uy0/T);ty<=Math.floor(uy1/T);ty++)for(let tx=Math.floor(ux0/T);tx<=Math.floor(ux1/T);tx++){const k=K(f,ty,tx),c=vtc.get(k),X=tx*T*s+MV.tx,Y=ty*T*s+MV.ty,D=T*s+.5,al=c?RM()?1:Math.min(1,(now-c.t)/200):0;
  if(!c)q.push([Math.hypot(tx-cx,ty-cy),ty,tx,k]);else{vtc.delete(k);vtc.set(k,c)}
  if(al<1){if(c)live=true;/* sotto, intanto: i quattro figli se si sta tornando indietro, o il tassello più grande */
   for(let up=1;up<f;up++){const p=vtc.get(K(f-up,ty>>up,tx>>up));if(p){const n=2**up,sz=512/n;g.drawImage(p.c,(tx%n+n)%n*sz,(ty%n+n)%n*sz,sz,sz,X,Y,D,D);break}}
   for(let i=0;i<4;i++){const p=vtc.get(K(f+1,ty*2+(i>>1),tx*2+(i&1)));if(p)g.drawImage(p.c,X+(i&1)*T*s/2,Y+(i>>1)*T*s/2,T*s/2+.5,T*s/2+.5)}}
  if(c){g.globalAlpha=al;g.drawImage(c.c,X,Y,D,D);g.globalAlpha=1}}
 q.sort((a,b)=>a[0]-b[0]);if(!MV.fly)q.slice(0,3).forEach(e=>askTile(f,e[1],e[2],e[3]));else if(q[0])askTile(f,q[0][1],q[0][2],q[0][3]);if(live)drawMap()}
let rq=false;function drawMap(){if(rq)return;rq=true;requestAnimationFrame(()=>{rq=false;paint()})}
function paint(){const c=$('mapCv');if(!c||cur!=='mappa')return;const g=c.getContext('2d');g.setTransform(MV.dpr,0,0,MV.dpr,0,0);const s=MV.s;paintBase(g,s);if(!MD)return;
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';MV.hits=[];
 if('letterSpacing' in g)g.letterSpacing='0px';
 const T=performance.now(),bq=RM()||!MV.born?1:(T-MV.born)/420,pq=RM()||!MV.pulse?1:(T-MV.pulse)/900,back=q=>q<=0?0:q>=1?1:1+2.4*Math.pow(q-1,3)+1.4*Math.pow(q-1,2),pulse=(X,Y,R,col)=>{if(pq<0||pq>=1)return;const e=1-Math.pow(1-pq,3);g.globalAlpha=(1-pq)*.7;g.beginPath();g.arc(X,Y,R+30*e,0,7);g.lineWidth=3.5*(1-pq)+.5;g.strokeStyle=col;g.stroke();g.globalAlpha=1};if(bq<2.2||pq<1)drawMap();
 // punti della mappa
 const ctx=MV.ctx,kset=ctx?new Set(ctx.kinds||[]):null;
 const pset=ctx&&ctx.pts?new Set(ctx.pts):null;
 MD.pts.forEach(p=>{const k=MD.kinds[p[1]];if(ctx?!(kset.has(k.k)||(pset&&pset.has(p[0]))):!kindOn(k))return;const X=p[2]*s+MV.tx,Y=p[3]*s+MV.ty;if(X<-10||Y<-10||X>MV.w+10||Y>MV.h+10)return;
  const fd=!!S.found[p[0]],sel=MV.sel===p[0],pl=S.plan['pt:'+p[0]],gq=MV.bornK&&MV.bornK!==k.k?1:back(bq-((X+Y)/(MV.w+MV.h))*.8),r=(sel?9:ctx?(s>3?6:4.5):Math.max(1.5,Math.min(6,1.1+s*.52)))*gq;if(r<.2)return;if(sel)pulse(X,Y,r+2,VST.plan);
  g.beginPath();g.arc(X,Y,r+Math.min(1.6,r*.32),0,7);g.fillStyle=VST.pin;g.fill();g.beginPath();g.arc(X,Y,r,0,7);g.fillStyle=fd?VST.found:k.c;g.fill();
  if(pl){g.beginPath();g.arc(X,Y,r+4.5,0,7);g.lineWidth=2;g.strokeStyle=VST.plan;g.stroke()}
  if(ctx||r>3)MV.hits.push([X,Y,{pt:p}])});
 drawLabels(g,s);g.textAlign='center';
 // segnaposto del contesto
 if(ctx&&ctx.items){const order={lost:0,done:1,locked:2,open:3,risk:4};const pins=ctx.items.flatMap(it=>pinsFor(it)).filter(p=>!p.pending).sort((a,b)=>order[state(a.item)]-order[state(b.item)]);
  const lu=[];pins.reverse().sort((a,b)=>(ctx.focus===b.item.id)-(ctx.focus===a.item.id));
  pins.forEach((p,pi)=>{const gq=back(bq-Math.min(pi,18)*.06);if(gq<=.02)return;const X=p.x*s+MV.tx,Y=p.y*s+MV.ty;if(X<-60||Y<-60||X>MV.w+60||Y>MV.h+60)return;const st=state(p.item),col=VST.st[st],foc=ctx.focus===p.item.id,pl=S.plan[p.item.id]&&st!=='done';
   if(p.r){g.beginPath();g.arc(X,Y,p.r*s,0,7);g.fillStyle=col+'1f';g.fill();g.setLineDash([6,5]);g.lineWidth=1.6;g.strokeStyle=col;g.stroke();g.setLineDash([])}
   const R=(foc?15:st==='done'||st==='lost'?9:12)*gq;if(foc)pulse(X,Y,R+3,col);g.beginPath();g.arc(X,Y+1.5,R+2.5,0,7);g.fillStyle='rgba(27,34,51,.18)';g.fill();g.beginPath();g.arc(X,Y,R+2.5,0,7);g.fillStyle=VST.pin;g.fill();g.beginPath();g.arc(X,Y,R,0,7);g.fillStyle=col;g.fill();
   if(pl){g.beginPath();g.arc(X,Y,R+6,0,7);g.lineWidth=2.5;g.strokeStyle=VST.plan;g.stroke()}
   g.fillStyle=VST.on;g.font=`700 ${R>11?13:11}px Familjen,sans-serif`;if(st==='done'){g.beginPath();g.moveTo(X-3.6,Y+.4);g.lineTo(X-.9,Y+3.2);g.lineTo(X+4,Y-3);g.lineWidth=2.2;g.lineCap='round';g.strokeStyle=VST.on;g.stroke()}else g.fillText(p.stop?p.stop.n:st==='risk'?'!':'',X,Y+.5);
   if(gq>.7&&(foc||s>1.7||st==='risk'||pins.length<=6)){g.globalAlpha=Math.min(1,(gq-.7)*4);const lab=veiled(p.item)?'Missione futura':iTitle(p.item);g.font='600 12.5px Familjen,sans-serif';const w=g.measureText(lab).width+16,ly=Y-R-17;if(!lu.some(u=>Math.abs(u[0]-X)<(u[2]+w)/2+2&&Math.abs(u[1]-ly)<24)){lu.push([X,ly,w]);g.fillStyle=VST.pill;g.beginPath();if(g.roundRect)g.roundRect(X-w/2,ly-11,w,22,11);else g.rect(X-w/2,ly-11,w,22);g.fill();g.fillStyle=VST.pillT;g.fillText(lab,X,ly+.5)}g.globalAlpha=1}
   MV.hits.push([X,Y,{pin:p},R+6])})}
 g.textBaseline='alphabetic'}

/* nomi: compaiono e spariscono in dissolvenza, non si toccano mai tra loro */
const LF={d:'400 16px Leonida',t:'400 15px Leonida',h:'400 12.5px Leonida',w:'italic 500 12px Familjen',a:'600 11.5px Familjen',m:'600 11.5px Familjen',s:'600 11.5px Familjen',p:'500 12px Familjen',n:'600 10.5px Familjen',r:'700 10px Familjen'},LW=new Map();
function drawLabels(g,s){const used=[],free=(x,y,w,h)=>{for(const u of used)if(Math.abs(u[0]-x)<u[2]+w&&Math.abs(u[1]-y)<u[3]+h)return false;used.push([x,y,w,h]);return true};let lk='';
 for(const l of LBL){if(s<l.a||s>l.b)continue;const X=l.x*s+MV.tx,Y=l.y*s+MV.ty;if(X<-90||Y<-20||X>MV.w+90||Y>MV.h+20)continue;
  if(lk!==l.k){lk=l.k;g.font=LF[l.k]+',sans-serif';if('letterSpacing' in g)g.letterSpacing=l.k==='d'?'1.6px':l.k==='h'?'1.1px':l.k==='n'?'.4px':'0px'}
  const key=l.k+l.t;let w=LW.get(key);if(w===undefined){w=g.measureText(l.t).width/2;LW.set(key,w)}
  const al=Math.min(1,l.a?(s/l.a-1)/.16:1,(l.b/s-1)/.12);if(al<=.03)continue;
  if(l.k==='n'){if(w*2+8>l.L*s*1.04)continue;const c=Math.abs(Math.cos(l.an)),n=Math.abs(Math.sin(l.an));if(!free(X,Y,w*c+5,w*n+6))continue;g.save();g.globalAlpha=al;g.translate(X,Y);g.rotate(l.an);g.lineWidth=3;g.strokeStyle=VST.halo;g.strokeText(l.t,0,.5);g.fillStyle=VST.street;g.fillText(l.t,0,.5);g.restore();continue}
  if(l.k==='r'){if(!free(X,Y,w+16,12))continue;g.globalAlpha=al;g.beginPath();if(g.roundRect)g.roundRect(X-w-5,Y-7.5,w*2+10,15,[3,3,7,7]);else g.rect(X-w-5,Y-7.5,w*2+10,15);g.fillStyle=VST.shield;g.fill();g.lineWidth=1.4;g.strokeStyle=VST.shieldT;g.stroke();g.fillStyle=VST.shieldT;g.fillText(l.t,X,Y+.7);g.globalAlpha=1;continue}
  const mk=l.k==='m'||l.k==='s'||l.k==='a',oy=mk?12:0;if(!free(X,Y+oy*.6,w+5,mk?14:9))continue;g.globalAlpha=al;const C=l.k==='w'?VST.water2:l.k==='p'?VST.place:l.k==='t'||l.k==='d'?VST.place:VST.area;
  if(mk){g.fillStyle=C;g.strokeStyle=VST.halo;g.lineWidth=2.5;g.beginPath();if(l.k==='m'){g.moveTo(X-5,Y+3);g.lineTo(X,Y-5);g.lineTo(X+5,Y+3);g.closePath()}else if(l.k==='s'){g.rect(X-4,Y-4,8,8)}else{g.moveTo(X,Y-6);g.lineTo(X+5,Y+4);g.lineTo(X,Y+1.6);g.lineTo(X-5,Y+4);g.closePath()}g.stroke();g.fill()}
  g.lineWidth=3.5;g.strokeStyle=VST.halo;g.strokeText(l.t,X,Y+oy);g.fillStyle=C;g.fillText(l.t,X,Y+oy);g.globalAlpha=1}
 g.globalAlpha=1;if('letterSpacing' in g)g.letterSpacing='0px'}

/* vista e gesti */
function sizeCv(){const c=$('mapCv');MV.dpr=Math.min(2,devicePixelRatio||1);MV.w=c.clientWidth;MV.h=c.clientHeight;c.width=MV.w*MV.dpr;c.height=MV.h*MV.dpr}
const clampS=s=>Math.max(.45,Math.min(90,s));
function clampView(){const pad=MV.w*.5;MV.tx=Math.min(pad-BOUNDS.x0*MV.s,Math.max(MV.w-pad-BOUNDS.x1*MV.s,MV.tx));MV.ty=Math.min(MV.h*.5-BOUNDS.y0*MV.s,Math.max(MV.h*.5-BOUNDS.y1*MV.s,MV.ty))}
function topPad(){const b=$('mapBar');return b?b.offsetTop+b.offsetHeight+14:20}
function viewFor(x0,y0,x1,y1){const top=topPad()+20,bot=110,sd=34,W=MV.w-2*sd,H=Math.max(140,MV.h-top-bot);const s=clampS(Math.min(14,W/Math.max(1,x1-x0),H/Math.max(1,y1-y0)));return{s,cx:(x0+x1)/2,cy:(y0+y1)/2,oy:top+H/2-MV.h/2}}
let flyA=null,zoomG=null;
/* volo tra due punti: si allontana quanto basta, poi scende (van Wijk e Nuij) */
function flyTo(t,D){cancelAnimationFrame(flyA);MV.fly=false;zoomG=null;const s1=clampS(t.s),c0=[(MV.w/2-MV.tx)/MV.s,(MV.h/2-MV.ty)/MV.s],c1=[t.cx,t.cy-(t.oy||0)/s1],w0=MV.w/MV.s,w1=MV.w/s1,dx=c1[0]-c0[0],dy=c1[1]-c0[1],d1=Math.hypot(dx,dy),rho=1.25,r2=rho*rho;let at,L;
 if(d1<w0*1e-3){L=Math.abs(Math.log(w1/w0))/rho;at=k=>[k,w0*Math.exp(Math.log(w1/w0)*k)]}
 else{const b0=(w1*w1-w0*w0+r2*r2*d1*d1)/(2*w0*r2*d1),b1=(w1*w1-w0*w0-r2*r2*d1*d1)/(2*w1*r2*d1),r0=Math.log(Math.sqrt(b0*b0+1)-b0),r1=Math.log(Math.sqrt(b1*b1+1)-b1);L=(r1-r0)/rho;at=k=>{const s=k*L,c=Math.cosh(r0);return[w0/(r2*d1)*(c*Math.tanh(rho*s+r0)-Math.sinh(r0)),w0*c/Math.cosh(rho*s+r0)]}}
 L=Math.abs(L);if(L<.004&&d1*s1<2){drawMap();return 0}D=RM()?1:Math.max(420,Math.min(1250,380+L*330));if(D>600)Sound.play('fly',{v:Math.min(1.3,D/900)});
 const t0=performance.now(),step=now=>{const q=Math.min(1,(now-t0)/D),p=Math.pow(q,.82),k=p*p*p*(p*(p*6-15)+10),[u,w]=at(k),s=MV.w/w;MV.s=s;MV.tx=MV.w/2-(c0[0]+dx*u)*s;MV.ty=MV.h/2-(c0[1]+dy*u)*s;MV.fly=q<1;paint();if(q<1)flyA=requestAnimationFrame(step)};flyA=requestAnimationFrame(step);return D}
/* zoom: il punto sotto il dito resta fermo */
function zoomBy(f,x=MV.w/2,y=MV.h/2,D=360){cancelAnimationFrame(flyA);MV.fly=false;const s0=MV.s,s1=clampS((zoomG||s0)*f),ux=(x-MV.tx)/s0,uy=(y-MV.ty)/s0,t0=performance.now();if(Math.abs(s1/s0-1)<.002){zoomG=null;return false}zoomG=s1;if(RM())D=1;
 const step=now=>{const q=Math.min(1,(now-t0)/D),k=1-Math.pow(1-q,3.4);MV.s=s0*Math.pow(s1/s0,k);MV.tx=x-ux*MV.s;MV.ty=y-uy*MV.s;clampView();paint();if(q<1)flyA=requestAnimationFrame(step);else zoomG=null};flyA=requestAnimationFrame(step);return true}
/* all'arrivo il segnaposto batte un colpo e si apre la scheda; se intanto sposti la mappa, niente */
function arrive(D,f){const id=arrive.n=(arrive.n||0)+1;setTimeout(()=>{if(id!==arrive.n||cur!=='mappa'||sheetOn())return;MV.pulse=performance.now();Sound.play('pin');hush=1;deep(f);hush=0;drawMap()},D*.82)}
let mapInit=false;
function mapEnter(ctx){loadMap().then(()=>{sizeCv();if(!mapInit){mapInit=true;const v=viewFor(BOUNDS.x0+30,BOUNDS.y0+20,BOUNDS.x1-40,BOUNDS.y1-20);MV.s=v.s;MV.tx=MV.w/2-v.cx*v.s;MV.ty=MV.h/2-v.cy*v.s;bindGestures()}
 MV.ctx=ctx||null;MV.sel=null;MV.bornK='';MV.born=performance.now()+(ctx?240:60);renderBar();if(cur==='mappa')anim($('mapCv'),[{opacity:0},{opacity:1}],{duration:260});
 if(ctx){let pts=[];(ctx.items||[]).forEach(it=>pinsFor(it).forEach(p=>{if(!p.pending)pts.push([p.x,p.y])}));if(ctx.pts)ctx.pts.forEach(id=>{const p=MD.byId[id];if(p)pts.push([p[2],p[3]])});
  if(ctx.focusPt){const p=MD.byId[ctx.focusPt];if(p){const D=flyTo({s:clampS(Math.max(MV.s,6)),cx:p[2],cy:p[3],oy:-(MV.h*.2)});arrive(D,()=>openVehicle(p));return}}
  if(ctx.kinds&&!(ctx.items&&ctx.items.length))MD.pts.forEach(p=>{if(ctx.kinds.includes(MD.kinds[p[1]].k))pts.push([p[2],p[3]])});
  if(ctx.focus){const it=IT[ctx.focus],p=pinsFor(it)[0];if(p&&!p.pending){const s=clampS(Math.max(MV.s,p.r?3.2:5));const D=flyTo({s,cx:p.x,cy:p.y,oy:-(MV.h*.2)});arrive(D,()=>openItem(it.id,p.stop));return}}
  if(pts.length){const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);flyTo(viewFor(Math.min(...xs)-6,Math.min(...ys)-6,Math.max(...xs)+6,Math.max(...ys)+6));return}}
 drawMap()})}
function bindGestures(){const c=$('mapCv'),P=new Map();let last=null,vel=[0,0],tStart=0,moved=0,pinch=null,lastTap=0,inert=null;
 const now=()=>performance.now();
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);cancelAnimationFrame(flyA);MV.fly=false;zoomG=null;arrive.n=(arrive.n||0)+1;cancelAnimationFrame(inert);P.set(e.pointerId,{x:e.offsetX,y:e.offsetY});if(P.size===1){last={x:e.offsetX,y:e.offsetY,t:now()};vel=[0,0];tStart=now();moved=0}else if(P.size===2){const [a,b]=[...P.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:MV.s,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};moved=99}});
 c.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
  if(P.size===2&&pinch){const [a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2,ns=clampS(pinch.s*d/pinch.d),ux=(pinch.mx-MV.tx)/MV.s,uy=(pinch.my-MV.ty)/MV.s;MV.s=ns;MV.tx=mx-ux*ns;MV.ty=my-uy*ns;pinch.mx=mx;pinch.my=my;clampView();drawMap();return}
  if(P.size===1&&last){const dx=e.offsetX-last.x,dy=e.offsetY-last.y,t=now(),dt=Math.max(1,t-last.t);moved+=Math.abs(dx)+Math.abs(dy);MV.tx+=dx;MV.ty+=dy;vel=[dx/dt,dy/dt];last={x:e.offsetX,y:e.offsetY,t};clampView();drawMap()}});
 const end=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size===1){const v=[...P.values()][0];last={x:v.x,y:v.y,t:now()};pinch=null;return}if(P.size)return;pinch=null;
  if(moved<8&&now()-tStart<350){const t=now();if(t-lastTap<300){zoomBy(2.2,e.offsetX,e.offsetY)&&Sound.play('zin');lastTap=0}else{lastTap=t;tap(e.offsetX,e.offsetY)}return}
  let [vx,vy]=vel;if(Math.hypot(vx,vy)>.15&&now()-last.t<80){let lt=now();const run=t=>{const dt=t-lt;lt=t;vx*=Math.pow(.952,dt/16);vy*=Math.pow(.952,dt/16);MV.tx+=vx*dt;MV.ty+=vy*dt;clampView();paint();if(Math.hypot(vx,vy)>.02)inert=requestAnimationFrame(run)};inert=requestAnimationFrame(run)}};
 c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
 c.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.pow(1.0018,-e.deltaY*(e.deltaMode?40:1)),e.offsetX,e.offsetY,180)},{passive:false});
 addEventListener('resize',()=>{if(cur==='mappa'){sizeCv();drawMap()}});
 $('zIn').onclick=()=>Sound.play(zoomBy(2)?'zin':'none');$('zOut').onclick=()=>Sound.play(zoomBy(.5)?'zout':'none');
 $('zFit').onclick=()=>flyTo(viewFor(BOUNDS.x0+30,BOUNDS.y0+20,BOUNDS.x1-40,BOUNDS.y1-20));
 $('mapLayers').onclick=openLayers}
function tap(x,y){let best=null,bd=1e9;MV.hits.forEach(([X,Y,o,r])=>{const d=Math.hypot(X-x,Y-y);if(d<(r||18)&&d<=bd){bd=d;best=o}});
 if(!best){closeSheet();return}
 Sound.play('pin',{pan:(x/MV.w-.5)*1.3});MV.pulse=performance.now();hush=1;setTimeout(()=>hush=0,0);
 if(best.pin){const p=best.pin;MV.ctx.focus=p.item.id;drawMap();closeSheet(true);deep(()=>openItem(p.item.id,p.stop))}else{closeSheet(true);deep(()=>openPoint(best.pt))}}
function openPoint(p){if(!p)return;if(MD.kinds[p[1]].k==='vehicle'){openVehicle(p);drawMap();return}MV.sel=p[0];drawMap();const k=MD.kinds[p[1]],safe=SAFES.find(x=>(x[4]||[]).includes(p[0])),id=esc(p[0]);
 sheet(`<h3>${esc(p[4])}</h3><p class="where">${esc(p[5]||k.n)}</p>${safe&&safe[3]?codeBox(safe[1]):''}${p[6]?`<p>${linkify(p[6])}</p>`:''}${mini(p[2],p[3],'',id)}${acts({done:!!S.found[p[0]],doneA:'ptfound',doneT:'Trovato',plan:!!S.plan['pt:'+p[0]],planA:'ptplan',id})}`)}
function openLayers(){sheet(`<h3>Cosa mostrare sulla mappa</h3><div class="kinds">${MD.kinds.map((k,i)=>{const n=MD.pts.filter(p=>p[1]===i).length,on=kindOn(k);return`<button class="${on?'on':''}" aria-pressed="${on}" data-a="kind" data-k="${k.k}"><i style="background:${k.c}"></i>${esc(k.n)}<span class="num">${n}</span></button>`}).join('')}</div>`)}

/* barra in alto: ricerca e contesto */
function renderBar(){const c=MV.ctx,bk=c&&TABS.some(t=>t[0]===c.from);
 $('mapBar').innerHTML=c?`<div class="ctx">${bk?`<button class="ib" data-a="mapback" aria-label="Torna indietro">${ic('back')}</button>`:''}<b>${esc(c.t)}</b><button class="btn soft small" data-a="ctxall">Tutta la mappa</button></div>`
 :`<button class="searchb" data-a="find">${ic('search')}<span>${esc(MV.note||'Cerca missioni, auto, codici, luoghi')}</span></button>`}
const SYN=[[/resistenz|stamina|fiato/,'Resistenza'],[/salute|vita\b|cuore/,'Salute'],[/focus|mira/,'Focus'],[/forza|muscol/,'Forza']];
function norm(t){return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function query(q){q=norm(q).trim();const R={title:'Risultati',items:[],kinds:[],pts:null,words:[]};if(!q)return R;
 const missing=/manca|mancan|ancora|non ho|da fare/.test(q);let items=[],kinds=[],title='Risultati';
 SYN.forEach(([re,stat])=>{if(re.test(q)){items.push(...ITEMS.filter(s=>s.boost!=null&&BOOSTS[s.boost].stat.includes(stat)));title='Potenziamenti: '+stat.toLowerCase()}});
 if(!items.length&&/potenziament|upgrade|boost/.test(q)){items=ITEMS.filter(s=>s.boost!=null);title='Tutti i potenziamenti'}
 if(/perd|rischio|non ritorno|scaden|tempo/.test(q)){items.push(...ITEMS.filter(s=>['risk','open'].includes(state(s))&&(fields(s).until||fields(s).timed)));title='Da non perdere'}
 if(/lista|segnat/.test(q)){items.push(...ITEMS.filter(s=>S.plan[s.id]));title='La tua lista'}
 CATS.forEach(c=>{if(c.k!=='attivita'&&c.k!=='bottino'&&q.includes(norm(c.n).slice(0,-1))){items.push(...ITEMS.filter(s=>s.c===c.k));title=c.n}});
 if(/cass[ae]f/.test(q)){kinds.push('safe');items.push(...ITEMS.filter(s=>s.code));title='Casseforti'}if(/blindat|antiproiettile/.test(q))return Object.assign(R,{title:'Auto blindate',pts:ARMOR.map(c=>c.pt)});if(/furgon|camion|pick.?up|borse/.test(q))return Object.assign(R,{title:'Mezzi da carico per i colpi',pts:TRUCKS.map(c=>c.pt)});if(/auto da|da tenere/.test(q))return Object.assign(R,{title:'Auto da prendere',pts:CARDS().map(c=>c.pt)});if(/orolog/.test(q))kinds.push('watch');
 if(MD)MD.kinds.forEach(k=>{const n=norm(k.n);if(n.length>3&&(q.includes(n)||n.split(' ').some(w=>w.length>5&&q.includes(w.slice(0,-1)))))kinds.push(k.k)});
 const words=q.split(/\s+/).filter(w=>w.length>2&&!/^(dov|dove|fammi|vedere|mostra|missioni|missione|che|mi|per|del|della|dei|delle|le|il|la|gli|cosa)$/.test(w));
 if(!items.length&&!kinds.length&&words.length){items=ITEMS.filter(s=>{const t=norm(s.n+' '+s.g+' '+(s.pl||''));return words.every(w=>t.includes(w))});if(items.length)title=items.length===1?items[0].n:'Risultati'}
 if(missing)items=items.filter(s=>!['done','lost'].includes(state(s)));
 return Object.assign(R,{title,items:[...new Set(items)].filter(s=>!veiled(s)),kinds:[...new Set(kinds)],words})}
function search(q){const R=query(q),words=R.words,items=R.items.filter(s=>pinsFor(s).length),kinds=R.kinds,title=R.title;MV.note='';
 if(R.pts){mapEnter({t:title,from:'Ricerca',pts:R.pts});return}
 if(items.length||kinds.length){closeSheet(true);mapEnter({t:title,from:'Ricerca',items,kinds,focus:items.length===1&&!kinds.length?items[0].id:null});return}
 // luoghi e punti per nome
 const pl=[...MD.places.map(p=>({n:p[0],x:p[1],y:p[2],z:9})),...MD.hoods.map(h=>({n:h.n,x:h.x,y:h.y,z:3.5})),...MD.districts.map(d=>({n:d.n,x:d.x,y:d.y,z:1.8}))].find(p=>words.length&&words.every(w=>norm(p.n).includes(w)));
 if(pl){MV.ctx=null;MV.born=performance.now()+200;renderBar();flyTo({s:pl.z,cx:pl.x,cy:pl.y});return}
 const pt=MD.pts.find(p=>words.length&&words.every(w=>norm(p[4]).includes(w)));
 if(pt){MV.ctx=null;MV.born=performance.now()+200;renderBar();const D=flyTo({s:6,cx:pt[2],cy:pt[3],oy:-(MV.h*.2)});arrive(D,()=>openPoint(pt));return}
 MV.ctx=null;MV.note='Niente sulla mappa con queste parole';Sound.play('none');renderBar()}

/* ritaglio di mappa dentro le schede */
function drawMini(fresh){document.querySelectorAll('.mini canvas').forEach(c=>{if(!MD)return;const W=c.clientWidth,H=c.clientHeight,d=Math.min(2,devicePixelRatio||1),x=+c.dataset.x,y=+c.dataset.y,s=4.6,TX=W/2-x*s,TY=H*.46-y*s;if(!W)return;
 const put=im=>{c.width=W*d;c.height=H*d;const g=c.getContext('2d');g.fillStyle=VST.water;g.fillRect(0,0,W*d,H*d);im(g);miniTop(c,g,W,H,d,s,TX,TY)};
 if(fresh&&overC){put(g=>g.drawImage(overC,(OV.x*s+TX)*d,(OV.y*s+TY)*d,OV.w*s*d,OV.h*s*d));anim(c,[{opacity:0,transform:'scale(1.16)'},{opacity:1,transform:'none'}],{duration:560,delay:60})}
 ask({s:s*d,TX:TX*d,TY:TY*d,W:Math.round(W*d),H:Math.round(H*d),ls:s,th:THEME}).then(r=>{if(c.isConnected)put(g=>g.drawImage(r.c,0,0))}).catch(()=>0)})}
function miniTop(c,g,W,H,d,s,TX,TY){const x=+c.dataset.x,y=+c.dataset.y,r=+c.dataset.r;g.setTransform(d,0,0,d,0,0);
  g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const u=[[W/2,H*.46,26]];[...MD.districts,...MD.hoods].forEach(h=>{const X=h.x*s+TX,Y=h.y*s+TY;g.font='600 13px Familjen,sans-serif';const w=g.measureText(h.n).width/2;if(X-w<6||X+w>W-6||Y<12||Y>H-14||u.some(q=>Math.abs(q[0]-X)<q[2]+w+4&&Math.abs(q[1]-Y)<19))return;u.push([X,Y,w]);g.lineWidth=3.5;g.strokeStyle=VST.halo;g.strokeText(h.n,X,Y);g.fillStyle=VST.place;g.fillText(h.n,X,Y)});
  const X=W/2,Y=H*.46;if(r){g.beginPath();g.arc(X,Y,Math.max(14,r*s),0,7);g.fillStyle=VST.plan+'33';g.fill()}g.beginPath();g.arc(X,Y,11,0,7);g.fillStyle=VST.pin;g.fill();g.beginPath();g.arc(X,Y,8,0,7);g.fillStyle=VST.plan;g.fill();}

/* anteprima viva: il pezzo di Leonida dove si trovano le cose da fare */
let heroC=null,heroK='';
function drawHero(){const box=$('hero');if(!box||!MD)return;const W=box.clientWidth,H=box.clientHeight,dpr=Math.min(2,devicePixelRatio||1);if(!W)return;
 const pins=[...todayItems().map(it=>({id:it.id,n:iTitle(it),risk:state(it)==='risk',a:'iopen',p:pinsFor(it).find(p=>!p.pending)})),...planPts().map(i=>MD.byId[i]).filter(Boolean).map(p=>({id:p[0],n:(CARD[p[0]]||[])[1]||p[4],a:'popen',p:{x:p[2],y:p[3]}}))].filter(x=>x.p);
 let v={s:2.3,cx:500,cy:490};
 if(pins.length){const xs=pins.map(x=>x.p.x),ys=pins.map(x=>x.p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);v={s:Math.max(.62,Math.min(4.5,(W-110)/Math.max(1,x1-x0),(H-120)/Math.max(1,y1-y0))),cx:(x0+x1)/2,cy:(y0+y1)/2}}
 const cyS=H*.47,TX=W/2-v.cx*v.s,TY=cyS-v.cy*v.s,k=[W,H,v.s.toFixed(2),v.cx|0,v.cy|0,THEME].join();
 const c=$('heroCv');
 /* prima la veduta già pronta, poi il dettaglio quando il movimento è finito */
 const put=(im,x,y,w,h)=>{c.width=W*dpr;c.height=H*dpr;const g=c.getContext('2d');g.fillStyle=VST.water;g.fillRect(0,0,c.width,c.height);g.drawImage(im,x,y,w,h)};
 if(heroK===k&&heroC)put(heroC,0,0,W*dpr,H*dpr);else{if(overview())put(overC,(OV.x*v.s+TX)*dpr,(OV.y*v.s+TY)*dpr,OV.w*v.s*dpr,OV.h*v.s*dpr);
  clearTimeout(drawHero.t);drawHero.t=setTimeout(()=>ask({s:v.s*dpr,TX:TX*dpr,TY:TY*dpr,W:Math.round(W*dpr),H:Math.round(H*dpr),ls:v.s,th:THEME}).then(r=>{heroC=r.c;heroK=k;if(cur==='oggi'&&c.isConnected)put(heroC,0,0,W*dpr,H*dpr)}).catch(()=>0),900)}
 const hf=!box.dataset.d;box.dataset.d=1;const used=[];$('heroPins').innerHTML=pins.map(({id,n,risk,a,p},i)=>{const X=p.x*v.s+TX,Y=p.y*v.s+TY,lw=Math.min(170,n.length*7.4+20),lx=Math.max(12+lw/2,Math.min(W-12-lw/2,X)),ok=Y>8&&Y<H-40&&!used.some(u=>Math.abs(u[0]-lx)<(u[2]+lw)/2+4&&Math.abs(u[1]-Y)<40);if(ok)used.push([lx,Y,lw]);
  return`<button class="hp ${risk?'risk':''}" style="left:${X}px;top:${Y}px;--i:${i}" data-a="${a}" data-id="${esc(id)}" aria-label="${esc(n)}"></button>${ok?`<span class="hl" style="left:${lx}px;top:${Y+17}px;--i:${i}">${esc(n)}</span>`:''}`}).join('');if(hf)$('heroPins').querySelectorAll('.hp,.hl').forEach(e=>{const i=+e.style.getPropertyValue('--i');anim(e,e.classList.contains('hp')?[{opacity:0,scale:'.3',translate:'0 -16px'},{opacity:1,scale:'1',translate:'0 0'}]:[{opacity:0},{opacity:1}],spring('pop',{delay:160+i*70}))})}
