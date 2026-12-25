/* ================= DISEGNO DELLA MAPPA =================
   Gira in un processo a parte (worker), così trascinare e ingrandire resta fluido; se il telefono non può, gira nella pagina.
   0.json è tutta Leonida semplificata, x_y.json i riquadri con ogni strada e ogni edificio. Li produce src/mappa.py. */
const canvas=(w,h)=>{if(typeof document==='undefined')return new OffscreenCanvas(w,h);const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let VEC=null,baseP=null;const CK=new Map();
function decode(d){const Q=d.Q,o={};for(const k in d){if(k==='Q')continue;const ln=typeof d[k][0][0]==='number';o[k]=d[k].map(e=>{const r=(ln?[e]:e).map(a=>{const f=new Float32Array(a.length);let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];f[i]=x/Q;f[i+1]=y/Q}return f});let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const a=r[0];for(let i=0;i<a.length;i+=2){const x=a[i],y=a[i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return{b:[x0,y0,x1,y1],r}})}return o}
/* disegno vettoriale a tasselli */
const PAL={
 light:{water:'#7fcbc9',shallow:'#a4dcd5',land:'#fdeae6',shore:'#fff7f2',park:'#c9e2bd',sand:'#ffe0b8',scrub:'#dbe8c9',scrubT:'#a9c796',wet:'#c3e0cf',wetT:'#7fb9ab',farm:'#f0e6b4',urban:'#fadfdc',com:'#f9d3d3',ind:'#e8d6de',paved:'#f3d3d6',shade:'rgba(122,63,99,.22)',street:'#6d3a58',water2:'#2b7d84',shield:'#fff7f2',shieldT:'#a8451f',run:'#d9c3cd',building:'#eac3ca',bstroke:'#dbadb8',casing:'#e6bcc4',road:'#fffaf7',hw:'#ff9f7d',rail:'#c79aa9',halo:'rgba(255,247,243,.94)',place:'#2a0f2e',area:'#7a3f63',pin:'#fff6f3',pill:'rgba(255,246,243,.97)',pillT:'#2a0f2e',plan:'#d11f62',found:'#dcbcc4',on:'#ffffff',
  st:{risk:'#b5470b',open:'#0b6780',locked:'#9a7c92',done:'#0d7f78',lost:'#d3b7c1'}},
 dark:{water:'#0e2a3a',shallow:'#13394a',land:'#2b1839',shore:'#6d3a72',park:'#1f4043',sand:'#54344a',scrub:'#23323f',scrubT:'#365a55',wet:'#1b3b45',wetT:'#357476',farm:'#4a3b40',urban:'#341d44',com:'#43234a',ind:'#33264a',paved:'#40264f',shade:'rgba(8,3,14,.5)',street:'#e9c3dc',water2:'#6fc3cf',shield:'#2b1839',shieldT:'#ffb08f',run:'#54405f',building:'#4c2c5c',bstroke:'#633a72',casing:'#1d0f29',road:'#7a4a84',hw:'#ff8f6b',rail:'#7b5488',halo:'rgba(22,13,29,.92)',place:'#fbeaf0',area:'#d6a9cb',pin:'#160d1d',pill:'rgba(36,22,48,.97)',pillT:'#fbeaf0',plan:'#ff5c97',found:'#5d4068',on:'#160d1d',
  st:{risk:'#ffab5e',open:'#7fd6e6',locked:'#8f7399',done:'#3fd0b8',lost:'#5d4068'}}};
let VST=PAL.light;
/* trame da carta geografica: alberelli nella macchia, trattini nella palude */
const PT={};function pat(g,k){const id=k+VST.water;if(!PT[id]){const c=canvas(64,64);const q=c.getContext('2d');q.strokeStyle=q.fillStyle=k==='scrub'?VST.scrubT:VST.wetT;q.globalAlpha=.62;q.lineWidth=2;q.lineCap='round';
  if(k==='scrub')[[9,12,3],[41,7,2.2],[27,31,3.4],[56,38,2.6],[12,50,2.4],[43,57,3]].forEach(([x,y,r])=>{q.beginPath();q.arc(x,y,r,0,7);q.fill()});
  else{q.beginPath();[[6,10,14],[38,20,16],[14,36,12],[44,48,13],[4,56,9]].forEach(([x,y,w])=>{q.moveTo(x,y);q.lineTo(x+w,y)});q.stroke()}PT[id]=c}return g.createPattern(PT[id],'repeat')}
/* larghezza vera delle strade in unità (1 unità = 32 m) e minimo in punti sullo schermo */
const RW={tr:[.09,.6],sv:[.15,.55],rs:[.27,.8],te:[.33,1.15],se:[.4,1.45],lk:[.26,1.2],pr:[.48,1.8],mw:[.44,2]};
const RL=ls=>ls<1.1?['se','lk','pr','mw']:ls<2.2?['te','se','lk','pr','mw']:ls<4.5?['rs','te','se','lk','pr','mw']:['tr','sv','rs','te','se','lk','pr','mw'];
const DET=3.6;
function drawVec(g,s,TX,TY,W,H,ls,src){const m=2/s*3,x0=-TX/s-m,y0=-TY/s-m,x1=(W-TX)/s+m,y1=(H-TY)/s+m,vis=e=>!(e.b[2]<x0||e.b[0]>x1||e.b[3]<y0||e.b[1]>y1);
  const det=src!==null&&src[0]!==VEC,path=(r,cl,dx=0,dy=0)=>{const X=TX+dx,Y=TY+dy;g.moveTo(r[0]*s+X,r[1]*s+Y);for(let i=2;i<r.length;i+=2)g.lineTo(r[i]*s+X,r[i+1]*s+Y);if(cl)g.closePath()};
 const each=(k,S,f)=>{for(const v of S)if(v[k]){g.beginPath();let n=0;for(const e of v[k])if(vis(e)){n++;for(const r of e.r)f(r)}if(n&&each.end)each.end()}};
 const fill=(k,col,S=src)=>{each.end=()=>{g.fillStyle=col;g.fill('evenodd')};each(k,S,r=>path(r,true))},line=(k,w,col,S=src)=>{each.end=()=>{g.lineWidth=w;g.strokeStyle=col;g.stroke()};each(k,S,r=>path(r,false))};
 const k2=s/ls;g.lineCap='round';g.lineJoin='round';
 g.fillStyle=VST.water;g.fillRect(0,0,W,H);fill('shallow',VST.shallow,[VEC]);line('shore',Math.max(2.2*k2,Math.min(s*.5,9*k2)),VST.shallow);fill('land',VST.land);
 fill('res',VST.urban);fill('com',VST.com);fill('ind',VST.ind);fill('farm',VST.farm);fill('scrub',VST.scrub);fill('wet',VST.wet);
 if(ls>=6){fill('scrub',pat(g,'scrub'));fill('wet',pat(g,'wet'))}
 fill('park',VST.park);fill('sand',VST.sand);fill('paved',VST.paved);line('shore',Math.max(.7*k2,Math.min(s*.07,2*k2)),VST.shore);
 if(ls>=5&&VEC.ry||ls<5){g.lineCap='butt';line('ry',s*1.45,VST.run);if(ls>3){g.setLineDash([s*.9,s*.7]);line('ry',Math.max(.8,s*.05),VST.shore);g.setLineDash([])}g.lineCap='round'}
 const ks=RL(ls),w=k=>{const[a,b]=RW[k],t=ls<1.3?.62:1;return Math.max(s*a,b*k2*t)},col=k=>k==='mw'||k==='lk'?VST.hw:VST.road,cs=ls<1.1?1*k2:Math.max(1.5*k2,Math.min(s*.07,3*k2));
 const rail=B=>{const rw=Math.max(1.1*k2,s*.1);line('ra'+B,rw,VST.rail);if(ls>=6){g.lineCap='butt';g.setLineDash([rw*.8,rw*2.2]);line('ra'+B,rw*3,VST.rail);g.setLineDash([]);g.lineCap='round'}};
 ks.forEach(k=>line(k,w(k)+cs,VST.casing));rail('');ks.forEach(k=>line(k,w(k),col(k)));
 if(det){if(ls>=9){const o=s*.07;each.end=()=>{g.fillStyle=VST.shade;g.fill()};each('bld',src,r=>path(r,true,o,o))}each.end=()=>{g.fillStyle=VST.building;g.fill('evenodd');if(ls>=6){g.lineWidth=Math.max(.6,.5*k2);g.strokeStyle=VST.bstroke;g.stroke()}};each('bld',src,r=>path(r,true))}
 /* i ponti passano sopra a tutto il resto, dal più piccolo al più grande */
 if(ls>=4)ks.forEach(k=>{g.lineCap='butt';line(k+'B',w(k)+cs*2.2,VST.bstroke);g.lineCap='round';line(k+'B',w(k),col(k))});else ks.forEach(k=>line(k+'B',w(k),col(k)));
 rail('B');const mw=Math.max(1.3*k2,s*.12);['mo','moB'].forEach(k=>{line(k,mw+1.6*k2,VST.casing);line(k,mw,VST.water2)});each.end=null}
const getJ=f=>fetch(f).then(r=>{if(!r.ok)throw Error(f);return r.json()});
const base=()=>baseP||(baseP=Promise.all([getJ('mappa/0.json'),getJ('mappa/nomi.json')]).then(([v,n])=>{VEC=decode(v);return{cell:n.cell,has:new Set(n.pezzi)}}).catch(e=>{baseP=null;throw e}));
const piece=id=>{let p=CK.get(id);if(!p){p=getJ('mappa/'+id+'.json').then(decode);p.catch(()=>setTimeout(()=>CK.delete(id),4000));CK.set(id,p)}return p};
/* q: {s,TX,TY,W,H,ls,th}. Se manca la rete e un riquadro non è salvato, disegna la versione semplificata */
async function renderMap(q){const B=await base();let src=[VEC],rough=false;
 if(q.ls>=DET){const m=6/q.s,C=B.cell,w=[];for(let y=Math.floor((-q.TY/q.s-m)/C);y<=Math.floor(((q.H-q.TY)/q.s+m)/C);y++)for(let x=Math.floor((-q.TX/q.s-m)/C);x<=Math.floor(((q.W-q.TX)/q.s+m)/C);x++)if(B.has.has(x+'_'+y))w.push(piece(x+'_'+y));
  try{src=await Promise.all(w)}catch(e){rough=true}}
 const keep=VST;VST=PAL[q.th];const c=canvas(q.W,q.H);drawVec(c.getContext('2d'),q.s,q.TX,q.TY,q.W,q.H,q.ls,src);VST=keep;return{c,rough}}
if(typeof document==='undefined'){self.onmessage=async e=>{const{id,q}=e.data;try{const{c,rough}=await renderMap(q),b=c.transferToImageBitmap();postMessage({id,b,rough},[b])}catch(x){postMessage({id,err:String(x)})}};
 try{canvas(8,8).getContext('2d').fillRect(0,0,1,1);postMessage({ok:1})}catch(e){postMessage({ok:0})}}
