/* Leonida · diario di gioco per GTA VI. Un solo modello: storia, missioni extra, bottino e mappa sono collegati. */
'use strict';
const {CH,DESC,REQ,CHEATS,CMDS,SAFES,LOOT,BOOSTS,QP,PNR,MS,XCAT,SIDE,XACT,XB}=window.LD;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const key=t=>S.plat==='xb'?String(t).replace(/✕|○|□|△|L1|R1|L2|R2|L3|R3|Touchpad|Options/g,m=>XB[m]||m):String(t);
const ARW={U:0,R:90,D:180,L:270};
const arrows=c=>c.split('').map(x=>`<svg viewBox="0 0 24 24" style="transform:rotate(${ARW[x]}deg)"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`).join('');

/* ---------- stato ---------- */
const DEF={v:3,theme:'auto',foto:{},misTab:'storia',misCat:'tutte',autoTab:'prendere',autoSet:'',done:{},side:{},plan:{},rev:{},found:{},req:{},cheat:{},chOpen:{},mapKinds:{},resume:'',plat:'ps',xcat:'storie',more:'trucchi',snd:true,hap:true,t:0};
let S=JSON.parse(JSON.stringify(DEF));
function load(d){const b=JSON.parse(JSON.stringify(DEF));if(d&&typeof d==='object')for(const k in b){if(d[k]!==undefined&&typeof d[k]===typeof b[k])b[k]=JSON.parse(JSON.stringify(d[k]))}S=b}
try{load(JSON.parse(localStorage.getItem('leonida_state')||'null'))}catch(e){}
window.LEO_SEED={"done":{"0.0":1,"0.1":1,"0.10":1,"0.11":1,"0.12":1,"0.13":1,"0.14":1,"0.15":1,"0.16":1,"0.17":1,"0.18":1,"0.19":1,"0.2":1,"0.20":1,"0.21":1,"0.3":1,"0.4":1,"0.5":1,"0.6":1,"0.7":1,"0.8":1,"0.9":1,"1.0":1,"1.1":1,"1.10":1,"1.2":1,"1.3":1,"1.4":1,"1.5":1,"1.6":1,"1.7":1,"1.8":1,"1.9":1,"2.0":1,"2.1":1,"2.2":1},"side":{"bret":true,"kenton":true,"kirk":true,"missing":true,"papa":true,"bayside":true,"kyle":true},"plat":"ps"};
/* progressi portati dal vecchio diario (una volta sola, solo se qui non c'è ancora niente) */
try{if(!Object.keys(S.done).length&&!localStorage.getItem('leonida_seeded')){const o={"done":{"0.0":1,"0.1":1,"0.10":1,"0.11":1,"0.12":1,"0.13":1,"0.14":1,"0.15":1,"0.16":1,"0.17":1,"0.18":1,"0.19":1,"0.2":1,"0.20":1,"0.21":1,"0.3":1,"0.4":1,"0.5":1,"0.6":1,"0.7":1,"0.8":1,"0.9":1,"1.0":1,"1.1":1,"1.10":1,"1.2":1,"1.3":1,"1.4":1,"1.5":1,"1.6":1,"1.7":1,"1.8":1,"1.9":1,"2.0":1,"2.1":1,"2.2":1},"side":{"bret":true,"kenton":true,"kirk":true,"missing":true,"papa":true,"bayside":true,"kyle":true},"plat":"ps"};Object.assign(S.done,o.done);Object.assign(S.side,o.side);S.plat=o.plat;S.t=Date.now();localStorage.setItem('leonida_seeded','1');localStorage.setItem('leonida_state',JSON.stringify(S))}}catch(e){}
let saveT=null;
function save(){S.t=Date.now();try{localStorage.setItem('leonida_state',JSON.stringify(S))}catch(e){}clearTimeout(saveT);saveT=setTimeout(()=>{if(window.LeoSync)LeoSync.push(S)},700)}
window.LeoApp={get state(){return S},apply(d){if(!d||!d.t||d.t<=S.t)return;load(d);try{localStorage.setItem('leonida_state',JSON.stringify(S))}catch(e){}applyTheme();renderAll()},renderAccount(){if(cur==='altro')renderAltro()}};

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
const ITEMS=SIDE.map(s=>Object.assign({},s));
BOOSTS.forEach((b,i)=>{if(ITEMS.some(s=>s.boost===i))return;const q=QP.find(z=>z.b===i);ITEMS.push({id:'boost'+i,c:'segreti',g:'Potenziamento · '+b.stat,ch:i===8?3:0,boost:i,n:b.t,at:b.where,pl:q?q.t.split(':')[0]:''})});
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
const solo=w=>w==='J'?'Solo Jason':'Solo Lucia';
function tags(s,st){const f=fields(s),h=[];
 if(st==='lost')h.push(['','Persa']);
 if(st==='locked')h.push(['',`Dal capitolo ${s.ch+1}`]);
 if(f.until&&st!=='done'&&st!=='lost')h.push(['risk',`Si perde dopo ${PNRT[f.until]?PNRT[f.until].replace(/^del /,'il ').replace(/^della /,'la '):mName(f.until)}`]);
 if(f.timed&&st!=='done')h.push(['risk','A tempo']);
 if(f.who)h.push(['',solo(f.who)]);
 return h.length?`<div class="tags">${h.map(([c,t])=>`<span class="tag ${c}">${esc(t)}</span>`).join('')}</div>`:''}
function sub(s,st){const f=fields(s);
 if(st==='locked')return`Dal capitolo ${s.ch+1}`;
 const w=[];if(f.who)w.push(solo(f.who));if(f.timed&&st!=='done')w.push('a tempo');
 const pl=s.pl?s.pl.replace(/ \(zona indicativa\)/,''):'';
 if(pl||!w.length)w.push(pl||s.g.replace(/ · /g,', '));
 const t=w.join(', ');return t.charAt(0).toUpperCase()+t.slice(1)}
const veiled=s=>state(s)==='locked'&&!S.rev[s.id];
let lastT='';
function toggleDone(id){lastT=id;S.side[id]=!S.side[id];if(!S.side[id])delete S.side[id];else delete S.plan[id];Sound.play(S.side[id]?'done':'todo');save();renderAll()}
function togglePlan(id){S.plan[id]=!S.plan[id];if(!S.plan[id])delete S.plan[id];Sound.play(S.plan[id]?'add':'todo');save();renderAll()}
/* quante missioni restano prima di un punto di non ritorno */
function leftBefore(k){const [c,i]=k.split('.').map(Number);let n=0;for(let a=0;a<=c;a++)CH[a].m.forEach((_,j)=>{if((a<c||j<i)&&!S.done[a+'.'+j])n++});return n}
