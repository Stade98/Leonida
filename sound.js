/* Suoni di Leonida. Uno strumento solo: un piano elettrico morbido con un tocco di legno, tutto in re maggiore.
   I campioni si calcolano una volta e poi partono senza attesa. Volumi allineati tra loro, niente file da scaricare. */
'use strict';
const LeoSynth=sr=>{
 const T=2*Math.PI,buf=d=>new Float32Array(Math.ceil(d*sr)),st=n=>Math.pow(2,n/12),D5=587.33;
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/1073741823.5-1};
 const env=(t,a,d)=>t<a?.5-.5*Math.cos(Math.PI*t/a):Math.exp(-(t-a)/d);
 /* piano elettrico: la brillantezza svanisce prima della nota */
 const tine=(b,t0,f,d,v,br=1)=>{const n0=Math.floor(t0*sr);for(let i=0;n0+i<b.length;i++){const t=i/sr;if(t>d*7)break;const m=Math.sin(T*f*t)*1.1*br*Math.exp(-t/(d*.45)),g=Math.sin(T*f*7.02*t)*.07*br*Math.exp(-t/.035);b[n0+i]+=v*env(t,.003,d)*(Math.sin(T*f*t+m)+.32*Math.sin(T*f*2.003*t)*Math.exp(-t/(d*.5))+g)}return b};
 /* legno: colpo corto, l'altezza cade appena */
 const wood=(b,t0,f,d,v,drop=.18)=>{const n0=Math.floor(t0*sr);let p=0,q=0,l=0;for(let i=0;n0+i<b.length;i++){const t=i/sr;if(t>d*8)break;const k=f*(1+drop*Math.exp(-t/.007));p+=T*k/sr;q+=T*k*3.93/sr;l+=(rnd()-l)*.35;b[n0+i]+=v*(env(t,.0012,d)*Math.sin(p)+.22*env(t,.001,d*.3)*Math.sin(q)+.2*l*Math.exp(-t/.003))}return b};
 /* aria: il foglio che scorre */
 const air=(b,t0,len,f0,f1,v,peak=.35)=>{const n0=Math.floor(t0*sr),n=Math.floor(len*sr);let lo=0,bd=0;for(let i=0;i<n&&n0+i<b.length;i++){const k=i/n,f=f0*Math.pow(f1/f0,k),c=2*Math.sin(Math.PI*Math.min(f,sr/7)/sr),e=k<peak?Math.sin(Math.PI/2*k/peak):Math.cos(Math.PI/2*(k-peak)/(1-peak));lo+=c*bd;const hi=rnd()-lo-.9*bd;bd+=c*hi;b[n0+i]+=v*e*e*bd}return b};
 const pad=(b,t0,fs,a,h,r,v)=>{const n0=Math.floor(t0*sr);fs.forEach((f,j)=>[-.0035,.0035].forEach(dt=>{const w=T*f*(1+dt),ph=j*1.7+dt*900;for(let i=0;n0+i<b.length;i++){const t=i/sr;let e=t<a?Math.sin(Math.PI/2*t/a):t<a+h?1:Math.max(0,1-(t-a-h)/r);if(!e)break;e*=e;b[n0+i]+=v/fs.length*e*(Math.sin(w*t+ph)+.35*Math.sin(2*w*t+ph)+.13*Math.sin(3*w*t)*(1-Math.exp(-t/.4)))}}));return b};
 /* livello: quanto forte si sente (media pesata), non quanto è alto il picco */
 const fin=(b,db)=>{let y=0,x0=0,mx=0,e=0;const a=Math.exp(-T*450/sr),win=Math.floor(sr*.03);for(let i=0;i<b.length;i++){y=a*(y+b[i]-x0);x0=b[i];e+=(y*y-e)/win;if(e>mx)mx=e}
  let g=Math.pow(10,db/20)/Math.sqrt(mx||1),pk=0;for(const s of b)pk=Math.max(pk,Math.abs(s));g=Math.min(g,.7/pk);const f=Math.min(b.length,Math.floor(sr*.012));for(let i=0;i<b.length;i++)b[i]*=g*(i>b.length-f?(b.length-i)/f:1);return b};
 const M={
  tap:()=>fin(wood(buf(.09),0,D5*st(7),.011,1),-31),
  pick:()=>fin(tine(wood(buf(.3),0,D5*2,.012,.7),.001,D5,.05,.55,.5),-28),
  open:()=>fin(tine(tine(air(buf(.55),0,.24,500,2100,.55,.55),.02,D5*st(-5),.075,.3,.4),.075,D5,.09,.34,.4),-27),
  close:()=>fin(tine(air(buf(.38),0,.18,1700,480,.5,.2),.01,D5*st(-5),.06,.36,.3),-29),
  push:()=>fin(tine(wood(buf(.34),0,D5*st(12),.01,.4),.004,D5*st(7),.06,.5,.5),-28.5),
  back:()=>fin(tine(wood(buf(.3),0,D5*st(7),.01,.4),.004,D5*st(2),.05,.5,.3),-29.5),
  find:()=>fin(tine(air(buf(.5),0,.26,700,3200,.5,.6),.09,D5*st(7),.08,.36,.6),-27.5),
  add:()=>fin(tine(tine(wood(buf(.55),0,D5*st(7),.01,.35),.002,D5,.07,.5,.6),.075,D5*st(7),.12,.55,.7),-25.5),
  todo:()=>fin(tine(tine(buf(.45),0,D5*st(4),.06,.5,.25),.08,D5*st(-3),.09,.5,.2),-28),
  done:()=>fin(tine(tine(wood(buf(.85),0,D5*st(12),.012,.75),.012,D5,.11,.5,.7),.085,D5*st(7),.19,.62,.85),-23.5),
  mission:()=>fin([[0,-12,.35,.35],[.02,0,.16,.5],[.095,4,.18,.5],[.17,7,.22,.55],[.26,12,.34,.6]].reduce((b,[t,n,d,v])=>tine(b,t,D5*st(n),d,v,.8),wood(buf(1.7),0,D5*st(12),.012,.7)),-22),
  goal:()=>fin([[.05,-12],[.16,-5],[.27,0],[.38,4],[.49,7],[.62,12],[.8,16]].reduce((b,[t,n],i)=>tine(b,t,D5*st(n),.34+i*.03,.36,.75),pad(air(buf(3.6),0,.6,300,2400,.18,.8),.05,[-24,-12,-5,0,4,7].map(n=>D5*st(n)),.5,.9,1.9,.55)),-21),
  warn:()=>fin(tine(tine(buf(.8),0,D5*st(-8),.12,.6,.5),.17,D5*st(-9),.2,.6,.45),-24),
  none:()=>fin(wood(wood(buf(.26),0,D5*st(-5),.022,.8,.05),.09,D5*st(-7),.028,.8,.05),-28),
  zin:()=>fin(tine(buf(.24),0,D5*st(9),.035,.6,.4),-31),
  zout:()=>fin(tine(buf(.24),0,D5*st(4),.035,.6,.3),-31),
  fly:()=>fin(air(buf(.75),0,.72,260,1500,1,.45),-35),
  pin:()=>fin(tine(wood(buf(.42),0,D5*st(14),.009,.6),.002,D5*st(12),.085,.55,.9),-26.5),
  on:()=>fin(tine(wood(buf(.28),0,D5*2,.012,.6),.03,D5*st(7),.05,.5,.5),-27),
  off:()=>fin(tine(wood(buf(.26),0,D5*st(7),.012,.6),.03,D5*st(-5),.05,.5,.2),-29),
  snap:()=>fin(wood(wood(air(buf(.16),0,.05,3000,1200,.5,.1),0,1900,.006,.6,.4),.045,1250,.009,.8,.3),-26)};
 return M};
/* colpetti: uno per scegliere, due per confermare, tre per il capitolo */
const buzz=(()=>{let L=null;return p=>{if(navigator.vibrate){try{navigator.vibrate(p)}catch(e){}return}
 if(!/iPhone|iPad/.test(navigator.userAgent))return;try{if(!L){L=document.createElement('label');L.className='hapt';L.setAttribute('aria-hidden','true');const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;L.appendChild(i);document.body.appendChild(L)}
  let at=0;for(let k=0;k<p.length;k+=2){at?setTimeout(()=>L.click(),at):L.click();at+=(p[k+1]||0)+(p[k]||0)}}catch(e){}}})();
const Sound=(()=>{let ac=null,out=null,wet=null,bank=null;const B={},last={},SC=[0,2,4,7,9,12,14,16];let combo=0,comboT=0;
 const H={pick:[5],push:[5],back:[4],open:[7],close:[5],find:[7],add:[9],todo:[7],done:[10,55,14],mission:[10,70,12,80,18],goal:[14,90,14,90,16,110,26],warn:[18,90,18],none:[8,60,8],on:[8],off:[6],snap:[10],pin:[7]};
 function init(){if(ac)return ac;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
  try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){} /* rispetta il silenzioso e non ferma la musica */
  ac=new A({latencyHint:'interactive'});const sr=ac.sampleRate,lim=ac.createDynamicsCompressor();lim.threshold.value=-9;lim.knee.value=6;lim.ratio.value=8;lim.attack.value=.002;lim.release.value=.12;
  out=ac.createGain();out.gain.value=1.7;out.connect(lim).connect(ac.destination);
  const n=Math.floor(sr*.9),ir=ac.createBuffer(2,n,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<n;i++){l+=((Math.random()*2-1)-l)*.3;d[i]=l*Math.pow(1-i/n,3.2)*Math.min(1,i/(sr*.008))}}
  const cv=ac.createConvolver();cv.buffer=ir;wet=ac.createGain();wet.gain.value=.5;wet.connect(cv).connect(out);bank=LeoSynth(sr);
  const names=Object.keys(bank);(function step(){const k=names.shift();if(!k)return;sample(k);setTimeout(step,12)})();return ac}
 function sample(k){if(!B[k]&&bank[k]){const f=bank[k]();const b=ac.createBuffer(1,f.length,ac.sampleRate);b.copyToChannel(f,0);B[k]=b}return B[k]}
 const wake=()=>{if(S.snd===false)return;const a=init();if(a&&a.state!=='running')a.resume().catch(()=>{})};
 ['pointerdown','touchend','keydown'].forEach(e=>addEventListener(e,wake,{passive:true,capture:true}));
 document.addEventListener('visibilitychange',()=>{if(ac&&document.hidden&&ac.state==='running')ac.suspend().catch(()=>{})});
 return{play(k,o={}){const now=performance.now();if(now-(last[k]||-99)<45)return;last[k]=now;
  let semi=o.i!=null?SC[Math.min(o.i,7)]:0;if(k==='done'){combo=now-comboT<7000?Math.min(combo+1,6):0;comboT=now;semi=SC[combo]}
  if(S.hap!==false&&H[k])buzz(H[k]);if(S.snd===false)return;try{wake();if(!ac)return;const b=sample(k);if(!b)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=Math.pow(2,semi/12)*(k==='tap'?1+(Math.random()-.5)*.05:1);g.gain.value=o.v||1;
   let e=g;if(o.pan&&ac.createStereoPanner){e=ac.createStereoPanner();e.pan.value=Math.max(-.7,Math.min(.7,o.pan));g.connect(e)}s.connect(g);e.connect(out);const w=ac.createGain();w.gain.value={goal:.7,mission:.6,done:.45,pin:.4,add:.35}[k]||.18;e.connect(w).connect(wet);s.start(ac.currentTime+(o.at||0))}catch(e){}}}})();
if(typeof module!=='undefined')module.exports={LeoSynth};
