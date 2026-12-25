/* Navigazione, aspetto, azioni */
const VIEWS={oggi:renderOggi,missioni:renderMissioni,raccolta:renderRaccolta,altro:renderAltro,persone:renderPersone};
const TABS=[['oggi','Oggi'],['missioni','Missioni'],['mappa','Mappa'],['persone','Persone'],['raccolta','Raccolta']];
let cur='oggi',prevView='oggi',THEME='light';
const scr={};

/* chiaro di giorno, scuro quando il telefono passa allo scuro */
const mqD=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){THEME=S.theme==='auto'?(mqD.matches?'dark':'light'):S.theme;document.documentElement.dataset.theme=THEME;VST=PAL[THEME];vtc.clear();overC=null;setTimeout(overview,900);heroK='';
 setSky(cur);drawMap();if(cur==='oggi')drawHero()}
mqD.addEventListener('change',applyTheme);

$('tabs').innerHTML='<i class="pill"></i>'+TABS.map(([k,n])=>`<button data-t="${k}">${ic(k)}<span>${n}</span></button>`).join('');
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;closeFind();
 if(t===cur){closeSheet();if(t==='raccolta'&&racc){racc=null;enter('back');renderRaccolta()}else if(t!=='mappa')scrollTo({top:0,behavior:'smooth'});return}
 if(t==='raccolta'&&racc){racc=null;scr.raccolta=0}go(t,undefined,'tab')};
function enter(dir){rise(40);const v=$('v-'+cur),all=document.querySelectorAll('.view');all.forEach(x=>x.classList.remove('in','vf','vb'));void v.offsetWidth;v.classList.add('in');if(dir)v.classList.add(dir==='back'?'vb':'vf');clearTimeout(enter.t);enter.t=setTimeout(()=>all.forEach(x=>x.classList.remove('in','vf','vb')),700)}
function go(v,opt,dir){closeSheet(true);closeFind();lastT='';if(cur!=='mappa')scr[cur]=scrollY;const same=v===cur,ti=TABS.findIndex(t=>t[0]===v),pi=TABS.findIndex(t=>t[0]===cur);if(!same)prevView=cur;cur=v;document.body.dataset.v=v;if(!same)setSky(v);Sound.play(dir==='back'?'back':'pick',ti>=0&&dir!=='back'?{i:ti}:{});$('tabs').style.setProperty('--i',Math.max(0,ti));$('tabs').classList.toggle('off',ti<0);if(ti>=0&&!same){const p=$('tabs').querySelector('.pill');anim(p,[{scale:'1 1'},{scale:'1.35 .8',offset:.35},{scale:'1 1'}],{duration:360})}
 document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));
 document.querySelectorAll('#tabs button').forEach(b=>{const on=b.dataset.t===v;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 if(v==='mappa'){mapEnter(opt===undefined?ctxFromView(prevView):opt);return}
 render(v);if(!same)enter(dir&&dir!=='tab'?dir:(ti>=0&&pi>=0?(ti>pi?'fwd':'back'):''));scrollTo(0,dir==='back'||dir==='tab'?scr[v]||0:0);topbar(true)}
function render(v){if(VIEWS[v])VIEWS[v]()}
function renderAll(){render(cur);if(cur==='mappa'){renderBar();drawMap()}if($('find').classList.contains('on'))findRun();topbar(true)}

function importOld(txt){let d;try{d=JSON.parse(txt.trim())}catch(e){toast('Il codice non è valido');return}
 if(d.done)S.done=Object.assign({},S.done,d.done);
 const ms={0:'shirley1',1:'shirley2',2:'meditate',3:'bell',4:'yagorace',5:'shayna',6:'bayside',7:'halifax'};
 if(d.miss)for(const i in d.miss)if(d.miss[i]&&ms[i])S.side[ms[i]]=true;
 if(d.boostDone)for(const i in d.boostDone)if(d.boostDone[i]){const it=ITEMS.find(s=>s.boost===+i);if(it)S.side[it.id]=true}
 if(d.side)for(const k in d.side)if(d.side[k]&&IT[k])S.side[k]=true;
 if(d.plan)for(const k in d.plan)if(d.plan[k]&&IT[k])S.plan[k]=1;
 if(d.found)Object.assign(S.found,d.found);if(d.req)Object.assign(S.req,d.req);if(d.cheatOn)Object.assign(S.cheat,d.cheatOn);
 if(d.resume&&!S.resume)S.resume=d.resume;if(d.plat)S.plat=d.plat;
 save();Sound.play('mission');toast('Progressi importati');renderAll()}

/* ---------- azioni ---------- */
const sheetOn=()=>$('sheet').classList.contains('on');
const flip=(o,k)=>{o[k]=!o[k];if(!o[k])delete o[k];return!!o[k]};
const idx=b=>b?[...b.parentNode.children].indexOf(b):0,sw1=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-checked',on)};
const ACT={
 find:(d,b)=>openFind(b),findx:()=>{Sound.play('close');closeFind()},totop:()=>{Sound.play('tap');scrollTo({top:0,behavior:RM()?'auto':'smooth'})},hint:d=>{$('fq').value=d.k;Sound.play('pick');findRun()},
 findmap:()=>{const q=$('fq').value;go('mappa',null);loadMap().then(()=>search(q))},
 place:d=>{go('mappa',null);loadMap().then(()=>search(d.k))},
 menu:()=>openMenu(),more:d=>{S.more=d.k;save();const f=cur;go('altro',undefined,'fwd');if(f!=='altro')prevView=f},altroback:()=>go(prevView==='altro'?'oggi':prevView,undefined,'back'),
 mdone:(d,b)=>toggleMission(d.k,b),mopen:d=>deep(()=>openMission(d.k)),
 idone:d=>{toggleDone(d.id);reopen()},iplan:d=>{togglePlan(d.id);reopen()||openItem(d.id)},iopen:d=>deep(()=>openItem(d.id)),
 reveal:d=>{S.rev[d.id]=1;save();Sound.play('add');renderAll();deep(()=>openItem(d.id))},
 imap:d=>{const it=IT[d.id];go('mappa',{t:it.n,from:cur,items:[it],focus:d.id})},
 tomap:()=>go('mappa'),tostory:()=>{S.misTab='storia';S.chOpen[curCh()]=true;showDone[curCh()]=true;go('missioni')},
 who:(d,b)=>{const f=b.querySelector('.face'),r=f&&f.getBoundingClientRect();lastFace=r?{el:f,x:r.left,y:r.top,w:r.width}:null;deep(()=>openWho(d.id));flyFace()},gang:d=>deep(()=>openGang(d.id)),where:d=>deep(()=>openPlace(d.id)),sback:()=>{Sound.play('back');const p=stack.pop();curF=p.f;noT=1;navDir=-1;p.f();navDir=0;noT=0;$('sheetBody').scrollTop=p.y},placego:d=>{go('mappa',null);loadMap().then(()=>search(d.id))},nofoto:d=>{delete S.foto[d.id];save();renderAll();openWho(d.id)},toside:()=>{S.misTab='secondarie';S.misCat='tutte';go('missioni')},
 mistab:(d,b)=>{if(S.misTab===d.k)return;S.misTab=d.k;save();Sound.play('pick',{i:idx(b)});swap(renderMissioni,'mistab');scrollTo(0,0)},miscat:(d,b)=>{if(S.misCat===d.k)return;S.misCat=d.k;save();Sound.play('pick',{i:idx(b)});flow(renderMissioni)},
 showd:d=>{showDone[d.c]=!showDone[d.c];Sound.play(showDone[d.c]?'push':'back');flow(renderMissioni)},showf:d=>{showFut[d.c]=!showFut[d.c];Sound.play(showFut[d.c]?'push':'back');flow(renderMissioni)},
 chtog:d=>{const c=+d.c,o=S.chOpen[c]!==undefined?S.chOpen[c]:c===curCh();S.chOpen[c]=!o;save();Sound.play(o?'back':'push');flow(renderMissioni)},
 racc:d=>{scr.racc=scrollY;racc=d.k;Sound.play('push');renderRaccolta();enter('fwd');scrollTo(0,0);topbar(true)},raccback:()=>{racc=null;Sound.play('back');renderRaccolta();enter('back');scrollTo(0,scr.racc||0);topbar(true)},
 kmap:d=>go('mappa',{t:(XACT.find(z=>z[0]===d.k)||[0,d.k])[1],from:cur,kinds:[d.k]}),
 atab:(d,b)=>{if(S.autoTab===d.k)return;S.autoTab=d.k;save();Sound.play('pick',{i:idx(b)});swap(renderRaccolta,'atab')},aset:d=>{S.autoSet=S.autoSet===d.k?'':d.k;save();Sound.play(S.autoSet?'push':'back');flow(renderRaccolta)},
 vfound:d=>{lastT=d.id;const on=flip(S.found,d.id);if(on)delete S.plan['pt:'+d.id];Sound.play(on?'done':'todo');save();flow(renderAll,on?{}:{done:false,hold:0});reopen()},
 vplan:d=>{const on=flip(S.plan,'pt:'+d.id);Sound.play(on?'add':'todo');save();flow(renderAll,{hot:d.id,done:false,hold:0});reopen()||openPoint(MD.byId[d.id])},
 vopen:d=>deep(()=>openVehicle(MD.byId[d.id])),popen:d=>deep(()=>openPoint(MD.byId[d.id])),
 vmap:d=>go('mappa',{t:MD.byId[d.id][4],from:cur,pts:[d.id],focusPt:d.id}),
 mapback:()=>go(MV.ctx.from,undefined,'back'),ctxall:()=>{MV.ctx=null;MV.note='';MV.born=performance.now();Sound.play('back');renderBar();drawMap()},
 kind:(d,b)=>{const on=S.mapKinds[d.k]=!kindOn(MD.kinds.find(z=>z.k===d.k));save();Sound.play(on?'on':'off');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(on){MV.bornK=d.k;MV.born=performance.now()}drawMap()},
 plat:(d,b)=>{if(S.plat===d.k)return;S.plat=d.k;save();Sound.play('pick',{i:idx(b)});const sg=segSnap($('v-altro'));renderAltro();segPlay($('v-altro'),sg)},theme:(d,b)=>{if(S.theme===d.k)return;S.theme=d.k;save();Sound.play('pick',{i:idx(b)});const was=THEME,next=d.k==='auto'?(mqD.matches?'dark':'light'):d.k,sg=segSnap($('v-altro')),f=()=>{applyTheme();renderAltro()};if(was===next){f();segPlay($('v-altro'),sg)}else lightSwitch(f,b)},
 cheat:d=>{lastT=d.k;const on=flip(S.cheat,d.k);Sound.play(on?'done':'todo');save();flow(renderAltro)},
 req:(d,b)=>{const g=REQ.flatMap(x=>x.l).find(x=>x[0]===d.k);S.req[d.k]=Math.max(0,Math.min(g[2],(S.req[d.k]||0)+d.d*(g[2]>1000?g[2]/100:1)));const v=S.req[d.k],n=b.parentNode.querySelector('.num'),t=v.toLocaleString('it')+'/'+g[2].toLocaleString('it');if(n.textContent===t){Sound.play('none');anim(n,[{transform:'none'},{transform:'translateX(4px)'},{transform:'translateX(-3px)'},{transform:'none'}],{duration:180});return}n.textContent=t;anim(n,[{opacity:.2,transform:`translateY(${d.d>0?9:-9}px)`},{opacity:1,transform:'none'}],{duration:180});b.closest('.row').querySelector('.cmd').classList.toggle('full',v>=g[2]);Sound.play(v>=g[2]?'done':'tap');save()},
 snd:(d,b)=>{if(S.snd)Sound.play('off');S.snd=!S.snd;save();sw1(b,S.snd);if(S.snd)Sound.play('on')},replay:()=>Intro.start(true),intro:(d,b)=>{S.intro=!S.intro;save();sw1(b,S.intro);Sound.play(S.intro?'on':'off')},hap:(d,b)=>{S.hap=!S.hap;save();sw1(b,S.hap);Sound.play(S.hap?'on':'off')},
 login:()=>window.LeoSync&&LeoSync.login($('lgE').value,$('lgP').value).then(()=>renderAltro()),logout:()=>window.LeoSync&&LeoSync.logout().then(()=>renderAltro()),
 seed:()=>{const o=window.LEO_SEED;Object.assign(S.done,o.done);Object.assign(S.side,o.side);save();Sound.play('mission');toast('Progressi recuperati');renderAll()},
 import:()=>importOld($('impT').value),sheetx:()=>closeSheet()};
ACT.ptfound=ACT.vfound;ACT.ptplan=ACT.vplan;
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&ACT[b.dataset.a])ACT[b.dataset.a](b.dataset,b)});
$('fq').addEventListener('input',findRun);$('ff').onsubmit=e=>{e.preventDefault();$('fq').blur()};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(sheetOn())closeSheet();else closeFind()}});
addEventListener('resize',()=>{if(cur==='oggi')drawHero()});

/* ---------- foglio e avvisi ---------- */
let sheetBackTo=null,navDir=0,hush=0;
const lock=()=>document.documentElement.classList.toggle('lock',sheetOn()||$('find').classList.contains('on'));
/* schede dentro schede: si torna sempre indietro di un passo, nel punto esatto in cui eri */
let stack=[],curF=null,noT=0;
function deep(f){const inn=sheetOn()&&curF;if(inn)stack.push({f:curF,y:$('sheetBody').scrollTop});else stack=[];curF=f;noT=1;navDir=inn?1:0;f();navDir=0;noT=0;$('sheetBody').scrollTop=0}
function reopen(){if(!sheetOn()||!curF)return false;const f=curF,y=$('sheetBody').scrollTop,old=[...document.querySelectorAll('#sheetBody .btn')].map(b=>b.textContent);noT=2;f();noT=0;$('sheetBody').scrollTop=y;
 document.querySelectorAll('#sheetBody .btn').forEach((b,i)=>{if(old[i]!==undefined&&old[i]!==b.textContent){anim(b,[{transform:'scale(.94)'},{transform:'none'}],spring('pop'))}});return true}
function sheet(h){const was=sheetOn(),sh=$('sheet'),sb=$('sheetBody'),h0=was?sh.offsetHeight:0,top=was?sb.scrollTop:0;if(!noT){stack=[];curF=null}
 sb.innerHTML=(stack.length?`<button class="back" data-a="sback">${ic('back')}Indietro</button>`:'')+h;sh.classList.add('on');$('scrim').classList.add('on');lock();
 if(!was){toastOff();if(!hush)Sound.play('open');sheetBackTo=document.activeElement;sh.focus({preventScroll:true})}else if(navDir>0)Sound.play('push');sb.scrollTop=noT?0:top;
 if(was){const dh=sh.offsetHeight-h0;if(Math.abs(dh)>2)anim(sh,[{transform:`translateY(${dh}px)`},{transform:'none'}],spring('sheet'))}
 if(navDir)[...sb.children].slice(0,9).forEach((e,i)=>{if(!e.classList.contains('idc'))anim(e,[{opacity:0,transform:`translateX(${30*navDir}px)`},{opacity:1,transform:'none'}],{duration:340,delay:Math.min(i,5)*18})});
 const fresh=noT!==2;loadMap().then(()=>requestAnimationFrame(()=>drawMini(fresh)))}
function closeSheet(quiet){if(!sheetOn())return;if(!quiet)Sound.play('close');$('sheet').classList.remove('on');$('scrim').classList.remove('on');$('scrim').style.opacity='';$('sheet').style.transform='';lock();if(MV.sel){MV.sel=null;drawMap()}if(!quiet&&sheetBackTo&&document.contains(sheetBackTo))sheetBackTo.focus({preventScroll:true})}
$('scrim').onclick=()=>closeSheet();
/* il foglio segue il dito: frena verso l'alto, si chiude con un colpo deciso o oltre un terzo */
{const s=$('sheet'),sb=$('sheetBody');let y0=0,x0=0,ly=0,lt=0,v=0,dy=0,on=0;
 s.addEventListener('touchstart',e=>{if(e.touches.length>1){on=0;return}const t=e.touches[0];y0=ly=t.clientY;x0=t.clientX;lt=e.timeStamp;v=dy=0;on=e.target.closest('.grab')||sb.scrollTop<=0?1:0},{passive:true});
 s.addEventListener('touchmove',e=>{if(!on)return;const t=e.touches[0],d=t.clientY-y0;if(on===1){if(Math.hypot(d,t.clientX-x0)<7)return;if(d<=0||Math.abs(t.clientX-x0)>Math.abs(d)){on=0;return}on=2;y0=t.clientY;s.style.transition=$('scrim').style.transition='none'}
  e.preventDefault();dy=t.clientY-y0;const dt=Math.max(1,e.timeStamp-lt);v=v*.4+(t.clientY-ly)/dt*.6;ly=t.clientY;lt=e.timeStamp;const m=dy>0?dy:-Math.pow(-dy,.72);s.style.transform=`translateY(${m}px)`;$('scrim').style.opacity=Math.max(0,1-Math.max(0,dy)/s.offsetHeight)},{passive:false});
 const end=()=>{if(on!==2){on=0;return}on=0;s.style.transition=$('scrim').style.transition='';void s.offsetWidth;s.style.transform='';$('scrim').style.opacity='';if(v>.5||(dy>s.offsetHeight*.33&&v>-.2))closeSheet()};s.addEventListener('touchend',end);s.addEventListener('touchcancel',end)}
let toastT=null,undoFn=null;const toastOff=()=>$('toast').classList.remove('on');
function toast(m,fn){undoFn=fn;const t=$('toast'),was=t.classList.contains('on');$('toastT').textContent=m;$('toastB').style.display=fn?'':'none';t.classList.toggle('un',!!fn);t.classList.add('on');if(was)anim(t,[{scale:'.94'},{scale:'1'}],spring('pop'));clearTimeout(toastT);toastT=setTimeout(toastOff,fn?6000:2600)}
$('toastB').onclick=()=>{if(undoFn){undoFn();undoFn=null;Sound.play('todo')}toastOff()};
{const t=$('toast');let y0=null,d=0;t.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;d=0},{passive:true});t.addEventListener('touchmove',e=>{d=e.touches[0].clientY-y0;t.style.translate=`0 ${d>0?d:d*.2}px`},{passive:true});t.addEventListener('touchend',()=>{if(d>26)toastOff();setTimeout(()=>t.style.translate='',d>26?250:0)})}

/* fine capitolo: il rosa di "adesso" riempie lo schermo e richiama chi hai incontrato */
let finT=null;function finale(c,b){const w=[...new Set(CH[c].m.flatMap((_,i)=>mWho(c+'.'+i)))].filter(id=>id!=='jason'&&id!=='lucia').slice(0,8),f=$('finale'),r=b&&b.isConnected?b.getBoundingClientRect():{left:innerWidth/2,top:innerHeight*.6,width:0,height:0};
 f.style.setProperty('--fx',r.left+r.width/2+'px');f.style.setProperty('--fy',r.top+r.height/2+'px');
 $('finB').innerHTML=`<svg viewBox="0 0 58 58" aria-hidden="true"><path d="M13 31l11 11 21-25"/></svg><b>Capitolo ${c+1}<br>completato</b><em>${esc(CH[c].name)}</em>${w.length?`<span class="crew">${w.map((id,i)=>face(id).replace('style="',`style="--n:${i};`)).join('')}</span>`:''}`;
 f.classList.add('on');clearTimeout(finT);finT=setTimeout(finOff,4200)}
const finOff=()=>$('finale').classList.remove('on');$('finale').onclick=()=>{Sound.play('close');finOff()};

/* titolo compatto: quando scorri restano a portata il ritorno e la ricerca */
let barOn=false;function topbar(force){const on=cur!=='mappa'&&scrollY>190;if(on===barOn&&!force)return;const b=$('bar');if(on){const v=$('v-'+cur),h=v.querySelector('h1'),k=v.querySelector('.back');b.innerHTML=(k?`<button class="ib" data-a="${k.dataset.a}" aria-label="Indietro">${ic('back')}</button>`:'<span></span>')+`<button class="bt" data-a="totop" aria-label="Torna in cima">${esc(h?h.getAttribute('aria-label')||h.textContent:'')}</button><button class="ib" data-a="find" aria-label="Cerca">${ic('search')}</button>`}
 b.classList.toggle('on',on);b.inert=!on;b.toggleAttribute('aria-hidden',!on);barOn=on}
addEventListener('scroll',()=>topbar(),{passive:true});
/* tenere premuto + o − conta da solo */
{let h=null,r=null;const stop=()=>{clearTimeout(h);clearInterval(r)};document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a="req"]');stop();if(!b)return;h=setTimeout(()=>{r=setInterval(()=>ACT.req(b.dataset,b),85)},420)},{passive:true});['pointerup','pointercancel','scroll','blur'].forEach(n=>addEventListener(n,stop,{passive:true}))}

/* foto delle persone: restano sul dispositivo e sull'account, mai nel sito. Un tocco sul viso e basta. */
document.addEventListener('change',e=>{const i=e.target;if(!i.dataset||!i.dataset.foto||!i.files[0])return;const id=i.dataset.foto,im=new Image();im.onload=()=>{const m=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*m;c.height=im.height*m;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(im.src);
  sheet(`<h3>Tocca il viso di ${esc(pName(id))}</h3><button class="crop" aria-label="Tocca il viso"></button><div class="btns"><button class="btn soft" id="cropAll">Usa tutta la foto</button></div>`);const box=document.querySelector('.crop');box.append(c);
  const put=(x,y,z)=>{const o=document.createElement('canvas');o.width=o.height=168;o.getContext('2d').drawImage(c,Math.max(0,Math.min(c.width-z,x-z/2)),Math.max(0,Math.min(c.height-z,y-z/2)),z,z,0,0,168,168);S.foto[id]=o.toDataURL('image/jpeg',.75);save();Sound.play('snap');renderAll();curF=null;lastFace=null;deep(()=>openWho(id));flyFace()},mn=Math.min(c.width,c.height);
  box.onclick=ev=>{const r=c.getBoundingClientRect(),k=c.width/r.width;put((ev.clientX-r.left)*k,(ev.clientY-r.top)*k,mn*.42)};$('cropAll').onclick=()=>put(c.width/2,c.height/2,mn)};
 im.onerror=()=>toast('Questa immagine non si apre');im.src=URL.createObjectURL(i.files[0])});

/* ---------- avvio ---------- */
$('bar').inert=true;$('v-oggi').classList.add('on');document.querySelector('#tabs [data-t="oggi"]').classList.add('on');
document.body.dataset.v='oggi';applyTheme();renderOggi();if(document.documentElement.classList.contains('intro'))document.fonts.load('40px Leonida').finally(()=>Intro.start());else enter();
