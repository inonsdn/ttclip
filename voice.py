"""python3 voice.py NAME -> out/NAME_voice.wav (24 kHz mono) from voice/NAME.json: [{t, end, say}], times as in the clip's own draw(t).
The channel opening 'ไรอะนี่' is added in front automatically: do not write it in the JSON.
Write numbers as Thai words. Each line speeds up a little to fit its slot; over 1.3x stops with an error, so shorten the line."""
import sys,json,os,numpy as np
from scipy.io import wavfile
from pythaitts import MakHamTTSParadee
n=sys.argv[1];L=json.load(open(f'voice/{n}.json'));I=json.load(open(f'out/{n}.json'))['intro'] if os.path.exists(f'out/{n}.json') else 1.15
L=[{'t':.08,'end':I+.1,'say':'ไรอะนี่'}]+[{**q,'t':q['t']+I,'end':q['end']+I} for q in L];D={'เบิร์จ':'เบิ๊ด','บิ๊กแบง':'บิ๊กแบ๊ง'}
m=MakHamTTSParadee(custom_dict=None);SR=24000;out=np.zeros(int((L[-1]['end']+.1)*SR),np.float32);bad=0
def trim(x):
    i=np.where(np.abs(x)>.012)[0];return x[max(0,i[0]-480):i[-1]+1200]
for q in L:
    s=q['say']
    if s=='ไรอะนี่' and q['t']<.1 and os.path.exists('assets/opening_voice.wav'):   # the owner's own recording
        x=wavfile.read('assets/opening_voice.wav')[1]/32768.;x=np.tanh(x*(.17/np.sqrt(np.mean(x**2)))*1.0);i=int(q['t']*SR);out[i:i+len(x)]+=x.astype(np.float32);print('opening: owner recording %.2fs'%(len(x)/SR));continue
    for a,b in D.items():s=s.replace(a,b)
    slot=q['end']-q['t'];m.speed=1.0;x=trim(m.generate(s));k=len(x)/SR/slot
    if k>1:m.speed=min(1.3,k*1.04);x=trim(m.generate(s))
    r=len(x)/SR;ok=r<=slot+.02;bad+=not ok
    print(f"{q['t']:6.2f} slot {slot:4.2f} len {r:4.2f} x{m.speed:.2f} {'' if ok else 'TOO LONG'} {q['say']} | {m._text_to_phonemes(s)}")
    x=x/np.abs(x).max()*.8;i=int(q['t']*SR);x=x[:len(out)-i];out[i:i+len(x)]+=x
os.makedirs('out',exist_ok=True);wavfile.write(f'out/{n}_voice.wav',SR,(np.clip(out,-1,1)*32767).astype(np.int16));sys.exit(bad>0)
