MUSIC='pluck';
DUR=31.5;
const FT=[4.0,4.9,5.7,6.4,7.0,7.5,8.0],GY=1400,CX=330;
CUES=[[0,'whoosh'],[3.4,'whoosh'],...FT.map((t,i)=>[t+.32,'pop',i]),[9,'riser',1.4],[10.4,'ding',0],[12,'riser',1.4],[13.4,'ding',1],[14.8,'riser',1],[15.8,'ding',2],[17.2,'riser',1],[18.2,'ding',3],[19.6,'riser',.8],[20.4,'ding',4],[21.6,'riser',2.4],[24,'boom'],[24.05,'ding',6],[27.4,'whoosh'],[28.6,'pop',2],[29.1,'pop',1],[29.6,'pop',0]];
const NK=[[9,7],[10.4,10],[12,10],[13.4,20],[14.8,20],[15.8,23],[17.2,23],[18.2,27],[19.6,27],[20.4,30],[21.6,30],[24,42]];
const hOf=n=>1e-4*Math.pow(2,n);
function fmt(h){const f=(v,d)=>v.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:0});return h<.01?f(h*1e3,1)+' มม.':h<1?f(h*100,1)+' ซม.':h<1000?f(h,h<10?1:0)+' เมตร':f(h/1000,h<1e5?1:0)+' กม.'}
function paper(x,y,w,h){ // bottom-left at x,y
 rr(x,y-h,w,h,Math.min(6,h/3),'#FFFDF5');g.save();g.beginPath();g.rect(x,y-h,w,h);g.clip();g.fillStyle='#E4D9BF';g.fillRect(x+w*.72,y-h,w*.28,h);const st=h>20?6:3;g.fillStyle='rgba(150,125,90,.42)';if(h>7)for(let i=st;i<h;i+=st)g.fillRect(x,y-i,w,1.4);g.restore();g.strokeStyle='#8A7656';g.lineWidth=2.5;g.strokeRect(x,y-h,w,h)}
const OBJ=[
 [.095,h=>{const w=h*.72;g.strokeStyle='#E4572E';g.lineWidth=h*.09;g.beginPath();g.ellipse(w*.52,-h*.5,h*.2,h*.24,0,0,7);g.stroke();rr(-w/2,-h,w,h,h*.09,'#E4572E');rr(-w/2,-h*.62,w,h*.2,0,'#FFB38A');ell(0,-h*.985,w*.47,h*.05,'#5B2F1E')}],
 [1.7,h=>person(0,0,h/192)],
 [100,h=>{const w=h*.36;rr(-w/2,-h,w,h,3,'#5C6BC0');rr(-w/2+w*.68,-h,w*.32,h,3,'#46539F');for(let r=0;r<20;r++)for(let c=0;c<5;c++)rr(-w/2+w*(.09+c*.175),-h*(.965-r*.047),w*.11,h*.026,1,(r*7+c*3)%4?'#FFE28A':'#8C98DE')}],
 [828,h=>{const s=[[.30,.30],[.24,.48],[.18,.63],[.12,.76],[.07,.87],[.022,1]];s.slice().reverse().forEach(([w,k],i)=>{poly([[-w*h/2,0],[-w*h/2,-k*h],[w*h/2,-k*h],[w*h/2,0]],i%2?'#9FB4C9':'#B7C9DB');poly([[0,0],[0,-k*h],[w*h/2,-k*h],[w*h/2,0]],i%2?'#7F96AE':'#92A8BE')})}],
 [8849,h=>{poly([[-h*.62,0],[-h*.3,-h*.52],[-h*.2,-h*.46],[0,-h],[h*.17,-h*.62],[h*.27,-h*.66],[h*.62,0]],'#6C7A9C');poly([[0,-h],[h*.17,-h*.62],[h*.27,-h*.66],[h*.62,0],[h*.1,0],[h*.03,-h*.5]],'#525F82');poly([[0,-h],[-h*.12,-h*.7],[-h*.06,-h*.74],[-h*.01,-h*.64],[h*.05,-h*.72],[h*.1,-h*.66],[h*.155,-h*.65]],'#fff')}]];
function world(t){const n=keys(NK,t),nd=keys(NK,t-.22),h=hOf(n);const Hp=lerp(384,620,eio(sg(t,9,10.4)))*Math.min(1.12,Math.pow(2,n-nd));const s=Hp/h,top=1000/s,L=Math.log10(top);
 vg([[0,keys([[-2,'#F6D9A8'],[1.5,'#8FD3F2'],[3.6,'#4FA3E3'],[4.9,'#101B4A'],[8,'#070A1E']],L)],[.75,keys([[-2,'#FCEFD2'],[1.5,'#DDF3FA'],[3.6,'#A9D8F5'],[4.9,'#3F6FBF'],[6.5,'#0B1030'],[9,'#0B1030']],L)]]);
 stars(sg(L,4.4,5.2),t);
 // clouds
 [[180,3000],[820,2200],[560,5200]].forEach(([x,m])=>{const y=GY-m*s,r=600*s;if(r>8&&r<700)A(sg(r,8,30)*(1-sg(r,250,700))*.85,()=>{ell(x,y,r*1.3,r*.42,'#fff');circ(x-r*.4,y-r*.25,r*.42,'#fff');circ(x+r*.3,y-r*.32,r*.52,'#fff')})});
 const R=6.371e6*s,Rp=Math.max(R,150);
 if(1e5*s>40&&L>4.3){const y=GY-1e5*s;A(sg(L,4.4,4.9)*(1-sg(L,5.8,6.4)),()=>{g.setLineDash([22,16]);line([[90,y],[990,y]],'#8FE3FF',5);g.setLineDash([]);txt('ขอบอวกาศ 100 กม.',735,y-22,42,{wt:700})})}
 const my=GY-3.844e8*s;if(L>6.5){const a=sg(L,7,8);A(a,()=>{g.setLineDash([14,14]);line([[CX,my],[700,my]],'#FFF2C2',4);g.setLineDash([]);moon(745,my,92);txt('ดวงจันทร์',745,my+150,46);txt('384,400 กม.',745,my+202,42,{wt:600})})}
 if(R>4000){g.fillStyle=keys([[-2,'#C98B5B'],[1,'#8CBF6A'],[4,'#6FB08A'],[5,'#3C7FA8']],L);g.fillRect(0,GY,W,H);g.fillStyle='rgba(0,0,0,.10)';g.fillRect(0,GY,W,12)}else earth(R>1500?540:CX,GY+Rp,Rp,0);
 OBJ.forEach(([m,f])=>{const p=m*s;if(p>14&&p<2600)A(sg(p,14,70)*(1-sg(p,900,2400)),()=>at(705,GY,()=>f(p)))});
 g.fillStyle='rgba(0,0,0,.15)';if(R>4000)g.fillRect(CX-85,GY,170,10);paper(CX-75,GY,150,Hp);
 const ln=t>=10.4&&Math.abs(n-Math.round(n))<.01;const bump=1+.07*Math.max(...[10.4,13.4,15.8,18.2,20.4,24].map(k=>t>=k?1-sg(t,k,k+.35):0));
 at(540,690,()=>{txt('พับ '+Math.round(n)+' ครั้ง = *'+fmt(hOf(Math.round(n)))+'*',0,0,84)},bump);
 if(t>24)0;}
function foldScene(t){vg([[0,'#F6D9A8'],[.75,'#FCEFD2']]);g.fillStyle='#C98B5B';g.fillRect(0,GY,W,H);g.fillStyle='rgba(0,0,0,.10)';g.fillRect(0,GY,W,12);
 let k=0;while(k<7&&t>=FT[k]+.62)k++;const w=i=>860*Math.pow(150/860,i/7),T=i=>3*Math.pow(2,i);const cxx=lerp(540,CX,eio(sg(t,8.4,8.95)));
 if(k<7&&t>=FT[k]){const u=t-FT[k],p=eio(sg(u,0,.36)),q=eio(sg(u,.38,.62));const Wk=w(k),th=T(k),wn=lerp(Wk/2,w(k+1),q),ox=lerp(cxx-Wk/2,cxx-w(k+1)/2,q);
  if(p<1){paper(cxx-Wk/2,GY,Wk/2,th);g.save();g.translate(cxx,GY-th);g.rotate(-Math.PI*p);paper(0,th,Wk/2,th);g.restore()}else paper(ox,GY,wn,th*2)}
 else paper(cxx-w(k)/2,GY,w(k),T(k));
 const m=k<7&&t>FT[k]+.34?k+1:k;const b=1+.12*(m?1-sg(t,FT[m-1]+.34,FT[m-1]+.6):0);
 at(540,820,()=>txt('พับ '+m+' ครั้ง = *'+fmt(hOf(m))+'*',0,0,84),b)}
draw=t=>{
 if(t<3.4){vg([[0,'#070A1E'],[.6,'#1C2C6B'],[1,'#5E7BD0']]);stars(1,t);moon(700,820,150);earth(540,2130,700,0);
  const p=eio(sg(t,-1.6,2.2)),y0=1440,h=lerp(200,500,p);paper(630,y0,140,h);
  at(300,1240,()=>txt('42',0,0,170,{col:'#FFD43B'}),1+.05*Math.sin(t*5));txt('ครั้ง',300,1320,70)}
 else if(t<9)foldScene(t);else if(t<27.4)world(t);
 else{vg([[0,'#F6D9A8'],[.75,'#FCEFD2']]);g.fillStyle='#C98B5B';g.fillRect(0,GY,W,H);g.fillStyle='rgba(0,0,0,.10)';g.fillRect(0,GY,W,12);
  const sh=[28.6,29.1,29.6].reduce((a,k)=>a+(t>k&&t<k+.35?Math.sin((t-k)*70)*(1-(t-k)/.35)*14:0),0);paper(430+sh,GY,220,250);person(270,GY,2.1,{arm:.9,scared:t>30});person(830,GY,2.1,{shirt:'#3BA7A0',scared:t>30});
  A(sg(t,28.2,28.5),()=>txt('พับต่อไม่ไหวแล้ว!',540,860,76,{col:'#FF9E80'}))}
 if(t>24.6&&t<27.4)A(sg(t,24.6,24.9),()=>txt('ขยายขนาดโลกและดวงจันทร์ให้เห็นชัด',745,1590,32,{wt:500}));
 captions([{a:0,b:3.4,l:['พับกระดาษ *42 ครั้ง*','หนาถึง*ดวงจันทร์*!?'],s:104},{a:3.5,b:9,l:['กระดาษหนาแค่ *0.1 มม.*','แต่พับทีนึง *หนาขึ้น 2 เท่า*'],s:80},{a:9.1,b:12,l:['พับ 10 ครั้ง','*สูงเท่าแก้วกาแฟ*']},{a:12.1,b:14.8,l:['พับ 20 ครั้ง','*สูงเท่าตึก 30 ชั้น*']},{a:14.9,b:17.2,l:['แซง*เบิร์จคาลิฟา*','ที่สูง 828 เมตร']},{a:17.3,b:19.6,l:['*สูงกว่าเอเวอเรสต์*','ไปเกือบ 5 กม.']},{a:19.7,b:21.6,l:['พับ 30 ครั้ง','*ทะลุถึงอวกาศ*']},{a:21.7,b:24,l:['พับต่ออีกแค่','*12 ครั้ง*...']},{a:24,b:27.4,l:['*เลยดวงจันทร์ไปแล้ว!*','นี่คือพลังของการคูณ 2']},{a:27.5,b:31.5,l:['แต่กระดาษ A4 จริงๆ','พับได้แค่ราว *7 ครั้ง*','ลองดูสิ ได้กี่ครั้ง?'],s:82}],t)};
