MUSIC='pluck';DUR=32.2;
CUES=[[0,'pop',3],[.7,'pop',5],[1.3,'boom'],[3.9,'whoosh'],[4.5,'boom'],[5.6,'ding',1],[6,'ding',3],[8.5,'whoosh'],[8.9,'thunder'],[11.2,'pop',1],[13.9,'whoosh'],[14.8,'tick'],[15.2,'tick'],[16.4,'ding',4],[18.8,'whoosh'],[19.4,'pop',1],[20.2,'pop',3],[22.2,'boom'],[23.6,'ding',2],[25,'whoosh'],[25.5,'ding',4],[28.5,'whoosh'],[28.9,'boom'],[30,'fire']];
const cols=['#FF7A59','#4FC3B0','#FFD43B','#7C8CF0','#F28CC0'];
const cloudsD=[[150,640,1],[800,760,.8],[460,560,.6],[980,1000,.7]];
function cloud(x,y,s,c){at(x,y,()=>{circ(-70,0,52,c);circ(0,-26,70,c);circ(74,0,56,c);rr(-122,0,250,52,26,c)},s)}
function bg(t,rain=0){vg([[0,mix('#2E9BE6','#45536F',rain)],[.5,mix('#7CCBF5','#75859C',rain)],[.8,mix('#FFE9B8','#9AA3AE',rain)]]);
 if(rain<1)A(1-rain,()=>{glow(900,640,330,'#FFF3A8',.8);circ(900,640,78,'#FFE066')});
 cloudsD.forEach(([x,y,s],i)=>cloud((x+t*14*(i%2?1:-1)+1400)%1400-150,y,s*(1+rain*.5),mix('#FFFFFF','#566178',rain)));
 g.fillStyle=mix('#6CC566','#4E7A5B',rain);g.beginPath();g.moveTo(0,H);g.lineTo(0,1480);g.quadraticCurveTo(540,1390,1080,1480);g.lineTo(W,H);g.fill();
 g.fillStyle=mix('#4FA653','#3C614A',rain);g.beginPath();g.moveTo(0,H);g.lineTo(0,1640);g.quadraticCurveTo(540,1570,1080,1660);g.lineTo(W,H);g.fill();
 g.strokeStyle='#ffffffcc';g.lineWidth=5;g.beginPath();g.moveTo(-10,90);g.quadraticCurveTo(540,220,1090,90);g.stroke();for(let i=0;i<12;i++){const u=(i+.5)/12,x=u*1080,y=90+260*u*(1-u);poly([[x-34,y],[x+34,y],[x+Math.sin(t*3+i)*7,y+64]],cols[i%5])}}
function cross(x,y,s,a){A(a,()=>{for(const [c,w] of [['#fff',s*.36],['#E5262B',s*.24]]){line([[x-s,y-s],[x+s,y+s]],c,w);line([[x+s,y-s],[x-s,y+s]],c,w)}})}
function tick(x,y,s,a){A(a,()=>{for(const [c,w] of [['#fff',s*.5],['#1E9E5A',s*.32]])line([[x-s,y],[x-s*.25,y+s*.75],[x+s,y-s*.75]],c,w)})}
function umb(x,y,s,c){at(x,y,()=>{line([[0,0],[0,170]],'#3B2A3A',9);g.fillStyle=c;g.beginPath();g.arc(0,0,125,Math.PI,0);for(let i=0;i<4;i++)g.quadraticCurveTo(125-i*62.5-31,-30,125-(i+1)*62.5,0);g.fill();circ(0,-128,8,'#3B2A3A')},s)}
// January with the 1st on a Friday: true for both 2508 and 2570
function jan(x,y,s,t,k){at(x,y,()=>{rr(-384,-330,780,690,34,'#00000030');rr(-390,-342,780,690,34,'#FFF8E7');g.save();g.beginPath();g.roundRect(-390,-342,780,690,34);g.clip();g.fillStyle='#1E9E8A';g.fillRect(-390,-342,780,130);g.restore();txt('มกราคม',0,-250,84,{sw:0});
  ['อา','จ','อ','พ','พฤ','ศ','ส'].forEach((d,i)=>txt(d,-318+i*106,-148,44,{sw:0,col:i==6?'#7C4DCC':i?'#8A7A80':'#E5484D',wt:700}));
  for(let d=1;d<=31;d++){const c=(d+4)%7,r=Math.floor((d+4)/7),X=-318+c*106,Y=-74+r*80;if(d==9&&t>k){const p=back(sg(t,k,k+.4));circ(X,Y-18,45*p,'#FFD43B');g.strokeStyle='#E5262B';g.lineWidth=8;g.beginPath();g.arc(X,Y-18,48*p,0,7);g.stroke()}txt(''+d,X,Y,50,{sw:0,col:c==6?'#7C4DCC':c?'#3A1420':'#E5484D',wt:d==9?800:700})}},s)}
function tank(x,y,s,t){at(x,y,()=>{rr(-235,-70,470,92,46,'#3A4A35');for(let i=0;i<6;i++){circ(-180+i*72,-24,31,'#5E7455');circ(-180+i*72,-24,13,'#2C3828');line([[-180+i*72,-24],[-180+i*72+Math.cos(t*4)*26,-24+Math.sin(t*4)*26]],'#2C3828',6)}
  poly([[-245,-72],[-200,-140],[215,-140],[255,-72]],'#7E9A6A');rr(-110,-222,230,90,30,'#8FAE78');line([[110,-180],[330,-206]],'#7E9A6A',26);rr(318,-226,34,40,8,'#5E7455');rr(-50,-240,100,26,12,'#5E7455');circ(-150,-106,18,'#FFD43B');circ(160,-106,18,'#FFD43B')},s)}
function plane(x,y,s,r){at(x,y,()=>{for(let i=0;i<5;i++)A(.55-i*.1,()=>circ(-190-i*52,Math.sin(i)*5,18+i*5,'#fff'));poly([[-150,0],[-205,-82],[-150,-82],[-90,-14]],'#E5484D');ell(0,0,160,38,'#F4F7FB');poly([[10,10],[-70,104],[-20,104],[70,10]],'#AFC3D6');g.fillStyle='#3D7EA6';g.beginPath();g.ellipse(64,-20,44,22,0,Math.PI,0);g.fill();ell(150,0,22,18,'#E5484D')},s,r)}
draw=t=>{const rain=t>8.5&&t<13.9?sg(t,8.5,9.1)*(1-sg(t,13.5,13.9)):0;bg(t,rain);
 if(t<3.9){sheet(540,930,1.28,'วันเด็ก','2507','',{bs:150,by:84,r:.02*Math.sin(t*3)});cross(540,960,150*Math.max(.01,back(sg(t,1.25,1.6))),sg(t,1.25,1.3));
  [[200,1.25,0,'#F28CC0'],[540,1.35,2,0],[880,1.25,3,'#FFD43B']].forEach(([x,s,c,b],i)=>kid(x,1610,s,{shirt:cols[c],bow:b,mood:t>1.3?'sad':'happy',arm:t>1.3?0:.9}));}
 else if(t<8.5){const p=sg(t,4,4.5);sheet(540,lerp(300,950,eo(p)),1.5,'ตุลาคม','3','จันทร์ 2498',{c:'#E88B2E',bs:260,by:96,r:.02*Math.sin(t*2)});
  [[180,0,0],[900,3,'#FFD43B']].forEach(([x,c,b],i)=>{const j=Math.abs(Math.sin(t*5+i));kid(x,1620-j*60,1.35,{shirt:cols[c],bow:b,arm:1});});kid(540,1640-Math.abs(Math.sin(t*5+2))*50,1.35,{shirt:cols[1],arm:1});
  balloon(140,1060+Math.sin(t*2)*16,60,'#F28CC0',t);balloon(950,1030+Math.sin(t*2+1)*16,60,'#7C8CF0',t)}
 else if(t<13.9){A(rain*.6,()=>{const r=rng(5);for(let i=0;i<90;i++){const x=r()*1200-40,y=(r()*1900+t*(1300+r()*500))%1900;line([[x,y],[x-10,y+44]],'#D6ECFF',4)}});
  sheet(540,790,.82,'ตุลาคม','จันทร์','',{bs:120,by:96,c:'#56657F'});
  [[215,2,0],[400,4,'#FFD43B']].forEach(([x,c,b],i)=>{kid(x,1590,1.3,{shirt:cols[c],bow:b,mood:'sad',arm2:i?0:.55});});umb(310,1215,1.55,'#E5484D');
  const q=sg(t,11.1,11.6),X=lerp(1200,800,eo(q))+Math.max(0,t-12)*22;if(q>0){person(X,1590,2.15,{shirt:'#4A6FA5',run:t*.5});rr(X+48,1452,104,76,10,'#7A4B2A');rr(X+80,1434,40,22,8,'#4A2C18');at(X,1140,()=>txt('ไปทำงาน',0,0,58),back(q))}}
 else if(t<18.8){const p=eio(sg(t,14.6,15.5));if(p<1)sheet(540-p*900,1000,1.3,'ตุลาคม','จันทร์','แรกของเดือน',{bs:120,by:60,c:'#E88B2E',r:-p*.3});if(p>0)jan(1620-p*1080,990,1.13,t,16.3);
  kid(200,1690,1.1,{shirt:cols[0],arm:t>16.3?1:0});kid(880,1690,1.1,{shirt:cols[3],bow:'#FFD43B',arm:t>16.3?1:0})}
 else if(t<25){[[2506,210,19.2],[2507,540,19.7],[2508,870,20.2]].forEach(([y,x,k],i)=>{const p=back(sg(t,k,k+.3));if(p>0)sheet(x,790,.74*p,'วันเด็ก',''+y,'',{bs:150,by:92,c:['#E88B2E','#8A8F9E','#1E9E8A'][i]})});
  tick(210,970,46,sg(t,19.5,19.7));tick(870,970,46,sg(t,23.6,23.8));cross(540,810,92*Math.max(.01,back(sg(t,22.2,22.5))),sg(t,22.2,22.3));
  A(sg(t,20.2,20.5),()=>{rr(100,1110,880,270,36,'#FFF8E7');line([[190,1240],[890,1240]],'#D8CDBE',18);txt('ม.ค. 2507',300,1325,52,{sw:0,col:'#8A7A80'});txt('5 ก.พ. 2507',755,1325,52,{sw:0,col:'#E5484D'});circ(300,1240,20,'#8A7A80');circ(755,1240,20,'#E5484D');const X=lerp(190,755,eio(sg(t,20.5,21.8)));line([[190,1240],[X,1240]],'#FFD43B',18);circ(X,1240,28,'#FF9F1C');A(sg(t,21.8,22),()=>txt('ประกาศเปลี่ยน',755,1195,46,{sw:0,col:'#3A1420'}))});
  kid(330,1680,1.2,{shirt:cols[2],mood:t>22.2&&t<23.6?'sad':'happy'});kid(750,1680,1.2,{shirt:cols[4],bow:'#4FC3B0',mood:t>22.2&&t<23.6?'sad':'happy'})}
 else if(t<28.4){jan(540,990,1.13*Math.max(.01,back(sg(t,25,25.4))),t,25.9);[[120,600,0],[965,620,4],[80,980,3],[1010,1010,1]].forEach(([x,y,c],i)=>balloon(x,y+Math.sin(t*2+i)*18,62,cols[c],t));kid(200,1690,1.1,{shirt:cols[0],arm:1});kid(540,1700,1.1,{shirt:cols[2],arm:1});kid(880,1690,1.1,{shirt:cols[3],bow:'#FFD43B',arm:1})}
 else{plane(lerp(-300,1500,sg(t,28.4,32)),720-Math.sin(sg(t,28.4,32)*3)*70,1.25,-.1);const X=520+Math.sin(t*1.3)*10;const b=Math.sin(t*9)*3;kid(X-90,1330+b,1.15,{shirt:cols[0],arm:1});kid(X+70,1330+b,1.15,{shirt:cols[4],bow:'#FFD43B',arm:.9});tank(X,1620+b,1.45,0);kid(140,1740,1.15,{shirt:cols[1],arm:.9+.1*Math.sin(t*9)});kid(950,1750,1.15,{shirt:cols[3],bow:'#FFD43B',arm:.9+.1*Math.sin(t*9+1)})}
 captions([{a:0,b:3.8,l:['รู้มั้ย เคยมีปีนึง','ที่ไทย *ไม่มีวันเด็ก*'],s:104},{a:3.95,b:8.4,l:['วันเด็กไทยครั้งแรก','คือ *3 ตุลาคม 2498*']},{a:8.55,b:13.8,l:['แต่ตุลาคม *ฝนยังตก*','แถม*วันจันทร์* พ่อแม่ต้องทำงาน']},{a:13.95,b:18.7,l:['เลยย้ายมาเป็น','*เสาร์ที่ 2 ของมกราคม*']},{a:18.85,b:24.9,l:['กว่าจะประกาศ มกราก็ผ่านไปแล้ว','*ปี 2507 เลยอดวันเด็ก*'],s:84},{a:25.05,b:28.3,l:['ปีนี้วันเด็กตรงกับ','*เสาร์ที่ 9 มกราคม*'],s:96},{a:28.45,b:32.2,l:['ตอนเด็กๆ วันเด็ก','คุณ*ไปเที่ยวไหน?*'],s:104}],t)};
