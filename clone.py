"""Narration in the owner's own cloned voice (VoxCPM2, Apache-2.0). Run ONE sentence per process: memory grows and a second or third sentence crawls.
python3 clone.py REF.wav "exact words spoken in REF" OUT.wav "text to say" [OUT2.wav "text 2" ...]
Only for the channel owner's voice, with his recording. Never commit REF: this repo is public.
Needs huggingface.co and *.hf.co to be allowed (5 GB download) and about 7 GB RAM; about 4 s of work per second of speech on 2 cores.
Setup: python3 -m venv env && env/bin/pip install --no-deps voxcpm && env/bin/pip install torch torchaudio torchcodec transformers einops inflect wetext soundfile librosa pydantic tqdm simplejson sortedcontainers safetensors huggingface-hub addict argbind"""
import sys,os,gc,ctypes,torch
if not hasattr(torch.jit,'script'):torch.jit.script=lambda f=None,**k:f
import numpy as np,soundfile as sf
from huggingface_hub import snapshot_download
from safetensors import safe_open
from transformers import LlamaTokenizerFast
from voxcpm.model.voxcpm2 import VoxCPM2Model,VoxCPMConfig,AudioVAEV2
def load():
    p=snapshot_download('openbmb/VoxCPM2');c=VoxCPMConfig.model_validate_json(open(p+'/config.json').read());c.max_length=1024
    vae=AudioVAEV2(config=c.audio_vae_config);s=torch.load(p+'/audiovae.pth',map_location='cpu',weights_only=True);vae.load_state_dict(s.get('state_dict',s),strict=False)
    torch.set_default_dtype(torch.bfloat16)   # building in float32 would need over 9 GB
    m=VoxCPM2Model(c,LlamaTokenizerFast.from_pretrained(p),vae,device='cpu').to(torch.bfloat16).eval();torch.set_default_dtype(torch.float32);m.audio_vae=vae.to(torch.float32)
    # swap the weights for memory-mapped ones: they stay on disk and can be evicted, so 8 GB is enough
    seen=0;f=safe_open(p+'/model.safetensors','pt');m._weights=f;want={k for k,_ in m.named_parameters() if not k.startswith('audio_vae')}
    for k in f.keys():
        if k in want:
            mod,_,leaf=k.rpartition('.');o=m.get_submodule(mod);t=f.get_tensor(k);assert t.shape==getattr(o,leaf).shape,k
            o._parameters[leaf]=torch.nn.Parameter(t if t.dtype==torch.bfloat16 else t.to(torch.bfloat16),requires_grad=False);seen+=1
    gc.collect();ctypes.CDLL('libc.so.6').malloc_trim(0);print('tensors loaded',seen,'of',len(want),file=sys.stderr);assert seen==len(want)
    return m
if __name__=='__main__':
    ref,words=sys.argv[1:3];jobs=sys.argv[3:];m=load()
    for out,text in zip(jobs[::2],jobs[1::2]):
        with torch.inference_mode():a=m.generate(target_text=text,prompt_text=words,prompt_wav_path=ref,reference_wav_path=ref,inference_timesteps=10,cfg_value=2.0,retry_badcase=True)
        a=a.float().cpu().numpy().squeeze();sf.write(out,a,m.sample_rate);print(out,round(len(a)/m.sample_rate,2),'s')
