/* Suoni di Leonida: bongo, conga, clave, cabasa e vibrafono, sintetizzati per questa app. Ogni suono arriva dal punto che tocchi. */
'use strict';
/* colpetti: uno per scegliere, due per confermare, tre per il capitolo */
const buzz=(()=>{let L=null;return p=>{if(navigator.vibrate){try{navigator.vibrate(p)}catch(e){}return}
 if(!/iPhone|iPad/.test(navigator.userAgent))return;try{if(!L){L=document.createElement('label');L.className='hapt';L.setAttribute('aria-hidden','true');const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;L.appendChild(i);document.body.appendChild(L)}
  let at=0;for(let k=0;k<p.length;k+=2){at?setTimeout(()=>L.click(),at):L.click();at+=(p[k+1]||0)+(p[k]||0)}}catch(e){}}})();
const Sound=(()=>{let ac=null,out=null,kit=null,kit0=0,open=null,open0=0,raw={},late=null,live=null,px=.5;const last={},SC=[0,2,4,7,9,12,14,16];let combo=0,comboT=0;
 const M={"tap": [0.09, 0.2998], "pick": [0.46977, 0.5144], "open": [1.06419, 0.9677], "close": [2.11194, 0.5316], "push": [2.72358, 0.6473], "back": [3.45087, 0.4691], "find": [4.0, 0.9594], "add": [5.0394, 0.9604], "todo": [6.07981, 0.7326], "done": [6.89244, 1.4789], "mission": [8.45133, 4.034], "goal": [12.56531, 6.3513], "warn": [18.99663, 1.1826], "none": [20.25925, 0.442], "zin": [20.78121, 0.3568], "zout": [21.21796, 0.3717], "fly": [21.66965, 1.0931], "pin": [22.84277, 1.0748], "on": [23.99758, 0.6226], "off": [24.70017, 0.4663], "snap": [25.24646, 0.3367]};
 const H={pick:[6],push:[5],back:[4],open:[7],close:[5],find:[7],add:[9],todo:[7],done:[10,55,14],mission:[10,60,12,60,14,60,20],goal:[14,90,14,90,16,110,26],warn:[18,120,18],none:[8,60,8],on:[8],off:[6],snap:[10],pin:[7]};
 const get=n=>raw[n]||(raw[n]=fetch('f/'+n+'.m4a').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}));
 get('kit').catch(()=>{});
 /* i browser aggiungono silenzi diversi in testa al file: l'inizio vero si cerca */
 const onset=(b,th)=>{const d=b.getChannelData(0),n=Math.min(d.length,b.sampleRate*.3);for(let i=0;i<n;i++)if(Math.abs(d[i])>th)return i/b.sampleRate;return 0};
 const dec=a=>new Promise((ok,no)=>{const p=ac.decodeAudioData(a,ok,no);if(p&&p.then)p.then(ok,no)});
 function init(){if(ac)return ac;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
  try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){} /* rispetta il silenzioso e non ferma la musica */
  ac=new A({latencyHint:'interactive'});out=ac.createGain();out.gain.value=1.5;const l=ac.createDynamicsCompressor();l.threshold.value=-7;l.knee.value=5;l.ratio.value=9;l.attack.value=.002;l.release.value=.14;out.connect(l).connect(ac.destination);
  get('kit').then(a=>dec(a.slice(0))).then(b=>{kit=b;kit0=onset(b,.25);if(late&&performance.now()-late[2]<700){const l=late;late=null;delete last[l[0]];Sound.play(l[0],{...l[1],q:1})}}).catch(()=>{});return ac}
 const wake=()=>{if(S.snd===false)return;const a=init();if(a&&a.state!=='running')a.resume().catch(()=>{})};
 addEventListener('pointerdown',e=>{px=e.clientX/innerWidth;wake()},{passive:true,capture:true});['touchend','keydown'].forEach(e=>addEventListener(e,wake,{passive:true,capture:true}));
 document.addEventListener('visibilitychange',()=>{if(ac&&document.hidden&&ac.state==='running')ac.suspend().catch(()=>{})});
 return{ctx:init,
  loadOpening(){return get('open').then(a=>{if(!init())throw 0;return dec(a.slice(0))}).then(b=>{open=b;open0=onset(b,.03);return b})},
  opening(){if(S.snd===false||!open||!ac||ac.state!=='running')return false;live=ac.createBufferSource();const g=live.g=ac.createGain();live.buffer=open;g.gain.value=.95;live.connect(g).connect(ac.destination);live.start(ac.currentTime+.03,open0);return .03+Math.min(.3,ac.outputLatency||ac.baseLatency||0)},
  hush(){if(live){const t=ac.currentTime;live.g.gain.setTargetAtTime(0,t,.09);live.stop(t+.6);live=null}},
  play(k,o={}){const now=performance.now();if(now-(last[k]||-99)<45)return;last[k]=now;
  let semi=o.i!=null?SC[Math.min(o.i,7)]:0;if(k==='done'){combo=now-comboT<7000?Math.min(combo+1,6):0;comboT=now;semi=SC[combo]}
  if(S.hap!==false&&H[k]&&!o.q)buzz(H[k]);if(S.snd===false)return;try{wake();if(!ac||!M[k])return;if(!kit){late=[k,o,now];return}const s=ac.createBufferSource(),g=ac.createGain();s.buffer=kit;const r=Math.pow(2,semi/12)*(k==='tap'?1+(Math.random()-.5)*.06:1);s.playbackRate.value=r;g.gain.value=o.v||1;
   let e=g;if(ac.createStereoPanner){e=ac.createStereoPanner();e.pan.value=Math.max(-.7,Math.min(.7,o.pan!=null?o.pan:(px-.5)*.8));g.connect(e)}s.connect(g);e.connect(out);s.start(ac.currentTime+(o.at||0),kit0+M[k][0],M[k][1])}catch(e){}}}})();
