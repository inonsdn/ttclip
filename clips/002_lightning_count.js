MUSIC='dark';
DUR=29;
const G2=1400,BX=800;
const ST=[0,4.2,8.8,21.2];const AR=8.8+2.92;
CUES=[[0,'zap'],[.9,'tick'],[1.7,'tick'],[2.5,'tick'],[3.1,'thunder'],[4.2,'zap'],[8.8,'zap'],[9.8,'tick'],[10.8,'tick'],[AR,'thunder'],[14.2,'whoosh'],[15.2,'ding',0],[16.4,'ding',2],[17.6,'ding',4],[21.2,'zap'],[22,'thunder'],[24.6,'whoosh'],[26.6,'pop',3]];
function bolt(seed,x0,y0,x1,y1,w,a){const r=rng(seed);let p=[[x0,y0],[x1,y1]];for(let k=0,d=110;k<5;k++,d*=.55){const q=[p[0]];for(let i=1;i<p.length;i++){q.push([(p[i-1][0]+p[i][0])/2+(r()-.5)*d*1.5,(p[i-1][1]+p[i][1])/2]);q.push(p[i])}p=q}
 const br=[];[7,13,19].forEach(i=>{let [x,y]=p[i];const b=[[x,y]],s=r()<.5?-1:1;for(let j=0;j<5;j++){x+=s*(14+r()*26);y+=18+r()*22;b.push([x,y])}br.push(b)});
 A(a,()=>{g.shadowColor='#9FB8FF';g.shadowBlur=50;line(p,'#FFF3B0',w);br.forEach(b=>line(b,'#FFF3B0',w*.45));g.shadowBlur=0;line(p,'#fff',w*.5)})}
function cloud(x,y,s,c,c2){at(x,y,()=>{[[-150,20,80],[-70,-35,105],[40,-55,120],[140,-5,90]].forEach(q=>circ(...q,c));rr(-228,10,460,92,46,c);[[-60,-50,60],[45,-75,68]].forEach(q=>circ(...q,c2))},s)}
const rain=(()=>{const r=rng(5);return Array.from({length:110},()=>[r()*1300,r()*1100,.7+r()*.6])})();
const skyl=(()=>{const r=rng(11);let x=-20,o=[];while(x<1100){const w=60+r()*70;o.push([x,w,90+r()*190,r()]);x+=w+4}return o})();
function house(x,lit,sh){at(x+sh,G2,()=>{poly([[-165,-200],[0,-330],[165,-200]],'#D9553F');rr(-140,-205,280,205,4,'#F0D9B5');rr(-140,-205,280,18,0,'#D3B78C');rr(-112,-160,120,110,8,'#5B3A29');rr(-104,-152,104,94,4,lit?'#FFE08A':'#394680');rr(48,-140,66,140,6,'#7A4A30');circ(102,-68,5,'#FFD43B')})}
function base(t,o={}){let f=0;ST.forEach(s=>{if(t>=s)f=Math.max(f,(1-sg(t,s+.05,s+.55))*(Math.sin((t-s)*48)>-.55||t-s<.08?1:.4))});
 vg([[0,mix('#0E1036','#5A62C8',f)],[.72,mix('#33336F','#A6A4F0',f)]]);
 skyl.forEach(([x,w,h,r])=>{rr(x,G2-h,w,h,0,mix('#23245A','#6A69BD',f));if(r>.3)for(let i=0;i<h/40-1;i++)rr(x+14+((i*37)%(w-34)),G2-h+16+i*36,10,14,1,'#F5D66B66')});
 ST.forEach((s,i)=>{if(t>=s&&t<s+.75)bolt(41+i*9,BX,880,BX-30,G2,16,1-sg(t,s+.4,s+.75))});
 cloud(150,800,.9,'#4A4C86','#5F62A3');cloud(BX,820,1.15,mix('#6B6EAE','#E6E4FF',f),mix('#8286C4','#fff',f));
 g.fillStyle='#1D3B3E';g.fillRect(0,G2,W,H);g.fillStyle='#2A5552';g.fillRect(0,G2,W,16);
 A(.4,()=>rain.forEach(([x,y,v])=>{const Y=760+((y+t*1500*v)%(G2-760));const X=x-110-(Y-760)*.12;line([[X,Y],[X-5,Y+34]],'#B9C8FF',3)}));return f}
draw=t=>{
 const f=base(t);const boom=[3.1,AR,22].reduce((a,k)=>a+(t>k&&t<k+.7?Math.sin((t-k)*60)*(1-(t-k)/.7)*9:0),0);
 if(t<21){house(200,1,boom);g.save();g.beginPath();g.rect(96+boom,G2-152,104,94);g.clip();person(148+boom,G2+35,.95,{scared:(t>3.05&&t<4.1)||(t>AR&&t<14)});g.restore()}
 if(t<3.6){const k=t<.9?0:t<1.7?1:t<2.5?2:3,s0=[0,.9,1.7,2.5][k];if(k)at(470,1130,()=>txt(k+'',0,0,280,{col:'#FFD43B'}),lerp(1.5,1,eo(sg(t,s0,s0+.2))))}
 if(t>=4.2&&t<8.2){const p=sg(t,4.2,4.45);if(p<1){g.strokeStyle='#FFF3B0';g.lineWidth=14;g.beginPath();g.arc(BX,1200,p*700,0,7);g.stroke()}
  A(sg(t,4.5,4.8)*(1-sg(t,8,8.2)),()=>{line([[BX-40,1210],[225,1262]],'#FFE566',9);poly([[182,1266],[232,1236],[236,1290]],'#FFE566');txt('300,000 กม./วินาที',650,1150,58,{col:'#FFE566'})})}
 if(t>=8.8&&t<14.2){const u=Math.min(t-8.8,2.92),el=t-8.8;g.save();g.beginPath();g.rect(0,0,W,G2);g.clip();for(let i=0;i<6;i++){const r=(el-i*.22)*205;if(r>0&&el<4.6)A((1-i*.15)*(1-sg(r,560,850)),()=>{g.strokeStyle='#7DF0E0';g.lineWidth=11-i;g.beginPath();g.arc(BX-10,1290,r,0,7);g.stroke()})}g.restore();
  // ruler
  A(sg(t,8.9,9.2),()=>{line([[200,1462],[800,1462]],'#fff',7);for(let i=0;i<=3;i++){const x=i<3?800-i*205:200;line([[x,1444],[x,1480]],'#fff',7)}const x=800-u*205;circ(x,1462,17,'#7DF0E0');txt('1 กม.',500,1535,50)});
  at(500,1120,()=>{txt(u.toFixed(1)+' วิ',0,0,130,{col:t>AR?'#FFD43B':'#7DF0E0'})},1+.15*(t>AR?1-sg(t,AR,AR+.3):0));if(t>AR)at(230,1010,()=>txt('ครืนนน!',0,0,84,{col:'#FFD43B'}),back(sg(t,AR,AR+.25)),-.12+.03*Math.sin(t*40))}
 if(t>=14.2&&t<21){A(sg(t,14.2,14.5)*(1-sg(t,20.8,21)),()=>{g.fillStyle='rgba(12,13,46,.72)';g.fillRect(0,0,W,H);
  at(540,790,()=>txt('วินาที ÷ 3 = *กม.*',0,0,112),back(sg(t,14.4,14.8)));
  [[15.2,3,1],[16.4,6,2],[17.6,15,5]].forEach(([k,s,m],i)=>{const p=sg(t,k,k+.6),y=990+i*170;A(sg(t,k,k+.15),()=>{at(215,y,()=>{txt(s+' วิ',0,22,72)});const e=lerp(330,330+70*m+60,eo(p));line([[330,y],[e,y]],'#7DF0E0',26);at(e+30,y,()=>txt(m+' กม.',0,22,72,{col:'#FFD43B',al:'left'}),back(p))})})})}
 if(t>=21){house(230,1,boom);const go=sg(t,24.4,26.6),x=lerp(700,325,eio(go));if(go<1)person(x,G2,1.15,{shirt:'#F9C846',run:go>0?t:0,scared:t>21.3&&t<24.4});else{rr(230+48,G2-140,66,140,6,'#FFE08A');at(230+81,G2,()=>person(0,0,.66,{shirt:'#F9C846'}))}}
 captions([{a:0,b:3.6,l:['เห็นฟ้าแลบ แล้ว*นับเลข*','รู้ว่า*ฟ้าผ่าใกล้แค่ไหน*'],s:92},{a:3.8,b:8.3,l:['*แสง*เร็วมาก','ถึงตาเราแทบจะทันที']},{a:8.5,b:AR,l:['แต่*เสียง*ช้ากว่าเยอะ','แค่ *343 เมตร/วินาที*']},{a:AR+.05,b:14.2,l:['ผ่านไป *3 วินาที*','เสียงเพิ่งมาได้ *1 กม.*']},{a:14.4,b:21,l:['สูตรจำง่ายๆ','นับได้กี่วิ *หารด้วย 3*']},{a:21.4,b:24.4,l:['ถ้า*ได้ยินเสียง*ฟ้าร้อง','= ใกล้พอที่จะ*โดนผ่า*']},{a:24.5,b:29,l:['*เข้าตัวอาคารทันที*','แล้วรออย่างน้อย *30 นาที*','หลังฟ้าร้องครั้งสุดท้าย'],s:80}],t)};
