/* Schermate. Cinque schede: Oggi, Missioni, Mappa, Persone, Raccolta. Il resto sta nel menu. */
const ICO={
 oggi:'<path d="M12 21s7-6.1 7-11.4A7 7 0 0 0 5 9.6C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.7" r="2.5"/>',
 missioni:'<path d="M9.5 6H20M9.5 12H20M9.5 18H20"/><path d="m3.5 6 1.3 1.3L7 4.9M3.5 12l1.3 1.3L7 10.9M3.5 18l1.3 1.3L7 16.9"/>',
 mappa:'<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>',
 raccolta:'<path d="M4 4.5h16V9H4zM5.5 9v10.5h13V9M10 13h4"/>',
 persone:'<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 19.5c.6-3.5 3-5.3 6.5-5.3s5.9 1.8 6.5 5.3M15.5 5.4a3.5 3.5 0 0 1 0 6.2M18 14.8c2 .7 3.2 2.3 3.5 4.7"/>',
 foto:'<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 mappin:'<path d="M12 21s7-6.1 7-11.4A7 7 0 0 0 5 9.6C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.7" r="2.5"/>',
 storie:'<path d="M5 5h14v10H9l-4 4z"/>',lavori:'<rect x="4" y="8" width="16" height="11" rx="2"/><path d="M9 8V6h6v2"/>',commissioni:'<path d="M6 8h12l-1 11H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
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
const tile=(k,c='')=>`<span class="face tile" ${c?`style="background:${c};color:#fff"`:''}>${ic(k)}</span>`;
const faces=(w,k,c)=>w&&w.length?`<span class="fs ${w.length>1?'two':''}">${w.slice(0,2).map(id=>face(id)).join('')}</span>`:tile(k||'mappin',c);
const line=(o)=>`<div class="row ${o.done?'done':''} ${o.next?'next':''}"><button class="main" data-a="${o.open}" data-${o.attr||'id'}="${esc(o.id)}">${o.veil?tile('segreti'):faces(o.who,o.icon,o.color)}<span class="tx"><span class="t">${esc(o.t)}</span>${o.s?`<span class="s">${esc(o.s)}</span>`:''}${o.w?`<span class="s risk">${esc(o.w)}</span>`:''}</span></button>${chk(o.id,o.done,o.plan,o.check,(o.done?'Fatta: ':'Segna fatta: ')+o.t,o.attr)}</div>`;
const whoLine=w=>w.map(id=>w.length>1?pName(id):`${pName(id)}, ${PEOPLE[id][1]}`).join(' e ');
/* azioni in fondo a ogni scheda: stesso posto, stesso ordine */
const acts=o=>`<div class="btns"><button class="btn ${o.done?'ok':''}" data-a="${o.doneA}" data-id="${o.id}">${o.done?o.doneT||'Fatta':'Segna '+(o.doneT||'Fatta').toLowerCase()}</button><button class="btn soft" data-a="${o.planA}" data-id="${o.id}">${o.plan?'Togli dalla lista':'Metti in lista'}</button></div>${o.map&&cur!=='mappa'?`<div class="btns"><button class="btn soft" data-a="${o.map}" data-id="${o.id}">${ic('mappa')}Vedi sulla mappa</button></div>`:''}`;

const ICN=s=>s.boost!=null?'poten':s.c;
function itemRow(s){const st=state(s),f=fields(s);if(veiled(s))return line({id:s.id,check:'idone',open:'iopen',t:'Missione futura',veil:1,s:`Dal capitolo ${s.ch+1}`});const w=iWho(s);
 const a=[];if(st!=='done'){if(f.who)a.push(solo(f.who));if(f.timed)a.push('a tempo')}if(st==='locked')a.push(`dal capitolo ${s.ch+1}`);
 return line({id:s.id,done:st==='done',plan:S.plan[s.id],check:'idone',open:'iopen',t:iTitle(s),who:w,icon:ICN(s),s:w.length?whoLine(w):sub({pl:s.pl,g:s.g},'open'),w:a.join(', ')})}
function pointRow(id){const p=MD&&MD.byId[id];if(!p)return'';const c=cardOf(id);if(c)return cRow(c);const k=MD.kinds[p[1]];return line({id:p[0],done:S.found[p[0]],plan:1,check:'vfound',open:'popen',t:p[4],s:`${k.n}, ${whereIs(p[2],p[3])}`,color:k.c})}

/* ---------- oggi ---------- */
const todayItems=()=>ITEMS.filter(s=>{const st=state(s);return st==='risk'||(S.plan[s.id]&&st!=='done'&&st!=='lost')});
const planPts=()=>Object.keys(S.plan).filter(k=>k.startsWith('pt:')).map(k=>k.slice(3)).filter(k=>!S.found[k]);
function people(w){w=w.filter(id=>id!=='jason'&&id!=='lucia');return w.length?`<div class="ppl">${w.map(id=>`<button data-a="who" data-id="${id}">${face(id)}<span><b>${esc(pName(id))}</b><em>${esc(PEOPLE[id][1])}</em></span></button>`).join('')}</div>`:''}
function lastDone(n){const a=[];for(let c=CH.length-1;c>=0&&a.length<n;c--)for(let i=CH[c].m.length-1;i>=0&&a.length<n;i--)if(S.done[c+'.'+i])a.push(c+'.'+i);return a.reverse()}
const dsc=k=>{const [c,i]=k.split('.').map(Number);return DESC[c]&&DESC[c][i]||[]};
function renderOggi(){const c=curCh(),n=chDone(c),tot=CH[c].m.length,nk=nextKey(),pk=nextPNR();
 let h=head('Oggi');
 if(nk){const d=dsc(nk),w=mWho(nk);
  h+=`<section class="now"><h2>${esc(mTitle(nk))}</h2>${d[0]?`<p>${linkify(key(d[0]))}</p>`:''}${people(w)}${d[1]?`<details class="tip"><summary>Leggi il consiglio</summary><p>${linkify(key(d[1]))}</p></details>`:''}<div class="btns"><button class="btn" data-a="mdone" data-k="${nk}">Segna fatta</button></div><p class="gn">Capitolo ${c+1}, missione <span class="num">${n+1}</span> di <span class="num">${tot}</span>. Nel gioco si chiama ${esc(mName(nk))}.</p></section>`}
 else h+=`<section class="now"><h2>Storia completata</h2><p>Restano le secondarie e la raccolta.</p></section>`;
 const L=lastDone(3);if(L.length)h+=sec('Dove eri rimasto')+`<ol class="recap">${L.map(k=>`<li><button data-a="mopen" data-k="${k}">${faces(mWho(k),'missioni')}<span><b>${esc(mTitle(k))}</b><em>${esc(key(dsc(k)[0]||''))}</em></span></button></li>`).join('')}</ol><button class="more" data-a="tostory">Rileggi tutta la storia</button>`;
 const risk=ITEMS.filter(s=>state(s)==='risk');
 if(pk||risk.length){const l=pk?leftBefore(pk):0;h+=sec(pk?pnrT(pk):'Da non perdere','',`<p class="warn">${risk.length?`${l>1?`Tra ${l} missioni`:l===1?'Tra una missione':'Con la prossima missione'} queste si perdono per sempre.`:'Non rischi di perdere niente.'}</p>`)+`<div class="list">${risk.map(itemRow).join('')}</div>`}
 const plan=ITEMS.filter(s=>S.plan[s.id]&&!['done','lost'].includes(state(s))),pts=planPts();
 h+=sec('La tua lista')+(plan.length||pts.length?`<div class="list">${plan.map(itemRow).join('')}${pts.map(pointRow).join('')}</div>`:`<p class="empty">Apri una missione o un'auto e tocca “Metti in lista”: la ritrovi qui.</p>`);
 if(todayItems().length||pts.length)h+=sec('Dove si trovano')+`<div class="hero" id="hero"><button class="heromap" data-a="tomap" aria-label="Apri la mappa"><canvas id="heroCv"></canvas></button><div id="heroPins"></div></div>`;
 const fresh=sideList().filter(s=>state(s)==='open'&&!S.plan[s.id]).length;
 if(fresh)h+=`<button class="golink" data-a="toside"><span>${fresh===1?'C\'è un\'altra cosa da fare':`Ci sono altre ${fresh} cose da fare`}</span>${ic('next')}</button>`;
 h+=sec('Appunti')+`<textarea class="field" id="resume" aria-label="Appunti" placeholder="Cosa vuoi fare la prossima volta">${esc(S.resume)}</textarea>`;
 $('v-oggi').innerHTML=h;$('resume').oninput=e=>{S.resume=e.target.value;save()};
 loadMap().then(()=>{if(cur!=='oggi')return;if(pts.length&&!$('v-oggi').dataset.md){$('v-oggi').dataset.md=1;renderOggi();return}drawHero()})}

/* ---------- missioni ---------- */
const sideList=()=>ITEMS.filter(s=>['storie','lavori','commissioni'].includes(s.c)&&s.boost==null);
let showDone={},showFut={};
function renderMissioni(){let h=head('Missioni')+seg([['storia','Storia'],['secondarie','Altre cose da fare']],S.misTab,'mistab').replace('seg','seg two');
 h+=S.misTab==='storia'?storia():secondarie();$('v-missioni').innerHTML=h}
function storia(){const nk=nextKey(),cc=curCh();let h='';
 CH.forEach((ch,c)=>{const n=chDone(c),tot=ch.m.length,open=S.chOpen[c]!==undefined?S.chOpen[c]:c===cc;
  h+=`<section class="chap ${open?'open':''}"><button class="chaph" aria-expanded="${open}" data-a="chtog" data-c="${c}"><span><b>${c+1}. ${esc(chStarted(c)?ch.name:'Capitolo futuro')}</b><em class="num">${n===tot?'Completato':n?`${n} su ${tot}`:`${tot} missioni`}</em></span>${ic('next','turn')}</button>`;
  if(open){const row=(m,i)=>{const k=c+'.'+i,d=!!S.done[k],nx=k===nk,f=!d&&!nx&&!S.rev['m'+k],pnr=PNR[k]&&!d;return line({id:k,attr:'k',done:d,next:nx,check:'mdone',open:'mopen',t:f?'Missione futura':mTitle(k),veil:f,who:f?[]:mWho(k),icon:'missioni',s:f?'Tocca per scoprirla':mWho(k).length?mWho(k).map(pName).join(' e '):'',w:pnr?'Dopo questa non si torna indietro':''})};
   const all=ch.m.map((m,i)=>[m,i]),D=all.filter(([,i])=>S.done[c+'.'+i]),F=all.filter(([,i])=>!S.done[c+'.'+i]);
   if(D.length&&F.length)h+=`<button class="more" data-a="showd" data-c="${c}">${showDone[c]?'Nascondi le missioni fatte':`Mostra le ${D.length} fatte`}</button>`;
   h+='<div class="list">';if(showDone[c]||!F.length)h+=D.map(([m,i])=>row(m,i)).join('');
   const first=F.slice(0,3),rest=F.slice(3);h+=first.map(([m,i])=>row(m,i)).join('');if(showFut[c])h+=rest.map(([m,i])=>row(m,i)).join('');h+='</div>';
   if(rest.length)h+=`<button class="more" data-a="showf" data-c="${c}">${showFut[c]?'Mostra meno':`Mostra le altre ${rest.length}`}</button>`}
  h+='</section>'});return h+`<p class="foot">I nomi delle missioni future restano coperti: tocca una riga per scoprirla.</p>`}
const GRP=()=>{const pk=nextPNR();return[['risk',pk?pnrT(pk):'Da non perdere'],['open','Disponibili ora'],['locked','Più avanti'],['done','Fatte'],['lost','Perse']]};
function byState(list){const by={};list.forEach(s=>(by[state(s)]=by[state(s)]||[]).push(s));return GRP().filter(([k])=>by[k]).map(([k,t])=>sec(t,`<span class="cnt num">${by[k].length}</span>`)+`<div class="list">${by[k].map(itemRow).join('')}</div>`).join('')}
function secondarie(){const cats=[['tutte','Tutte'],['storie','Storie'],['lavori','Lavori'],['commissioni','Favori']];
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
const vRow=p=>{const who=/\((\w+)'s request\)/.exec(p[4]);return line({id:p[0],done:S.found[p[0]],plan:S.plan['pt:'+p[0]],check:'vfound',open:'vopen',icon:'auto',t:p[4].replace(/ \((\w+)'s request\)/,''),who:who&&PEOPLE[who[1].toLowerCase()]?[who[1].toLowerCase()]:[],s:[who?'La vuole '+who[1]:'',whereIs(p[2],p[3])].filter(Boolean).join(', ')})};
const cRow=c=>{const k=CARD[c.pt]||['',''];return line({id:c.pt,done:S.found[c.pt],plan:S.plan['pt:'+c.pt],check:'vfound',open:'vopen',icon:'auto',color:k[0],t:k[1]||c.n,s:c.w,w:c.from||''})};
function auto(){const k=['prendere','collezioni','richieste'].includes(S.autoTab)?S.autoTab:'prendere',all=vPts();let h=seg([['prendere','Da prendere'],['collezioni','Collezioni'],['richieste','Richieste']],k,'atab').replace('seg','seg two');
 if(k==='prendere'){const C=[...ARMOR,...PICKS],late=c=>c.from||c.trk==='Avanzato',late4=curCh()<3;
  h+=sec('Per i colpi, con spazio per le borse')+`<div class="list">${TRUCKS.map(cRow).join('')}</div>`;
  [['Puoi tenerle subito',C.filter(c=>!late(c)&&c.trk)],['Localizzatore da verificare',C.filter(c=>!late(c)&&!c.trk)],[late4?'Meglio dal capitolo 4':'Con localizzatore avanzato',C.filter(late)]].forEach(([t,l])=>{if(l.length)h+=sec(t)+`<div class="list">${l.map(cRow).join('')}</div>`});
  const r=all.filter(p=>/no tracker|without a tracker|tracker: none/i.test(p[6]||''));if(r.length)h+=sec('Altre senza localizzatore')+`<div class="list">${r.map(vRow).join('')}</div>`;
  h+=`<p class="foot">Tocca un'auto per vedere quanto costa registrarla e come prenderla. Se è blindata, non cambiare vetri e gomme finché non sai che la protezione resta.</p><p class="foot top">I monster truck, secondo le guide, non si possono registrare. Per un pick-up alto da tenere, registralo e poi montaci le sospensioni rialzate da Wasteland Off-Road, a nord di Port Gellhorn (Pro Builds, Wheel Kits).</p>`}
 else if(k==='collezioni'){const sets={};all.forEach(p=>{const s=vSet(p);if(s)(sets[s]=sets[s]||[]).push(p)});const rest=all.filter(p=>p[0].startsWith('standout-vehicle')&&!vSet(p));if(rest.length)sets['Altri veicoli particolari']=rest;
  Object.keys(sets).forEach(n=>{const l=sets[n],o=S.autoSet===n;h+=`<section class="chap ${o?'open':''}"><button class="chaph" aria-expanded="${o}" data-a="aset" data-k="${esc(n)}"><span><b>${esc(n)}</b><em class="num">${l.filter(p=>S.found[p[0]]).length} su ${l.length}</em></span>${ic('next','turn')}</button>${o?`<div class="list">${l.map(vRow).join('')}</div>`:''}</section>`})}
 else h+=`<div class="list">${all.filter(p=>p[0].startsWith('vehicle-request')).map(vRow).join('')}</div>`;
 return h}

/* ---------- schede dal basso ---------- */
/* mini mappa: ogni luogo si vede, non si deve ricordare */
const mini=(x,y,a,id,r)=>`<button class="mini" ${a?`data-a="${a}" data-id="${esc(id)}"`:'disabled'}><canvas data-x="${x}" data-y="${y}" data-r="${r||0}"></canvas><span>${ic('mappin')}<b>${esc(whereIs(x,y).replace(/^./,c=>c.toUpperCase()))}</b>${a?ic('next'):''}</span></button>`;
function openMission(k){const [c,i]=k.split('.').map(Number),d=dsc(k),done=!!S.done[k];
 if(!done&&k!==nextKey()&&!S.rev['m'+k]){S.rev['m'+k]=1;save();render(cur)}
 const L=done?ITEMS.filter(s=>state(s)!=='done'&&state(s)!=='lost'&&!veiled(s)&&iWho(s).some(p=>mWho(k).includes(p)&&p!=='jason'&&p!=='lucia')).slice(0,4):[];
 sheet(`<h3>${esc(mTitle(k))}</h3><p class="where">Capitolo ${c+1}. Nel gioco: ${esc(CH[c].m[i])}</p>${PNR[k]&&!done?`<div class="tags"><span class="tag risk">Dopo questa non si torna indietro</span></div>`:''}${d[0]?`<p>${linkify(key(d[0]))}</p>`:''}${people(mWho(k))}${d[1]&&!done?`<h4>Consiglio</h4><p>${linkify(key(d[1]))}</p>`:''}${L.length?`<h4>Puoi ancora fare con loro</h4><div class="list">${L.map(itemRow).join('')}</div>`:''}<div class="btns"><button class="btn ${done?'soft':''}" data-a="mdone" data-k="${k}">${done?'Non è ancora fatta':'Segna fatta'}</button></div>`)}
let mBusy=0;
function toggleMission(k,b){if(mBusy)return;lastT=k;
 if(S.done[k]){delete S.done[k];Sound.play('todo');save();closeSheet(true);flow(renderAll,{done:false,hold:0});return}
 const doit=b=>{S.done[k]=Date.now();save();const c=+k.split('.')[0],fin=chDone(c)===CH[c].m.length,big=b&&b.classList.contains('btn');Sound.play(fin?'goal':'mission');
  const run=()=>{mBusy=0;if(fin)finale(c,b);const card=cur==='oggi'&&$('v-oggi').querySelector('.now'),r=card&&card.getBoundingClientRect(),vis=!fin&&card&&r.bottom>140&&!sheetOn();closeSheet(true);lastT=k;flow(renderAll,{skip:q=>q==='x:now'||q==='x:tip'||(vis&&q==='l:'+k)});if(vis)cardAway(card,r);if(!fin)toast('Fatta: '+mTitle(k),()=>{delete S.done[k];save();lastT='';flow(renderAll)})};
  if(big&&!RM()){mBusy=1;b.classList.add('did');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.8 4.8L19 7.5"/></svg>';setTimeout(run,fin?260:430)}else run()};
 if(PNR[k]){const lose=ITEMS.filter(s=>fields(s).until===k&&state(s)!=='done');
  if(lose.length){hush=1;sheet(`<h3>Prima di andare avanti</h3><p>Se vai avanti queste si perdono per sempre:</p><div class="list">${lose.map(itemRow).join('')}</div><div class="btns"><button class="btn" data-a="sheetx">Torno a farle</button><button class="btn soft" id="pnrGo">Vado avanti</button></div>`);hush=0;$('pnrGo').onclick=e=>doit(e.currentTarget);Sound.play('warn');return}}
 doit(b)}
function spot(s){const p=pinsFor(s).find(p=>!p.pending);if(p)return p;return locate(s.pl)||(iWho(s)[0]&&locate(PEOPLE[iWho(s)[0]][4]))}
function openItem(id,stop){const s=IT[id],st=state(s),f=fields(s);
 if(veiled(s)){sheet(`<h3>Missione futura</h3><p class="where">Si sblocca nel capitolo ${s.ch+1}</p><p>Resta coperta per non rovinarti la sorpresa.</p><div class="btns"><button class="btn soft" data-a="reveal" data-id="${s.id}">Mostra comunque</button></div>`);return}
 const b=s.boost!=null?BOOSTS[s.boost]:null,w=iWho(s),t=iTitle(s),pin=pinsFor(s).length,p=MD&&(stop||spot(s)),L=x=>linkify(key(x));
 sheet(`<h3>${esc(t)}</h3>${t.includes(s.n)?'':`<p class="where">Nel gioco: ${esc(s.n)}</p>`}${tags(s,st)}${b?`<div class="tags"><span class="tag">Aumenta per sempre: ${esc(b.stat.toLowerCase())}</span></div>`:''}${people(w)}${s.code?codeBox(s.code):''}${stop&&stop.t?`<h4>Tappa ${esc(stop.n)}</h4><p>${L(stop.t.replace(/^[^:]*: ?/,'')+(stop.d?'. '+stop.d:''))}</p>`:''}${f.at?`<p>${L(f.at)}</p>`:''}${s.steps?`<ol class="steps">${s.steps.map(t=>`<li>${L(t)}</li>`).join('')}</ol>`:''}${b?`<h4>Come si fa</h4><p>${L(b.how)}</p>${b.miss?`<h4>Attenzione</h4><p>${L(b.miss)}</p>`:''}`:''}${s.rew?`<h4>Premio</h4><p>${L(s.rew)}</p>`:''}${p?mini(p.x,p.y,pin&&cur!=='mappa'?'imap':'',s.id,p.r):''}${acts({id:s.id,done:st==='done',doneA:'idone',plan:S.plan[s.id]&&st!=='done',planA:'iplan'})}`)}
function openVehicle(p){if(!p)return;const c=cardOf(p[0]),k=CARD[p[0]],set=vSet(p),desc=c?'':(p[6]||'').replace(/^Set: [^;]+; ?/,'');MV.sel=p[0];
 sheet(`<h3>${esc(k?k[1]:p[4])}</h3><p class="where">${esc([k?'Nel gioco: '+p[4]:'',set?'Collezione '+set:''].filter(Boolean).join('. '))}</p>${c&&c.from?`<div class="tags"><span class="tag risk">${esc(c.from)}</span></div>`:''}${c?`<p>${linkify(c.w)}. ${linkify(c.how)}</p>`+facts(c):''}${desc?`<p lang="en">${esc(desc)}</p>`:''}${mini(p[2],p[3],cur!=='mappa'?'vmap':'',p[0])}${acts({id:esc(p[0]),done:!!S.found[p[0]],doneT:'Presa',doneA:'vfound',plan:!!S.plan['pt:'+p[0]],planA:'vplan'})}`)}
function openWho(id){const P=PEOPLE[id];if(!P)return;if(!met(id)){sheet(`<div class="idc">${face(id,'xl')}<h3>${esc(P[0])}</h3><p class="where">Non l'hai ancora incontrato</p></div><p>La scheda si apre quando arrivi alla sua prima missione, così non ti rovino niente.</p>`);return}
 const k=P[3],pl=MD&&locate(P[4]),its=ITEMS.filter(s=>iWho(s).includes(id)&&!veiled(s)),ms=[];CH.forEach((c,ci)=>c.m.forEach((_,i)=>{const q=ci+'.'+i;if(S.done[q]&&mWho(q).includes(id))ms.push(q)}));
 sheet(`<div class="idc">${face(id,'xl')}<h3>${esc(P[0])}</h3><p class="where">${esc(P[1].replace(/^./,c=>c.toUpperCase()))}</p></div><p>${linkify(P[2],id)}</p>${its.length?`<h4>Cosa puoi fare</h4><div class="list">${its.map(itemRow).join('')}</div>`:''}${ms.length&&id!=='jason'&&id!=='lucia'?`<h4>Dove l'hai già visto</h4><div class="list">${ms.map(q=>line({id:q,attr:'k',done:1,check:'mdone',open:'mopen',t:mTitle(q),who:mWho(q),s:'Capitolo '+(+q[0]+1)})).join('')}</div>`:''}${pl?mini(pl.x,pl.y,'',id):''}
 <div class="btns"><label class="btn soft">${ic('foto')}${S.foto[id]?'Cambia foto':'Metti una foto'}<input type="file" accept="image/*" data-foto="${id}" hidden></label><a class="btn soft" target="_blank" rel="noopener" href="https://www.google.com/search?udm=2&q=${encodeURIComponent('GTA 6 '+P[0]+' character')}">Guarda chi è</a></div>${S.foto[id]?`<button class="more" data-a="nofoto" data-id="${id}">Togli la foto</button>`:''}`)}
function openGang(n){const its=ITEMS.filter(s=>!veiled(s)&&norm([s.g,s.at,s.n,s.pl].join(' ')).includes(norm(n)));sheet(`<h3>${esc(n)}</h3><p>${linkify(GANGS[n],n)}</p>${its.length?`<h4>Cosa c'è da fare</h4><div class="list">${its.map(itemRow).join('')}</div>`:''}`)}
function openPlace(n){const l=locate(n),pp=Object.keys(PEOPLE).filter(i=>PEOPLE[i][4]===n&&met(i)&&i!=='jason'),its=ITEMS.filter(s=>!veiled(s)&&state(s)!=='done'&&norm([s.pl,s.g].join(' ')).includes(norm(n))).slice(0,8);
 sheet(`<h3>${esc(n)}</h3>${PLACES[n]?`<p>${linkify(PLACES[n],n)}</p>`:''}${l?mini(l.x,l.y,cur!=='mappa'?'placego':'',n):''}${pp.length?`<h4>Chi ci trovi</h4>${people(pp)}`:''}${its.length?`<h4>Cosa c'è da fare</h4><div class="list">${its.map(itemRow).join('')}</div>`:''}`)}

/* ---------- persone ---------- */
function renderPersone(){const by=[['Isole delle Keys, capitolo 1',0],['Port Gellhorn, capitolo 2',1],['Vice City, capitolo 3',2],['Capitolo 4',3],['Capitolo 5',4]],all=Object.keys(PEOPLE),chOf=id=>{const k=PEOPLE[id][3];return k[0]==='c'?+k[1]:+k[0]};let h=head('Persone');
 h+=`<div class="list duo">${['jason','lucia'].map(pRow).join('')}</div>`;
 by.slice().reverse().forEach(([t,c])=>{const l=all.filter(id=>id!=='jason'&&id!=='lucia'&&chOf(id)===c&&met(id));if(l.length)h+=sec(t)+`<div class="list">${l.map(pRow).join('')}</div>`});
 const no=all.filter(id=>!met(id)).length;if(no)h+=`<p class="foot">Altre ${no} persone compaiono qui quando le incontri.</p>`;
 $('v-persone').innerHTML=h}
const pRow=id=>{const n=ITEMS.filter(s=>iWho(s).includes(id)&&['risk','open'].includes(state(s))).length;return`<div class="row"><button class="main" data-a="who" data-id="${id}">${face(id,'big')}<span class="tx"><span class="t">${esc(PEOPLE[id][0])}</span><span class="s">${esc(PEOPLE[id][1].replace(/^./,c=>c.toUpperCase()))}</span></span>${n&&id!=='lucia'&&id!=='jason'?`<span class="todo">${n===1?'1 cosa da fare':n+' cose da fare'}</span>`:''}</button></div>`};

/* ---------- menu ---------- */
const MORE=[['comandi','Comandi','Tutti i tasti'],['trucchi','Trucchi','Sequenze ed effetti'],['cento','Il 100%','Cosa serve e a che punto sei'],['account','Impostazioni','Account, aspetto, suoni']];
function openMenu(){sheet(`<h3>Menu</h3><div class="big inm">${MORE.map(([k,n,d])=>`<button data-a="more" data-k="${k}">${ic(k)}<span><b>${n}</b><em>${d}</em></span></button>`).join('')}</div>`)}
function renderAltro(){const k=S.more;let h=head(MORE.find(m=>m[0]===k)[1],{back:['altroback','Indietro']});
 const plat=seg([['ps','PlayStation'],['xb','Xbox']],S.plat,'plat').replace('seg','seg two');
 if(k==='trucchi'){h+=plat+`<p class="foot top">Apri il telefono, tieni ${esc(key('L1'))} e premi ${esc(key('R1'))}, poi inserisci la sequenza. Secondo le guide si sbloccano dopo la storia, ognuno con la sua sfida, e disattivano trofei e salvataggi per quella sessione.</p>`;
  CHEATS.forEach(g=>{h+=sec(g.g)+`<div class="list">${g.l.map(x=>`<div class="row tall">${chk(x[0],S.cheat[x[0]],0,'cheat','Sbloccato: '+x[0],'k')}<div class="main"><span class="t">${esc(x[0])}</span><span class="s">${[x[4],x[2]?'Si sblocca con: '+x[2]:''].filter(Boolean).map(esc).join('. ')}</span><span class="arrows" aria-label="${x[1].split('').map(z=>({U:'su',D:'giù',L:'sinistra',R:'destra'}[z]||z)).join(', ')}">${arrows(x[1])}</span></div></div>`).join('')}</div>`})}
 else if(k==='comandi'){h+=plat+sec('Guidare meglio','',`<p class="foot top">Da cambiare nelle impostazioni del gioco.</p>`)+`<div class="list">${DRIVE.map(d=>`<div class="row set"><span class="main cmd"><span class="t">${esc(d[0])}</span><span class="s">${esc(d[1])}. ${esc(d[4])}</span></span><span class="chg num"><s>${esc(d[2])}</s><b>${esc(d[3])}</b></span></div>`).join('')}</div>`;CMDS.forEach(g=>{h+=sec(g.g)+`<div class="list">${g.l.map(x=>`<div class="row"><span class="main cmd">${esc(x[0])}</span><kbd>${esc(key(x[1]))}</kbd></div>`).join('')}</div>`})}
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
const HINT=['chi compra i gioielli','da non perdere','cosa mi manca per la salute','auto da tenere','furgoni per i colpi','casseforti','blindate'];
function openFind(b){Sound.play('find');const q=b&&b.getBoundingClientRect();$('find').style.setProperty('--fx',(q?Math.min(innerWidth-40,q.left+q.width/2):innerWidth/2)+'px');$('find').style.setProperty('--fy',(q?q.top+q.height/2:0)+'px');loadMap().then(()=>{if($('find').classList.contains('on')&&$('fq').value)findRun()});$('find').classList.add('on');lock();$('fq').value='';findRun();$('fq').focus()}
function closeFind(){if(!$('find').classList.contains('on'))return;$('find').classList.remove('on');$('fq').blur();lock();lastT=''}
function findRun(){const raw=$('fq').value,q=norm(raw).trim();if(!q){$('fr').innerHTML=`<div class="hints">${HINT.map(t=>`<button data-a="hint" data-k="${t}">${t}</button>`).join('')}</div>`;return}
 const R=query(raw),w=(a=>a.filter(x=>!/^(chi|che|il|lo|la|le|gli|un|una|di|del|della|da|per|con|dove|come|mi|ho|in|a|i)$/.test(x)))(q.split(/\s+/)).filter(x=>x.length>1),hit=t=>{t=norm(t);return w.length>0&&w.every(x=>t.includes(x))};
 const items=[...new Set([...R.items,...ITEMS.filter(s=>!veiled(s)&&hit(s.n+' '+iTitle(s)+' '+iWho(s).map(pName).join(' ')+' '+s.g+' '+(s.pl||'')+' '+(s.code||'')))])];
 const mis=[];CH.forEach((c,ci)=>c.m.forEach((m,i)=>{const k=ci+'.'+i;if((S.done[k]||k===nextKey()||S.rev['m'+k])&&hit(m+' '+mTitle(k)+' '+mWho(k).map(pName).join(' ')))mis.push(line({id:k,attr:'k',done:S.done[k],check:'mdone',open:'mopen',t:mTitle(k),who:mWho(k),icon:'missioni',s:'Capitolo '+(ci+1)}))}));
 const cars=MD?(R.pts?R.pts.map(i=>MD.byId[i]).filter(Boolean):vPts().filter(p=>hit(p[4]+' '+((CARD[p[0]]||[])[1]||'')))):[],cheats=[];CHEATS.forEach(g=>g.l.forEach(x=>{if(hit(x[0]+' '+(x[4]||'')))cheats.push(`<div class="row tall"><div class="main"><span class="t">${esc(x[0])}</span>${x[4]?`<span class="s">${esc(x[4])}</span>`:''}<span class="arrows">${arrows(x[1])}</span></div></div>`)}));
 const cmds=[];if(hit('impostazioni guida guidare sterzo telecamera auto'))DRIVE.forEach(d=>cmds.push(`<div class="row"><span class="main cmd"><span class="t">${esc(d[0])}</span><span class="s">${esc(d[1])}</span></span><span class="chg num"><s>${esc(d[2])}</s><b>${esc(d[3])}</b></span></div>`));CMDS.forEach(g=>g.l.forEach(x=>{if(hit(x[0]))cmds.push(`<div class="row"><span class="main cmd">${esc(x[0])}</span><kbd>${esc(key(x[1]))}</kbd></div>`)}));
 const pl=MD?[...MD.places.map(p=>p[0]),...MD.hoods.map(x=>x.n),...MD.districts.map(d=>d.n)].filter(hit).filter((n,i,a)=>a.indexOf(n)===i).slice(0,6).map(n=>`<div class="row"><button class="main" data-a="where" data-id="${esc(n)}">${tile('mappin')}<span class="tx"><span class="t">${esc(n)}</span>${PLACES[n]?`<span class="s">${esc(PLACES[n])}</span>`:''}</span></button></div>`):[];
 const pts=MD&&!R.kinds.length?MD.pts.filter(p=>MD.kinds[p[1]].k!=='vehicle'&&hit(p[4])).slice(0,12).map(p=>line({id:p[0],done:S.found[p[0]],plan:S.plan['pt:'+p[0]],check:'vfound',open:'popen',t:p[4],s:MD.kinds[p[1]].n})):[];
 const ppl=Object.keys(PEOPLE).filter(i=>met(i)&&hit([PEOPLE[i][0],PEOPLE[i][1],PEOPLE[i][2],...(PEOPLE[i][5]||[])].join(' ')));
 const late=w.length&&(Object.keys(PEOPLE).some(i=>!met(i)&&hit(PEOPLE[i].slice(0,3).join(' ')))||ITEMS.some(s=>veiled(s)&&hit(s.n+' '+iTitle(s))));
 const G=[['Persone',ppl.slice(0,8).map(pRow)],['Altre cose da fare',items.map(itemRow)],['Storia',mis],['Auto',cars.slice(0,20).map(p=>cardOf(p[0])?cRow(cardOf(p[0])):vRow(p))],['Trucchi',cheats],['Comandi',cmds],['Luoghi',pl],['Punti sulla mappa',pts]].filter(g=>g[1].length);
 const mapb=items.some(s=>pinsFor(s).length)||R.kinds.length||R.pts?`<button class="golink" data-a="findmap"><span>Mostra sulla mappa</span>${ic('next')}</button>`:'';
 $('fr').innerHTML=G.length||mapb?mapb+G.map(([t,l])=>sec(t)+`<div class="list">${l.join('')}</div>`).join(''):`<p class="empty">${late?'Qualcosa c\'è, ma lo incontri più avanti nella storia. Ricompare qui a tempo debito.':'Niente con queste parole. Prova con un nome più corto, un quartiere o un codice.'}</p>`}
