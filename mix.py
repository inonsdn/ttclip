"""python3 mix.py NAME VIDEO_IN VIDEO_OUT : music+effects (out/NAME.wav) ducked under the narration (out/NAME_voice.wav), picture copied."""
import sys,subprocess as sp
n,vi,vo=sys.argv[1:]
f=("[2:a]aresample=44100,highpass=f=90,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-2,aresample=44100,apad,asplit=2[v][k];"
   "[1:a]volume=-11dB,aresample=44100,aformat=channel_layouts=stereo[b];[k]aformat=channel_layouts=stereo[k2];"
   "[b][k2]sidechaincompress=threshold=0.02:ratio=8:attack=15:release=350[d];[v]aformat=channel_layouts=stereo[v2];"
   "[d][v2]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[o]")
sp.run(['ffmpeg','-v','error','-y','-i',vi,'-i',f'out/{n}.wav','-i',f'out/{n}_voice.wav','-filter_complex',f,'-map','0:v','-map','[o]','-c:v','copy','-ar','44100','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',vo],check=True)
