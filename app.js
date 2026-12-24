/* Leonida · diario di gioco per GTA VI. Un solo modello: storia, missioni extra, bottino e mappa sono collegati. */
'use strict';
const {CH,DESC,REQ,CHEATS,CMDS,SAFES,LOOT,BOOSTS,QP,PNR,MS,XCAT,SIDE,XACT,XB}=window.LD;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const key=t=>S.plat==='xb'?String(t).replace(/✕|○|□|△|L1|R1|L2|R2|L3|R3|Touchpad|Options/g,m=>XB[m]||m):String(t);
const arrows=c=>c.split('').map(x=>({U:'↑',D:'↓',L:'←',R:'→'}[x]||x)).join(' ');

/* ---------- stato ---------- */
const DEF={v:3,autoTab:'blindate',autoSet:'',done:{},side:{},plan:{},rev:{},found:{},req:{},cheat:{},chOpen:{},mapKinds:{},resume:'',plat:'ps',xcat:'storie',more:'trucchi',snd:true,hap:true,t:0};
let S=JSON.parse(JSON.stringify(DEF));
function load(d){const b=JSON.parse(JSON.stringify(DEF));if(d&&typeof d==='object')for(const k in b){if(d[k]!==undefined&&typeof d[k]===typeof b[k])b[k]=JSON.parse(JSON.stringify(d[k]))}S=b}
try{load(JSON.parse(localStorage.getItem('leonida_state')||'null'))}catch(e){}
window.LEO_SEED={"done":{"0.0":1,"0.1":1,"0.10":1,"0.11":1,"0.12":1,"0.13":1,"0.14":1,"0.15":1,"0.16":1,"0.17":1,"0.18":1,"0.19":1,"0.2":1,"0.20":1,"0.21":1,"0.3":1,"0.4":1,"0.5":1,"0.6":1,"0.7":1,"0.8":1,"0.9":1,"1.0":1,"1.1":1,"1.10":1,"1.2":1,"1.3":1,"1.4":1,"1.5":1,"1.6":1,"1.7":1,"1.8":1,"1.9":1,"2.0":1,"2.1":1,"2.2":1},"side":{"bret":true,"kenton":true,"kirk":true,"missing":true,"papa":true,"bayside":true,"kyle":true},"plat":"ps"};
/* progressi portati dal vecchio diario (una volta sola, solo se qui non c'è ancora niente) */
try{if(!Object.keys(S.done).length&&!localStorage.getItem('leonida_seeded')){const o={"done":{"0.0":1,"0.1":1,"0.10":1,"0.11":1,"0.12":1,"0.13":1,"0.14":1,"0.15":1,"0.16":1,"0.17":1,"0.18":1,"0.19":1,"0.2":1,"0.20":1,"0.21":1,"0.3":1,"0.4":1,"0.5":1,"0.6":1,"0.7":1,"0.8":1,"0.9":1,"1.0":1,"1.1":1,"1.10":1,"1.2":1,"1.3":1,"1.4":1,"1.5":1,"1.6":1,"1.7":1,"1.8":1,"1.9":1,"2.0":1,"2.1":1,"2.2":1},"side":{"bret":true,"kenton":true,"kirk":true,"missing":true,"papa":true,"bayside":true,"kyle":true},"plat":"ps"};Object.assign(S.done,o.done);Object.assign(S.side,o.side);S.plat=o.plat;S.t=Date.now();localStorage.setItem('leonida_seeded','1');localStorage.setItem('leonida_state',JSON.stringify(S))}}catch(e){}
let saveT=null;
function save(){S.t=Date.now();try{localStorage.setItem('leonida_state',JSON.stringify(S))}catch(e){}clearTimeout(saveT);saveT=setTimeout(()=>{if(window.LeoSync)LeoSync.push(S)},700)}
window.LeoApp={get state(){return S},apply(d){if(!d||!d.t||d.t<=S.t)return;load(d);try{localStorage.setItem('leonida_state',JSON.stringify(S))}catch(e){}renderAll()},renderAccount(){if(cur==='altro')renderAltro()}};

/* ---------- suoni e vibrazioni ---------- */
let haptL=null;
const buzz = p => {
    if(navigator.vibrate){ try{ navigator.vibrate(p); }catch(e){} return; }
    if(!/iPhone|iPad/.test(navigator.userAgent)) return;
    const pulses=p.filter((x,i)=>i%2===0).length, gaps=p.filter((x,i)=>i%2===1);
    try{ if(!haptL){ haptL=document.createElement('label'); haptL.className='hapt'; haptL.setAttribute('aria-hidden','true'); const i=document.createElement('input'); i.type='checkbox'; i.setAttribute('switch',''); i.tabIndex=-1; haptL.appendChild(i); document.body.appendChild(haptL); } let at=0; for(let k=0;k<pulses;k++){ setTimeout(()=>haptL.click(), at); at+=(gaps[k]||40)+30; } }catch(e){}
  };
const Sound = (()=>{
    let ac=null;
    function actx(){ if(!ac){ const A=window.AudioContext||window.webkitAudioContext; if(!A) return null; ac=new A(); } if(ac.state==='suspended') ac.resume(); return ac; }
    function tone(f, t0, dur, vol, f2){
      const a=actx(); if(!a) return; const t=a.currentTime+t0;
      const o=a.createOscillator(), g=a.createGain(), lp=a.createBiquadFilter(); o.type='sine'; lp.type='lowpass'; lp.frequency.value=3200;
      o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+dur*.8);
      g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+0.008); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
      o.connect(lp).connect(g).connect(a.destination); o.start(t); o.stop(t+dur+0.02);
    }
    function soft(dur, vol){
      const a=actx(); if(!a) return; const t=a.currentTime, n=Math.floor(a.sampleRate*dur);
      const buf=a.createBuffer(1,n,a.sampleRate), d=buf.getChannelData(0); for(let i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2);
      const src=a.createBufferSource(); src.buffer=buf; const f=a.createBiquadFilter(); f.type='lowpass'; f.frequency.setValueAtTime(2200,t); f.frequency.exponentialRampToValueAtTime(300,t+dur);
      const g=a.createGain(); g.gain.value=vol; src.connect(f).connect(g).connect(a.destination); src.start(t);
    }
    // una sola famiglia di suoni, tutti in re maggiore: brevi, morbidi, con un piccolo riverbero
    let rv=null;
    function room(a){ if(rv) return rv; const d=a.createDelay(), fb=a.createGain(), lp=a.createBiquadFilter(), out=a.createGain(); d.delayTime.value=.085; fb.gain.value=.28; lp.type='lowpass'; lp.frequency.value=2400; out.gain.value=.35; d.connect(lp).connect(fb).connect(d); lp.connect(out).connect(a.destination); rv=d; return rv; }
    function bell(f, t0, dur, vol){
      const a=actx(); if(!a) return; const t=a.currentTime+t0, g=a.createGain(), wet=room(a);
      [[1,1],[2,.22],[3.01,.07]].forEach(([m,v])=>{ const o=a.createOscillator(), og=a.createGain(); o.type='sine'; o.frequency.value=f*m; og.gain.value=v; o.connect(og).connect(g); o.start(t); o.stop(t+dur+.05); });
      g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+0.006); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
      g.connect(a.destination); g.connect(wet);
    }
    function tick(f, vol){ const a=actx(); if(!a) return; const t=a.currentTime, o=a.createOscillator(), g=a.createGain(), hp=a.createBiquadFilter(); o.type='triangle'; o.frequency.value=f; hp.type='highpass'; hp.frequency.value=1200; g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(0.0001,t+.03); o.connect(hp).connect(g).connect(a.destination); o.start(t); o.stop(t+.04); }
    const N={D5:587.3,E5:659.3,Fs5:740,A5:880,B5:987.8,D6:1174.7,Fs6:1480,A6:1760};
    // v56: suoni caldi della stessa famiglia dell'apertura (feltro, colpi sordi, accordo largo con riverbero)
    let wm=null, wv=null;
    function warm(a){ if(wm) return; const comp=a.createDynamicsCompressor(); comp.threshold.value=-16; comp.knee.value=12; comp.ratio.value=3; comp.attack.value=.008; comp.release.value=.35;
      wm=a.createGain(); wm.gain.value=.85; wm.connect(comp); comp.connect(a.destination);
      const sr=a.sampleRate, len=Math.floor(sr*2.6), ir=a.createBuffer(2,len,sr);
      for(let c=0;c<2;c++){ const d=ir.getChannelData(c); let l=0; for(let i=0;i<len;i++){ l+=((Math.random()*2-1)-l)*.35; d[i]=l*Math.pow(1-i/len,3)*Math.min(1,i/(sr*.02)); } }
      wv=a.createConvolver(); wv.buffer=ir; const vl=a.createBiquadFilter(); vl.type='lowpass'; vl.frequency.value=2600; const vg=a.createGain(); vg.gain.value=.8; wv.connect(vl).connect(vg).connect(wm); }
    const wsend=(a,n,dry,wet)=>{ warm(a); const d=a.createGain(); d.gain.value=dry; n.connect(d).connect(wm); const w=a.createGain(); w.gain.value=wet; n.connect(w).connect(wv); };
    const wpan=(a,n,v)=>{ if(!a.createStereoPanner) return n; const q=a.createStereoPanner(); q.pan.value=v; n.connect(q); return q; };
    function thump(f,t0,vol,dur,drop){ const a=actx(); if(!a) return; drop=drop||1.5; const t=a.currentTime+.01+t0, g=a.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.018); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
      [[1,1,'sine'],[2,.45,'triangle'],[3,.12,'sine']].forEach(([m,v,ty])=>{ const o=a.createOscillator(), og=a.createGain(); o.type=ty; o.frequency.setValueAtTime(f*m*drop,t); o.frequency.exponentialRampToValueAtTime(f*m,t+.11); og.gain.value=v; o.connect(og).connect(g); o.start(t); o.stop(t+dur+.05); }); wsend(a,g,1,.45); }
    function wpad(fs,t0,att,hold,rel,vol,c0,c1){ const a=actx(); if(!a) return; const t=a.currentTime+.01+t0, end=t+att+hold+rel, lp=a.createBiquadFilter(), g=a.createGain();
      lp.type='lowpass'; lp.Q.value=.6; lp.frequency.setValueAtTime(c0,t); lp.frequency.exponentialRampToValueAtTime(c1,t+att+hold*.6); lp.frequency.exponentialRampToValueAtTime(Math.max(120,c0*.8),end);
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+att); g.gain.setValueAtTime(vol,t+att+hold); g.gain.exponentialRampToValueAtTime(.0001,end);
      fs.forEach((f,i)=>[-9,0,9].forEach((dt,j)=>{ const o=a.createOscillator(), og=a.createGain(); o.type=j===1?'triangle':'sawtooth'; o.frequency.value=f; o.detune.value=dt+(i%2?3:-3); og.gain.value=(j===1?1.4:.7)/(fs.length*3); wpan(a,o.connect(og),(j-1)*.55).connect(lp); o.start(t); o.stop(end+.05); })); lp.connect(g); wsend(a,g,.75,.7); }
    function felt(f,t0,vol,dur,pn,wet){ const a=actx(); if(!a) return; const t=a.currentTime+.01+t0, g=a.createGain(), lp=a.createBiquadFilter(); lp.type='lowpass'; lp.frequency.setValueAtTime(f*6,t); lp.frequency.exponentialRampToValueAtTime(f*1.5,t+dur);
      [[1,1,'sine'],[2,.3,'triangle'],[4,.06,'sine']].forEach(([m,v,ty])=>{ const o=a.createOscillator(), og=a.createGain(); o.type=ty; o.frequency.value=f*m; og.gain.value=v; o.connect(og).connect(lp); o.start(t); o.stop(t+dur+.05); });
      g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+.012); g.gain.exponentialRampToValueAtTime(.0001,t+dur); wpan(a,lp.connect(g),pn||0); wsend(a,g,.8,wet==null?.6:wet); }
    function wnoise(t0,dur,vol,f0,f1,type,q){ const a=actx(); if(!a) return; const t=a.currentTime+.01+t0, sr=a.sampleRate, n=Math.floor(sr*dur), b=a.createBuffer(1,n,sr), d=b.getChannelData(0); for(let i=0;i<n;i++) d[i]=Math.random()*2-1;
      const src=a.createBufferSource(); src.buffer=b; const f=a.createBiquadFilter(); f.type=type||'bandpass'; f.Q.value=q||1; f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(f1,t+dur);
      const g=a.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+dur*.25); g.gain.exponentialRampToValueAtTime(.0001,t+dur); src.connect(f).connect(g); wsend(a,g,.8,.4); src.start(t); src.stop(t+dur); }
    const W={D2:73.42,A2:110,D3:146.83,Fs3:185,A3:220,D4:293.66,A4:440,Fs4:369.99};
    const S={
      tap:()=>tick(2350,.010),
      pick:()=>tick(1975,.012),
      menu:()=>tick(2637,.009),
      drop:()=>{ tick(1760,.012); bell(N.D6,.02,.09,.008); },
      open:()=>{ tone(N.A5,0,.09,.012,N.D6); },
      close:()=>{ tone(N.D6,0,.08,.010,N.A5); },
      add:()=>bell(N.Fs6,0,.18,.016),
      doing:()=>bell(N.E5,0,.22,.016),
      todo:()=>{ bell(N.A5,0,.12,.013); bell(N.Fs5,.06,.16,.011); },
      done:()=>{ felt(W.D4,0,.13,.45,-.15,.35); felt(W.A4,.075,.11,.6,.15,.4); },
      goal:()=>{ thump(W.D2,0,.55,1.4); wpad([W.D2,W.A2,W.D3,W.Fs3,W.A3,W.D4],0,.05,.3,1.3,.24,260,1500); felt(W.A4,.08,.05,1.2,.25); felt(W.D4*2,.14,.025,1.3,-.25); },
      phase:()=>{ thump(98,0,.42,.32,1.25); wnoise(0,.05,.05,900,300,'lowpass',.7); felt(W.D3,.05,.08,.5,0,.3); },
      comment:()=>{ felt(W.A3,0,.16,.9,0,.9); felt(W.D4,0,.04,.9,0,.9); },
      doc:()=>{ wnoise(0,.2,.05,1400,3200,'bandpass',.9); felt(W.Fs4,.15,.09,.6,.2,.5); },
      project:()=>{ thump(W.D2,0,.7,2); wpad([W.D2,W.A2,W.D3,W.Fs3,W.A3,W.D4,W.Fs4],0,.07,.6,2.2,.3,280,1700); felt(W.A4,.12,.05,1.8,.3); felt(W.D4*2,.2,.025,2,-.3); },
      send:()=>{ tone(N.D6,0,.07,.010,N.A6); bell(N.D6,.05,.16,.010); },
      glass:()=>{ bell(N.B5,0,.35,.014); bell(N.Fs6,.03,.4,.008); },
      del:()=>{ thump(110,0,.38,.4,1); const a=actx(); if(!a) return; const t=a.currentTime+.01, o=a.createOscillator(), g=a.createGain(), lp=a.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=600; o.type='triangle'; o.frequency.setValueAtTime(220,t); o.frequency.exponentialRampToValueAtTime(92,t+.28); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.16,t+.01); g.gain.exponentialRampToValueAtTime(.0001,t+.32); o.connect(lp).connect(g); wsend(a,g,.9,.3); o.start(t); o.stop(t+.35); }
    };
    // a ogni suono la sua vibrazione: un colpetto, un doppio, un'onda
    const H={ tap:[4], pick:[6], drop:[8], add:[10], doing:[8], todo:[6], done:[10,40,14], project:[14,50,14,50,30], send:[6,30,6], glass:[8,60,8], del:[18], menu:[4], goal:[14,50,30], comment:[6], doc:[8] };
    return { play(n){ if(S.hap!==false && H[n] && n!=='tap') buzz(H[n]); if(S.snd===false) return; try{ S[n] && S[n](); }catch(e){} } };
  })();

/* ---------- modello ---------- */
const chDone=c=>CH[c].m.filter((_,i)=>S.done[c+'.'+i]).length;
const chStarted=c=>c===0||S.done[(c-1)+'.'+(CH[c-1].m.length-1)]||chDone(c)>0;
function curCh(){for(let c=0;c<CH.length;c++)if(chDone(c)<CH[c].m.length)return c;return CH.length-1}
function nextKey(){for(let c=0;c<CH.length;c++){const i=CH[c].m.findIndex((_,j)=>!S.done[c+'.'+j]);if(i>=0)return c+'.'+i}return null}
const mName=k=>{if(!k)return'';const [c,i]=k.split('.').map(Number);return CH[c]&&CH[c].m[i]||''};
const nextPNR=()=>Object.keys(PNR).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).find(k=>!S.done[k])||null;

/* missioni extra, segreti e bottino in un unico elenco */
const CATS=[...XCAT.filter(c=>c.k!=='attivita'),{k:'bottino',n:'Bottino',d:'Orologi di lusso, armi d’oro e casseforti con il loro codice.'},XCAT.find(c=>c.k==='attivita')];
const CATIC={storie:'<path d="M5 5h14v10H9l-4 4z"/>',lavori:'<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6h6v2"/>',commissioni:'<path d="M6 8h12l-1 11H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>',segreti:'<circle cx="9" cy="12" r="3.5"/><path d="M12.5 12H20M17 12v3"/>',bottino:'<path d="M7 5h10l3 5-8 9-8-9z"/><path d="M4 10h16"/>',attivita:'<path d="M6 20V5M6 5h11l-2 3.5 2 3.5H6"/>'};
const catIc=(k,sz=14)=>`<svg class="cic" width="${sz}" height="${sz}" viewBox="0 0 24 24" style="color:${CATCOL[k]}">${CATIC[k]||''}</svg>`;
const CATCOL={storie:'#d9603f',lavori:'#0f7c86',commissioni:'#7d6bb3',segreti:'#e2627f',bottino:'#a8791f',attivita:'#3f8a5a'};
const ITEMS=SIDE.map(s=>Object.assign({},s));
BOOSTS.forEach((b,i)=>{if(ITEMS.some(s=>s.boost===i))return;const q=QP.find(z=>z.b===i);ITEMS.push({id:'boost'+i,c:'segreti',g:'Potenziamento · '+b.stat,ch:0,boost:i,n:b.t,at:b.where,pl:q?q.t.split(':')[0]:''})});
LOOT.forEach((l,i)=>{if(!l.ok)return;ITEMS.push({id:'loot'+i,c:'bottino',g:l.sub||'Bottino',ch:0,n:l.t,at:l.where+'. '+l.how,ptIds:l.pin?[l.pin]:[],pl:l.where})});
SAFES.forEach((x,i)=>{if(!x[3])return;ITEMS.push({id:'safe'+i,c:'bottino',g:'Cassaforte · '+x[2],ch:0,n:x[0],code:x[1],at:x[5]||'',ptIds:x[4]||[],pl:x[2]})});
const IT={};ITEMS.forEach(s=>IT[s.id]=s);
function fields(s){const m=s.ms!=null?MS[s.ms]:null;return{until:m?m.until:s.until,timed:m?m.timed:s.timed,from:m?m.from:s.from,at:s.at||(m?m.when+' '+m.how:''),who:s.who}}
function state(s){if(S.side[s.id])return'done';const f=fields(s);
 if(f.until&&S.done[f.until])return'lost';
 if(!chStarted(s.ch)||(f.from&&!S.done[f.from]))return'locked';
 if(f.until&&+f.until.split('.')[0]===curCh())return'risk';
 if(f.timed)return'risk';return'open'}
const ST_IT={risk:'da non perdere',open:'disponibile',locked:'più avanti',done:'fatta',lost:'persa'};
function tags(s,st){const f=fields(s);let h='';
 if(S.plan[s.id]&&st!=='done')h+=`<span class="tag plan">Da fare</span>`;
 if(f.until&&st!=='done'&&st!=='lost')h+=`<span class="tag risk">Si perde con ${esc(mName(f.until))}</span>`;
 if(f.timed&&st!=='done')h+=`<span class="tag time">A tempo</span>`;
 if(f.who)h+=`<span class="tag who">Solo ${f.who==='J'?'Jason':'Lucia'}</span>`;
 if(st==='locked')h+=`<span class="tag">Dal capitolo ${s.ch+1}</span>`;
 if(st==='lost')h+=`<span class="tag">Persa</span>`;
 return h?`<div class="tags">${h}</div>`:''}
function sub(s,st){const f=fields(s);
 if(st==='locked')return`Si sblocca nel capitolo ${s.ch+1}`;
 if(f.until&&st==='risk')return`Si perde con ${mName(f.until)}`+(f.who?` · solo ${f.who==='J'?'Jason':'Lucia'}`:'');
 if(f.timed&&st!=='done')return'A tempo'+(f.who?` · solo ${f.who==='J'?'Jason':'Lucia'}`:'');
 return s.pl?s.pl.replace(/ \(zona indicativa\)/,''):s.g}
const veiled=s=>state(s)==='locked'&&!S.rev[s.id];
function toggleDone(id){S.side[id]=!S.side[id];if(!S.side[id])delete S.side[id];else delete S.plan[id];Sound.play(S.side[id]?'done':'todo');save();renderAll()}
function togglePlan(id){S.plan[id]=!S.plan[id];if(!S.plan[id])delete S.plan[id];Sound.play(S.plan[id]?'add':'todo');save();renderAll()}

/* ---------- navigazione ---------- */
const TABS=[['oggi','Oggi','<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z"/>'],['storia','Storia','<path d="M6 4h9l3 3v13H6z"/><path d="M9 10h6M9 14h6M9 18h3"/>'],['extra','Extra','<path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.4l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>'],['auto','Auto','<path d="M5 16v2M19 16v2"/><path d="M3.5 16h17v-3.5l-2-5.5h-13l-2 5.5z"/><path d="M3.5 12.5h17"/><circle cx="7.5" cy="14.3" r=".9"/><circle cx="16.5" cy="14.3" r=".9"/>'],['mappa','Mappa','<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>'],['altro','Altro','<circle cx="5.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18.5" cy="12" r="1.4"/>']];
let cur='oggi',prevView='oggi';
$('tabs').innerHTML=TABS.map(([k,n,p])=>`<button data-t="${k}" aria-label="${n}"><svg viewBox="0 0 24 24">${p}</svg>${n}</button>`).join('');
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.t)};
function go(v,opt){if(v===cur&&!opt)return;closeSheet(true);prevView=cur;cur=v;document.body.dataset.v=v;Sound.play('pick');
 document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));
 document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===v));
 if(v==='mappa'){mapEnter(opt||ctxFromView(prevView))}else window.scrollTo(0,0);
 render(v)}
function render(v){({oggi:renderOggi,storia:renderStoria,extra:renderExtra,altro:renderAltro,auto:renderAuto}[v]||(()=>{}))()}
function renderAll(){render(cur);if(cur==='mappa'){renderBar();drawMap()}}

/* ---------- righe ---------- */
function itemRow(s,opt={}){const st=state(s),v=veiled(s);
 const mapBtn=opt.map&&pinsFor(s).length&&st!=='locked'?`<button class="act" data-a="imap" data-id="${s.id}">Mappa</button>`:'';
 return`<div class="row ${st==='done'?'done':''}"><button class="chk ${st==='done'?'on':S.plan[s.id]?'plan':''}" data-a="idone" data-id="${s.id}" aria-label="Fatta"></button><div class="main" data-a="iopen" data-id="${s.id}"><div class="t ${v?'veil':''}">${v?'Missione futura':esc(s.n)}</div><div class="s ${st==='risk'?'risk':''}">${opt.cat?catIc(s.c):''}${esc(sub(s,st))}</div></div>${mapBtn}</div>`}

/* ---------- oggi ---------- */
function renderOggi(){const c=curCh(),n=chDone(c),tot=CH[c].m.length,nk=nextKey(),pk=nextPNR();
 const segs=CH[c].m.map((_,i)=>`<i class="${S.done[c+'.'+i]?'on':c+'.'+i===nk?'nx':''}"></i>`).join('');
 let h=`<header class="hero"><svg class="scene" viewBox="0 0 360 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e3d3"/><stop offset=".55" stop-color="#f3b9a8"/><stop offset="1" stop-color="#ec8f97"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a8790"/><stop offset="1" stop-color="#0c5f69"/></linearGradient></defs><rect width="360" height="120" fill="url(#sky)"/><circle class="sun" cx="262" cy="86" r="30" fill="#fff4ea"/><rect y="84" width="360" height="36" fill="url(#sea)"/><g fill="#fff4ea" opacity=".55"><rect x="236" y="90" width="52" height="2" rx="1"/><rect x="246" y="96" width="32" height="2" rx="1"/><rect x="254" y="102" width="16" height="2" rx="1"/></g><g class="palms" fill="none" stroke="#1b2233" stroke-linecap="round"><path d="M58 120C60 98 66 76 80 58" stroke-width="4.5"/><path d="M80 58q-20-12-40 2M80 58q-8-18-26-22M80 58q10-16 30-14M80 58q20-2 32 16M80 58q4 14-4 30" stroke-width="3.2"/><path d="M104 120c0-16 2-28 8-40" stroke-width="3.5"/><path d="M112 80q-14-6-26 4M112 80q2-14 16-16M112 80q14 2 20 14" stroke-width="2.6"/></g></svg>
 <div class="hero-t"><h1>Oggi</h1><p>Capitolo ${c+1} · ${esc(CH[c].name)}</p><div class="segs" title="${n} di ${tot}">${segs}</div><div class="hero-n"><span class="num">${n}</span> di <span class="num">${tot}</span> missioni</div></div></header>`;
 if(nk){const [cc,ii]=nk.split('.').map(Number),d=DESC[cc]&&DESC[cc][ii]||[];
  h+=`<div class="card next night"><div class="lab">Prossima missione</div><h3>${esc(CH[cc].m[ii])}</h3>${d[0]?`<p>${esc(key(d[0]))}</p>`:''}${d[1]?`<button class="box clamp" data-a="unclamp"><b>Consiglio</b>${esc(key(d[1]))}</button>`:''}<div class="btns"><button class="btn" data-a="mdone" data-k="${nk}">Segna come fatta</button></div></div>`}
 else h+=`<div class="card next"><h3>Storia completata</h3><p>Ti restano le missioni extra e il bottino: li trovi qui sotto e nella scheda Extra.</p></div>`;
 const risk=ITEMS.filter(s=>state(s)==='risk');
 h+=`<div class="sechead"><h2 class="sec">${pk?'Prima di '+esc(mName(pk)):'Da non perdere'}</h2><span class="aside num">${risk.length||''}</span></div>`;
 h+=risk.length?`<div class="group">${risk.map(s=>itemRow(s,{map:1,cat:1})).join('')}</div>`:`<div class="note">Niente a rischio adesso. Quando qualcosa sta per scadere lo trovi qui.</div>`;
 const plan=ITEMS.filter(s=>S.plan[s.id]&&state(s)!=='done');
 h+=`<div class="sechead"><h2 class="sec">La tua lista</h2>${plan.length?`<button class="link" data-a="planmap">Mostra sulla mappa</button>`:''}</div>`;
 h+=plan.length?`<div class="group">${plan.map(s=>itemRow(s,{cat:1})).join('')}</div>`:`<div class="note">Segna “Da fare” su una missione o un segreto per ritrovarlo qui e sulla mappa.</div>`;
 const fresh=ITEMS.filter(s=>state(s)==='open'&&s.ch===c&&!S.plan[s.id]).slice(0,5);
 if(fresh.length)h+=`<div class="sechead"><h2 class="sec">Nuove in questo capitolo</h2><button class="link" data-a="goextra">Tutte</button></div><div class="group">${fresh.map(s=>itemRow(s,{cat:1,map:1})).join('')}</div>`;
 h+=`<div class="sechead"><h2 class="sec">Riprendi da qui</h2></div><textarea class="field" id="resume" placeholder="Dove eri rimasto, cosa volevi fare alla prossima partita…">${esc(S.resume)}</textarea>`;
 $('v-oggi').innerHTML=h;$('resume').oninput=e=>{S.resume=e.target.value;save()}}

/* ---------- storia ---------- */
function renderStoria(){const nk=nextKey();let h=`<header class="head"><h1>Storia</h1><p>Le missioni principali, capitolo per capitolo. I nomi di quelle future restano coperti finché non li tocchi.</p></header>`;
 CH.forEach((ch,c)=>{const n=chDone(c),tot=ch.m.length,full=n===tot,open=S.chOpen[c]!==undefined?S.chOpen[c]:!full&&chStarted(c);
  h+=`<div class="sechead"><button style="text-align:left" data-a="chtog" data-c="${c}"><h2 class="sec">Capitolo ${c+1} · ${esc(ch.name)}</h2></button><span class="aside num">${n}/${tot}</span></div>`;
  if(!open){h+=`<button class="group" style="width:100%;text-align:left;padding:14px 16px" data-a="chtog" data-c="${c}"><span class="small">${full?'Completato. Tocca per rivedere le missioni.':chStarted(c)?'Tocca per aprire.':'Non ancora iniziato.'}</span></button>`;return}
  h+=`<div class="group">${ch.m.map((m,i)=>{const k=c+'.'+i,d=!!S.done[k],isNext=k===nk,fut=!d&&!isNext&&!S.rev['m'+k],pnr=PNR[k];
   return`<div class="row ${d?'done':''} ${isNext?'next':''}"><button class="chk ${d?'on':''}" data-a="mdone" data-k="${k}" aria-label="Fatta"></button><div class="main" data-a="mopen" data-k="${k}"><div class="t ${fut?'veil':''}">${fut?'Missione futura':esc(m)}</div><div class="s ${pnr&&!d?'risk':''}">${pnr&&!d?'Punto di non ritorno':isNext?'Prossima':'Missione '+(i+1)}</div></div></div>`}).join('')}</div>`;
  const ms=ITEMS.filter(s=>s.ms!=null&&MS[s.ms].until&&+MS[s.ms].until.split('.')[0]===c);
  if(ms.length)h+=`<div class="note">Da non perdere in questo capitolo</div><div class="group">${ms.map(s=>itemRow(s,{map:1})).join('')}</div>`});
 $('v-storia').innerHTML=h}
function openMission(k){const [c,i]=k.split('.').map(Number),d=DESC[c]&&DESC[c][i]||[],done=!!S.done[k],isNext=k===nextKey();
 if(!done&&!isNext&&!S.rev['m'+k]){S.rev['m'+k]=1;save();render(cur)}
 sheet(`<div class="k">Capitolo ${c+1} · missione ${i+1}${PNR[k]?' · punto di non ritorno':''}</div><h3>${esc(CH[c].m[i])}</h3>${d[0]?`<p>${esc(key(d[0]))}</p>`:''}${d[1]?`<div class="box"><b>Consiglio</b>${esc(key(d[1]))}</div>`:''}<div class="btns"><button class="btn ${done?'soft':''}" data-a="mdone" data-k="${k}">${done?'Segna come da fare':'Segna come fatta'}</button></div>`)}
function toggleMission(k){
 if(S.done[k]){delete S.done[k];Sound.play('todo');save();closeSheet();renderAll();return}
 const doit=()=>{S.done[k]=Date.now();const c=+k.split('.')[0];Sound.play(chDone(c)===CH[c].m.length?'goal':'done');save();closeSheet(true);renderAll();doneCard(mName(k));toast('Fatta: '+mName(k),()=>{delete S.done[k];save();renderAll()})};
 if(PNR[k]){const lose=ITEMS.filter(s=>{const f=fields(s);return f.until===k&&state(s)!=='done'});
  if(lose.length){sheet(`<div class="k">Punto di non ritorno</div><h3>Prima di andare avanti</h3><p>Completando ${esc(mName(k))} perdi per sempre:</p><div class="group" style="margin-top:10px;background:var(--dune)">${lose.map(s=>`<div class="row"><div class="main"><div class="t">${esc(s.n)}</div><div class="s">${esc(s.g)}</div></div></div>`).join('')}</div><div class="btns"><button class="btn soft fit" data-a="sheetx">Aspetta</button><button class="btn" id="pnrGo">Vado avanti</button></div>`);$('pnrGo').onclick=doit;Sound.play('glass');return}}
 doit()}

/* ---------- extra ---------- */
function renderExtra(){const k=S.xcat;let h=`<header class="head"><h1>Extra</h1><p>Tutto quello che sta fuori dalla storia principale. Ogni voce dice se ha una scadenza e per chi è.</p></header>`;
 h+=`<div class="seg">${CATS.map(c=>{const n=c.k==='attivita'?XACT.length:ITEMS.filter(s=>s.c===c.k).length;return`<button class="${c.k===k?'on':''}" data-a="xcat" data-k="${c.k}">${esc(c.n)}<span class="num">${n}</span></button>`}).join('')}</div>`;
 const cat=CATS.find(c=>c.k===k);h+=`<p class="small" style="margin:0 4px 4px">${esc(cat.d)}</p>`;
 if(k==='attivita'){if(!MD){loadMap().then(()=>{if(cur==='extra')renderExtra()});h+=`<div class="empty">Carico i dati della mappa…</div>`}
  else h+=`<div class="group" style="margin-top:10px">${XACT.map(([kk,n])=>{const ki=MD.kinds.findIndex(z=>z.k===kk);if(ki<0)return'';const pts=MD.pts.filter(p=>p[1]===ki),f=pts.filter(p=>S.found[p[0]]).length;return`<div class="row"><div class="main" data-a="kmap" data-k="${kk}"><div class="t">${esc(n)}</div><div class="s num">${f} di ${pts.length} trovati</div><div class="track" style="margin-top:6px"><i style="width:${pts.length?f/pts.length*100:0}%;background:var(--palm)"></i></div></div><button class="act" data-a="kmap" data-k="${kk}">Mappa</button></div>`}).join('')}</div>`;
  $('v-extra').innerHTML=h;return}
 const list=ITEMS.filter(s=>s.c===k),by={risk:[],open:[],locked:[],done:[],lost:[]};list.forEach(s=>by[state(s)].push(s));
 const pk=nextPNR();
 [['risk',pk?'Prima di '+mName(pk):'Da non perdere'],['open','Disponibili ora'],['locked','Più avanti'],['done','Fatte'],['lost','Perse']].forEach(([st,t])=>{if(by[st].length)h+=`<div class="sechead"><h2 class="sec">${esc(t)}</h2><span class="aside num">${by[st].length}</span></div><div class="group">${by[st].map(s=>itemRow(s,{map:1})).join('')}</div>`});
 h+=`<div class="sechead"><span></span><button class="link" data-a="xcatmap">Vedi tutto sulla mappa</button></div>`;
 $('v-extra').innerHTML=h}
function openItem(id,stop){const s=IT[id],st=state(s),f=fields(s),v=veiled(s),cat=CATS.find(c=>c.k===s.c);
 if(v){sheet(`<div class="k">${esc(s.g)} · ${esc(cat.n)}</div><h3>Missione futura</h3>${tags(s,st)}<p>Si sblocca nel capitolo ${s.ch+1}. Il nome resta coperto per non rovinarti la sorpresa.</p><div class="btns"><button class="btn soft" data-a="reveal" data-id="${s.id}">Mostra comunque</button></div>`);return}
 const steps=s.steps?`<div class="steps">${s.steps.map(t=>`<div>${esc(t)}</div>`).join('')}</div>`:'';
 const boost=s.boost!=null?BOOSTS[s.boost]:null;
 const stopTxt=stop&&stop.t?`<div class="box"><b>Tappa ${esc(stop.n)}</b>${esc(stop.t.replace(/^[^:]*: ?/,''))}${stop.d?'. '+esc(stop.d):''}</div>`:'';
 sheet(`<div class="k"><i class="dot" style="background:${CATCOL[s.c]}"></i>${esc(s.g)} · ${esc(cat.n)}</div><h3>${esc(s.n)}</h3>${tags(s,st)}
 ${s.code?`<div class="box"><b>Codice</b><span class="code num">${esc(s.code)}</span></div>`:''}${stopTxt}${f.at?`<p>${esc(key(f.at))}</p>`:''}${steps}
 ${boost?`<div class="box"><b>Come si fa</b>${esc(key(boost.how))}</div>${boost.miss?`<div class="box"><b>Attenzione</b>${esc(boost.miss)}</div>`:''}`:''}${s.rew?`<div class="box"><b>Premio</b>${esc(s.rew)}</div>`:''}
 <div class="btns"><button class="btn ${S.plan[s.id]&&st!=='done'?'':'soft'}" data-a="iplan" data-id="${s.id}">${S.plan[s.id]&&st!=='done'?'In lista da fare':'Da fare'}</button><button class="btn ${st==='done'?'ok':'soft'}" data-a="idone" data-id="${s.id}">${st==='done'?'Fatta':'Segna fatta'}</button></div>
 ${pinsFor(s).length&&cur!=='mappa'?`<div class="btns"><button class="btn" data-a="imap" data-id="${s.id}">Vedi sulla mappa</button></div>`:''}`)}

/* ---------- auto ---------- */
const ARMOR=[
 {pt:'standout-vehicle-027',n:"Bravado Devil's Rope Gauntlet",w:'Hog Stars Garage, Ambrosia',reg:'8.500 $',trk:'Nessuno',kc:false,prot:'Carrozzeria, vetri e gomme',how:"Sali dal cassonetto o dalla scala esterna ed entra dal lucernario sul tetto. Dentro ci sono i motociclisti della Final Chapter. Ha già il nitro montato."},
 {pt:'standout-vehicle-040',n:'Buckingham Bourbon Windsor',w:'Sound4Sound Studio, Stockyard (nord di Vice City)',reg:'9.500 $',trk:'Nessuno',kc:false,prot:'Carrozzeria e vetri; gomme incerte',how:"È nello studio fotografico della Sound4Sound, sorvegliata dalla banda San4San. Il punto debole è la capote di tela: chiudila dal menu del veicolo prima di partire."},
 {pt:'standout-vehicle-048',n:'Canis Gunrunner Kamacho',w:'Leonida Carrier Warehouse, a sud di Balsero',reg:'6.700 $',trk:'Nessuno',kc:false,prot:'Blindato; vetri e gomme non confermati',how:"Entra dal portello sul tetto; dentro e negli uffici ci sono guardie. Ha il verricello. La cassaforte del magazzino si apre con 9256."},
 {pt:'standout-vehicle-028',n:'Classique Emancipator Stallion',w:'Garage di legno a ovest di Ambrosia, verso Frogswater',reg:'10.650 $',trk:'Nessuno',kc:false,prot:'Vetri e gomme',how:"Il garage si apre con il codice 120113 sul tastierino. Senza tetto chi è dentro resta esposto ai colpi dall'alto."},
 {pt:'standout-vehicle-068',n:'Granforma Tsunami Zorrusso',w:'Garage della villa su Palladia Lane, Peacock Estates',reg:'87.400 $',trk:'Avanzato',kc:true,prot:'Gomme antiforatura; motore e carrozzeria no',how:"Serve il clonatore di chiavi che dà Randy nel capitolo 3. Per registrarla, con il localizzatore avanzato, serve andare avanti con le missioni di Randy nel capitolo 4."}];
const ADV='Per registrarla serve sbloccare i localizzatori avanzati con le richieste di Randy, secondo le guide nel capitolo 4: prima si può prendere ma non tenere.';
const PICKS=[
 {pt:'standout-vehicle-056',n:'Vapid Red Hot Hustler',w:'Hotel sulla spiaggia di Capri',reg:'6.550 $',trk:'Nessuno',kc:false,set:'Hot Rods',how:"Hot rod viola con le fiamme. È chiusa e ha l'allarme, ma nessun localizzatore: si può registrare subito."},
 {pt:'standout-vehicle-010',n:'Albany Verdant Buccaneer',w:'Coltivazione della banda M7, zona di Tallaloko e Millport',reg:'2.800 $',set:'Lowriders',how:"Lowrider verde con i disegni dorati, fuori dal capannone più grande. Il posto è della banda M7, quindi aspettati compagnia. Le guide non riportano il localizzatore: controlla con WAiNK."},
 {pt:'standout-vehicle-233',n:'Vapid Kinetic Dominator',w:'Parcheggio coperto a Rockridge, Vice City',reg:'11.250 $',set:'Street Racer',how:"Dominator da corsa con le grafiche laterali. Le guide non riportano il localizzatore: controlla con WAiNK. Il video indica 1.250 $, la scheda online 11.250 $."},
 {pt:'standout-vehicle-116',n:'Annis Drifter Elegy',w:'Garage al Gellhorn International Raceway, Port Gellhorn',reg:'14.250 $',trk:'Standard',kc:false,set:'Street Racer',how:"È dietro una serranda, chiusa e con l'allarme. Il localizzatore standard si gestisce in qualsiasi Pay 'n' Spray già dall'inizio del capitolo 3."},
 {pt:'standout-vehicle-140',n:'Pegassi Lustrous Toros',w:"Garage di una villa sull'isola più a est delle Rialto Islands",reg:'29.900 $',trk:'Avanzato',kc:true,set:'Blinged Up',how:"SUV tutto dorato. "+ADV},
 {pt:'standout-vehicle-249',n:'Pfister Buttermilk Comet Retro',w:'Villa sulla costa di Capri',reg:'34.250 $',set:'Blinged Up',how:"Comet dell'88 color crema con i cerchi dorati. Le guide non riportano localizzatore e serratura: controlla con WAiNK prima di prenderla."},
 {pt:'standout-vehicle-235',n:'Progen Honeycomb Emerus',w:"Dolos Exotic Car Rental a Crosstown, di fronte all'ospedale",reg:'59.900 $',trk:'Avanzato',kc:true,set:'Ultra-Luxe',how:"Supercar nera e gialla a nido d'ape. "+ADV},
 {pt:'standout-vehicle-130',n:'Progen Seaspray Emerus',w:'Garage di una casa sulla punta nord-ovest di Capri',reg:'59.900 $',trk:'Avanzato',kc:true,set:'Stock Car',how:"Emerus da gara azzurra e arancione. "+ADV},
 {pt:'standout-vehicle-215',n:'Piccia Dragon Gate Furia',w:'Ingresso di un hotel a Ocean Beach',reg:'66.250 $ (da confermare)',from:'Dal capitolo 4',trk:'Standard o avanzato',set:'Ultra-Luxe',how:"Compare solo dal capitolo 4 e non sempre: se non c'è, riprova più tardi. Le guide danno un localizzatore standard o avanzato, quindi scansionala prima. Il prezzo è incerto: 66.250 $ per una guida, 36.000 $ per il video."}];
const CARDS=()=>[...ARMOR,...PICKS],cardOf=id=>CARDS().find(c=>c.pt===id);
const specs=c=>`<div class="specs">${c.from?`<span class="spec warn">${esc(c.from)}</span>`:''}<span class="spec">Registrazione ${esc(c.reg)}</span><span class="spec ${c.trk==='Nessuno'?'good':c.trk==='Avanzato'?'warn':''}">Localizzatore: ${c.trk?c.trk.toLowerCase():'non riportato'}</span>${c.kc===undefined?'':`<span class="spec ${c.kc?'warn':'good'}">${c.kc?'Serve il clonatore':'Niente clonatore'}</span>`}${c.prot?`<span class="spec">${esc(c.prot)}</span>`:''}</div>`;
const carCard=c=>{const p=MD.byId[c.pt],fd=p&&S.found[c.pt];return`<div class="car"><div class="top"><button class="chk ${fd?'on':''}" data-a="vfound" data-id="${c.pt}" aria-label="Presa"></button><div style="flex:1;min-width:0"><h3>${esc(c.n)}</h3><div class="where">${esc(c.w)}</div></div></div>${specs(c)}<p>${esc(c.how)}</p>${p?`<div class="btns"><button class="btn soft small" data-a="vmap" data-id="${c.pt}">Vedi sulla mappa</button></div>`:''}</div>`};
const VGRP=[['blindate','Blindate'],['scelte','Da cercare'],['collezioni','Collezioni'],['richieste','Richieste'],['libere','Senza localizzatore']];
const vPts=()=>MD.pts.filter(p=>p[1]===MD.kinds.findIndex(k=>k.k==='vehicle'));
const vSet=p=>{const cd=PICKS.find(c=>c.pt===p[0]);if(cd)return cd.set;const m=/^Set: ([^;]+)/.exec(p[6]||'');return m?m[1]:null};
const vArea=p=>{const d=MD.districts[p[7]];return d?d.n:''};
function vRow(p){const fd=!!S.found[p[0]],set=vSet(p),who=/\((\w+)'s request\)/.exec(p[4]);const nm=p[4].replace(/ \((\w+)'s request\)/,'');
 return`<div class="row ${fd?'done':''}"><button class="chk ${fd?'on':S.plan['pt:'+p[0]]?'plan':''}" data-a="vfound" data-id="${esc(p[0])}" aria-label="Preso"></button><div class="main" data-a="vopen" data-id="${esc(p[0])}"><div class="t">${esc(nm)}</div><div class="s">${esc([who?'Per '+who[1]:'',set,vArea(p)].filter(Boolean).join(' · '))}</div></div><button class="act" data-a="vmap" data-id="${esc(p[0])}">Mappa</button></div>`}
function renderAuto(){if(!MD){loadMap().then(()=>{if(cur==='auto')renderAuto()});$('v-auto').innerHTML=`<header class="head"><h1>Auto</h1></header><div class="empty">Carico i veicoli…</div>`;return}
 const all=vPts(),k=S.autoTab,got=all.filter(p=>S.found[p[0]]).length;
 let h=`<header class="head"><h1>Auto</h1><p>Veicoli particolari, auto blindate e richieste di Randy e Moses. Segna quelli che hai preso: si aggiornano anche sulla mappa.</p></header>`;
 h+=`<div class="seg">${VGRP.map(([kk,n])=>`<button class="${kk===k?'on':''}" data-a="atab" data-k="${kk}">${n}</button>`).join('')}</div>`;
 if(k==='blindate'){
  h+=`<p class="small" style="margin:4px 4px 10px">Le cinque auto blindate che si possono tenere, secondo le guide. Non cambiare vetri e gomme finché non sai che la protezione resta.</p><div class="armor">`;
  h+=ARMOR.map(carCard).join('')+`</div>`}
 else if(k==='scelte'){h+=`<p class="small" style="margin:4px 4px 10px">Nove auto uniche, con prezzi e posizioni controllati sulle guide. Prima quelle più facili da tenere.</p><div class="armor">${PICKS.map(carCard).join('')}</div>`}
 else if(k==='collezioni'){
  const sets={};all.forEach(p=>{const s=vSet(p);if(s)(sets[s]=sets[s]||[]).push(p)});
  const names=Object.keys(sets).sort((a,b)=>sets[b].length-sets[a].length||a.localeCompare(b));
  if(!S.autoSet||!sets[S.autoSet])S.autoSet=names[0];
  h+=`<p class="small" style="margin:4px 4px 10px">I veicoli particolari divisi per collezione. Tocca una collezione per vederne i pezzi.</p><div class="sets">${names.map(n=>{const f=sets[n].filter(p=>S.found[p[0]]).length,t=sets[n].length;return`<button class="set ${n===S.autoSet?'on':''} ${f===t?'full':''}" data-a="aset" data-k="${esc(n)}"><b>${esc(n)}</b><span class="num">${f} di ${t}</span><div class="track"><i style="width:${f/t*100}%"></i></div></button>`}).join('')}</div>`;
  h+=`<div class="sechead"><h2 class="sec">${esc(S.autoSet)}</h2><button class="link" data-a="asetmap">Mappa</button></div><div class="group">${sets[S.autoSet].map(vRow).join('')}</div>`;
  const loose=all.filter(p=>p[0].startsWith('standout-vehicle')&&!vSet(p));
  h+=`<div class="sechead"><h2 class="sec">Altri veicoli particolari</h2><span class="aside num">${loose.filter(p=>S.found[p[0]]).length}/${loose.length}</span></div><div class="group">${loose.map(vRow).join('')}</div>`}
 else if(k==='richieste'){const r=all.filter(p=>p[0].startsWith('vehicle-request'));
  h+=`<p class="small" style="margin:4px 4px 10px">I veicoli che Randy e Moses ti chiedono di procurare.</p><div class="group">${r.map(vRow).join('')}</div>`}
 else{const r=all.filter(p=>/no tracker|without a tracker|tracker: none/i.test(p[6]||''));
  h+=`<p class="small" style="margin:4px 4px 10px">Veicoli che la mappa segna senza localizzatore: si possono prendere senza che la polizia li segua. Più le blindate senza localizzatore.</p><div class="group">${[...CARDS().filter(c=>c.trk==='Nessuno').map(c=>MD.byId[c.pt]).filter(Boolean),...r].map(vRow).join('')}</div>`}
 h+=`<p class="small" style="padding:16px 4px">Hai preso <span class="num">${got}</span> veicoli su <span class="num">${all.length}</span>.</p>`;
 $('v-auto').innerHTML=h}
function openVehicle(p){const set=vSet(p),arm=cardOf(p[0]),fd=!!S.found[p[0]],desc=arm?'':(p[6]||'').replace(/^Set: [^;]+; ?/,'');
 MV.sel=p[0];sheet(`<div class="k"><i class="dot" style="background:${MD.kinds[p[1]].c}"></i>${esc(set?'Collezione '+set:p[5])}${vArea(p)?' · '+esc(vArea(p)):''}</div><h3>${esc(p[4])}</h3>${arm?`<p style="margin-top:4px">${esc(arm.w)}</p>${specs(arm)}<p>${esc(arm.how)}</p>`:''}${desc?`<div class="box"><b>Dalla mappa</b>${esc(desc)}</div>`:''}
 <div class="btns"><button class="btn ${fd?'ok':'soft'}" data-a="vfound" data-id="${esc(p[0])}">${fd?'Preso':'Segna preso'}</button>${cur!=='mappa'?`<button class="btn" data-a="vmap" data-id="${esc(p[0])}">Mappa</button>`:''}</div>`)}

/* ---------- altro ---------- */
const MORE=[['trucchi','Trucchi'],['comandi','Comandi'],['cento','Il 100%'],['account','Account']];
function renderAltro(){const k=S.more;let h=`<header class="head"><h1>Altro</h1></header><div class="seg">${MORE.map(([kk,n])=>`<button class="${kk===k?'on':''}" data-a="more" data-k="${kk}">${n}</button>`).join('')}</div>`;
 const plat=`<div class="seg"><button class="${S.plat==='ps'?'on':''}" data-a="plat" data-k="ps">PlayStation</button><button class="${S.plat==='xb'?'on':''}" data-a="plat" data-k="xb">Xbox</button></div>`;
 if(k==='trucchi'){h+=plat+`<p class="small" style="margin:0 4px 8px">Apri il telefono, tieni ${esc(key('L1'))} e premi ${esc(key('R1'))}, poi inserisci la sequenza. Secondo le guide i trucchi si sbloccano dopo la storia, con la sfida di ciascuno, e disattivano trofei e salvataggi per quella sessione.</p>`;
  CHEATS.forEach(g=>{h+=`<div class="sechead"><h2 class="sec">${esc(g.g)}</h2></div><div class="group">${g.l.map(x=>{const on=!!S.cheat[x[0]];return`<div class="row"><button class="chk ${on?'on':''}" data-a="cheat" data-k="${esc(x[0])}" aria-label="Sbloccato"></button><div class="main"><div class="t">${esc(x[0])}</div><div class="s">${[x[4],x[2]?'si sblocca con: '+x[2]:''].filter(Boolean).map(esc).join(' · ')}</div><div class="arrows" style="margin-top:4px">${arrows(x[1])}</div></div></div>`}).join('')}</div>`})}
 else if(k==='comandi'){h+=plat;CMDS.forEach(g=>{h+=`<div class="sechead"><h2 class="sec">${esc(g.g)}</h2></div><div class="group">${g.l.map(x=>`<div class="row"><div class="main"><div class="t" style="font-weight:500">${esc(x[0])}</div></div><span class="kb">${esc(key(x[1]))}</span></div>`).join('')}</div>`})}
 else if(k==='cento'){REQ.forEach(g=>{h+=`<div class="sechead"><h2 class="sec">${esc(g.g)}</h2></div><div class="group">${g.l.map(x=>{const v=S.req[x[0]]||0,max=x[2];return`<div class="row"><div class="main"><div class="t" style="font-weight:500">${esc(x[1])}</div><div class="track" style="margin-top:6px"><i style="width:${max?Math.min(100,v/max*100):0}%;background:var(--palm)"></i></div></div><div class="stepper"><button data-a="req" data-k="${x[0]}" data-d="-1" aria-label="Meno">−</button><span class="num">${v}/${max}</span><button data-a="req" data-k="${x[0]}" data-d="1" aria-label="Più">+</button></div></div>`}).join('')}</div>`})}
 else{const a=window.LeoSync?LeoSync.status():{ready:false};
  h+=`<div class="sechead"><h2 class="sec">Sincronizzazione</h2></div><div class="card">`;
  if(!a.ready)h+=`<p class="small" style="margin:0">Collegamento in corso…</p>`;
  else if(a.email)h+=`<p style="margin:0">Collegato come <b>${esc(a.email)}</b>. I progressi si salvano sul tuo account e si allineano tra telefono e computer.</p><p class="small">${esc(a.msg||'')}</p><div class="btns"><button class="btn soft" data-a="logout">Esci</button></div>`;
  else h+=`<p style="margin:0 0 10px">Accedi con lo stesso account di Plancia per avere i progressi su tutti i dispositivi.</p><input class="field" id="lgE" type="email" autocomplete="email" placeholder="Email"><input class="field" id="lgP" type="password" autocomplete="current-password" placeholder="Password" style="margin-top:8px"><p class="small" id="lgM">${esc(a.msg||'')}</p><div class="btns"><button class="btn" data-a="login">Accedi</button></div>`;
  h+=`</div><div class="sechead"><h2 class="sec">Suoni e vibrazione</h2></div><div class="group"><div class="row"><div class="main">Suoni</div><button class="sw ${S.snd?'on':''}" data-a="snd" aria-label="Suoni"></button></div><div class="row"><div class="main">Vibrazione</div><button class="sw ${S.hap?'on':''}" data-a="hap" aria-label="Vibrazione"></button></div></div>
  <div class="sechead"><h2 class="sec">Dal vecchio diario</h2></div><div class="card"><p class="small" style="margin:0 0 8px">Riporta qui i progressi che avevi nel diario dentro Claude: capitoli 1 e 2, l'inizio del 3 e le missioni extra già fatte.</p><div class="btns" style="margin:0 0 12px"><button class="btn" data-a="seed">Recupera i progressi</button></div><p class="small" style="margin:0 0 8px">Oppure incolla un codice dei progressi.</p><textarea class="field" id="impT" placeholder="Codice dei progressi"></textarea><div class="btns"><button class="btn soft" data-a="import">Importa</button></div></div>
  <p class="small" style="padding:16px 4px">Mappa e punti: Open GTA 6 Map (fbritoferreira), licenza CC BY 4.0, ridisegnata. Contenuti delle missioni dalle guide citate in ogni scheda. Progetto personale, non affiliato a Rockstar Games.</p>`}
 $('v-altro').innerHTML=h}
function importOld(txt){let d;try{d=JSON.parse(txt.trim())}catch(e){toast('Il codice non è valido');return}
 if(d.done)S.done=Object.assign({},S.done,d.done);
 const ms={0:'shirley1',1:'shirley2',2:'meditate',3:'bell',4:'yagorace',5:'shayna',6:'bayside',7:'halifax'};
 if(d.miss)for(const i in d.miss)if(d.miss[i]&&ms[i])S.side[ms[i]]=true;
 if(d.boostDone)for(const i in d.boostDone)if(d.boostDone[i]){const it=ITEMS.find(s=>s.boost===+i);if(it)S.side[it.id]=true}
 if(d.side)for(const k in d.side)if(d.side[k]&&IT[k])S.side[k]=true;
 if(d.plan)for(const k in d.plan)if(d.plan[k]&&IT[k])S.plan[k]=1;
 if(d.found)Object.assign(S.found,d.found);if(d.req)Object.assign(S.req,d.req);if(d.cheatOn)Object.assign(S.cheat,d.cheatOn);
 if(d.resume&&!S.resume)S.resume=d.resume;if(d.plat)S.plat=d.plat;
 save();Sound.play('goal');toast('Progressi importati');renderAll()}

/* ---------- azioni ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const d=b.dataset;
 switch(d.a){
 case 'mdone':toggleMission(d.k);break;
 case 'mopen':openMission(d.k);break;
 case 'idone':toggleDone(d.id);if($('sheet').classList.contains('on'))openItem(d.id);break;
 case 'iplan':togglePlan(d.id);openItem(d.id);break;
 case 'iopen':openItem(d.id);break;
 case 'reveal':S.rev[d.id]=1;save();renderAll();openItem(d.id);break;
 case 'imap':go('mappa',{t:IT[d.id].n,from:CATS.find(c=>c.k===IT[d.id].c).n,items:[IT[d.id]],focus:d.id});break;
 case 'planmap':go('mappa',{t:'La tua lista',from:'Oggi',items:ITEMS.filter(s=>S.plan[s.id]&&state(s)!=='done')});break;
 case 'goextra':S.xcat='storie';go('extra');break;
 case 'xcat':S.xcat=d.k;save();Sound.play('pick');renderExtra();break;
 case 'xcatmap':go('mappa',ctxFromView('extra'));break;
 case 'kmap':go('mappa',{t:(XACT.find(z=>z[0]===d.k)||[0,d.k])[1],from:'Attività',kinds:[d.k]});break;
 case 'chtog':{const c=+d.c,full=chDone(c)===CH[c].m.length,open=S.chOpen[c]!==undefined?S.chOpen[c]:!full&&chStarted(c);S.chOpen[c]=!open;save();Sound.play(open?'close':'open');renderStoria();break}
 case 'more':S.more=d.k;save();Sound.play('pick');renderAltro();break;
 case 'plat':S.plat=d.k;save();Sound.play('pick');renderAltro();break;
 case 'cheat':S.cheat[d.k]=!S.cheat[d.k];Sound.play(S.cheat[d.k]?'done':'todo');save();renderAltro();break;
 case 'req':{const g=REQ.flatMap(x=>x.l).find(x=>x[0]===d.k);S.req[d.k]=Math.max(0,Math.min(g[2],(S.req[d.k]||0)+ +d.d));Sound.play('tap');save();renderAltro();break}
 case 'snd':S.snd=!S.snd;save();renderAltro();if(S.snd)Sound.play('glass');break;
 case 'hap':S.hap=!S.hap;save();renderAltro();if(S.hap)Sound.play('add');break;
 case 'login':if(window.LeoSync)LeoSync.login($('lgE').value,$('lgP').value).then(()=>renderAltro());break;
 case 'logout':if(window.LeoSync)LeoSync.logout().then(()=>renderAltro());break;
 case 'seed':{const o=window.LEO_SEED;Object.assign(S.done,o.done);Object.assign(S.side,o.side);save();Sound.play('goal');toast('Progressi recuperati');renderAll();break}
 case 'import':importOld($('impT').value);break;
 case 'unclamp':b.classList.toggle('open');Sound.play('tap');break;
 case 'atab':S.autoTab=d.k;save();Sound.play('pick');renderAuto();break;
 case 'aset':S.autoSet=d.k;save();Sound.play('pick');renderAuto();break;
 case 'asetmap':go('mappa',{t:'Collezione '+S.autoSet,from:'Auto',pts:vPts().filter(p=>vSet(p)===S.autoSet).map(p=>p[0])});break;
 case 'vfound':{const id=d.id;S.found[id]=!S.found[id];if(!S.found[id])delete S.found[id];Sound.play(S.found[id]?'done':'todo');save();if(cur==='auto')renderAuto();if($('sheet').classList.contains('on'))openVehicle(MD.byId[id]);if(cur==='mappa')drawMap();break}
 case 'vopen':openVehicle(MD.byId[d.id]);break;
 case 'vmap':go('mappa',{t:MD.byId[d.id][4],from:'Auto',pts:[d.id],focusPt:d.id});break;
 case 'sheetx':closeSheet();break;
 case 'ptfound':{const id=d.id;S.found[id]=!S.found[id];if(!S.found[id])delete S.found[id];Sound.play(S.found[id]?'add':'todo');save();openPoint(MD.pts.find(p=>p[0]===id));drawMap();break}
 case 'ptplan':{const id='pt:'+d.id;S.plan[id]=!S.plan[id];if(!S.plan[id])delete S.plan[id];Sound.play(S.plan[id]?'add':'todo');save();openPoint(MD.pts.find(p=>p[0]===d.id));drawMap();break}
 case 'ctxall':MV.ctx=null;Sound.play('close');renderBar();drawMap();break;
 case 'kind':{const kk=d.k,ki=MD.kinds.find(z=>z.k===kk);S.mapKinds[kk]=!kindOn(ki);save();Sound.play('pick');openLayers();drawMap();break}
 }});

/* ---------- foglio, avvisi ---------- */
function sheet(h){const was=$('sheet').classList.contains('on');$('sheetBody').innerHTML=h;$('sheet').classList.add('on');$('scrim').classList.add('on');if(!was)Sound.play('open');$('sheet').scrollTop=0}
function closeSheet(quiet){if(!$('sheet').classList.contains('on'))return;if(!quiet)Sound.play('close');$('sheet').classList.remove('on');$('scrim').classList.remove('on');if(MV.sel){MV.sel=null;drawMap()}}
$('scrim').onclick=()=>closeSheet();
{let y0=null;$('sheet').addEventListener('touchstart',e=>{if($('sheet').scrollTop<=0)y0=e.touches[0].clientY},{passive:true});$('sheet').addEventListener('touchmove',e=>{if(y0!=null&&e.touches[0].clientY-y0>70){y0=null;closeSheet()}},{passive:true});$('sheet').addEventListener('touchend',()=>y0=null)}
let toastT=null,undoFn=null;
function toast(m,fn){undoFn=fn;$('toastT').textContent=m;$('toastB').style.display=fn?'':'none';$('toast').classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('on'),fn?5000:2600)}
$('toastB').onclick=()=>{if(undoFn){undoFn();undoFn=null;Sound.play('todo')}$('toast').classList.remove('on')};
let dcT=null;function doneCard(n){$('doneS').textContent=n;$('doneCard').classList.add('on');clearTimeout(dcT);dcT=setTimeout(()=>$('doneCard').classList.remove('on'),1500)}

/* ================= MAPPA ================= */
let MD=null,mapP=null,VEC=null;
function loadMap(){if(mapP)return mapP;mapP=fetch('map.json').then(r=>r.json()).then(d=>{MD=d;MD.byId={};MD.pts.forEach(p=>MD.byId[p[0]]=p);PICKS.forEach(c=>{if(MD.byId[c.pt])MD.byId[c.pt][4]=c.n})});fetch('vec.json').then(r=>r.json()).then(d=>{const Q=d.Q,dec=a=>{const f=new Float32Array(a.length);let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];f[i]=x/Q;f[i+1]=y/Q}return f};VEC={};for(const k in d)if(k!=='Q')VEC[k]=d[k].map(e=>({b:e[0],r:e.slice(1).map(dec)}));vtc.clear();drawMap()});return mapP}
const MV={s:1,tx:0,ty:0,w:0,h:0,dpr:1,ctx:null,sel:null,hits:[]};
const BOUNDS={x0:180,y0:180,x1:640,y1:800};
const kindOn=k=>{const v=S.mapKinds[k.k];return v===undefined?!!k.on:v};
function pinsFor(s){
 if(s.boost!=null){const q=QP.filter(z=>z.b===s.boost);if(q.length)return q.map(z=>({x:z.x,y:z.y,r:z.r,item:s,stop:z}))}
 const ids=s.ptIds||(s.ms!=null&&MS[s.ms].pins?MS[s.ms].pins.map(p=>p[0]):[]);
 if(ids.length&&MD){const r=ids.map(id=>MD.byId[id]).filter(Boolean).map(p=>({x:p[2],y:p[3],item:s}));if(r.length)return r}
 return s.x!=null?[{x:s.x,y:s.y,r:s.r,item:s}]:(ids.length&&!MD?[{x:0,y:0,item:s,pending:1}]:[])}
function ctxFromView(v){
 if(v==='oggi'){const its=ITEMS.filter(s=>state(s)==='risk'||(S.plan[s.id]&&state(s)!=='done'));return its.length?{t:'Da non perdere e la tua lista',from:'Oggi',items:its}:null}
 if(v==='storia'){const c=curCh();return{t:'Capitolo '+(c+1),from:'Storia',items:ITEMS.filter(s=>s.ms!=null&&state(s)!=='locked'),kinds:['safehouse']}}
 if(v==='extra'){if(S.xcat==='attivita')return{t:'Attività',from:'Extra',kinds:XACT.map(z=>z[0])};const c=CATS.find(z=>z.k===S.xcat);return{t:c.n,from:'Extra',items:ITEMS.filter(s=>s.c===S.xcat)}}
 return null}

/* disegno vettoriale a tasselli */
const VST={water:'#a9d3d3',shallow:'#c2e2df',land:'#f1ebdc',park:'#d2e3bf',sand:'#f2e2bc',urban:'#e6e0d4',paved:'#dbd4c6',building:'#d6cebf',bstroke:'#c7bead',casing:'#d6cdbc',road:'#fffdf8',hw:'#f6d48d',rail:'#b9ae9c'};
function drawVec(g,s,TX,TY,W,H,ls){const x0=-TX/s,y0=-TY/s,x1=(W-TX)/s,y1=(H-TY)/s,vis=e=>!(e.b[2]<x0||e.b[0]>x1||e.b[3]<y0||e.b[1]>y1);
 const path=(r,cl)=>{g.moveTo(r[0]*s+TX,r[1]*s+TY);for(let i=2;i<r.length;i+=2)g.lineTo(r[i]*s+TX,r[i+1]*s+TY);if(cl)g.closePath()};
 const polys=(k,fill,stroke,lw)=>{g.beginPath();for(const e of VEC[k])if(vis(e))for(const r of e.r)path(r,true);g.fillStyle=fill;g.fill('evenodd');if(stroke){g.lineWidth=lw;g.strokeStyle=stroke;g.stroke()}};
 g.fillStyle=VST.water;g.fillRect(0,0,W,H);polys('shallow',VST.shallow);polys('land',VST.land,'#fffaf0',Math.max(1,s*.08));polys('park',VST.park);polys('sand',VST.sand);polys('urban',VST.urban);polys('paved',VST.paved);
 if(ls>=3.2)polys('building',VST.building,VST.bstroke,.6);
 const k2=s/ls,lines=(k,w,col)=>{g.beginPath();for(const e of VEC[k])if(vis(e))for(const r of e.r)path(r,false);g.lineWidth=w;g.strokeStyle=col;g.stroke()};
 g.lineCap='round';g.lineJoin='round';const W2={highway:Math.max(2.4*k2,s*.42),main:Math.max(1.7*k2,s*.3),street:Math.max(1.1*k2,s*.2),minor:Math.max(.8*k2,s*.14)};
 const ks=ls>=3?['minor','street','main','highway']:ls>=1.6?['street','main','highway']:['main','highway'];
 ks.forEach(k=>lines(k,W2[k]+2*k2,VST.casing));lines('rail',Math.max(1.2*k2,s*.25),VST.rail);ks.forEach(k=>lines(k,W2[k],k==='highway'?VST.hw:VST.road))}
const vtc=new Map();let vtBusy=0;
function vecTile(f,ty,tx){const k=f+'/'+ty+'/'+tx;let c=vtc.get(k);if(c)return c;if(vtBusy>=3)return null;vtBusy++;const T=256/2**f,P=512,sc=P/T;c=document.createElement('canvas');c.width=P;c.height=P;drawVec(c.getContext('2d'),sc,-tx*T*sc,-ty*T*sc,P,P,sc/MV.dpr);vtc.set(k,c);if(vtc.size>240){const it=vtc.keys();for(let i=0;i<60;i++)vtc.delete(it.next().value)}return c}
function paintBase(g,s){vtBusy=0;g.fillStyle=VST.water;g.fillRect(0,0,MV.w,MV.h);if(!VEC)return;const z=s*MV.dpr,f=Math.max(1,Math.min(6,Math.ceil(Math.log2(z))-1)),T=256/2**f;
 const ux0=-MV.tx/s,uy0=-MV.ty/s,ux1=(MV.w-MV.tx)/s,uy1=(MV.h-MV.ty)/s;let miss=false;
 for(let ty=Math.floor(uy0/T);ty<=Math.floor(uy1/T);ty++)for(let tx=Math.floor(ux0/T);tx<=Math.floor(ux1/T);tx++){const c=vecTile(f,ty,tx);
  if(!c){miss=true;for(let up=1;up<=f-1;up++){const p=vtc.get((f-up)+'/'+(ty>>up)+'/'+(tx>>up));if(p){const n=2**up,sz=512/n;g.drawImage(p,(tx%n+n)%n*sz,(ty%n+n)%n*sz,sz,sz,tx*T*s+MV.tx,ty*T*s+MV.ty,T*s+.5,T*s+.5);break}}continue}
  g.drawImage(c,tx*T*s+MV.tx,ty*T*s+MV.ty,T*s+.5,T*s+.5)}
 if(miss)setTimeout(drawMap,16)}
const STC={risk:'#d9603f',open:'#0f7c86',locked:'#a39b8c',done:'#3f8a5a',lost:'#c9c0b0'};
let rq=false;function drawMap(){if(rq)return;rq=true;requestAnimationFrame(()=>{rq=false;paint()})}
function paint(){const c=$('mapCv');if(!c||cur!=='mappa')return;const g=c.getContext('2d');g.setTransform(MV.dpr,0,0,MV.dpr,0,0);const s=MV.s;paintBase(g,s);if(!MD)return;
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';MV.hits=[];
 // quartieri e nomi
 const labels=[];if(s<2.4)MD.districts.forEach(d=>labels.push([d.n.toUpperCase(),d.x,d.y,'d']));else if(s<9)MD.hoods.forEach(h=>labels.push([h.n.toUpperCase(),h.x,h.y,'h']));else MD.places.forEach(p=>labels.push([p[0],p[1],p[2],'p']));
 const used=[];labels.forEach(([t,x,y,k])=>{const X=x*s+MV.tx,Y=y*s+MV.ty;if(X<-80||Y<-20||X>MV.w+80||Y>MV.h+20)return;
  g.font=k==='p'?'500 12px "Instrument Sans",sans-serif':`700 ${k==='d'?13:12}px "Barlow Condensed",sans-serif`;if('letterSpacing' in g)g.letterSpacing=k==='p'?'0px':'1.5px';
  const w=g.measureText(t).width/2+4;if(used.some(u=>Math.abs(u[0]-X)<u[2]+w&&Math.abs(u[1]-Y)<15))return;used.push([X,Y,w]);
  g.lineWidth=3.5;g.strokeStyle='rgba(255,252,244,.92)';g.strokeText(t,X,Y);g.fillStyle=k==='p'?'#1b2233':'#5d5547';g.fillText(t,X,Y)});
 if('letterSpacing' in g)g.letterSpacing='0px';
 // punti della mappa
 const ctx=MV.ctx,kset=ctx?new Set(ctx.kinds||[]):null;
 const pset=ctx&&ctx.pts?new Set(ctx.pts):null;
 MD.pts.forEach(p=>{const k=MD.kinds[p[1]];if(ctx?!(kset.has(k.k)||(pset&&pset.has(p[0]))):!kindOn(k))return;const X=p[2]*s+MV.tx,Y=p[3]*s+MV.ty;if(X<-10||Y<-10||X>MV.w+10||Y>MV.h+10)return;
  const fd=!!S.found[p[0]],sel=MV.sel===p[0],pl=S.plan['pt:'+p[0]],r=sel?9:s>3?6:4.5;
  g.beginPath();g.arc(X,Y,r+1.6,0,7);g.fillStyle='#fffdf8';g.fill();g.beginPath();g.arc(X,Y,r,0,7);g.fillStyle=fd?'#c9c0b0':k.c;g.fill();
  if(pl){g.beginPath();g.arc(X,Y,r+4.5,0,7);g.lineWidth=2;g.strokeStyle='#e2627f';g.stroke()}
  MV.hits.push([X,Y,{pt:p}])});
 // segnaposto del contesto
 if(ctx&&ctx.items){const order={lost:0,done:1,locked:2,open:3,risk:4};const pins=ctx.items.flatMap(it=>pinsFor(it)).filter(p=>!p.pending).sort((a,b)=>order[state(a.item)]-order[state(b.item)]);
  pins.forEach(p=>{const X=p.x*s+MV.tx,Y=p.y*s+MV.ty;if(X<-60||Y<-60||X>MV.w+60||Y>MV.h+60)return;const st=state(p.item),col=STC[st],foc=ctx.focus===p.item.id,pl=S.plan[p.item.id]&&st!=='done';
   if(p.r){g.beginPath();g.arc(X,Y,p.r*s,0,7);g.fillStyle=col+'1f';g.fill();g.setLineDash([6,5]);g.lineWidth=1.6;g.strokeStyle=col;g.stroke();g.setLineDash([])}
   const R=foc?15:st==='done'||st==='lost'?9:12;g.beginPath();g.arc(X,Y+1.5,R+2.5,0,7);g.fillStyle='rgba(27,34,51,.18)';g.fill();g.beginPath();g.arc(X,Y,R+2.5,0,7);g.fillStyle='#fffdf8';g.fill();g.beginPath();g.arc(X,Y,R,0,7);g.fillStyle=col;g.fill();
   if(pl){g.beginPath();g.arc(X,Y,R+6,0,7);g.lineWidth=2.5;g.strokeStyle='#e2627f';g.stroke()}
   g.fillStyle='#fff';g.font=`700 ${R>11?13:11}px "Instrument Sans",sans-serif`;g.fillText(st==='done'?'✓':p.stop?p.stop.n:st==='risk'?'!':'',X,Y+.5);
   if(foc||s>1.7||st==='risk'||pins.length<=6){const lab=veiled(p.item)?'Missione futura':p.item.n;g.font='600 12.5px "Instrument Sans",sans-serif';const w=g.measureText(lab).width+16,ly=Y-R-17;g.fillStyle='rgba(255,253,249,.95)';g.beginPath();if(g.roundRect)g.roundRect(X-w/2,ly-11,w,22,11);else g.rect(X-w/2,ly-11,w,22);g.fill();g.fillStyle='#1b2233';g.fillText(lab,X,ly+.5)}
   MV.hits.push([X,Y,{pin:p},R+6])})}
 g.textBaseline='alphabetic'}

/* vista e gesti */
function sizeCv(){const c=$('mapCv');MV.dpr=Math.min(2,devicePixelRatio||1);MV.w=c.clientWidth;MV.h=c.clientHeight;c.width=MV.w*MV.dpr;c.height=MV.h*MV.dpr}
const clampS=s=>Math.max(.45,Math.min(60,s));
function clampView(){const pad=MV.w*.5;MV.tx=Math.min(pad-BOUNDS.x0*MV.s,Math.max(MV.w-pad-BOUNDS.x1*MV.s,MV.tx));MV.ty=Math.min(MV.h*.5-BOUNDS.y0*MV.s,Math.max(MV.h*.5-BOUNDS.y1*MV.s,MV.ty))}
function topPad(){const b=$('mapBar');return b?b.offsetTop+b.offsetHeight+14:20}
function viewFor(x0,y0,x1,y1){const top=topPad()+20,bot=110,sd=34,W=MV.w-2*sd,H=Math.max(140,MV.h-top-bot);const s=clampS(Math.min(14,W/Math.max(1,x1-x0),H/Math.max(1,y1-y0)));return{s,cx:(x0+x1)/2,cy:(y0+y1)/2,oy:top+H/2-MV.h/2}}
let flyA=null;
function flyTo(t,D=700){cancelAnimationFrame(flyA);const o={s:MV.s,cx:(MV.w/2-MV.tx)/MV.s,cy:(MV.h/2-MV.ty)/MV.s},oy=t.oy||0,t0=performance.now();
 const step=now=>{let k=Math.min(1,(now-t0)/D);k=1-Math.pow(1-k,3);const sc=Math.exp(Math.log(o.s)+(Math.log(t.s)-Math.log(o.s))*k),cx=o.cx+(t.cx-o.cx)*k,cy=o.cy+(t.cy-o.cy)*k;
  MV.s=sc;MV.tx=MV.w/2-cx*sc;MV.ty=MV.h/2+oy*k-cy*sc;paint();if(k<1)flyA=requestAnimationFrame(step)};flyA=requestAnimationFrame(step)}
function zoomBy(f,x=MV.w/2,y=MV.h/2,D=380){const ns=clampS(MV.s*f);const ux=(x-MV.tx)/MV.s,uy=(y-MV.ty)/MV.s;const tx=x-ux*ns,ty=y-uy*ns;flyTo({s:ns,cx:(MV.w/2-tx)/ns,cy:(MV.h/2-ty)/ns},D)}
let mapInit=false;
function mapEnter(ctx){loadMap().then(()=>{sizeCv();if(!mapInit){mapInit=true;const v=viewFor(BOUNDS.x0+30,BOUNDS.y0+20,BOUNDS.x1-40,BOUNDS.y1-20);MV.s=v.s;MV.tx=MV.w/2-v.cx*v.s;MV.ty=MV.h/2-v.cy*v.s;bindGestures()}
 MV.ctx=ctx||null;MV.sel=null;renderBar();
 if(ctx){let pts=[];(ctx.items||[]).forEach(it=>pinsFor(it).forEach(p=>{if(!p.pending)pts.push([p.x,p.y])}));if(ctx.pts)ctx.pts.forEach(id=>{const p=MD.byId[id];if(p)pts.push([p[2],p[3]])});
  if(ctx.focusPt){const p=MD.byId[ctx.focusPt];if(p){flyTo({s:clampS(Math.max(MV.s,6)),cx:p[2],cy:p[3],oy:-(MV.h*.2)},850);setTimeout(()=>openVehicle(p),520);return}}
  if(ctx.kinds&&!(ctx.items&&ctx.items.length))MD.pts.forEach(p=>{if(ctx.kinds.includes(MD.kinds[p[1]].k))pts.push([p[2],p[3]])});
  if(ctx.focus){const it=IT[ctx.focus],p=pinsFor(it)[0];if(p&&!p.pending){const s=clampS(Math.max(MV.s,p.r?3.2:5));flyTo({s,cx:p.x,cy:p.y,oy:-(MV.h*.2)},850);setTimeout(()=>openItem(it.id,p.stop),520);return}}
  if(pts.length){const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);flyTo(viewFor(Math.min(...xs)-6,Math.min(...ys)-6,Math.max(...xs)+6,Math.max(...ys)+6),800);return}}
 drawMap()})}
function bindGestures(){const c=$('mapCv'),P=new Map();let last=null,vel=[0,0],tStart=0,moved=0,pinch=null,lastTap=0,inert=null;
 const now=()=>performance.now();
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);cancelAnimationFrame(flyA);cancelAnimationFrame(inert);P.set(e.pointerId,{x:e.offsetX,y:e.offsetY});if(P.size===1){last={x:e.offsetX,y:e.offsetY,t:now()};vel=[0,0];tStart=now();moved=0}else if(P.size===2){const [a,b]=[...P.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:MV.s,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};moved=99}});
 c.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
  if(P.size===2&&pinch){const [a,b]=[...P.values()],d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2,ns=clampS(pinch.s*d/pinch.d),ux=(pinch.mx-MV.tx)/MV.s,uy=(pinch.my-MV.ty)/MV.s;MV.s=ns;MV.tx=mx-ux*ns;MV.ty=my-uy*ns;pinch.mx=mx;pinch.my=my;clampView();drawMap();return}
  if(P.size===1&&last){const dx=e.offsetX-last.x,dy=e.offsetY-last.y,t=now(),dt=Math.max(1,t-last.t);moved+=Math.abs(dx)+Math.abs(dy);MV.tx+=dx;MV.ty+=dy;vel=[dx/dt,dy/dt];last={x:e.offsetX,y:e.offsetY,t};clampView();drawMap()}});
 const end=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size===1){const v=[...P.values()][0];last={x:v.x,y:v.y,t:now()};pinch=null;return}if(P.size)return;pinch=null;
  if(moved<8&&now()-tStart<350){const t=now();if(t-lastTap<300){zoomBy(2.2,e.offsetX,e.offsetY);lastTap=0}else{lastTap=t;tap(e.offsetX,e.offsetY)}return}
  let [vx,vy]=vel;if(Math.hypot(vx,vy)>.15&&now()-last.t<80){let lt=now();const run=t=>{const dt=t-lt;lt=t;vx*=Math.pow(.94,dt/16);vy*=Math.pow(.94,dt/16);MV.tx+=vx*dt;MV.ty+=vy*dt;clampView();paint();if(Math.hypot(vx,vy)>.02)inert=requestAnimationFrame(run)};inert=requestAnimationFrame(run)}};
 c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
 c.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.pow(1.0018,-e.deltaY*(e.deltaMode?40:1)),e.offsetX,e.offsetY,180)},{passive:false});
 addEventListener('resize',()=>{if(cur==='mappa'){sizeCv();drawMap()}});
 $('zIn').onclick=()=>zoomBy(2);$('zOut').onclick=()=>zoomBy(.5);
 $('zFit').onclick=()=>flyTo(viewFor(BOUNDS.x0+30,BOUNDS.y0+20,BOUNDS.x1-40,BOUNDS.y1-20),800);
 $('mapLayers').onclick=openLayers}
function tap(x,y){let best=null,bd=1e9;MV.hits.forEach(([X,Y,o,r])=>{const d=Math.hypot(X-x,Y-y);if(d<(r||18)&&d<=bd){bd=d;best=o}});
 if(!best){closeSheet();return}
 if(best.pin){const p=best.pin;MV.ctx.focus=p.item.id;drawMap();openItem(p.item.id,p.stop)}else if(MD.kinds[best.pt[1]].k==='vehicle')openVehicle(best.pt);else openPoint(best.pt)}
function openPoint(p){if(!p)return;if(MD.kinds[p[1]].k==='vehicle'){openVehicle(p);drawMap();return}MV.sel=p[0];drawMap();const k=MD.kinds[p[1]],d=MD.districts[p[7]],safe=SAFES.find(x=>(x[4]||[]).includes(p[0])),fd=!!S.found[p[0]],pl=!!S.plan['pt:'+p[0]];
 sheet(`<div class="k"><i class="dot" style="background:${k.c}"></i>${esc(p[5]||k.n)}${d?' · '+esc(d.n):''}</div><h3>${esc(p[4])}</h3>${safe&&safe[3]?`<div class="box"><b>Codice</b><span class="code num">${esc(safe[1])}</span></div>`:''}${p[6]?`<p>${esc(p[6])}</p>`:''}
 <div class="btns"><button class="btn ${pl?'':'soft'}" data-a="ptplan" data-id="${esc(p[0])}">${pl?'In lista da fare':'Da fare'}</button><button class="btn ${fd?'ok':'soft'}" data-a="ptfound" data-id="${esc(p[0])}">${fd?'Trovato':'Segna trovato'}</button></div>`)}
function openLayers(){sheet(`<div class="k">Cosa mostrare</div><h3>Livelli della mappa</h3><p class="small">Valgono quando apri la mappa dalla scheda Mappa o tocchi “Tutta la mappa”. Dalle altre sezioni la mappa mostra solo quello che le riguarda.</p><div class="kinds">${MD.kinds.map(k=>{const n=MD.pts.filter(p=>p[1]===MD.kinds.indexOf(k)).length;return`<button class="${kindOn(k)?'on':''}" data-a="kind" data-k="${k.k}"><i style="background:${k.c}"></i>${esc(k.n)}<span class="num">${n}</span></button>`}).join('')}</div>`)}

/* barra in alto: ricerca e contesto */
function renderBar(){const c=MV.ctx;let h=`<form class="search" id="srch"><input id="q" type="search" placeholder="Cerca: Zorrusso, resistenza, casseforti…" autocomplete="off" enterkeyhint="search" value="${esc(MV.q||'')}"><button class="btn small" type="submit">Cerca</button></form>`;
 if(c){let lg='';if(c.items&&c.items.length){const n={risk:0,open:0,locked:0,done:0};c.items.forEach(s=>{const st=state(s);if(n[st]!=null)n[st]++});lg=`<div class="legend">${[['risk','Da non perdere'],['open','Disponibili'],['locked','Più avanti'],['done','Fatte']].filter(([k])=>n[k]).map(([k,t])=>`<span><i style="background:${STC[k]}"></i>${t} <span class="num">${n[k]}</span></span>`).join('')}</div>`}
  h+=`<div class="ctx"><div><div class="from">Da ${esc(c.from)}</div><b>${esc(c.t)}</b></div><button class="btn small soft" data-a="ctxall">Tutta la mappa</button></div>${lg}`}
 else if(MV.note)h+=`<div class="ctx"><span class="small">${esc(MV.note)}</span></div>`;
 $('mapBar').innerHTML=h;$('srch').onsubmit=e=>{e.preventDefault();$('q').blur();search($('q').value)}}
const SYN=[[/resistenz|stamina|fiato/,'Resistenza'],[/salute|vita\b|cuore/,'Salute'],[/focus|mira/,'Focus'],[/forza|muscol/,'Forza']];
function norm(t){return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function search(q){MV.q=q;MV.note='';q=norm(q).trim();if(!q){MV.ctx=null;renderBar();drawMap();return}
 const missing=/manca|mancan|ancora|non ho|da fare/.test(q);let items=[],kinds=[],title='Risultati';
 SYN.forEach(([re,stat])=>{if(re.test(q)){items.push(...ITEMS.filter(s=>s.boost!=null&&BOOSTS[s.boost].stat.includes(stat)));title='Potenziamenti: '+stat.toLowerCase()}});
 if(!items.length&&/potenziament|upgrade|boost/.test(q)){items=ITEMS.filter(s=>s.boost!=null);title='Tutti i potenziamenti'}
 if(/perd|rischio|non ritorno|scaden|tempo/.test(q)){items.push(...ITEMS.filter(s=>['risk','open'].includes(state(s))&&(fields(s).until||fields(s).timed)));title='Da non perdere'}
 if(/lista|segnat/.test(q)){items.push(...ITEMS.filter(s=>S.plan[s.id]));title='La tua lista'}
 CATS.forEach(c=>{if(c.k!=='attivita'&&q.includes(norm(c.n).slice(0,-1))){items.push(...ITEMS.filter(s=>s.c===c.k));title=c.n}});
 if(/cassaf/.test(q))kinds.push('safe');if(/blindat|antiproiettile/.test(q)){Sound.play('comment');closeSheet(true);mapEnter({t:'Auto blindate',from:'Ricerca',pts:ARMOR.map(c=>c.pt)});return}if(/orolog/.test(q))kinds.push('watch');
 MD.kinds.forEach(k=>{const n=norm(k.n);if(n.length>3&&(q.includes(n)||n.split(' ').some(w=>w.length>5&&q.includes(w.slice(0,-1)))))kinds.push(k.k)});
 const words=q.split(/\s+/).filter(w=>w.length>2&&!/^(dov|dove|fammi|vedere|mostra|missioni|missione|che|mi|per|del|della|dei|delle|le|il|la|gli|cosa)$/.test(w));
 if(!items.length&&!kinds.length&&words.length){items=ITEMS.filter(s=>{const t=norm(s.n+' '+s.g+' '+(s.pl||''));return words.every(w=>t.includes(w))});if(items.length)title=items.length===1?items[0].n:'Risultati'}
 if(missing)items=items.filter(s=>!['done','lost'].includes(state(s)));
 items=[...new Set(items)].filter(s=>pinsFor(s).length);kinds=[...new Set(kinds)];
 if(items.length||kinds.length){Sound.play('comment');closeSheet(true);mapEnter({t:title,from:'Ricerca',items,kinds,focus:items.length===1&&!kinds.length?items[0].id:null});return}
 // luoghi e punti per nome
 const pl=[...MD.places.map(p=>({n:p[0],x:p[1],y:p[2],z:9})),...MD.hoods.map(h=>({n:h.n,x:h.x,y:h.y,z:3.5})),...MD.districts.map(d=>({n:d.n,x:d.x,y:d.y,z:1.8}))].find(p=>words.length&&words.every(w=>norm(p.n).includes(w)));
 if(pl){Sound.play('comment');MV.ctx=null;renderBar();flyTo({s:pl.z,cx:pl.x,cy:pl.y},850);return}
 const pt=MD.pts.find(p=>words.length&&words.every(w=>norm(p[4]).includes(w)));
 if(pt){Sound.play('comment');MV.ctx=null;renderBar();flyTo({s:6,cx:pt[2],cy:pt[3],oy:-(MV.h*.2)},850);setTimeout(()=>openPoint(pt),520);return}
 MV.note='Non ho trovato niente con queste parole. Prova con un nome, un quartiere o “resistenza”, “casseforti”, “da non perdere”.';Sound.play('todo');renderBar()}

/* ---------- avvio ---------- */
document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-oggi'));
document.querySelector('#tabs [data-t="oggi"]').classList.add('on');
renderOggi();
