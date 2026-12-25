import numpy as np, json, subprocess
from scipy.signal import butter,sosfilt,fftconvolve,lfilter
from scipy.io import wavfile
sr=48000;R=np.random.default_rng(11);TAU=2*np.pi
def t(d):return np.arange(int(d*sr))/sr
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,min(b,23000)],'band',fs=sr,output='sos'),x)
def lp(x,f,o=2):return sosfilt(butter(o,f,'low',fs=sr,output='sos'),x)
def hp(x,f,o=2):return sosfilt(butter(o,f,'high',fs=sr,output='sos'),x)
def add(b,x,at=0.,g=1.):
    i=int(at*sr);n=min(len(x),len(b)-i)
    if n>0:b[i:i+n]+=g*x[:n]
    return b
st=lambda n:2**(n/12);D4=293.665;D5=2*D4
# --- strumenti
def modal(f,ratios,amps,decs,d,bend=0,bt=.02):
    x=t(d);ph=TAU*f*(x+bend*bt*(1-np.exp(-x/bt)));o=0
    for r,a,q in zip(ratios,amps,decs):o=o+a*np.exp(-x/q)*np.sin(r*ph+R.uniform(0,.5))
    o[:24]*=np.linspace(0,1,24);return o
def skin(f,d=.5,slap=.25,dec=.12,bend=.16):   # conga, bongo
    b=modal(f,[1,1.59,2.14,2.30,2.65,2.92],[1,.42,.25,.2,.12,.1],[dec,dec*.5,dec*.35,dec*.3,dec*.24,dec*.2],d,bend)
    n=R.standard_normal(len(b))*np.exp(-t(d)/.006);return b+slap*bp(n,900,6500)
def vibe(f,d=1.6,dec=.7,trem=5.2,hard=.35):    # vibrafono con motore
    x=t(d);b=modal(f,[1,3.984,10.67],[1,.16*hard/.35,.05*hard/.35],[dec,dec*.28,.03],d)
    tr=trem*R.uniform(.88,1.12);b*=1-.18*(1-np.exp(-x/.12))*(.5-.5*np.cos(TAU*tr*x));m=min(len(b),int(.25*sr));b[-m:]*=np.linspace(1,0,m)**2;return b+.05*hard*bp(R.standard_normal(len(b))*np.exp(-x/.003),1500,7000)
def cabasa(d=.09,n=26,c=6500):                  # grani di perline
    b=np.zeros(int(d*sr)+400)
    for i in range(n):
        g=R.standard_normal(180)*np.exp(-np.arange(180)/38);add(b,g,abs(R.beta(1.4,2.6))*d,R.uniform(.3,1))
    return bp(b,c*.6,c*1.9)
def clave(f=2350,d=.12):return modal(f,[1,2.71],[1,.2],[.018,.008],d)
def swish(d,f0,f1,peak=.4):                     # spazzola sul piatto
    x=t(d);k=x/d;n=R.standard_normal(len(x));o=np.zeros(len(x));N=14
    for i in range(N):
        fc=f0*(f1/f0)**(i/(N-1));w=np.exp(-((k-i/(N-1))**2)/(2*.13**2));o+=bp(n,fc*.75,fc*1.35)*w
    e=np.where(k<peak,np.sin(np.pi/2*k/peak),np.cos(np.pi/2*(k-peak)/(1-peak)))**2;return o*e
def bass(f,d=.8,dec=.28):x=t(d);return np.tanh(1.6*modal(f,[1,2,3],[1,.35,.12],[dec,dec*.6,dec*.35],d,.25,.03))
# --- spazio: testa vera, ritardo e ombra per orecchio. az 0 davanti, 90 destra, 180 dietro
def head3d(x,az):
    n=len(x);az=np.radians(np.broadcast_to(az,(n,)).astype(float));s=np.sin(az);back=np.clip(-np.cos(az),0,1)
    y=x*(1-.45*back)+0;yl=lp(x,3200,1);x2=y*(1-back)+yl*back;dark=lp(x2,1500,1);out=[]
    idx=np.arange(n)
    for sg in(-1,1):
        w=np.clip(-sg*s,0,1);delay=.00066*sr*(1-sg*s)/2*1.0;sig=x2*(1-w)+dark*w*.8;out.append(np.interp(idx-delay,idx,sig,left=0)*(1+.28*sg*s))
    return np.stack(out,1)
def room(d,bright=6000,pre=.006,seed=3):
    r=np.random.default_rng(seed);n=int(d*3*sr);x=np.arange(n)/sr;o=np.stack([lp(r.standard_normal(n),bright,1)*np.exp(-x*6.9/d/1.0) for _ in(0,1)],1);p=int(pre*sr);o=np.concatenate([np.zeros((p,2)),o]);o[p:p+200]*=np.linspace(0,1,200)[:,None];return o/np.sqrt((o**2).sum(0))
def verb(x,r,mix):
    if x.ndim==1:x=np.stack([x,x],1)
    w=np.stack([fftconvolve(x[:,c],r[:,c]) for c in(0,1)],1);o=np.zeros_like(w);o[:len(x)]=x;return o+mix*w
small=room(.42,5200,.004);hall=room(2.6,5200,.022,9)
def aw(x):
    f=np.fft.rfftfreq(len(x),1/sr);f2=f*f;A=12194**2*f2**2/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2)+1e-20)*1.259;return np.fft.irfft(np.fft.rfft(x)*A,len(x))
def level(x,db):
    m=x.mean(1);a=aw(np.pad(m,(0,2000)));w=1440;e=np.sqrt(np.convolve(a*a,np.ones(w)/w,'same').max());g=10**(db/20)/e;p=abs(x*g).max();
    if p>.89:g*=.89/p
    return x*g
def trim(x,floor=-62):
    m=abs(x).max(1);k=np.where(m>10**(floor/20)*m.max())[0][-1]+1;x=x[:k].copy();f=min(len(x),int(.02*sr));x[-f:]*=np.linspace(1,0,f)[:,None]**2;return x
def B(d):return np.zeros(int(d*sr))
def kit():
    K={}
    def put(n,b,db,mix=.16,rm=small):K[n]=trim(level(verb(b,rm,mix),db))
    put('tap',add(add(B(.2),cabasa(.035,12),0,.5),clave(1650,.08),0,.35),-31,.1)
    put('pick',add(add(B(.6),skin(D4*1.5,.5,.22,.085),0),cabasa(.03,8),0,.18),-26.5,.14)       # bongo, intonato per scheda
    b=B(1.1);add(b,swish(.34,1800,7000,.6),0,.5);add(b,skin(D4*.75,.5,.12,.13),.02,.8);add(b,vibe(D5,.9,.35),.07,.34);put('open',b,-26,.2)
    b=B(.8);add(b,swish(.24,6000,1500,.2),0,.45);add(b,skin(D4*.667,.4,.1,.09),.05,.7);put('close',b,-28,.16)
    b=B(.7);add(b,skin(D4*1.125,.4,.2,.07),0,.8);add(b,vibe(D5*st(7),.6,.2),.03,.3);put('push',b,-27,.16)
    b=B(.6);add(b,skin(D4*.89,.4,.14,.08),0,.9);put('back',b,-28,.14)
    b=B(1.2);add(b,swish(.4,2200,11000,.7),0,.6);add(b,vibe(D5*st(4),.8,.3),.1,.3);add(b,vibe(D5*st(11),.8,.3),.17,.3);put('find',b,-26.5,.24)
    b=B(1.1);add(b,skin(D4*1.5,.4,.3,.07),0,.7);add(b,skin(D4*2,.4,.3,.07),.09,.7);add(b,vibe(D5*st(7),.8,.32),.1,.5);put('add',b,-25,.18)
    b=B(.9);add(b,skin(D4*1.5,.4,.15,.08),0,.7);add(b,skin(D4,.5,.12,.12),.1,.8);put('todo',b,-27,.16)
    b=B(1.6);add(b,skin(D4*1.0,.5,.45,.12),0,.9);add(b,cabasa(.05,16),0,.3);add(b,vibe(D5,1.3,.5),.055,.6);add(b,vibe(D5*st(7),1.3,.5),.115,.55);put('done',b,-23,.2)
    b=B(3.0)
    for i,(a,f,g) in enumerate([(0,.75,1),(.085,1,.8),(.17,1.125,.85),(.255,1.5,1)]):add(b,skin(D4*f,.5,.5,.12),a,g*.8)
    add(b,bass(D4/4,1.,.35),.34,.8)
    for i,n in enumerate([-12,-5,2,4,9,14]):add(b,vibe(D5*st(n),2.4,.95),.34+i*.028,.42)
    add(b,swish(.9,5000,9000,.08),.34,.3);put('mission',b,-21,.3,hall)
    b=B(6)
    for i in range(9):add(b,skin(D4*[.75,1,1.125,1.5][i%4]*(1+i*.03),.5,.5,.1),i*.085*(1-i*.02),.35+.07*i)
    for k,(a,ch) in enumerate([(.78,[-12,-5,2,4,9]),(1.32,[-10,-3,4,6,11]),(1.95,[-12,-5,4,9,14,16,21])]):
        add(b,bass(D4/4*[1,1.125,1][k],1.4,.5),a,.9)
        for i,n in enumerate(ch):add(b,vibe(D5*st(n),3,1.3),a+i*.022,.4)
    add(b,swish(2.4,3500,10000,.12),1.95,.5);put('goal',b,-20,.4,hall)
    b=B(1.4);add(b,skin(D4*.5,.7,.2,.2),0,1);add(b,skin(D4*.47,.8,.2,.26),.2,1);add(b,vibe(D4*st(1),.9,.35,6.5),.2,.2);put('warn',b,-23,.22)
    b=B(.4);add(b,clave(980,.1),0,.7);add(b,clave(870,.1),.095,.7);put('none',b,-28,.1)
    put('zin',add(B(.35),skin(D4*2.25,.3,.12,.04),0),-30,.1);put('zout',add(B(.35),skin(D4*1.7,.3,.1,.045),0),-30,.1)
    put('fly',add(B(1.),swish(.9,500,3200,.5),0),-34,.2)
    b=B(1.2);add(b,clave(2350),0,.35);add(b,vibe(D5*st(12),1,.35,6),.006,.6);put('pin',b,-26,.24)
    b=B(.6);add(b,clave(1650),0,.4);add(b,vibe(D5*st(7),.5,.18),.04,.4);put('on',b,-27,.14)
    b=B(.6);add(b,clave(1240),0,.45);add(b,skin(D4*1.0,.3,.05,.06),.04,.4);put('off',b,-28,.14)
    b=B(.4);add(b,cabasa(.02,10,8000),0,.8);add(b,clave(1900,.08),.05,.6);put('snap',b,-26,.12)
    return K
# --- apertura: colpo, mare che ti gira intorno, sette note come sette fasce, secondo colpo quando passi nella O
T2=2.32
def opening():
    L=7.2;out=np.zeros((int(L*sr),2))
    def P(x,at,az,g=1.):
        y=head3d(x,az);i=int(at*sr);n=min(len(y),len(out)-i);out[i:i+n]+=g*y[:n]
    def hit(f,d,g):
        x=t(d);s=np.sin(TAU*(f*x+f*1.1*.06*(1-np.exp(-x/.06))))*np.exp(-x/(d*.28));k=np.tanh(2.4*s)*.6+.5*s
        k+= .35*modal(f*2,[1,1.5,2.01,3.02,4.1],[1,.6,.5,.3,.2],[.5,.4,.3,.2,.12],d);k+=.5*lp(R.standard_normal(len(x))*np.exp(-x/.018),900);k[:40]*=np.linspace(0,1,40);return k*g
    P(hit(43,2.2,1.),0,0,.95)
    P(skin(98,.9,.8,.2),0,-35,.5);P(skin(73,.9,.8,.22),.012,35,.5)
    x=t(2.5);n=R.standard_normal(len(x));sea=sum(bp(n,300*2**i,560*2**i)*(.9**i)*np.clip(np.sin(np.pi*np.clip((x-.1*i)/2.3,0,1)),0,1)**1.6 for i in range(5))
    P(sea/abs(sea).max(),.05,-160+430*(x/2.5)**1.15,.2)              # mare, un giro completo
    notes=[-24,-17,-12,-8,-5,-1,2];azs=[-20,55,-80,110,-130,160,0]
    for i,(nn,a) in enumerate(zip(notes,azs)):
        at=.34+.15*i;d=T2-at+.5;x=t(d);f=D5*st(nn);sw=np.clip(x/.35,0,1)**1.4*np.clip((d-x)/.42,0,1)**1.3
        s=sum(np.sin(TAU*f*(1+dt)*x+p)+.5*np.sin(2*TAU*f*(1+dt)*x+p)+.28*np.sin(3*TAU*f*(1+dt)*x)*(x/d)+.16*np.sin(4*TAU*f*(1+dt)*x)*(x/d) for dt,p in[(-.0042,0),(.0038,1.3),(0,2.1)])
        P(s*sw/3,at,a+np.linspace(0,-a*.75,len(x)),.085*(1.25 if nn<-10 else 1));P(vibe(f*2 if nn<-15 else f*1,1.6,.6),at,a,.12)
    for i in range(10):P(skin(D4*(.6+.07*i),.3,.5,.06),T2-.62+.062*i*(1-.006*i),(-1)**i*(100-8*i),.05+.02*i)
    x=t(.75);rv=swish(.75,900,9000,.94);P(rv,T2-.74,np.linspace(-150,0,len(rv)),.34);rv2=swish(.75,900,9000,.94);P(rv2,T2-.74,np.linspace(150,0,len(rv2)),.34)
    P(hit(36.7,3.,1.),T2,0,1.15);P(skin(110,.9,.9,.24),T2,-60,.5);P(skin(82,.9,.9,.24),T2+.01,60,.5)
    for i,(nn,a) in enumerate(zip([-24,-17,-12,-8,-5,-1,2,7,14],[0,-60,60,35,-35,-100,100,18,0])):
        x=t(4.2);f=D5*st(nn);e=np.exp(-x/1.35);s=sum(np.sin(TAU*f*(1+dt)*x+p)+.4*np.sin(2*TAU*f*(1+dt)*x+p)*np.exp(-x/.7) for dt,p in[(-.003,0),(.003,1.7)]);s[:260]*=np.linspace(0,1,260)
        s[-12000:]*=np.linspace(1,0,12000)**2;P(s*e/2,T2,a,.1);P(vibe(f*(2 if nn<-10 else 1),3.6,1.4),T2+.012*i,a,.14)
    x=t(1.2);w=swish(1.2,7000,900,.06);P(w,T2,np.linspace(-10,-150,len(w)),.3);w=swish(1.2,7000,900,.06);P(w,T2,np.linspace(10,150,len(w)),.3)
    y=verb(out,hall,.34)[:int(6.6*sr)];y=np.stack([hp(y[:,c],28) for c in(0,1)],1)
    y=y*(np.sqrt((y**2).mean())/np.sqrt((y**2).mean(0)));k=1.0/abs(y).max()*1.7;y=np.tanh(y*k);y*=.9/abs(y).max();f=int(1.6*sr);y[-f:]*=np.linspace(1,0,f)[:,None]**1.5;return y
if __name__=='__main__':
    op=opening();wavfile.write('open.wav',sr,(op*32767).astype('i2'))
    K=kit();gap=int(.08*sr);mark=np.zeros((int(.1*sr),2));mark[480:483]=.8;parts=[mark];pos=len(mark);M={}
    for k,x in K.items():
        M[k]=[round((pos-480)/sr,5),round(len(x)/sr,4)];parts+=[x,np.zeros((gap,2))];pos+=len(x)+gap
    sp=np.concatenate(parts);wavfile.write('kit.wav',sr,(sp*32767).astype('i2'));json.dump(M,open('kit.json','w'))
    for a,br in(('open','208k'),('kit','160k')):subprocess.run(['ffmpeg','-v','error','-y','-i',a+'.wav','-c:a','aac','-b:a',br,'-movflags','+faststart',a+'.m4a'])
    import os
    print({a:os.path.getsize(a+'.m4a')//1024 for a in('open','kit')},'KB, kit',round(pos/sr,1),'s')
    for k,x in K.items():
        m=x.mean(1);A=aw(np.pad(m,(0,2000)));e=20*np.log10(np.sqrt(np.convolve(A*A,np.ones(1440)/1440,'same').max()));P=abs(np.fft.rfft(m))**2;f=np.fft.rfftfreq(len(m),1/sr);print(f'{k:8}{e:7.1f} dBA  picco {abs(x).max():.2f}  {len(x)/sr*1000:5.0f} ms  centro {(f*P).sum()/P.sum():5.0f} Hz')
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
    fig,ax=plt.subplots(3,1,figsize=(15,9));ax[0].plot(np.arange(len(op))/sr,op,lw=.3);ax[1].specgram(op.mean(1),2048,sr,noverlap=1536);ax[1].set_ylim(0,9000);w=2400;l,r=[np.sqrt(np.convolve(aw(op[:,c])**2,np.ones(w)/w,'same')) for c in(0,1)];ax[2].plot(np.arange(len(l))/sr,20*np.log10((r+1e-4)/(l+1e-4)));ax[2].set_ylabel('destra/sinistra dB');plt.savefig('/tmp/open.png',dpi=60)
    print('picco finale',abs(op).max(),'correlazione L/R',round(np.corrcoef(op.T)[0,1],2))
