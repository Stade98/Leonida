/* Il cielo di Leonida. I titoli sono lo skyline: lettere-torre che salgono dall'orizzonte, ogni scheda ha la sua ora. */
'use strict';
const HGT=[1,.91,.96,.88,.985,.93,.9,.97,.94,1,.89,.95,.92];
/* disegna una parola larga w e alta h pixel; le aste si allungano, lo spessore no */
function towerPath(word,w,h){const g=[...word.toUpperCase()].map(c=>TOWER[c]).filter(Boolean),tot=g.reduce((a,x)=>a+x[0],0)-44,k=w/tot,U=h/k,out=[];let x=-22;
 g.forEach((gl,i)=>{const dy=Math.max(0,U*(g.length>2?HGT[(i+g.length)%13]:1)-720);let d='';gl[1].forEach(r=>{for(let j=0;j<r.length;j+=2){const px=(r[j]+x)*k,py=h-(r[j+1]+(r[j+1]>505?dy:0))*k;d+=(j?'L':'M')+px.toFixed(1)+' '+py.toFixed(1)}d+='Z'});out.push({d,x0:x*k,x1:(x+gl[0])*k});x+=gl[0]});return out}
function tower(word,label){const w=Math.min(innerWidth,620)-32,n=[...word].length,h=n>10?124:n>8?150:n>5?172:188;return`<h1 class="tw" aria-label="${esc(label||word)}"><svg viewBox="0 0 ${w} ${h}" height="${h}" aria-hidden="true">${towerPath(word,w,h).map(p=>`<path d="${p.d}"/>`).join('')}</svg></h1>`}
/* sette fasce, dall'alto all'orizzonte, poi il sole */
const SKIES={
 alba:['#232357','#4a3a86','#8b55a0','#d9709f','#ff9391','#ffbb92','#ffdcae','#fff0c9'],
 giorno:['#0b6780','#138697','#2ea6aa','#62c0b7','#9bd7c5','#cdebcf','#ffeec6','#ffd35c'],
 oro:['#15506e','#2b7c8d','#79a99b','#d3b981','#ffb063','#ff8f5e','#ffc07a','#ffe07a'],
 tramonto:['#2f1a5e','#6a2478','#a92e83','#e0457f','#ff6d6a','#ff9c5f','#ffcb74','#ffe9a0'],
 notte:['#0d0b2b','#19114a','#341a63','#5d2475','#8f2f7f','#cf5a83','#ffb18f','#ffe3b8']};
/* di giorno le lettere sono chiare: l'orizzonte si scurisce per farle leggere */
const BASSO={alba:['#ff8278','#ee5f74'],giorno:['#4fb3ad','#1f97a0'],oro:['#fb7d50','#e85f4c'],tramonto:['#ff7f58','#ee5d55'],notte:['#c04f80','#a03a7c']};
const FASCE=[27,20,16,13,10,8,6];
const hourSky=()=>{const h=new Date().getHours();return h<5||h>=21?'notte':h<9?'alba':h<16?'giorno':h<19?'oro':'tramonto'};
const VSKY={oggi:hourSky,missioni:()=>'alba',persone:()=>'oro',raccolta:()=>'tramonto',altro:()=>'notte',mappa:hourSky};
const SUN={oggi:[72,36],missioni:[20,50],persone:[56,26],raccolta:[34,56],altro:[80,58],mappa:[72,36]};
let skyNow='';
function setSky(v){const s=$('sky');if(!s.firstChild)s.innerHTML=FASCE.map(f=>`<i style="flex-grow:${f}"></i>`).join('')+'<b></b>';const k=(VSKY[v]||hourSky)(),c=THEME==='light'&&v!=='oggi'?[...SKIES[k].slice(0,5),...BASSO[k],k==='notte'?'#9a7fe0':'#ff9238']:SKIES[k],[x,y]=SUN[v]||SUN.oggi;
 [...s.children].forEach((e,i)=>{if(i<7){e.style.backgroundColor=c[i];e.style.transitionDelay=(6-i)*32+'ms'}else{e.style.backgroundColor=c[7];e.style.left=x+'%';e.style.top=y+'%'}});
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=v==='mappa'?(THEME==='dark'?'#160d1d':'#fbe3e4'):c[0];
 if(skyNow&&skyNow!==v+k&&!RM())[...s.children].slice(0,7).forEach((e,i)=>anim(e,[{flexGrow:FASCE[i]*(i%2?.35:1.7)},{flexGrow:FASCE[i]}],{duration:760,delay:(6-i)*26,easing:OUT}));skyNow=v+k}
/* le torri salgono una dopo l'altra */
function rise(delay=0){const v=$('v-'+cur),p=v?v.querySelectorAll('.tw path'):[];if(RM())return;p.forEach((e,i)=>anim(e,[{transform:'translateY(105%)'},{transform:'none'}],spring('sheet',{delay:delay+i*Math.min(34,220/p.length)})))}
addEventListener('scroll',()=>{const b=$('sky').lastChild;if(b&&scrollY<300)b.style.translate=`-50% calc(-50% + ${scrollY*.55}px)`},{passive:true});
