/* Schermate. Quattro schede: Oggi, Missioni, Mappa, Raccolta. Il resto sta nel menu. */
const ICO={
 oggi:'<path d="M12 21s7-6.1 7-11.4A7 7 0 0 0 5 9.6C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.7" r="2.5"/>',
 missioni:'<path d="M9.5 6H20M9.5 12H20M9.5 18H20"/><path d="m3.5 6 1.3 1.3L7 4.9M3.5 12l1.3 1.3L7 10.9M3.5 18l1.3 1.3L7 16.9"/>',
 mappa:'<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>',
 raccolta:'<path d="M4 4.5h16V9H4zM5.5 9v10.5h13V9M10 13h4"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
 menu:'<path d="M4 7.5h16M4 12h16M4 16.5h16"/>',
 back:'<path d="M14.5 5 8 12l6.5 7"/>',
 next:'<path d="M9.5 5 16 12l-6.5 7"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 auto:'<path d="M3.5 16.5v-4l2-5.5h13l2 5.5v4zM3.5 12.5h17M6 16.5V19M18 16.5V19M7 14.5h1.5M15.5 14.5H17"/>',
 poten:'<path d="M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15 12 20 12 20z"/>',
 segreti:'<circle cx="8" cy="12" r="4"/><path d="M12 12h8.5M17 12v3.5"/>',
 bottino:'<rect x="4" y="4.5" width="16" height="14" rx="2"/><circle cx="12" cy="11.5" r="3"/><path d="M12 8.5v1M7 18.5V21M17 18.5V21"/>',
 attivita:'<path d="M6 21V4h11.5L15 8.5 17.5 13H6"/>',
 comandi:'<path d="M7.5 7h9a5 5 0 0 1 4.9 6l-.6 3a2.3 2.3 0 0 1-4.1 1L15 15H9l-1.7 2a2.3 2.3 0 0 1-4.1-1l-.6-3a5 5 0 0 1 4.9-6zM8 9.5v3M6.5 11h3M15.5 11h1.5"/>',
 trucchi:'<path d="M12 3.5 14 10l6.5 2-6.5 2-2 6.5L10 14l-6.5-2L10 10z"/>',
 cento:'<path d="M4 20V10M10 20V4M16 20v-7M20.5 20h-18"/>',
 account:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>',
 list:'<path d="M7 3.5h10V21l-5-4-5 4z"/>'};
const ic=(k,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const TOOLS=()=>`<div class="tools"><button class="ib" data-a="find" aria-label="Cerca">${ic('search')}</button><button class="ib" data-a="menu" aria-label="Comandi, trucchi e impostazioni">${ic('menu')}</button></div>`;
const head=(t,o={})=>`<header class="head">${o.back?`<button class="back" data-a="${o.back[0]}">${ic('back')}${esc(o.back[1])}</button>`:''}<div class="hr"><h1>${esc(t)}</h1>${o.back?'':TOOLS()}</div>${o.p?`<p>${o.p}</p>`:''}</header>`;
const seg=(a,on,act)=>`<div class="seg">${a.map(([k,n])=>`<button class="${k===on?'on':''}" aria-pressed="${k===on}" data-a="${act}" data-k="${esc(k)}">${esc(n)}</button>`).join('')}</div>`;
const sec=(t,aside='',note='')=>`<div class="sechead"><h2>${esc(t)}</h2>${aside}</div>${note}`;
const codeBox=c=>`<div class="codebox"><span>Codice</span><b class="num">${esc(c)}</b></div>`;
const chk=(id,done,plan,a,lab,attr='id')=>`<button class="chk ${done?'on':''} ${plan&&!done?'plan':''} ${lastT===id?'pop':''}" aria-pressed="${!!done}" aria-label="${esc(lab)}" data-a="${a}" data-${attr}="${esc(id)}"><i></i></button>`;
const line=(o)=>`<div class="row ${o.done?'done':''} ${o.next?'next':''}">${chk(o.id,o.done,o.plan,o.check,(o.done?'Fatta: ':'Segna fatta: ')+o.t,o.attr)}<button class="main" data-a="${o.open}" data-${o.attr||'id'}="${esc(o.id)}"><span class="t ${o.veil?'veil':''}">${esc(o.t)}</span>${o.s?`<span class="s ${o.risk?'risk':''}">${esc(o.s)}</span>`:''}</button>${o.r?`<span class="r num">${esc(o.r)}</span>`:''}</div>`;
/* azioni in fondo a ogni scheda: stesso posto, stesso ordine */
const acts=o=>`<div class="btns"><button class="btn ${o.done?'ok':''}" data-a="${o.doneA}" data-id="${o.id}">${o.done?o.doneT||'Fatta':'Segna '+(o.doneT||'Fatta').toLowerCase()}</button><button class="btn soft" data-a="${o.planA}" data-id="${o.id}">${o.plan?'Togli dalla lista':'Metti in lista'}</button></div>${o.map&&cur!=='mappa'?`<div class="btns"><button class="btn soft" data-a="${o.map}" data-id="${o.id}">${ic('mappa')}Vedi sulla mappa</button></div>`:''}`;

function itemRow(s){const st=state(s),v=veiled(s);return line({id:s.id,done:st==='done',plan:S.plan[s.id],check:'idone',open:'iopen',t:v?'Missione futura':s.n,veil:v,s:sub(s,st)})}
function pointRow(id){const p=MD&&MD.byId[id];if(!p)return'';const k=MD.kinds[p[1]],d=MD.districts[p[7]];return line({id:p[0],done:S.found[p[0]],plan:1,check:'vfound',open:'popen',t:p[4],s:[k.n,d&&d.n].filter(Boolean).join(', ')})}

/* ---------- oggi ---------- */
const todayItems=()=>ITEMS.filter(s=>{const st=state(s);return st==='risk'||(S.plan[s.id]&&st!=='done'&&st!=='lost')});
const planPts=()=>Object.keys(S.plan).filter(k=>k.startsWith('pt:')).map(k=>k.slice(3)).filter(k=>!S.found[k]);
function renderOggi(){const c=curCh(),n=chDone(c),tot=CH[c].m.length,nk=nextKey(),pk=nextPNR();
 let h=`<div class="hero" id="hero"><button class="heromap" data-a="tomap" aria-label="Apri la mappa"><canvas id="heroCv"></canvas></button><div id="heroPins"></div><div class="herotop"><h1>Oggi</h1>${TOOLS()}</div></div>`;
 if(nk){const [cc,ii]=nk.split('.').map(Number),d=DESC[cc]&&DESC[cc][ii]||[];
  h+=`<section class="next"><h2>${esc(CH[cc].m[ii])}</h2><p class="meta">Prossima missione. Capitolo ${c+1}, <span class="num">${n}</span> fatte su <span class="num">${tot}</span>.</p>${d[0]?`<p>${esc(key(d[0]))}</p>`:''}${d[1]?`<details class="tip"><summary>Consiglio per questa missione</summary><p>${esc(key(d[1]))}</p></details>`:''}<div class="btns"><button class="btn" data-a="mdone" data-k="${nk}">Segna fatta</button></div></section>`}
 else h+=`<section class="next"><h2>Storia completata</h2><p>Restano le secondarie e la raccolta.</p></section>`;
 const risk=ITEMS.filter(s=>state(s)==='risk');
 if(pk||risk.length){const l=pk?leftBefore(pk):0;h+=sec(pk?'Prima di '+mName(pk):'Da non perdere','',pk?`<p class="warn">${risk.length?`${l===1?'Manca una missione':l?`Mancano ${l} missioni`:'È la prossima missione'}, poi queste si perdono.`:`${l?`Mancano ${l} missioni`:'È la prossima missione'} e non rischi di perdere niente.`}</p>`:'')+`<div class="list">${risk.map(itemRow).join('')}</div>`}
 const plan=ITEMS.filter(s=>S.plan[s.id]&&!['done','lost'].includes(state(s))),pts=planPts();
 h+=sec('La tua lista')+(plan.length||pts.length?`<div class="list">${plan.map(itemRow).join('')}${pts.map(pointRow).join('')}</div>`:`<p class="empty">Apri una missione, un segreto o un'auto e tocca “Metti in lista”: li ritrovi qui.</p>`);
 const fresh=sideList().filter(s=>state(s)==='open'&&!S.plan[s.id]).length;
 if(fresh)h+=`<button class="golink" data-a="toside"><span>${fresh===1?'Una secondaria disponibile':`${fresh} secondarie disponibili`}</span>${ic('next')}</button>`;
 h+=sec('Appunti')+`<textarea class="field" id="resume" aria-label="Appunti" placeholder="Dove eri rimasto, cosa fare la prossima volta">${esc(S.resume)}</textarea>`;
 $('v-oggi').innerHTML=h;$('resume').oninput=e=>{S.resume=e.target.value;save()};
 loadMap().then(()=>{if(cur!=='oggi')return;if(pts.length&&!$('v-oggi').dataset.md){$('v-oggi').dataset.md=1;renderOggi();return}drawHero()})}

/* ---------- missioni ---------- */
const sideList=()=>ITEMS.filter(s=>['storie','lavori','commissioni'].includes(s.c)&&s.boost==null);
let showDone={},showFut={};
function renderMissioni(){let h=head('Missioni')+seg([['storia','Storia'],['secondarie','Secondarie']],S.misTab,'mistab').replace('seg','seg two');
 h+=S.misTab==='storia'?storia():secondarie();$('v-missioni').innerHTML=h}
function storia(){const nk=nextKey(),cc=curCh();let h='';
 CH.forEach((ch,c)=>{const n=chDone(c),tot=ch.m.length,open=S.chOpen[c]!==undefined?S.chOpen[c]:c===cc;
  h+=`<section class="chap ${open?'open':''}"><button class="chaph" aria-expanded="${open}" data-a="chtog" data-c="${c}"><span><b>${c+1}. ${esc(chStarted(c)?ch.name:'Capitolo futuro')}</b><em class="num">${n===tot?'Completato':n?`${n} su ${tot}`:`${tot} missioni`}</em></span>${ic('next','turn')}</button>`;
  if(open){const row=(m,i)=>{const k=c+'.'+i,d=!!S.done[k],nx=k===nk,f=!d&&!nx&&!S.rev['m'+k],pnr=PNR[k]&&!d;return line({id:k,attr:'k',done:d,next:nx,check:'mdone',open:'mopen',t:f?'Missione futura':m,veil:f,s:pnr?'Punto di non ritorno':nx?'Prossima':'',risk:pnr})};
   const all=ch.m.map((m,i)=>[m,i]),D=all.filter(([,i])=>S.done[c+'.'+i]),F=all.filter(([,i])=>!S.done[c+'.'+i]);
   if(D.length&&F.length)h+=`<button class="more" data-a="showd" data-c="${c}">${showDone[c]?'Nascondi le missioni fatte':`Mostra le ${D.length} fatte`}</button>`;
   h+='<div class="list">';if(showDone[c]||!F.length)h+=D.map(([m,i])=>row(m,i)).join('');
   const first=F.slice(0,3),rest=F.slice(3);h+=first.map(([m,i])=>row(m,i)).join('');if(showFut[c])h+=rest.map(([m,i])=>row(m,i)).join('');h+='</div>';
   if(rest.length)h+=`<button class="more" data-a="showf" data-c="${c}">${showFut[c]?'Mostra meno':`Mostra le altre ${rest.length}`}</button>`}
  h+='</section>'});return h+`<p class="foot">I nomi delle missioni future restano coperti: tocca una riga per scoprirla.</p>`}
const GRP=()=>{const pk=nextPNR();return[['risk',pk?'Prima di '+mName(pk):'Da non perdere'],['open','Disponibili ora'],['locked','Più avanti'],['done','Fatte'],['lost','Perse']]};
function byState(list){const by={};list.forEach(s=>(by[state(s)]=by[state(s)]||[]).push(s));return GRP().filter(([k])=>by[k]).map(([k,t])=>sec(t,`<span class="cnt num">${by[k].length}</span>`)+`<div class="list">${by[k].map(itemRow).join('')}</div>`).join('')}
function secondarie(){const cats=[['tutte','Tutte'],['storie','Storie'],['lavori','Lavori'],['commissioni','Commissioni']];
 return seg(cats,S.misCat,'miscat').replace('seg','seg chips')+byState(sideList().filter(s=>S.misCat==='tutte'||s.c===S.misCat))}

/* ---------- raccolta ---------- */
let racc=null;
const RACC=[
 {k:'auto',n:'Auto',d:'Quelle che conviene tenere, le collezioni e le richieste'},
 {k:'poten',n:'Potenziamenti',d:'Salute, resistenza e focus aumentati per sempre',items:()=>ITEMS.filter(s=>s.boost!=null)},
 {k:'segreti',n:'Segreti',d:'Stanze chiuse, basi nascoste, misteri',items:()=>ITEMS.filter(s=>s.c==='segreti'&&s.boost==null)},
 {k:'bottino',n:'Casseforti e bottino',d:'Armi uniche, orologi e casseforti con il codice',items:()=>ITEMS.filter(s=>s.c==='bottino')},
 {k:'attivita',n:'Attività',d:'Gare, collezionabili e passatempi sulla mappa'}];
function renderRaccolta(){if((!racc||racc==='auto'||racc==='attivita')&&!MD){$('v-raccolta').innerHTML=head('Raccolta')+`<p class="empty">Carico i dati della mappa…</p>`;loadMap().then(()=>{if(cur==='raccolta')renderRaccolta()});return}
 if(!racc){$('v-raccolta').innerHTML=head('Raccolta')+`<div class="big">${RACC.map(r=>{let f,t;if(r.k==='auto'){const c=CARDS();f=c.filter(x=>S.found[x.pt]).length;t=c.length}else if(r.k==='attivita'){const ks=new Set(XACT.map(z=>MD.kinds.findIndex(k=>k.k===z[0]))),p=MD.pts.filter(p=>ks.has(p[1]));f=p.filter(p=>S.found[p[0]]).length;t=p.length}else{const i=r.items();f=i.filter(s=>S.side[s.id]).length;t=i.length}
  return`<button data-a="racc" data-k="${r.k}">${ic(r.k)}<span><b>${r.n}</b><em>${r.d}</em></span><i class="num">${f} su ${t}</i></button>`}).join('')}</div>`;return}
 const r=RACC.find(x=>x.k===racc),mapb=racc==='auto'||racc==='attivita'?'':`<button class="golink" data-a="tomap"><span>Vedi tutto sulla mappa</span>${ic('next')}</button>`;
 let h=head(r.n,{back:['raccback','Raccolta'],p:racc==='bottino'?'Gli orologi di lusso si indossano, non si vendono: né ricettatori né banchi dei pegni li comprano.':''});
 if(racc==='auto')h+=auto();else if(racc==='attivita')h+=`<div class="list">${XACT.map(([kk,n])=>{const ki=MD.kinds.findIndex(z=>z.k===kk);if(ki<0)return'';const p=MD.pts.filter(p=>p[1]===ki);return`<div class="row"><button class="main" data-a="kmap" data-k="${kk}"><span class="t">${esc(n)}</span></button><span class="r num">${p.filter(p=>S.found[p[0]]).length} su ${p.length}</span></div>`}).join('')}</div>`;
 else h+=mapb+byState(r.items());
 $('v-raccolta').innerHTML=h}
const vRow=p=>{const who=/\((\w+)'s request\)/.exec(p[4]);return line({id:p[0],done:S.found[p[0]],plan:S.plan['pt:'+p[0]],check:'vfound',open:'vopen',t:p[4].replace(/ \((\w+)'s request\)/,''),s:[who?'Per '+who[1]:'',vArea(p)].filter(Boolean).join(', ')})};
const cRow=c=>line({id:c.pt,done:S.found[c.pt],plan:S.plan['pt:'+c.pt],check:'vfound',open:'vopen',t:c.n,s:(c.prot?'Blindata. ':'')+c.w,r:c.reg.replace(/ \(.*/,'')});
function auto(){const k=['prendere','collezioni','richieste'].includes(S.autoTab)?S.autoTab:'prendere',all=vPts();let h=seg([['prendere','Da prendere'],['collezioni','Collezioni'],['richieste','Richieste']],k,'atab').replace('seg','seg two');
 if(k==='prendere'){const C=CARDS(),late=c=>c.from||c.trk==='Avanzato',late4=curCh()<3;
  [['Puoi tenerle subito',C.filter(c=>!late(c)&&c.trk)],['Localizzatore da verificare',C.filter(c=>!late(c)&&!c.trk)],[late4?'Meglio dal capitolo 4':'Con localizzatore avanzato',C.filter(late)]].forEach(([t,l])=>{if(l.length)h+=sec(t)+`<div class="list">${l.map(cRow).join('')}</div>`});
  const r=all.filter(p=>/no tracker|without a tracker|tracker: none/i.test(p[6]||''));if(r.length)h+=sec('Altre senza localizzatore')+`<div class="list">${r.map(vRow).join('')}</div>`;
  h+=`<p class="foot">A destra il costo per registrarla. Se è blindata, non cambiare vetri e gomme finché non sai che la protezione resta.</p>`}
 else if(k==='collezioni'){const sets={};all.forEach(p=>{const s=vSet(p);if(s)(sets[s]=sets[s]||[]).push(p)});const rest=all.filter(p=>p[0].startsWith('standout-vehicle')&&!vSet(p));if(rest.length)sets['Altri veicoli particolari']=rest;
  Object.keys(sets).forEach(n=>{const l=sets[n],o=S.autoSet===n;h+=`<section class="chap ${o?'open':''}"><button class="chaph" aria-expanded="${o}" data-a="aset" data-k="${esc(n)}"><span><b>${esc(n)}</b><em class="num">${l.filter(p=>S.found[p[0]]).length} su ${l.length}</em></span>${ic('next','turn')}</button>${o?`<div class="list">${l.map(vRow).join('')}</div>`:''}</section>`})}
 else h+=`<div class="list">${all.filter(p=>p[0].startsWith('vehicle-request')).map(vRow).join('')}</div>`;
 return h}

/* ---------- schede dal basso ---------- */
function openMission(k){const [c,i]=k.split('.').map(Number),d=DESC[c]&&DESC[c][i]||[],done=!!S.done[k];
 if(!done&&k!==nextKey()&&!S.rev['m'+k]){S.rev['m'+k]=1;save();render(cur)}
 sheet(`<h3>${esc(CH[c].m[i])}</h3><p class="where">Capitolo ${c+1}, missione ${i+1}</p>${PNR[k]&&!done?`<div class="tags"><span class="tag risk">Punto di non ritorno</span></div>`:''}${d[0]?`<p>${esc(key(d[0]))}</p>`:''}${d[1]?`<h4>Consiglio</h4><p>${esc(key(d[1]))}</p>`:''}<div class="btns"><button class="btn ${done?'soft':''}" data-a="mdone" data-k="${k}">${done?'Non è ancora fatta':'Segna fatta'}</button></div>`)}
function toggleMission(k){lastT=k;
 if(S.done[k]){delete S.done[k];Sound.play('todo');save();closeSheet();renderAll();return}
 const doit=()=>{S.done[k]=Date.now();const c=+k.split('.')[0];Sound.play(chDone(c)===CH[c].m.length?'goal':'done');save();closeSheet(true);renderAll();doneCard(mName(k));toast('Fatta: '+mName(k),()=>{delete S.done[k];save();renderAll()})};
 if(PNR[k]){const lose=ITEMS.filter(s=>fields(s).until===k&&state(s)!=='done');
  if(lose.length){sheet(`<h3>Prima di andare avanti</h3><p>Completando ${esc(mName(k))} queste si perdono per sempre:</p><ul class="lose">${lose.map(s=>`<li>${esc(s.n)}</li>`).join('')}</ul><div class="btns"><button class="btn" data-a="sheetx">Torno a farle</button><button class="btn soft" id="pnrGo">Vado avanti</button></div>`);$('pnrGo').onclick=doit;Sound.play('glass');return}}
 doit()}
function openItem(id,stop){const s=IT[id],st=state(s),f=fields(s);
 if(veiled(s)){sheet(`<h3>Missione futura</h3><p class="where">Si sblocca nel capitolo ${s.ch+1}</p><p>Il nome resta coperto per non rovinarti la sorpresa.</p><div class="btns"><button class="btn soft" data-a="reveal" data-id="${s.id}">Mostra comunque</button></div>`);return}
 const b=s.boost!=null?BOOSTS[s.boost]:null,w=(s.pl||s.g).replace(/ · /g,', ');
 sheet(`<h3>${esc(s.n)}</h3><p class="where">${esc(w)}</p>${tags(s,st)}${s.code?codeBox(s.code):''}${stop&&stop.t?`<h4>Tappa ${esc(stop.n)}</h4><p>${esc(stop.t.replace(/^[^:]*: ?/,''))}${stop.d?'. '+esc(stop.d):''}</p>`:''}${f.at?`<p>${esc(key(f.at))}</p>`:''}${s.steps?`<ol class="steps">${s.steps.map(t=>`<li>${esc(key(t))}</li>`).join('')}</ol>`:''}${b?`<h4>Come si fa</h4><p>${esc(key(b.how))}</p>${b.miss?`<h4>Attenzione</h4><p>${esc(b.miss)}</p>`:''}`:''}${s.rew?`<h4>Premio</h4><p>${esc(s.rew)}</p>`:''}${acts({id:s.id,done:st==='done',doneA:'idone',plan:S.plan[s.id]&&st!=='done',planA:'iplan',map:pinsFor(s).length?'imap':''})}`)}
function openVehicle(p){if(!p)return;const c=cardOf(p[0]),set=vSet(p),desc=c?'':(p[6]||'').replace(/^Set: [^;]+; ?/,'');MV.sel=p[0];
 sheet(`<h3>${esc(p[4])}</h3><p class="where">${esc([c?c.w:vArea(p),set?'collezione '+set:''].filter(Boolean).join(', '))}</p>${c&&c.from?`<div class="tags"><span class="tag risk">${esc(c.from)}</span></div>`:''}${c?facts(c)+`<p>${esc(c.how)}</p>`:''}${desc?`<p lang="en">${esc(desc)}</p>`:''}${acts({id:esc(p[0]),done:!!S.found[p[0]],doneT:'Presa',doneA:'vfound',plan:!!S.plan['pt:'+p[0]],planA:'vplan',map:'vmap'})}`)}

/* ---------- menu ---------- */
const MORE=[['comandi','Comandi','Tutti i tasti'],['trucchi','Trucchi','Sequenze ed effetti'],['cento','Il 100%','Cosa serve e a che punto sei'],['account','Impostazioni','Account, aspetto, suoni']];
function openMenu(){sheet(`<h3>Menu</h3><div class="big inm">${MORE.map(([k,n,d])=>`<button data-a="more" data-k="${k}">${ic(k)}<span><b>${n}</b><em>${d}</em></span></button>`).join('')}</div>`)}
function renderAltro(){const k=S.more;let h=head(MORE.find(m=>m[0]===k)[1],{back:['altroback','Indietro']});
 const plat=seg([['ps','PlayStation'],['xb','Xbox']],S.plat,'plat').replace('seg','seg two');
 if(k==='trucchi'){h+=plat+`<p class="foot top">Apri il telefono, tieni ${esc(key('L1'))} e premi ${esc(key('R1'))}, poi inserisci la sequenza. Secondo le guide si sbloccano dopo la storia, ognuno con la sua sfida, e disattivano trofei e salvataggi per quella sessione.</p>`;
  CHEATS.forEach(g=>{h+=sec(g.g)+`<div class="list">${g.l.map(x=>`<div class="row tall">${chk(x[0],S.cheat[x[0]],0,'cheat','Sbloccato: '+x[0],'k')}<div class="main"><span class="t">${esc(x[0])}</span><span class="s">${[x[4],x[2]?'Si sblocca con: '+x[2]:''].filter(Boolean).map(esc).join('. ')}</span><span class="arrows" aria-label="${x[1].split('').map(z=>({U:'su',D:'giù',L:'sinistra',R:'destra'}[z]||z)).join(', ')}">${arrows(x[1])}</span></div></div>`).join('')}</div>`})}
 else if(k==='comandi'){h+=plat;CMDS.forEach(g=>{h+=sec(g.g)+`<div class="list">${g.l.map(x=>`<div class="row"><span class="main cmd">${esc(x[0])}</span><kbd>${esc(key(x[1]))}</kbd></div>`).join('')}</div>`})}
 else if(k==='cento'){REQ.forEach(g=>{h+=sec(g.g)+`<div class="list">${g.l.map(x=>{const v=S.req[x[0]]||0;return`<div class="row"><span class="main cmd ${v>=x[2]?'full':''}">${esc(x[1])}</span><div class="stepper"><button data-a="req" data-k="${x[0]}" data-d="-1" aria-label="Togli uno">−</button><span class="num">${v.toLocaleString('it')}/${x[2].toLocaleString('it')}</span><button data-a="req" data-k="${x[0]}" data-d="1" aria-label="Aggiungi uno">+</button></div></div>`}).join('')}</div>`})}
 else{const a=window.LeoSync?LeoSync.status():{ready:false},sw=(on,act,t)=>`<div class="row"><span class="main cmd">${t}</span><button class="sw ${on?'on':''}" role="switch" aria-checked="${!!on}" data-a="${act}" aria-label="${t}"></button></div>`;
  h+=sec('Account');
  if(!a.ready)h+=`<p>Collegamento in corso…</p>`;
  else if(a.email)h+=`<p>Collegato come ${esc(a.email)}. I progressi si allineano tra telefono e computer.</p>${a.msg?`<p class="foot top">${esc(a.msg)}</p>`:''}<div class="btns"><button class="btn soft" data-a="logout">Esci</button></div>`;
  else h+=`<p>Accedi con l'account di Plancia per avere gli stessi progressi su telefono e computer.</p><input class="field" id="lgE" type="email" autocomplete="email" aria-label="Email" placeholder="Email"><input class="field" id="lgP" type="password" autocomplete="current-password" aria-label="Password" placeholder="Password">${a.msg?`<p class="warn">${esc(a.msg)}</p>`:''}<div class="btns"><button class="btn" data-a="login">Accedi</button></div>`;
  h+=sec('Aspetto')+seg([['auto','Automatico'],['light','Chiaro'],['dark','Scuro']],S.theme,'theme').replace('seg','seg two');
  h+=sec('Suoni')+`<div class="list">${sw(S.snd,'snd','Suoni')}${sw(S.hap,'hap','Vibrazione')}</div>`;
  h+=`<details class="tip old"><summary>Recupera i progressi del vecchio diario</summary><div class="btns"><button class="btn soft" data-a="seed">Recupera i progressi</button></div><textarea class="field" id="impT" aria-label="Codice dei progressi" placeholder="Oppure incolla qui un codice"></textarea><div class="btns"><button class="btn soft" data-a="import">Importa il codice</button></div></details>
  <p class="foot">Mappa e punti: Open GTA 6 Map (fbritoferreira), licenza CC BY 4.0, ridisegnata. Contenuti dalle guide pubblicate online. Progetto personale, non affiliato a Rockstar Games.</p>`}
 $('v-altro').innerHTML=h}

/* ---------- cerca ovunque ---------- */
const HINT=['da non perdere','cosa mi manca per la salute','auto da tenere','casseforti','blindate'];
function openFind(){Sound.play('open');loadMap().then(()=>{if($('find').classList.contains('on')&&$('fq').value)findRun()});$('find').classList.add('on');$('fq').value='';findRun();$('fq').focus()}
function closeFind(){if(!$('find').classList.contains('on'))return;$('find').classList.remove('on');$('fq').blur();lastT=''}
function findRun(){const raw=$('fq').value,q=norm(raw).trim();if(!q){$('fr').innerHTML=`<div class="hints">${HINT.map(t=>`<button data-a="hint" data-k="${t}">${t}</button>`).join('')}</div>`;return}
 const R=query(raw),w=q.split(/\s+/).filter(x=>x.length>1),hit=t=>{t=norm(t);return w.every(x=>t.includes(x))};
 const items=[...new Set([...R.items,...ITEMS.filter(s=>!veiled(s)&&hit(s.n+' '+s.g+' '+(s.pl||'')+' '+(s.code||'')))])];
 const mis=[];CH.forEach((c,ci)=>c.m.forEach((m,i)=>{const k=ci+'.'+i;if((S.done[k]||k===nextKey()||S.rev['m'+k])&&hit(m))mis.push(line({id:k,attr:'k',done:S.done[k],check:'mdone',open:'mopen',t:m,s:'Capitolo '+(ci+1)}))}));
 const cars=MD?(R.pts?R.pts.map(i=>MD.byId[i]).filter(Boolean):vPts().filter(p=>hit(p[4]))):[],cheats=[];CHEATS.forEach(g=>g.l.forEach(x=>{if(hit(x[0]+' '+(x[4]||'')))cheats.push(`<div class="row tall"><div class="main"><span class="t">${esc(x[0])}</span>${x[4]?`<span class="s">${esc(x[4])}</span>`:''}<span class="arrows">${arrows(x[1])}</span></div></div>`)}));
 const cmds=[];CMDS.forEach(g=>g.l.forEach(x=>{if(hit(x[0]))cmds.push(`<div class="row"><span class="main cmd">${esc(x[0])}</span><kbd>${esc(key(x[1]))}</kbd></div>`)}));
 const pl=MD?[...MD.places.map(p=>p[0]),...MD.hoods.map(x=>x.n),...MD.districts.map(d=>d.n)].filter(hit).slice(0,6).map(n=>`<div class="row"><button class="main" data-a="place" data-k="${esc(n)}"><span class="t">${esc(n)}</span></button></div>`):[];
 const pts=MD&&!R.kinds.length?MD.pts.filter(p=>MD.kinds[p[1]].k!=='vehicle'&&hit(p[4])).slice(0,12).map(p=>line({id:p[0],done:S.found[p[0]],plan:S.plan['pt:'+p[0]],check:'vfound',open:'popen',t:p[4],s:MD.kinds[p[1]].n})):[];
 const G=[['Missioni extra e segreti',items.map(itemRow)],['Storia',mis],['Auto',cars.slice(0,20).map(p=>cardOf(p[0])?cRow(cardOf(p[0])):vRow(p))],['Trucchi',cheats],['Comandi',cmds],['Luoghi',pl],['Punti sulla mappa',pts]].filter(g=>g[1].length);
 const mapb=items.some(s=>pinsFor(s).length)||R.kinds.length||R.pts?`<button class="golink" data-a="findmap"><span>Mostra sulla mappa</span>${ic('next')}</button>`:'';
 $('fr').innerHTML=G.length||mapb?mapb+G.map(([t,l])=>sec(t)+`<div class="list">${l.join('')}</div>`).join(''):`<p class="empty">Niente con queste parole. Prova con un nome più corto, un quartiere o un codice.</p>`}
