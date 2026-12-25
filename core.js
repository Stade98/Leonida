/* Leonida · diario di gioco per GTA VI. Un solo modello: storia, missioni extra, bottino e mappa sono collegati. */
'use strict';
const {CH,DESC,REQ,CHEATS,CMDS,SAFES,LOOT,BOOSTS,QP,PNR,MS,XCAT,SIDE,XACT,XB}=window.LD;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const key=t=>S.plat==='xb'?String(t).replace(/✕|○|□|△|L1|R1|L2|R2|L3|R3|Touchpad|Options/g,m=>XB[m]||m):String(t);
const ARW={U:0,R:90,D:180,L:270};
const arrows=c=>c.split('').map(x=>`<svg viewBox="0 0 24 24" style="transform:rotate(${ARW[x]}deg)"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`).join('');

/* ---------- stato ---------- */
const DEF={v:3,theme:'auto',foto:{},intro:true,misTab:'storia',misCat:'tutte',autoTab:'prendere',autoSet:'',done:{},side:{},plan:{},rev:{},found:{},req:{},cheat:{},chOpen:{},mapKinds:{},resume:'',plat:'ps',xcat:'storie',more:'trucchi',snd:true,hap:true,t:0};
let S=JSON.parse(JSON.stringify(DEF));
function load(d){const b=JSON.parse(JSON.stringify(DEF));if(d&&typeof d==='object')for(const k in b){if(d[k]!==undefined&&typeof d[k]===typeof b[k])b[k]=JSON.parse(JSON.stringify(d[k]))}S=b}
try{load(JSON.parse(localStorage.getItem('leonida_state')||'null'))}catch(e){}
window.LEO_SEED={"done":{"0.0":1,"0.1":1,"0.10":1,"0.11":1,"0.12":1,"0.13":1,"0.14":1,"0.15":1,"0.16":1,"0.17":1,"0.18":1,"0.19":1,"0.2":1,"0.20":1,"0.21":1,"0.3":1,"0.4":1,"0.5":1,"0.6":1,"0.7":1,"0.8":1,"0.9":1,"1.0":1,"1.1":1,"1.10":1,"1.2":1,"1.3":1,"1.4":1,"1.5":1,"1.6":1,"1.7":1,"1.8":1,"1.9":1,"2.0":1,"2.1":1,"2.2":1},"side":{"bret":true,"kenton":true,"kirk":true,"missing":true,"papa":true,"bayside":true,"kyle":true},"plat":"ps"};
/* progressi portati dal vecchio diario (una volta sola, solo se qui non c'è ancora niente) */
try{if(!Object.keys(S.done).length&&!localStorage.getItem('leonida_seeded')){const o={"done":{"0.0":1,"0.1":1,"0.10":1,"0.11":1,"0.12":1,"0.13":1,"0.14":1,"0.15":1,"0.16":1,"0.17":1,"0.18":1,"0.19":1,"0.2":1,"0.20":1,"0.21":1,"0.3":1,"0.4":1,"0.5":1,"0.6":1,"0.7":1,"0.8":1,"0.9":1,"1.0":1,"1.1":1,"1.10":1,"1.2":1,"1.3":1,"1.4":1,"1.5":1,"1.6":1,"1.7":1,"1.8":1,"1.9":1,"2.0":1,"2.1":1,"2.2":1},"side":{"bret":true,"kenton":true,"kirk":true,"missing":true,"papa":true,"bayside":true,"kyle":true},"plat":"ps"};Object.assign(S.done,o.done);Object.assign(S.side,o.side);S.plat=o.plat;S.t=Date.now();localStorage.setItem('leonida_seeded','1');localStorage.setItem('leonida_state',JSON.stringify(S))}}catch(e){}
let saveT=null;
function save(){S.t=Date.now();try{localStorage.setItem('leonida_state',JSON.stringify(S))}catch(e){}clearTimeout(saveT);saveT=setTimeout(()=>{if(window.LeoSync)LeoSync.push(S)},700)}
window.LeoApp={get state(){return S},apply(d){if(!d||!d.t||d.t<=S.t)return;load(d);try{localStorage.setItem('leonida_state',JSON.stringify(S))}catch(e){}applyTheme();renderAll()},renderAccount(){if(cur==='altro')renderAltro()}};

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
function toggleDone(id){lastT=id;S.side[id]=!S.side[id];if(!S.side[id])delete S.side[id];else delete S.plan[id];Sound.play(S.side[id]?'done':'todo');save();flow(renderAll,S.side[id]?{}:{done:false,hold:0})}
function togglePlan(id){S.plan[id]=!S.plan[id];if(!S.plan[id])delete S.plan[id];Sound.play(S.plan[id]?'add':'todo');save();flow(renderAll,{hot:id,done:false,hold:0})}
/* quante missioni restano prima di un punto di non ritorno */
function leftBefore(k){const [c,i]=k.split('.').map(Number);let n=0;for(let a=0;a<=c;a++)CH[a].m.forEach((_,j)=>{if((a<c||j<i)&&!S.done[a+'.'+j])n++});return n}
