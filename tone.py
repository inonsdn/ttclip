import numpy as np,soundfile as sf,librosa
fc=np.array([100,125,160,200,250,315,400,500,630,800,1000,1250,1600,2000,2500,3150,4000,5000,6300,8000,10000,12500])
def load(f):
    x,s=sf.read(f);x=x if x.ndim==1 else x.mean(1);return librosa.resample(x.astype(np.float32),orig_sr=s,target_sr=48000) if s!=48000 else x.astype(np.float32)
def act(x):
    h=960;e=np.array([np.sqrt(np.mean(x[i:i+h]**2)) for i in range(0,len(x)-h,h)]);k=e>e.max()*.08;return np.concatenate([x[i*h:(i+1)*h] for i in np.where(k)[0]])
def sp(x):
    x=act(x);n=4096;S=np.mean([np.abs(np.fft.rfft(x[i:i+n]*np.hanning(n)))**2 for i in range(0,len(x)-n,n//2)],0);f=np.fft.rfftfreq(n,1/48000)
    r=np.array([10*np.log10(S[(f>=c/2**(1/6))&(f<c*2**(1/6))].sum()+1e-12) for c in fc]);return r-np.average(r[6:12])
from scipy.signal import stft,istft,butter,sosfiltfilt
from scipy.ndimage import gaussian_filter1d
B=[-7,-1,1,2,2,2,2,3,2,-2,-5,-6,-8,-9,-9,-10,-10,-11,-11,-12,-14,-17]   # target balance, same bands as meas.fc
def tone(x,sr=48000,low=0,pres=0,air=0):
    """match one spoken line to the target balance, limited so the voice stays his"""
    T=np.array(B,float)+low*(fc<=250)+pres*((fc>=3000)&(fc<=5000))+air*(fc>=6300)
    x=sosfiltfilt(butter(4,85,'high',fs=sr,output='sos'),x);c=np.clip(gaussian_filter1d(T-sp(x.astype(np.float32)),.7)*.85,-11,8)
    f,t,Z=stft(x,sr,nperseg=2048,noverlap=1536);e=np.interp(np.log2(np.maximum(f,30)),np.log2(fc),c)
    lvl=10*np.log10((np.abs(Z)**2).sum(0)+1e-12);gate=np.clip((lvl-lvl.max()+38)/12,0,1);hi=e*(f>3000)
    Z*=10**((e[:,None]-hi[:,None]*(1-gate)[None]*(hi[:,None]>0))/20)   # no treble boost on breaths and gaps
    y=istft(Z,sr,nperseg=2048,noverlap=1536)[1][:len(x)]
    s=sosfiltfilt(butter(2,[5500,10000],'band',fs=sr,output='sos'),y);env=np.sqrt(np.convolve(s*s,np.ones(480)/480,'same')+1e-12);lim=np.percentile(env,92);return (y-s*(1-np.minimum(1,(lim/env)**.7))).astype(np.float32)
