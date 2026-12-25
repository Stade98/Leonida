/* Apertura: il cielo si apre a fasce, LEONIDA sale dall'acqua, poi si entra nella O. */
'use strict';
const Intro=(()=>{const box=$('intro'),cv0=$('introCv');let cv=cv0,gl,U={},state='',t0=0,lat=0,raf=0,to=0,passed=false,O=[0,0];
 const FS=`precision highp float;uniform vec2 R;uniform float T,F,I;uniform sampler2D M;uniform vec2 O;uniform float X[8];uniform float G[7];uniform vec3 C[8];
 const float HZ=-.40;const float LW=.85;const float LH=.98;
 float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y)-.5;}
 float sp(float x){return x<=0.?0.:1.-exp(-6.2*x)*(cos(7.5*x)+.62*sin(7.5*x));}
 float word(vec2 p){vec2 u=vec2((p.x+LW*.5)/LW,(p.y-HZ)/LH);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.4)return 0.;float r=0.;for(int i=0;i<7;i++)if(u.x>=X[i]&&u.x<X[i+1])r=G[i];u.y+=(1.-r)*1.05;if(r>1.)u.y=max(u.y,.006);if(u.y>1.)return 0.;return texture2D(M,vec2(u.x,1.-u.y)).r;}
 vec2 sunp(){return vec2(O.x,HZ-.26+.80*smoothstep(.45,2.0,T));}
 float sun(vec2 p){return smoothstep(.232,.229,length(p-sunp()));}
 vec3 sky(vec2 p){float y=p.y-HZ,a=0.,b;vec3 c=C[0]*smoothstep(1.15,1.6,T);float H[7];H[0]=.055;H[1]=.075;H[2]=.10;H[3]=.13;H[4]=.17;H[5]=.23;H[6]=2.;
  for(int i=0;i<7;i++){b=H[i]*sp((T-.30-.15*float(i))*1.25);if(y>=a&&y<a+b){c=i==0?C[6]:i==1?C[5]:i==2?C[4]:i==3?C[3]:i==4?C[2]:i==5?C[1]:C[0];}a+=b;}return c;}
 vec3 scene(vec2 p,out float w){w=word(p);vec3 c=mix(sky(p),C[7],sun(p));return mix(c,vec3(.075,.035,.105),w);}
 void main(){vec2 p=(gl_FragCoord.xy-.5*R)/min(R.x,R.y*.62);float k=smoothstep(2.12,2.98,T);float Z=1.+.05*T+pow(k,3.2)*95.;vec2 c0=O;p=c0+(p-c0*(1.-smoothstep(1.9,2.62,T)))/Z;
  float q=exp(-T*7.)*step(0.,T)+exp(-(T-2.32)*8.)*step(2.32,T);p+=.010*q*vec2(sin(T*91.),cos(T*83.))/Z;
  float w;vec3 c;float d=HZ-p.y;
  if(d<0.){c=scene(p,w);vec2 s=sunp(),v=(s-p)/22.;vec2 r=p+v*h1(gl_FragCoord.xy+T);float L=0.;for(int i=0;i<22;i++){L+=(1.-word(r))*smoothstep(.30,.05,length(r-s))*step(HZ,r.y);r+=v;}L/=22.;c+=C[6]*L*L*2.6*smoothstep(.7,1.7,T)*(1.-.55*w);}
  else{float f=d*9.;float per=log(1.+d*16.);vec2 m=vec2(p.x+(vn(vec2(p.x*2.5+T*.35,per*17.-T*2.3))+.55*vn(vec2(p.x*6.-T*.5,per*37.-T*3.4)))*(.012+d*.17),0.);m.y=HZ+d*1.35;c=scene(m,w)*mix(vec3(.80,.62,.86),vec3(.30,.18,.42),clamp(d*1.7,0.,1.));float g=smoothstep(.27,.42,vn(vec2(p.x*7.,per*46.-T*3.)));c+=C[6]*g*.5*exp(-abs(p.x-O.x)*(5.-3.*min(1.,d*2.)))*smoothstep(.9,1.7,T)*(1.-w);w=0.;}
  float line=exp(-abs(p.y-HZ)*mix(900.,26.,clamp(q,0.,1.)))*(I*(.55+.45*sin(F*2.4))*smoothstep(.46*(.35+.65*min(1.,F)),0.,abs(p.x))+q*2.2+.25*smoothstep(0.,.3,T)*(1.-smoothstep(1.4,2.,T)));c+=mix(C[4],C[7],.55)*line;
  c=mix(c,vec3(1.,.95,.86),.55*exp(-(T-2.32)*(T-2.32)*70.)*step(.01,T));
  c+=(h1(gl_FragCoord.xy*.7+T)-.5)*.035;
  float hole=smoothstep(2.38,2.78,T)*(1.-w)*step(0.,-d+.0)*step(abs(p.x-O.x),.030);hole=max(hole,smoothstep(2.82,3.0,T));
  gl_FragColor=vec4(c,1.)*(1.-hole);}`;
 const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
 const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
 function setup(){if(gl){const n=cv.cloneNode();cv.replaceWith(n);cv=n}gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});if(!gl)return false;
  const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,VS));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);
  ['R','T','F','I','M','O','X','G','C'].forEach(n=>U[n]=gl.getUniformLocation(P,n));
  const N=1024,m=document.createElement('canvas');m.width=m.height=N;const g=m.getContext('2d'),L=towerPath('LEONIDA',N,N*.98);g.fillStyle='#000';g.fillRect(0,0,N,N);g.fillStyle='#fff';g.translate(0,N*.02);L.forEach(p=>g.fill(new Path2D(p.d),'evenodd'));
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.uniform1fv(U.X,[0,...L.slice(0,6).map(p=>p.x1/N),1.001]);const o=L[2];O=[((o.x0+o.x1)/2/N-.5)*.85,.04];gl.uniform2f(U.O,O[0],O[1]);gl.uniform3fv(U.C,SKIES.tramonto.flatMap(hex));size();return true}
 function size(){const d=Math.min(devicePixelRatio||1,1.6);cv.width=innerWidth*d;cv.height=innerHeight*d;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height)}
 const sp=x=>x<=0?0:1-Math.exp(-5.2*x)*(Math.cos(6.4*x)+.7*Math.sin(6.4*x));
 function draw(T,F,I){gl.uniform1f(U.T,T);gl.uniform1f(U.F,F);gl.uniform1f(U.I,I);gl.uniform1fv(U.G,[0,1,2,3,4,5,6].map(i=>sp((T-.62-i*.115)*1.15)));gl.drawArrays(gl.TRIANGLES,0,3)}
 let f0=0;function loop(now){f0=f0||now;const F=(now-f0)/1000,T=state==='play'?(now-t0)/1000-lat:-1;draw(state==='play'?T:-1,F,state==='wait'?1:Math.max(0,1-T*3));
  if(T>2.42&&!passed)reveal();if(T>3.02){end();return}raf=requestAnimationFrame(loop)}
 function reveal(){passed=true;document.documentElement.classList.remove('intro');setSky(cur);rise(60);const v=$('v-'+cur).children;[...v].slice(1,7).forEach((e,i)=>anim(e,[{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:520,delay:240+i*55}))}
 function end(){cancelAnimationFrame(raf);clearTimeout(to);box.classList.remove('on','ask');if(!passed)reveal();state='';const x=gl&&gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()}
 function go(){if(state==='play')return;clearTimeout(to);box.classList.remove('ask');lat=Sound.opening()||0;state='play';t0=performance.now();buzz([14,300,6,140,6,140,6,140,6,140,6,140,6,500,22])}
 function skip(){Sound.hush();box.animate([{opacity:1},{opacity:0}],{duration:220}).onfinish=end;state='skip'}
 function start(force){try{if(RM()||(!force&&(S.intro===false||sessionStorage.leo_in))){document.documentElement.classList.remove('intro');rise();return}sessionStorage.leo_in=1;
   if(!setup())throw 0;passed=false;f0=0;state='wait';box.classList.add('on');document.documentElement.classList.add('intro');raf=requestAnimationFrame(loop);
   const ready=S.snd===false?Promise.resolve():Sound.loadOpening().catch(()=>{});
   ready.then(()=>{if(state!=='wait')return;const a=S.snd!==false&&Sound.ctx();if(!a||a.state==='running'){setTimeout(()=>state==='wait'&&go(),380);return}
     box.classList.add('ask');to=setTimeout(()=>state==='wait'&&go(),4200)});
   setTimeout(()=>{if(state==='wait'&&!box.classList.contains('ask'))go()},5200)}catch(e){console.warn('apertura',e);document.documentElement.classList.remove('intro');box.classList.remove('on');rise()}}
 box.addEventListener('click',()=>{if(state==='wait'){const a=S.snd!==false&&Sound.ctx();if(a&&a.state!=='running'){a.resume().then(()=>setTimeout(go,20)).catch(go);setTimeout(go,260)}else go()}else if(state==='play')skip()});
 addEventListener('resize',()=>{if(gl&&state)size()});
 return{start,draw:(T,F,I)=>draw(T,F,I),setup}})();
