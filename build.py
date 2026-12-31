"""python3 build.py NAME --frames 0 5 12   -> out/NAME_sheet.jpg (look before rendering)
python3 build.py NAME                   -> videos/NAME.mp4 (1080x1920, 30fps, -14 LUFS)"""
import sys,base64,json,subprocess as sp,os,threading,functools,http.server
from playwright.sync_api import sync_playwright
n=sys.argv[1];ts=[float(x) for x in sys.argv[3:]];os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('out',exist_ok=True);os.makedirs('videos',exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox']);pg=b.new_page(viewport={'width':1080,'height':1920});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto(f'http://127.0.0.1:{sv.server_port}/page.html?n={n}');pg.evaluate('ready')
    if errs:sys.exit('JS error: '+errs[0])
    d=pg.evaluate('DUR+INTRO');f=lambda t:base64.b64decode(pg.evaluate('t=>frame(t)',t))
    for i in range(int(d*30)):pg.evaluate('t=>{t<INTRO?intro(t):draw(t-INTRO)}',i/30) if i%3==0 else None   # catch crashes before encoding
    if ts:
        for i,t in enumerate(ts):open(f'out/_{i:02}.jpg','wb').write(f(t))
        sp.run(f'ffmpeg -v error -y -framerate 1 -i out/_%02d.jpg -frames:v 1 -vf "scale=400:-1,tile=6x{-(-len(ts)//6)}" out/{n}_sheet.jpg && rm out/_*.jpg',shell=True,check=True);sys.exit()
    json.dump({'dur':d,'cues':[[0,'pop',3],[.05,'boom']]+[[c[0]+pg.evaluate('INTRO')]+c[1:] for c in pg.evaluate('CUES')],'intro':pg.evaluate('INTRO'),'music':pg.evaluate('MUSIC')},open(f'out/{n}.json','w'))
    ff=sp.Popen(f'ffmpeg -v error -y -f image2pipe -framerate 30 -c:v mjpeg -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 22 -preset medium -colorspace bt709 -color_primaries bt709 -color_trc bt709 out/{n}.tmp.mp4',shell=True,stdin=sp.PIPE)
    for i in range(round(d*30)):ff.stdin.write(f(i/30))
    ff.stdin.close();assert ff.wait()==0;b.close()
sp.run([sys.executable,'audio.py',n],check=True)
sp.run([sys.executable,'voice.py',n],check=True);sp.run([sys.executable,'mix.py',n,f'out/{n}.tmp.mp4',f'videos/{n}.mp4'],check=True);print('videos/'+n+'.mp4')
