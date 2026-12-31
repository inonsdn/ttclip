MUSIC='bub';
DUR=30;
CUES=[[0,'bubble'],[3.6,'whoosh'],[4.6,'ding',0],[4.9,'ding',1],[6.9,'ding',3],...Array.from({length:7},(_,i)=>[4.4+i*.85,'heart']),[10.6,'whoosh'],[11.4,'pop',1],[12.6,'pop',3],[16.2,'whoosh'],[16.4,'heart'],[17.1,'heart'],[17.9,'boom'],[18,'bubble'],[19.6,'bubble'],[22.6,'whoosh'],...Array.from({length:8},(_,i)=>[23.4+i*.16,'pop',i]),[26.6,'ding',4]];
const bub=(()=>{const r=rng(9);return Array.from({length:34},()=>[r()*W,r()*1900,5+r()*15,.5+r()])})();
function sea(t){vg([[0,'#12A5B5'],[.45,'#0B6E94'],[1,'#092F5C']]);for(let i=0;i<5;i++)A(.10+.04*Math.sin(t*.8+i),()=>{const x=60+i*250+Math.sin(t*.3+i)*40;const k=g.createLinearGradient(0,0,0,1300);k.addColorStop(0,'#D8FFF4');k.addColorStop(1,'#D8FFF400');poly([[x,-20],[x+110,-20],[x-60,1300],[x-330,1300]],k)});
 bub.forEach(([x,y,r,v])=>{const Y=((y-t*90*v)%1900+1900)%1900;A(.35,()=>{g.strokeStyle='#D8FFF4';g.lineWidth=3;g.beginPath();g.arc(x+Math.sin(t*2+y)*9,Y,r,0,7);g.stroke()})});
 g.fillStyle='#0A4766';g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=40)g.lineTo(x,1500+Math.sin(x*.007)*40+Math.sin(x*.021)*12);g.lineTo(W,H);g.fill();
 [[90,1540,'#F26A8D'],[960,1520,'#F9A03F'],[200,1570,'#7B5BD6']].forEach(([x,y,c],k)=>{for(let i=-2;i<=2;i++)line([[x,y+30],[x+i*18,y-50],[x+i*34+Math.sin(t*1.4+i+k)*9,y-110-(2-Math.abs(i))*30]],c,17)})}
function heart(x,y,s,c){at(x,y,()=>{g.fillStyle=c;g.beginPath();g.moveTo(0,32);g.bezierCurveTo(-52,-4,-34,-42,-10,-34);g.quadraticCurveTo(-2,-31,0,-20);g.quadraticCurveTo(2,-31,10,-34);g.bezierCurveTo(34,-42,52,-4,0,32);g.fill();A(.5,()=>ell(-15,-17,6,9,'#fff',.5))},s)}
const beat=u=>{u=((u%.85)+.85)%.85;return 1+.24*Math.exp(-Math.pow((u-.08)/.06,2))+.13*Math.exp(-Math.pow((u-.27)/.06,2))};
// arms in local coords; swim 0..1 streamlines
function armPts(i,t,sw,len){const k=(i-3.5)/3.5;const base=Math.PI/2-k*lerp(1.12,.16,sw);let x=k*lerp(118,66,sw),y=70+(1-k*k)*28;const P=[[x,y]];let a=base;const N=26;for(let j=0;j<N;j++){const f=j/N;a=base+lerp(1,.22,sw)*(Math.sin(t*1.6+i*1.3-f*4.2)*.62*f+(-k)*f*f*1.5*(i%2?1:-.6)*1.1);x+=Math.cos(a)*len/N;y+=Math.sin(a)*len/N;P.push([x,y])}return P}
function octo(x,y,s,t,o={}){const {sw=0,xray=0,neu=0,rot=0,stop=0,col='#F2674B',dk='#C9432F',lt='#FFB59B'}=o;at(x,y,()=>{const order=[0,7,2,5,1,6,3,4];const pulse=1+.03*Math.sin(t*2.4);
 order.forEach((i,q)=>{const P=armPts(i,t,sw,lerp(400,430,sw));const c=q<4?dk:col;const wd=f=>lerp(33,5,Math.pow(f,.8));for(let j=0;j<P.length;j++)circ(P[j][0],P[j][1],wd(j/26),c);for(let j=1;j<P.length;j++)line([P[j-1],P[j]],c,2*wd(j/26));
  if(q>=4||sw<.5)for(let j=3;j<25;j+=2){const a=Math.atan2(P[j+1][1]-P[j][1],P[j+1][0]-P[j][0]),w=wd(j/26),d=i<4?-1:1;circ(P[j][0]-Math.sin(a)*w*.45*d,P[j][1]+Math.cos(a)*w*.45*d,w*.3,lt)}
  if(neu>0){const on=sg(neu,i*.1,i*.1+.2);for(let j=2;j<26;j++){const fl=.5+.5*Math.sin(t*9-j*.9+i);A(on*(.35+.65*fl),()=>{glow(P[j][0],P[j][1],24,'#FFF07A',.8);circ(P[j][0],P[j][1],5.5,'#FFFBD0')})}}});
 // mantle
 g.save();g.scale(pulse*lerp(1,.86,sw),1/pulse*lerp(1,1.12,sw));g.fillStyle=col;g.beginPath();g.moveTo(-128,60);g.bezierCurveTo(-110,10,-205,-70,-195,-215);g.bezierCurveTo(-185,-390,185,-390,195,-215);g.bezierCurveTo(205,-70,110,10,128,60);g.bezierCurveTo(110,130,-110,130,-128,60);g.fill();
 A(1-xray,()=>{[[-90,-255,26],[-30,-305,17],[70,-280,30],[120,-190,18],[-130,-170,15],[10,-215,14]].forEach(q=>circ(...q,dk));A(.35,()=>ell(-85,-285,55,26,'#fff',-.5))});g.restore();
 if(xray>0)A(xray,()=>{ell(0,-190,152,148,'#3A1330E8');const hc='#4B8BFF';const b=beat(t-4.4),bs=stop?1:b;A(.9,()=>{[-1,1].forEach(d=>{line([[0,-165],[d*62,-190],[d*92,-245]],'#6FB0FF',9);for(let i=0;i<5;i++)ell(d*(92+(i%2)*10),-268+i*13-20,24,5,'#FF9EB5',d*.4)})});heart(-88,-205,1.0*b,hc);heart(88,-205,1.0*b,hc);heart(0,-135,1.5*bs,stop?'#7C86A8':'#2F6BFF')});
 // eyes
 [-1,1].forEach(d=>{const ex=d*72,ey=8;circ(ex,ey,43,dk);circ(ex,ey-2,36,'#FFF4DC');const bl=((t+1)%3.7)<.13?.1:1;ell(ex+(o.look||0)*7,ey,25,12*bl,INK);circ(ex-7,ey-5,4,'#fff')});line([[-17,70],[0,78],[17,70]],INK,6)},s,rot)}
function drop(x,y,s,c,c2){at(x,y,()=>{g.fillStyle=c;g.beginPath();g.moveTo(0,-150);g.bezierCurveTo(30,-80,100,-25,100,45);g.arc(0,45,100,0,Math.PI);g.bezierCurveTo(-100,-25,-30,-80,0,-150);g.fill();ell(-48,50,14,34,c2,.25)},s)}
draw=t=>{sea(t);
 if(t<3.6)octo(540,1080+Math.sin(t*1.8)*16,1.12,t,{look:Math.sin(t*1.5)});
 else if(t<10.6){const z=eio(sg(t,3.6,4.4));octo(540,lerp(1080,1270,z)+Math.sin(t*1.8)*8,lerp(1.12,1.65,z),t,{xray:sg(t,3.9,4.5)});
  if(t>4.6)A(sg(t,4.6,4.9),()=>{at(250,1130,()=>txt('เหงือก',0,0,52,{col:'#FFB8CB'}));at(830,1130,()=>txt('เหงือก',0,0,52,{col:'#FFB8CB'}))});
  if(t>6.9)A(sg(t,6.9,7.2),()=>txt('ดวงหลัก',540,1160,46,{col:'#9CC4FF'}))}
 else if(t<16.2){A(.45,()=>{});octo(540,1450,.62,t,{});
  const p=back(sg(t,11.1,11.5)),q=back(sg(t,12.3,12.7));if(t>11.1){drop(300,910,p*1.25,'#E5383B','#FF9A9A');at(300,980,()=>txt('Fe',0,0,96,{sw:0}),p);at(300,1130,()=>txt('คน: เหล็ก',0,0,58),p)}if(t>12.3){drop(765,910,q*1.25,'#2F6BFF','#A9C8FF');at(765,980,()=>txt('Cu',0,0,96,{sw:0}),q);at(765,1130,()=>txt('หมึก: ทองแดง',0,0,58),q)}}
 else if(t<22.6){const stp=t>17.9;const u=t-17.9;const y=stp?1150-Math.sin(u*3.1)*38:1220;const sw=eio(sg(t,17.5,18.1))*(1-eio(sg(t,20.4,21)));
  if(sw>.3)for(let i=0;i<9;i++){const Y=700+((i*137+t*900)%800);A(.35*sw,()=>line([[110+(i*211)%860,Y],[110+(i*211)%860,Y+90]],'#D8FFF4',7))}
  octo(540,lerp(1220,y,sw),1.2,t,{sw,xray:1,stop:sw>.5});if(sw>.5)at(850,900,()=>{txt('หยุดเต้น!',0,0,72,{col:'#FF8FA3'})},1+.05*Math.sin(t*14),.08);}
 else octo(540,1060+Math.sin(t*1.8)*12,1.18,t,{neu:sg(t,23.3,24.9),look:Math.sin(t)});
 captions([{a:0,b:3.6,l:['สัตว์ตัวนี้มี *3 หัวใจ*','และ*เลือดสีน้ำเงิน*'],s:100},{a:3.8,b:6.9,l:['*2 ดวงเล็ก*','ปั๊มเลือดผ่าน*เหงือก*']},{a:7,b:10.6,l:['*1 ดวงใหญ่*','ส่งเลือดไปทั่วตัว']},{a:10.8,b:16.2,l:['เลือดเราแดงเพราะ*เหล็ก*','เลือดหมึกใช้*ทองแดง*','เลยเป็น*สีน้ำเงิน*'],s:80},{a:16.4,b:19.7,l:['แต่ตอน*ว่ายน้ำ*','หัวใจดวงใหญ่จะ*หยุดเต้น*']},{a:19.8,b:22.6,l:['มันเลยเหนื่อยง่าย','และ*ชอบคลานมากกว่า*']},{a:22.8,b:26.4,l:['แถมเซลล์ประสาท','ราว *2 ใน 3 อยู่ที่แขน*']},{a:26.5,b:30,l:['แขนแต่ละข้างเลย','*ขยับเองได้* ไม่ต้องรอสมอง'],s:82}],t)};
