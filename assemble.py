"""python3 assemble.py NAME TAKES_DIR : lay the cloned takes TAKES_DIR/NAME_0.wav, _1.wav ... on the clip's timeline -> out/NAME_voice.wav
Each line may run until just before the next one; up to 1.15x faster if needed, otherwise it stops: shorten the line."""
import sys,json,subprocess as sp,numpy as np,soundfile as sf,librosa
n,d=sys.argv[1:3];TONE={}
from tone import tone
L=json.load(open(f'voice/{n}.json'));J=json.load(open(f'out/{n}.json'));I=J['intro'];S=48000;out=np.zeros(int(J['dur']*S),np.float32);bad=0
items=[('assets/opening_voice.wav',.08-I,1.1)]+[(f'{d}/{n}_{i}.wav',q['t'],(L[i+1]['t'] if i+1<len(L) else J['dur']-I)-q['t']-.08) for i,q in enumerate(L)]
for p,t,slot in items:
    x,s=sf.read(p);x=librosa.resample(x.astype(np.float32),orig_sr=s,target_sr=S);k=np.where(np.abs(x)>.02*np.abs(x).max())[0];x=x[max(0,k[0]-960):k[-1]+2400];r=len(x)/S/slot
    if r>1.15:bad+=1;print('TOO LONG',p,round(r,2))
    if r>1:sf.write('out/_a.wav',x,S);sp.run(['ffmpeg','-v','error','-y','-i','out/_a.wav','-af',f'atempo={r*1.005:.4f}','out/_b.wav'],check=True);x=sf.read('out/_b.wav')[0].astype(np.float32)
    if TONE is not None:x=tone(tone(x,S,**TONE),S,**TONE)
    a=x[np.abs(x)>.02*np.abs(x).max()];x=np.tanh(x*(.13/np.sqrt(np.mean(a**2))));x[:480]*=np.linspace(0,1,480);x[-480:]*=np.linspace(1,0,480);i=max(0,int((t+I)*S));x=x[:len(out)-i];out[i:i+len(x)]+=x
    if r>1:print(p.split('/')[-1],'x%.2f'%r)
sf.write(f'out/{n}_voice.wav',out,S);sys.exit(bad>0)
