/* Navigazione, aspetto, azioni */
const VIEWS={oggi:renderOggi,missioni:renderMissioni,raccolta:renderRaccolta,altro:renderAltro};
const TABS=[['oggi','Oggi'],['missioni','Missioni'],['mappa','Mappa'],['raccolta','Raccolta']];
let cur='oggi',prevView='oggi',THEME='light';
const scr={};

/* chiaro di giorno, scuro quando il telefono passa allo scuro */
const mqD=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){THEME=S.theme==='auto'?(mqD.matches?'dark':'light'):S.theme;document.documentElement.dataset.theme=THEME;VST=PAL[THEME];vtc.clear();heroK='';
 document.querySelector('meta[name=theme-color]').content=THEME==='dark'?'#110f1c':'#f7f2f6';drawMap();if(cur==='oggi')drawHero()}
mqD.addEventListener('change',applyTheme);

$('tabs').innerHTML=TABS.map(([k,n])=>`<button data-t="${k}">${ic(k)}<span>${n}</span></button>`).join('');
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;closeFind();
 if(t===cur){closeSheet();if(t==='raccolta'&&racc){racc=null;enter('back');renderRaccolta()}else if(t!=='mappa')scrollTo({top:0,behavior:'smooth'});return}
 if(t==='raccolta')racc=null;go(t)};
function enter(dir){const v=$('v-'+cur);v.classList.remove('in','fwd','back');void v.offsetWidth;v.classList.add('in');if(dir)v.classList.add(dir);clearTimeout(enter.t);enter.t=setTimeout(()=>v.classList.remove('in','fwd','back'),700)}
function go(v,opt,dir){closeSheet(true);closeFind();lastT='';scr[cur]=scrollY;const same=v===cur;if(!same)prevView=cur;cur=v;document.body.dataset.v=v;Sound.play('pick');
 document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));
 document.querySelectorAll('#tabs button').forEach(b=>{const on=b.dataset.t===v;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 if(v==='mappa'){mapEnter(opt===undefined?ctxFromView(prevView):opt);return}
 render(v);if(!same)enter(dir);scrollTo(0,dir==='back'?scr[v]||0:0)}
function render(v){if(VIEWS[v])VIEWS[v]()}
function renderAll(){render(cur);if(cur==='mappa'){renderBar();drawMap()}if($('find').classList.contains('on'))findRun()}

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
const sheetOn=()=>$('sheet').classList.contains('on');
const flip=(o,k)=>{o[k]=!o[k];if(!o[k])delete o[k];return!!o[k]};
const ACT={
 find:()=>openFind(),findx:()=>{Sound.play('close');closeFind()},hint:d=>{$('fq').value=d.k;Sound.play('pick');findRun()},
 findmap:()=>{const q=$('fq').value;go('mappa',null);loadMap().then(()=>search(q))},
 place:d=>{go('mappa',null);loadMap().then(()=>search(d.k))},
 menu:()=>openMenu(),more:d=>{S.more=d.k;save();const f=cur;go('altro',undefined,'fwd');if(f!=='altro')prevView=f},altroback:()=>go(prevView==='altro'?'oggi':prevView,undefined,'back'),
 mdone:d=>toggleMission(d.k),mopen:d=>openMission(d.k),
 idone:d=>{toggleDone(d.id);if(sheetOn())openItem(d.id)},iplan:d=>{togglePlan(d.id);openItem(d.id)},iopen:d=>openItem(d.id),
 reveal:d=>{S.rev[d.id]=1;save();renderAll();openItem(d.id)},
 imap:d=>{const it=IT[d.id];go('mappa',{t:it.n,from:cur,items:[it],focus:d.id})},
 tomap:()=>go('mappa'),toside:()=>{S.misTab='secondarie';S.misCat='tutte';go('missioni')},
 mistab:d=>{S.misTab=d.k;save();Sound.play('pick');renderMissioni();scrollTo(0,0)},miscat:d=>{S.misCat=d.k;save();Sound.play('pick');renderMissioni()},
 showd:d=>{showDone[d.c]=!showDone[d.c];Sound.play('tap');renderMissioni()},showf:d=>{showFut[d.c]=!showFut[d.c];Sound.play('tap');renderMissioni()},
 chtog:d=>{const c=+d.c,o=S.chOpen[c]!==undefined?S.chOpen[c]:c===curCh();S.chOpen[c]=!o;save();Sound.play(o?'close':'open');renderMissioni()},
 racc:d=>{scr.racc=scrollY;racc=d.k;Sound.play('open');renderRaccolta();enter('fwd');scrollTo(0,0)},raccback:()=>{racc=null;Sound.play('close');renderRaccolta();enter('back');scrollTo(0,scr.racc||0)},
 kmap:d=>go('mappa',{t:(XACT.find(z=>z[0]===d.k)||[0,d.k])[1],from:cur,kinds:[d.k]}),
 atab:d=>{S.autoTab=d.k;save();Sound.play('pick');renderRaccolta()},aset:d=>{S.autoSet=S.autoSet===d.k?'':d.k;save();Sound.play(S.autoSet?'open':'close');renderRaccolta()},
 vfound:d=>{lastT=d.id;const on=flip(S.found,d.id);if(on)delete S.plan['pt:'+d.id];Sound.play(on?'done':'todo');save();renderAll();if(sheetOn())openPoint(MD.byId[d.id])},
 vplan:d=>{const on=flip(S.plan,'pt:'+d.id);Sound.play(on?'add':'todo');save();renderAll();openPoint(MD.byId[d.id])},
 vopen:d=>openVehicle(MD.byId[d.id]),popen:d=>openPoint(MD.byId[d.id]),
 vmap:d=>go('mappa',{t:MD.byId[d.id][4],from:cur,pts:[d.id],focusPt:d.id}),
 mapback:()=>go(MV.ctx.from,undefined,'back'),ctxall:()=>{MV.ctx=null;MV.note='';Sound.play('close');renderBar();drawMap()},
 kind:d=>{S.mapKinds[d.k]=!kindOn(MD.kinds.find(z=>z.k===d.k));save();Sound.play('pick');openLayers();drawMap()},
 plat:d=>{S.plat=d.k;save();Sound.play('pick');renderAltro()},theme:d=>{S.theme=d.k;save();Sound.play('pick');applyTheme();renderAltro()},
 cheat:d=>{lastT=d.k;const on=flip(S.cheat,d.k);Sound.play(on?'done':'todo');save();renderAltro()},
 req:d=>{const g=REQ.flatMap(x=>x.l).find(x=>x[0]===d.k);S.req[d.k]=Math.max(0,Math.min(g[2],(S.req[d.k]||0)+d.d*(g[2]>1000?g[2]/100:1)));Sound.play('tap');save();renderAltro()},
 snd:()=>{S.snd=!S.snd;save();renderAltro();if(S.snd)Sound.play('glass')},hap:()=>{S.hap=!S.hap;save();renderAltro();if(S.hap)Sound.play('add')},
 login:()=>window.LeoSync&&LeoSync.login($('lgE').value,$('lgP').value).then(()=>renderAltro()),logout:()=>window.LeoSync&&LeoSync.logout().then(()=>renderAltro()),
 seed:()=>{const o=window.LEO_SEED;Object.assign(S.done,o.done);Object.assign(S.side,o.side);save();Sound.play('goal');toast('Progressi recuperati');renderAll()},
 import:()=>importOld($('impT').value),sheetx:()=>closeSheet()};
ACT.ptfound=ACT.vfound;ACT.ptplan=ACT.vplan;
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&ACT[b.dataset.a])ACT[b.dataset.a](b.dataset)});
$('fq').addEventListener('input',findRun);$('ff').onsubmit=e=>{e.preventDefault();$('fq').blur()};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(sheetOn())closeSheet();else closeFind()}});
addEventListener('resize',()=>{if(cur==='oggi')drawHero()});

/* ---------- foglio e avvisi ---------- */
let sheetBackTo=null;
function sheet(h){const was=sheetOn();const top=was?$('sheetBody').scrollTop:0;$('sheetBody').innerHTML=h;$('sheet').classList.add('on');$('scrim').classList.add('on');if(!was){Sound.play('open');sheetBackTo=document.activeElement}$('sheetBody').scrollTop=top}
function closeSheet(quiet){if(!sheetOn())return;if(!quiet)Sound.play('close');$('sheet').classList.remove('on');$('scrim').classList.remove('on');$('sheet').style.transform='';if(MV.sel){MV.sel=null;drawMap()}if(!quiet&&sheetBackTo&&document.contains(sheetBackTo))sheetBackTo.focus({preventScroll:true})}
$('scrim').onclick=()=>closeSheet();
{let y0=null,dy=0;const s=$('sheet');s.addEventListener('touchstart',e=>{y0=$('sheetBody').scrollTop<=0?e.touches[0].clientY:null;dy=0},{passive:true});
 s.addEventListener('touchmove',e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>0){s.style.transition='none';s.style.transform=`translateY(${dy}px)`}},{passive:true});
 s.addEventListener('touchend',()=>{s.style.transition='';s.style.transform='';if(dy>80)closeSheet();y0=null;dy=0})}
let toastT=null,undoFn=null;
function toast(m,fn){undoFn=fn;$('toastT').textContent=m;$('toastB').style.display=fn?'':'none';$('toast').classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('on'),fn?6000:2600)}
$('toastB').onclick=()=>{if(undoFn){undoFn();undoFn=null;Sound.play('todo')}$('toast').classList.remove('on')};
let dcT=null;function doneCard(n){$('doneS').textContent=n;$('doneCard').classList.add('on');clearTimeout(dcT);dcT=setTimeout(()=>$('doneCard').classList.remove('on'),1300)}

/* ---------- avvio ---------- */
$('v-oggi').classList.add('on');document.querySelector('#tabs [data-t="oggi"]').classList.add('on');
applyTheme();renderOggi();enter();
