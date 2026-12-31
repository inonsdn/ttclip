MUSIC='space';
DUR=33;
const CXX=540,CY=1010,RR=350;
CUES=[[0,'whoosh'],[3.8,'boom'],[7.4,'riser',1.2],[8.6,'ding',0],[11.8,'riser',1],[12.8,'ding',2],[15.8,'zap'],[16.6,'boom'],[19,'whoosh'],[19.6,'riser',1.1],[20.7,'ding',3],[23.8,'whoosh'],...Array.from({length:4},(_,i)=>[24.4+i*.7,'tick']),[27.4,'whoosh'],[28.2,'ding',6],[30.4,'fire'],[31,'fire'],[31.7,'fire']];
const YF=[[0,.62],[3.4,1],[3.41,0],[7.4,0],[8.6,244.9/365],[11.8,244.9/365],[12.8,358.9/365],[15.2,358.9/365],[16.2,363.25/365],[19,363.25/365]];
const MO=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const ang=f=>-Math.PI/2+f*2*Math.PI;
function arc(r,a,b,c,w){g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.arc(CXX,CY,r,a,b);g.stroke()}
function dino(x,y,s,t,c='#6FCF6B',c2='#4FA850'){at(x,y,()=>{const b=Math.sin(t*3)*5;line([[-95,-70],[-150,-55],[-205,-20]],c,22);[[-58,0],[-22,8],[40,8],[70,0]].forEach(([q,w],i)=>line([[q,-50],[q+Math.sin(t*4+i*2)*7,0]],i%2?c2:c,27));ell(5,-78,108,56,c);g.strokeStyle=c;g.lineWidth=38;g.lineCap='round';g.beginPath();g.moveTo(80,-95);g.quadraticCurveTo(135,-130,130,-215+b);g.stroke();ell(150,-228+b,42,24,c,.1);circ(158,-236+b,5,INK);[[-40,-105],[0,-118],[42,-108]].forEach(q=>circ(...q,11,c2))},s)}
function vign(f){g.save();g.beginPath();g.arc(CXX,CY,248,0,7);g.clip();f();g.restore()}
function fw(x,y,t0,t,c){const u=t-t0;if(u<0||u>1.7)return;const r=eo(cl(u/1.1))*230;for(let i=0;i<20;i++){const a=i/20*6.283,q=i%2?1:.62;A(1-sg(u,.7,1.7),()=>line([[x+Math.cos(a)*r*q*.72,y+Math.sin(a)*r*q*.72+u*u*28],[x+Math.cos(a)*r*q,y+Math.sin(a)*r*q+u*u*34]],i%2?c:'#fff',7))}glow(x,y,260,c,.45*(1-sg(u,0,.6)))}
draw=t=>{vg([[0,'#120A33'],[.55,'#2B1462'],[1,'#4B1D6E']]);stars(.9,t);
 const sh=t>16.6&&t<17.2?Math.sin(t*90)*12*(1-sg(t,16.6,17.2)):0;g.save();g.translate(sh,0);
 const mode=t<19.2?0:t<23.9?1:2;
 circ(CXX,CY,RR+62,'#1A0E45');arc(RR,0,7,'#3C2A7D',64);
 if(mode==0){const f=keys(YF,t);for(let i=0;i<12;i++)arc(RR,ang(i/12)+.008,ang((i+1)/12)-.008,i%2?'#46328F':'#3C2A7D',64);
  g.save();arc(RR,ang(0),ang(f),'#FFB627',64);g.restore();MO.forEach((m,i)=>{const a=ang((i+.5)/12);txt(m,CXX+Math.cos(a)*RR,CY+Math.sin(a)*RR+11,32,{wt:700,sw:0,col:f>(i+.5)/12?'#2B1462':'#D9CEFF'})});
  const a=ang(f);line([[CXX+Math.cos(a)*(RR-46),CY+Math.sin(a)*(RR-46)],[CXX+Math.cos(a)*(RR+50),CY+Math.sin(a)*(RR+50)]],'#fff',11)}
 else if(mode==1){const lb=[12,1,2,3,4,5,6,7,8,9,10,11];const LB=()=>lb.forEach((m,i)=>{const a=ang(i/12);txt(m+'',CXX+Math.cos(a)*RR,CY+Math.sin(a)*RR+15,44,{wt:700,sw:0,col:'#D9CEFF'})});const p=eio(sg(t,19.6,20.7)),f=lerp(0,.8,p);A(sg(t,20.7,21),()=>{arc(RR,ang(.8),ang(1),'#FF5D73',64);0});LB();}
 else{for(let i=0;i<60;i++){const a=ang(i/60),l=i%5?14:30;line([[CXX+Math.cos(a)*(RR+30),CY+Math.sin(a)*(RR+30)],[CXX+Math.cos(a)*(RR+30-l),CY+Math.sin(a)*(RR+30-l)]],'#D9CEFF',i%5?4:7)}
  if(t<27.4){const f=49/60+sg(t,24.4,27.2)*10.9/60;arc(RR,ang(49/60),ang(f),'#FF5D73',64);}else{A(1-sg(t,27.4,28),()=>arc(RR,ang(49/60),ang(1),'#FF5D73',64));A(sg(t,28,28.3),()=>{arc(RR,ang(1-.18/60),ang(1),'#FFD43B',74);glow(CXX,CY-RR,90,'#FFD43B',.6+.3*Math.sin(t*8))})}}
 circ(CXX,CY,262,'#0E0730');
 vign(()=>{
  if(t<3.6){glow(CXX,CY,260,'#8E5BFF',.6);for(let i=0;i<150;i++){const r=6+i*1.6,a=i*.21+(i%2)*Math.PI+t*.5;A(.9-i/200,()=>circ(CXX+Math.cos(a)*r,CY+Math.sin(a)*r*.62,2+((i*7)%5),i%3?'#FFE6A8':'#C9A6FF'))}glow(CXX,CY,80,'#FFF6D0',1)}
  else if(t<7.6){const u=t-3.8;if(u>0){const r=eo(cl(u/1.4))*270;glow(CXX,CY,r+60,'#FF9F1C',1);glow(CXX,CY,r*.7+20,'#FFF6D0',1);const q=rng(4);for(let i=0;i<90;i++){const a=q()*6.28,d=q()*r*1.2+u*10;circ(CXX+Math.cos(a)*d,CY+Math.sin(a)*d,3+q()*6,['#fff','#FFD43B','#FF5D73','#9D7BFF'][i%4])}}else circ(CXX,CY,5+3*Math.sin(t*30),'#fff')}
  else if(t<11.9){stars(1,t);const p=Math.max(.001,back(sg(t,8.1,8.7)));glow(CXX,CY,250,'#4FB3FF',.5*p);earth(CXX,CY,165*p,t)}
  else if(t<19.1){const d=t>16.6;g.fillStyle=d?'#5A2A2F':'#8ED8F0';g.fillRect(0,0,W,H);if(d)glow(CXX+90,CY+110,330,'#FF7A1C',1-sg(t,16.6,19)*.5);ell(CXX,CY+250,330,130,d?'#33191E':'#4E9B57');if(!d){poly([[330,CY+150],[430,CY-20],[530,CY+150]],'#9A7B6B');}
   dino(CXX-15,CY+175,1.15,d?0:t,d?'#1F1014':'#6FCF6B',d?'#120A0D':'#4FA850');if(t>15.4&&!d){const p=sg(t,15.4,16.6),x=lerp(300,650,p),y=lerp(700,CY+140,p);line([[x,y],[x-120,y-105]],'#FFB627',44);line([[x,y],[x-80,y-70]],'#FF6B35',34);circ(x,y,30,'#4A3B47')}if(d)A(1-sg(t,16.6,17.1),()=>{g.fillStyle='#fff';g.fillRect(0,0,W,H)})}
  else if(t<23.9){g.fillStyle='#1C2358';g.fillRect(0,0,W,H);stars(1,t);ell(CXX,CY+240,330,110,'#3B2A3A');glow(CXX+60,CY+110,220,'#FF9F1C',.75+.1*Math.sin(t*17));line([[565,CY+168],[635,CY+148]],'#7A4A30',17);line([[635,CY+168],[565,CY+148]],'#7A4A30',17);[[0,'#FF6B35',1],[0,'#FFD43B',.58]].forEach(([d,c,k])=>{const h=(88+Math.sin(t*19)*10)*k;g.fillStyle=c;g.beginPath();g.moveTo(600-34*k,CY+152);g.quadraticCurveTo(600-40*k,CY+110,600+Math.sin(t*13)*8,CY+152-h);g.quadraticCurveTo(600+40*k,CY+110,600+34*k,CY+152);g.fill()});person(470,CY+180,1.25,{shirt:'#A8693B',arm:.6+.2*Math.sin(t*5)})}
  else if(t<27.6){g.fillStyle='#F6B65B';g.fillRect(0,0,W,H);circ(640,CY-110,46,'#FFF0B8');poly([[330,CY+130],[480,CY-90],[630,CY+130]],'#D98A3D');poly([[480,CY-90],[630,CY+130],[510,CY+130]],'#B56E2C');poly([[560,CY+130],[660,CY-10],[770,CY+130]],'#D98A3D');poly([[660,CY-10],[770,CY+130],[690,CY+130]],'#B56E2C');g.fillStyle='#E9A04C';g.fillRect(0,CY+130,W,300);person(470,CY+215,.85,{shirt:'#fff',arm:.5})}
  else{g.fillStyle='#17104A';g.fillRect(0,0,W,H);stars(.8,t);const bl=t>28.2&&t<28.5?Math.abs((t-28.35)/.15):1;[-1,1].forEach(d=>{const x=CXX+d*100;ell(x,CY,78,Math.max(5,64*bl),'#fff');if(bl>.35){circ(x,CY,36*Math.min(1,bl),'#7B4A2B');circ(x,CY,18,INK);circ(x-10,CY-10,7,'#fff')}for(let i=-2;i<=2;i++)line([[x+i*28,CY-(60-Math.abs(i)*8)*bl],[x+i*34,CY-(60-Math.abs(i)*8)*bl-24]],'#D9CEFF',6)})}});
 if(mode==1){const p=eio(sg(t,19.6,20.7));const a=ang(lerp(0,.8,p)),b=ang(lerp(0,11+.8,p)/12);line([[CXX+Math.cos(a)*268,CY+Math.sin(a)*268],[CXX+Math.cos(a)*(RR+45),CY+Math.sin(a)*(RR+45)]],'#fff',11)}
 g.restore();
 const lab=t<3.6?null:t<7.6?['1 มกราคม 00:00',3.8]:t<11.9?['2 กันยายน',8.6]:t<15.2?['25 ธันวาคม',12.8]:t<19.1?['30 ธันวาคม',16.2]:t<23.9?['31 ธ.ค. 23:48 น.',20.7]:t<27.6?['11 วินาทีสุดท้าย',24.4]:['0.18 วินาที',28.2];
 if(lab&&t>=lab[1])at(540,1530,()=>txt(lab[0],0,0,90,{col:'#FFD43B'}),back(sg(t,lab[1],lab[1]+.25)));
 fw(260,760,30.4,t,'#FF5D73');fw(830,700,31,t,'#5DE0FF');fw(330,1690,31.7,t,'#FFD43B');
 captions([{a:0,b:3.6,l:['ถ้าจักรวาลทั้งหมด','ย่อเหลือแค่ *1 ปี*'],s:108},{a:3.8,b:7.4,l:['*บิ๊กแบง* เกิดตอน','เที่ยงคืนวันปีใหม่']},{a:7.6,b:11.8,l:['ผ่านไป *8 เดือน*','*โลก*ถึงเพิ่งเกิด']},{a:12,b:15.2,l:['*ไดโนเสาร์*โผล่มา','ตอน*วันคริสต์มาส*']},{a:15.4,b:19,l:['อยู่ได้แค่ 5 วัน','ก็*สูญพันธุ์*']},{a:19.3,b:23.8,l:['*มนุษย์*เพิ่งโผล่มา','*12 นาที*ก่อนสิ้นปี']},{a:24,b:27.4,l:['*ประวัติศาสตร์ทั้งหมด*','ที่เคยถูกจดบันทึก']},{a:27.6,b:30.2,l:['ทั้งชีวิตเรา *80 ปี*','คือ*กะพริบตาครั้งเดียว*']},{a:30.3,b:33,l:['แค่แป๊บเดียวเอง','*ใช้ให้คุ้มนะ*'],s:104}],t)};
