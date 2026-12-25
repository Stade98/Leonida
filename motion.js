/* Movimento. Molle vere al posto di curve a occhio, e ogni elemento che cambia posto ci arriva invece di saltarci. */
'use strict';
const RMQ=matchMedia('(prefers-reduced-motion: reduce)'),RM=()=>RMQ.matches;
const SP=(()=>{const ok=window.CSS&&CSS.supports('transition-timing-function','linear(0,1)');
 const mk=(resp,bounce,fb)=>{const w=2*Math.PI/resp,z=1-bounce,wd=w*Math.sqrt(1-z*z||1e-9),d=6.2/(z*w),n=36,p=[];for(let i=0;i<=n;i++){const t=d*i/n;p.push(i===n?1:+(1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z*w/wd*Math.sin(wd*t))).toFixed(4))}return{e:ok?`linear(${p.join(',')})`:fb,d:Math.round(d*1000)}};
 return{press:mk(.3,.38,'cubic-bezier(.3,1.5,.5,1)'),move:mk(.38,.14,'cubic-bezier(.22,1.08,.36,1)'),sheet:mk(.42,.1,'cubic-bezier(.22,1.04,.36,1)'),pop:mk(.36,.42,'cubic-bezier(.3,1.6,.5,1)')}})();
for(const k in SP){document.documentElement.style.setProperty('--sp-'+k,SP[k].e);document.documentElement.style.setProperty('--sp-'+k+'-d',SP[k].d+'ms')}
const OUT='cubic-bezier(.22,1,.36,1)';
/* animazione che non lascia tracce; con "riduci movimento" restano solo le dissolvenze */
function anim(el,kf,o={}){if(!el||!el.animate)return null;if(RM()){if(!kf.some(k=>'opacity' in k))return null;kf=kf.map(k=>({opacity:k.opacity==null?1:k.opacity}));o={...o,duration:160,delay:0,easing:'linear'}}
 return el.animate(kf,{duration:240,easing:OUT,fill:'backwards',...o})}
const spring=(k,o={})=>({duration:SP[k].d,easing:SP[k].e,...o});

/* pressione: risponde subito, anche a un tocco velocissimo; se scorri la pagina si annulla */
{let el=null,x=0,y=0,t=0;const up=()=>{if(!el)return;const e=el,w=Math.max(0,90-(performance.now()-t));el=null;setTimeout(()=>e.classList.remove('dn'),w)};
 document.addEventListener('pointerdown',e=>{up();if(e.button)return;const b=e.target.closest('button,label.btn,a.btn,summary');if(!b||b.disabled)return;el=b;x=e.clientX;y=e.clientY;t=performance.now();b.classList.add('dn')},{passive:true});
 document.addEventListener('pointermove',e=>{if(el&&Math.hypot(e.clientX-x,e.clientY-y)>12)up()},{passive:true});
 ['pointerup','pointercancel','blur'].forEach(n=>addEventListener(n,up,{passive:true}))}

/* ---------- FLIP: confronta la pagina prima e dopo ---------- */
const FK='.row,.sechead,.chaph,.more,.golink,.recap li,.hero,.foot,.empty,.warn,.field,.now,.tip';
const fkey=e=>{const c=e.classList;if(c.contains('row')){const b=e.querySelector('[data-id],[data-k],[data-c]');return b?'r:'+(b.dataset.id||b.dataset.k):'r:'+e.textContent.slice(0,40)}
 if(c.contains('sechead'))return's:'+(e.querySelector('h2')||e).textContent;if(c.contains('chaph'))return'c:'+(e.dataset.c||e.dataset.k);if(e.dataset&&e.dataset.a)return'b:'+e.dataset.a+(e.dataset.c||'');
 if(e.tagName==='LI'){const b=e.querySelector('[data-k]');return'l:'+(b?b.dataset.k:'')}return'x:'+c[0]};
const near=r=>r.bottom>-60&&r.top<innerHeight+60;
function snapAll(root){const m=new Map(),n={};root.querySelectorAll(FK).forEach(e=>{let k=fkey(e);n[k]=(n[k]||0)+1;if(n[k]>1)k+='#'+n[k];m.set(k,{e,r:e.getBoundingClientRect(),open:e.parentNode.classList.contains('open')})});return m}
const segSnap=root=>{const m={};root.querySelectorAll('.seg').forEach(s=>{const b=s.querySelector('.on');if(b)m[b.dataset.a]={x:b.offsetLeft,w:b.offsetWidth}});return m};
/* il cursore dei selettori scivola da una voce all'altra */
function segPlay(root,old){root.querySelectorAll('.seg').forEach(s=>{const b=s.querySelector('.on'),o=b&&old[b.dataset.a];if(!o||(Math.abs(o.x-b.offsetLeft)<1))return;if(RM())return;try{b.animate([{transform:`translateX(${o.x-b.offsetLeft}px)`,width:o.w+'px'},{transform:'none',width:b.offsetWidth+'px'}],{...spring('move'),pseudoElement:'::before'});if(!s.classList.contains('chips')){const cs=getComputedStyle(s).color;b.animate([{color:cs},{color:cs,offset:.25},{color:getComputedStyle(b).color}],{duration:210});const p=[...s.children].find(x=>Math.abs(x.offsetLeft-o.x)<2);if(p&&p!==b)p.animate([{color:getComputedStyle(b).color},{color:getComputedStyle(p).color}],{duration:170})}}catch(e){}})}
const ghosts=()=>$('ghosts');
function ghost(e,r,z){let g=e;if(e.tagName==='LI'){g=document.createElement('ol');g.className='recap';g.append(e)}g.querySelectorAll('.did svg').forEach(x=>x.style.animation='none');g.classList.add('ghost');Object.assign(g.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',margin:0,zIndex:z||1});g.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));g.setAttribute('aria-hidden','true');ghosts().appendChild(g);return g}
function flow(fn,o={}){const root=$('v-'+cur);if(cur==='mappa'||!root){fn();return}
 const A=snapAll(root),sg=segSnap(root),hot=o.hot||lastT,y0=scrollY;fn();if($('v-'+cur)!==root)return;
 const Bm=snapAll(root);let hold=0;
 A.forEach((a,k)=>{const b=Bm.get(k),out=!b||(k.includes(hot)&&hot&&!near(b.r));if(!out||!near(a.r)||k==='x:now'||(o.skip&&o.skip(k)))return;
  const g=ghost(a.e,a.r),mine=hot&&k==='r:'+hot;
  if(mine){const c=g.querySelector('.chk'),keep=o.done!==false&&(!b||b.e.classList.contains('done'));if(c&&keep){c.classList.add('on','pop');c.classList.remove('plan')}hold=o.hold!=null?o.hold:300;
   const q=anim(g,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX(36px)'}],{duration:240,delay:hold,easing:'cubic-bezier(.4,0,.7,.2)',fill:'both'});q?q.onfinish=()=>g.remove():g.remove()}
  else{const q=anim(g,[{opacity:1},{opacity:0}],{duration:130,easing:'linear',fill:'both'});q?q.onfinish=()=>g.remove():g.remove()}});
 let n=0;const late=hold?hold+90:0;
 Bm.forEach((b,k)=>{if(!near(b.r)&&!(A.get(k)&&near(A.get(k).r)))return;const a=A.get(k);if(o.skip&&o.skip(k))return;
  if(a){const dy=a.r.top-b.r.top,dx=a.r.left-b.r.left;if(Math.abs(dy)>innerHeight*1.1){anim(b.e,[{opacity:0},{opacity:1}],{duration:200,delay:late});return}
   if(Math.abs(dy)>1||Math.abs(dx)>1)anim(b.e,[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],spring('move',{delay:late}));
   if(k[0]==='c'&&a.open!==b.open)anim(b.e.querySelector('.turn'),[{transform:`rotate(${a.open?90:0}deg)`},{transform:`rotate(${b.open?90:0}deg)`}],spring('move'))}
  else if(k!=='x:now')anim(b.e,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320,delay:late+Math.min(n++,8)*26})});
 segPlay(root,sg);if(hot&&!A.has('r:'+hot))0;setTimeout(()=>{lastT=''},0)}
/* cambio di scheda interna: il contenuto entra dal lato giusto */
function swap(fn,act){const root=$('v-'+cur),sg=segSnap(root);fn();const b=root.querySelector(`.seg [data-a="${act}"].on`),o=sg[act],d=b&&o&&b.offsetLeft<o.x?-1:1;segPlay(root,sg);if(!b)return;let e=b.parentNode,i=0;while((e=e.nextElementSibling)&&i<14){anim(e,[{opacity:.12,transform:`translateX(${26*d}px)`},{opacity:1,transform:'none'}],{duration:300,delay:Math.min(i++,6)*12})}}

/* il volto toccato vola nella scheda della persona */
let lastFace=null;
function flyFace(){const o=lastFace,t=document.querySelector('#sheetBody .idc .face');lastFace=null;if(!t)return;
 if(!o||RM()){anim(t,[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'none'}],spring('pop'));return}
 const sh=$('sheet'),L=sh.offsetLeft,Tp=innerHeight-sh.offsetHeight,r={x:L,y:Tp};let e=t;while(e&&e!==sh){r.x+=e.offsetLeft;r.y+=e.offsetTop;e=e.offsetParent}
 const g=t.cloneNode(true);Object.assign(g.style,{position:'fixed',left:r.x+'px',top:r.y+'px',margin:0,zIndex:95,pointerEvents:'none'});document.body.appendChild(g);t.style.opacity=0;if(o.el)o.el.style.opacity=0;
 const k=o.w/t.offsetWidth,q=g.animate([{transform:`translate(${o.x+o.w/2-r.x-t.offsetWidth/2}px,${o.y+o.w/2-r.y-t.offsetHeight/2}px) scale(${k})`},{transform:'none'}],spring('sheet'));
 const end=()=>{t.style.opacity='';if(o.el)o.el.style.opacity='';g.remove()};q.onfinish=end;q.oncancel=end}

/* la missione chiusa scivola giù nella storia e lascia il posto alla prossima */
function cardAway(old,r){const li=$('v-oggi').querySelectorAll('.recap li'),last=li[li.length-1],nw=$('v-oggi').querySelector('.now');if(!old)return;const g=ghost(old,r,3);
 const f=last&&last.querySelector('.face,.fs'),q=f?f.getBoundingClientRect():{left:r.left,top:r.bottom,width:52,height:52},dx=q.left+26-(r.left+r.width/2),dy=q.top+26-(r.top+r.height/2),s=52/Math.max(r.width,1);
 if(RM()){const a=anim(g,[{opacity:1},{opacity:0}],{fill:'both'});a?a.onfinish=()=>g.remove():g.remove();return}
 [...g.children].forEach(c=>c.animate([{opacity:1},{opacity:0}],{duration:170,fill:'both'}));
 g.animate([{transform:'none',borderRadius:'0 0 92px 0',opacity:1,backgroundColor:'#ff5c97'},{backgroundColor:'#ffd98a',offset:.3},{transform:`translate(${dx}px,${dy}px) scale(${s},${52/r.height})`,borderRadius:'50%',opacity:1,offset:.86,backgroundColor:'#ffd98a'},{transform:`translate(${dx}px,${dy}px) scale(${s*.6},${52/r.height*.6})`,borderRadius:'50%',opacity:0}],{duration:560,easing:'cubic-bezier(.5,0,.15,1)',fill:'both'}).onfinish=()=>g.remove();
 if(nw){[...nw.children].forEach((c,i)=>anim(c,[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:420,delay:230+i*45}));nw.querySelectorAll('.ppl .face').forEach((e,i)=>anim(e,[{transform:'scale(.6)',opacity:0},{transform:'none',opacity:1}],spring('pop',{delay:260+i*60})))}
 if(last){anim(last,[{opacity:0},{opacity:1}],{duration:220,delay:440});anim(last.querySelector('.face,.fs'),[{transform:'scale(.72)'},{transform:'none'}],spring('pop',{delay:470}))}}

/* cambio luce: il nuovo tema si apre dal punto toccato */
function lightSwitch(fn,el){if(!document.startViewTransition||RM()){fn();return}const r=el?el.getBoundingClientRect():{left:innerWidth/2,top:0,width:0,height:0},x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 document.documentElement.classList.add('vt');const t=document.startViewTransition(fn);t.ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:480,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});t.finished.finally(()=>document.documentElement.classList.remove('vt'))}

/* consigli e sezioni a scomparsa: si aprono in altezza, senza scatto */
document.addEventListener('click',e=>{const s=e.target.closest('summary');if(!s||RM())return;e.preventDefault();const d=s.parentNode;if(d._a)return;const h0=d.offsetHeight,op=!d.open;Sound.play('tap');if(op)d.open=true;const h1=op?d.offsetHeight:s.offsetHeight;d.style.overflow='hidden';
 d._a=d.animate([{height:h0+'px'},{height:h1+'px'}],{duration:op?300:200,easing:OUT});[...d.children].forEach(c=>{if(c!==s)c.animate(op?[{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}]:[{opacity:1},{opacity:0}],{duration:op?300:140,easing:OUT,fill:op?'none':'forwards'})});
 d._a.onfinish=()=>{d.style.overflow='';d._a=null;if(!op){d.open=false;[...d.children].forEach(c=>c.getAnimations&&c.getAnimations().forEach(a=>a.cancel()))}}});
