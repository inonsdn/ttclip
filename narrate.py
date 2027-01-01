"""Owner-voice narration, resumable:  VENV/bin/python narrate.py NAME REF.wav REF.txt
Clones each line of voice/NAME.json into takes/ (one process per line, about 40 s each) and stops after 8 minutes: run again until it says ALL DONE.
Then it prints what a Thai speech recogniser hears in each take. Small spelling differences are normal; a wrong or missing word means: delete that take,
reword the line in voice/NAME.json and run again. REF.txt holds the exact words spoken in REF.wav."""
import json,os,sys,time,subprocess as sp
n,ref,txt=sys.argv[1:];W=open(txt).read().strip();L=json.load(open(f'voice/{n}.json'));os.makedirs('takes',exist_ok=True);t0=time.time();F=lambda i:f'takes/{n}_{i}.wav'
for i,q in enumerate(L):
    if os.path.exists(F(i)):continue
    if time.time()-t0>480:sys.exit(f'line {i+1} of {len(L)}: run again')
    for k in range(3):
        p=sp.run([sys.executable,'clone.py',ref,W,'takes/tmp.wav',q['say']],capture_output=True,text=True)
        if p.returncode==0:break
        if '429' not in p.stderr:sys.exit(p.stderr[-800:])
        time.sleep(60)
    else:sys.exit('Hugging Face is rate-limiting the model download (429): use the Paradee voice today and say so')
    os.rename('takes/tmp.wav',F(i));print(F(i),'made',flush=True)
import librosa
from faster_whisper import WhisperModel
m=WhisperModel('deepdml/faster-whisper-large-v3-turbo-ct2',device='cpu',compute_type='int8')
for i,q in enumerate(L):
    x=librosa.effects.trim(librosa.load(F(i),sr=16000)[0],top_db=32)[0];s,_=m.transcribe(x,language='th',beam_size=5)
    print(f"{i} {len(x)/16000:.1f}s of {q['end']-q['t']:.1f}s | {q['say']} | heard: {' '.join(k.text.strip() for k in s)}",flush=True)
print('ALL DONE')
