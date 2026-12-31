import numpy as np,json,sys
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=44100;n=sys.argv[1];J=json.load(open(f'out/{n}.json'));ST=J['music'];D=J['dur'];N=int(D*SR);R=np.random.default_rng(sum(map(ord,n)))
tt=lambda d:np.arange(int(d*SR))/SR
f=lambda x,lo,hi:sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
lp=lambda x,c:sosfilt(butter(2,c,fs=SR,output='sos'),x)
sfx=np.zeros((N,2));mus=np.zeros((N,2))
def add(b,s,t,a=1,p=0):
    i=int(t*SR);
    if i>=N:return
    s=s[:N-i];b[i:i+len(s),0]+=s*a*(1-max(0,p));b[i:i+len(s),1]+=s*a*(1+min(0,p))
hz=lambda m:440*2**((m-69)/12)
def bell(m,d=1.2):t=tt(d);h=hz(m);return (np.sin(2*np.pi*h*t)+.35*np.sin(4*np.pi*h*t)*np.exp(-t*4)+.15*np.sin(2*np.pi*h*3.01*t)*np.exp(-t*9))*np.exp(-t*4)*np.minimum(1,t*300)
def noise(d):return R.standard_normal(int(d*SR))
SC=[72,74,76,79,81,84,88,91]
def fx(k,p=0):
    if k=='pop':t=tt(.13);return np.sin(2*np.pi*np.cumsum((380+90*p)*(1+1.2*np.exp(-t*45)))/SR)*np.exp(-t*32),.5
    if k=='tick':t=tt(.09);return np.sin(2*np.pi*1500*t)*np.exp(-t*75)+.4*noise(.09)*np.exp(-t*220),.4
    if k=='ding':return bell(SC[int(p)]),.42
    if k=='whoosh':t=tt(.5);return f(noise(.5),500,3800)*np.sin(np.pi*t/.5)**2,.55
    if k=='riser':
        d=p or 1;t=tt(d);x=t/d;return (np.sin(2*np.pi*np.cumsum(180*2**(2.2*x))/SR)*.35+f(noise(d),900,6000)*.6)*x**2*np.minimum(1,(1-x)*25),.38
    if k=='boom':t=tt(1.5);return np.sin(2*np.pi*np.cumsum(42+85*np.exp(-t*14))/SR)*np.exp(-t*3.4)+lp(noise(1.5),500)*np.exp(-t*6),.8
    if k=='zap':t=tt(.45);return f(noise(.45),1500,9000)*np.exp(-t*11)*(.5+.5*np.sign(np.sin(2*np.pi*47*t+3*np.sin(60*t)))),.45
    if k=='thunder':
        t=tt(2.6);e=np.exp(-t*1.5)*(1+.7*np.interp(t,np.arange(0,2.8,.14),R.random(20)));return (lp(noise(2.6),170)*3.2+f(noise(2.6),150,900)*.6*np.exp(-t*3.5))*e*np.minimum(1,t*60),.62
    if k=='heart':
        t=tt(.5);b=lambda s,a:a*np.where(t>s,np.sin(2*np.pi*66*(t-s))*np.exp(-np.maximum(0,t-s)*20),0);return b(.02,1)+b(.21,.7),.9
    if k=='bubble':
        o=np.zeros(int(.8*SR))
        for i in range(7):
            u=tt(.09);s=np.sin(2*np.pi*np.cumsum(400+i*70+4200*u)/SR)*np.sin(np.pi*u/.09);j=int((i*.1+R.random()*.04)*SR);o[j:j+len(s)]+=s
        return o,.25
    if k=='fire':
        t=tt(1.2);return lp(noise(1.2),700)*np.exp(-t*6)*1.6+f(noise(1.2),3500,9000)*np.exp(-t*3.2)*(R.random(len(t))>.93)*2.2,.6
for c in J['cues']:
    s,a=fx(c[1],c[2] if len(c)>2 else 0);add(sfx,s,c[0],a,R.uniform(-.25,.25))
# original music beds
bpm,ch,style={'pluck':(112,[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,67]],'pluck'),'dark':(84,[[57,60,64,71],[53,57,60,67],[50,53,57,64],[52,56,59,64]],'dark'),'bub':(96,[[62,66,69,73],[59,62,66,69],[55,59,62,66],[57,61,64,69]],'bub'),'space':(80,[[56,60,63,67],[53,56,60,63],[49,53,56,60],[51,55,58,63]],'space')}[ST]
b=60/bpm;bar=4*b;i=0
while i*bar<D:
    c=ch[i%4];t0=i*bar;t=tt(bar+.6);env=np.minimum(1,t/.5)*np.minimum(1,(bar+.6-t)/.6)
    pad=sum(np.sin(2*np.pi*hz(m)*t*(1+d))+.3*np.sin(4*np.pi*hz(m)*t) for m in c for d in(-.0015,.0015))
    add(mus,lp(pad,1400)*env,t0,.035)
    u=tt(b*1.8);ba=lambda m:(np.sin(2*np.pi*hz(m)*u)+.3*np.sin(4*np.pi*hz(m)*u))*np.exp(-u*1.6)*np.minimum(1,u*120)
    add(mus,ba(c[0]-24),t0,.2);add(mus,ba(c[0]-24),t0+2.5*b,.15)
    pat=[0,2,1,3,2,3,1,2] if style!='space' else [0,1,2,3,3,2,1,2]
    for k,q in enumerate(pat):
        if style=='dark' and k%2:continue
        add(mus,bell(c[q]+12,.7),t0+k*b/2,.075 if style!='pluck' else .1,(-.4,.4)[k%2])
    if i>0:
        for k in range(4):
            v=tt(.22);add(mus,np.sin(2*np.pi*np.cumsum(48+70*np.exp(-v*40))/SR)*np.exp(-v*15),t0+k*b,.2 if (k%2==0 or style in('pluck','bub')) else 0)
            w=tt(.05);add(mus,f(noise(.05),6000,12000)*np.exp(-w*90),t0+(k+.5)*b,.09)
            if k%2:x=tt(.16);add(mus,f(noise(.16),900,5000)*np.exp(-x*26),t0+k*b,.09)
    i+=1
if J.get('rain'):add(sfx,f(noise(D),1200,7000),0,.022)
mus[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR))[:,None];sfx[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
x=np.tanh((mus*1.1+sfx*.8)*1.1);wavfile.write(f'out/{n}.wav',SR,(x/np.abs(x).max()*.9*32767).astype(np.int16))
