const W=1080,H=1920,cv=document.getElementById('c'),g=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,p)=>a+(b-a)*p,sg=(t,a,b)=>cl((t-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3),eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,back=p=>1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(a,b,p)=>{a=hex(a);b=hex(b);return '#'+a.map((v,i)=>Math.round(lerp(v,b[i],cl(p))).toString(16).padStart(2,'0')).join('')};
const keys=(ks,x)=>{if(x<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(x<=ks[i][0]){const p=(x-ks[i-1][0])/(ks[i][0]-ks[i-1][0]);return typeof ks[i][1]=='string'?mix(ks[i-1][1],ks[i][1],p):lerp(ks[i-1][1],ks[i][1],eio(p))}return ks[ks.length-1][1]};
const INK='#141329';
function A(a,f){g.save();g.globalAlpha*=cl(a);f();g.restore()}
function at(x,y,f,s=1,r=0){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()}
function circ(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()}
function ell(x,y,a,b,c,r=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()}
function rr(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function poly(p,c){g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()}
function line(p,c,w){g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}
function vg(stops,y0=0,y1=H){const k=g.createLinearGradient(0,y0,0,y1);stops.forEach(([o,c])=>k.addColorStop(o,c));g.fillStyle=k;g.fillRect(0,0,W,H)}
function glow(x,y,r,c,a=1){A(a,()=>{const k=g.createRadialGradient(x,y,0,x,y,r);k.addColorStop(0,c);k.addColorStop(1,c+'00');g.fillStyle=k;g.fillRect(x-r,y-r,2*r,2*r)})}
// rich text, *x* = highlight
function txt(s,x,y,size,o={}){const {hl='#FFD43B',col='#fff',wt=800,sw=size*.17,al='center',ink=INK}=o;g.font=`${wt} ${size}px Kanit`;g.textBaseline='alphabetic';g.textAlign='left';g.lineJoin='round';
 const ps=s.split('*').map((q,i)=>[q,i%2]).filter(q=>q[0]);const ws=ps.map(q=>g.measureText(q[0]).width),tw=ws.reduce((a,b)=>a+b,0);let X=al=='center'?x-tw/2:al=='right'?x-tw:x;const X0=X;
 if(sw){g.strokeStyle=ink;g.lineWidth=sw;ps.forEach((q,i)=>{g.strokeText(q[0],X,y);X+=ws[i]})}X=X0;ps.forEach((q,i)=>{g.fillStyle=q[1]?hl:col;g.fillText(q[0],X,y);X+=ws[i]});return tw}
var HIDE=false;const INTRO=1.15;
// channel gimmick: every clip opens with this, spoken and on screen
function intro(t){HIDE=true;const z=lerp(1.35,1.12,eo(sg(t,0,.5)));g.save();g.translate(540,1050);g.scale(z,z);g.translate(-540,-1050);draw(0);g.restore();HIDE=false;g.fillStyle='rgba(10,8,30,.38)';g.fillRect(0,0,W,H);
 const s=t<.16?lerp(1.3,.95,t/.16):lerp(.95,1,sg(t,.16,.3));at(540,960,()=>{txt('ไรอะนี่',0,0,250,{col:'#FFD43B',sw:46});txt('?!',0,270,250,{sw:46})},s,-.07+.035*Math.sin(t*22)*(1-sg(t,.2,.8)))}
function captions(cs,t){if(HIDE)return;for(const c of cs){if(t<c.a||t>=c.b)continue;const sz=c.s||88,first=c.a===0;c.l.forEach((s,i)=>{const p=first?1:sg(t,c.a+i*.09,c.a+i*.09+.28),out=1-sg(t,c.b-.12,c.b);
 A(Math.min(p*1.6,1)*(c.b>=DUR?1:out),()=>at(540,(c.y||330)+i*sz*1.36+(1-eo(p))*46,()=>{g.font=`800 ${sz}px Kanit`;const w=g.measureText(s.replace(/\*/g,'')).width;const k=Math.min(1,900/w);g.scale(k,k);txt(s,0,0,sz)},lerp(.9,1,back(p))))})}}
const starsD=(()=>{const r=rng(7);return Array.from({length:170},()=>[r()*W,r()*1500,.8+r()*2.2,r()*7])})();
function stars(a,t){if(a<=0)return;starsD.forEach(([x,y,r,p])=>A(a*(.45+.4*Math.sin(t*1.7+p)),()=>circ(x,y,r,'#fff')))}
function moon(x,y,r){glow(x,y,r*2.4,'#FFF2C2',.35);circ(x,y,r,'#F3E7C4');[[-.35,-.3,.22],[.3,.1,.28],[-.2,.45,.16],[.35,-.5,.12],[-.62,.12,.1]].forEach(([a,b,c])=>circ(x+a*r,y+b*r,c*r,'#DCCB9E'));}
function earth(x,y,r,t){g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.fillStyle='#2D8FD9';g.fillRect(x-r,y-r,2*r,2*r);const o=(t*.12*r)%(3*r);
 [-3*r,0,3*r].forEach(d=>{const q=x+o+d;ell(q-.5*r,y-.35*r,.42*r,.3*r,'#5BBF6A',.4);ell(q-.25*r,y+.35*r,.22*r,.42*r,'#5BBF6A',-.3);ell(q+.75*r,y-.1*r,.35*r,.5*r,'#5BBF6A',.2);ell(q+1.5*r,y+.45*r,.3*r,.16*r,'#5BBF6A')});
 g.globalAlpha=.75;ell(x-.2*r,y-.62*r,.5*r,.07*r,'#fff');ell(x+.35*r,y+.12*r,.45*r,.06*r,'#fff');g.globalAlpha=.28;circ(x+.45*r,y+.4*r,0,'#000');g.fillStyle='#06123A';g.beginPath();g.arc(x,y,r,0,7);g.arc(x-.35*r,y-.3*r,r*1.12,0,7,true);g.fill('evenodd');g.restore()}
const grain=(()=>{const c=document.createElement('canvas');c.width=c.height=270;const x=c.getContext('2d'),d=x.createImageData(270,270),r=rng(3);for(let i=0;i<d.data.length;i+=4){const v=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=13}x.putImageData(d,0,0);return c})();
function person(x,y,s,o={}){at(x,y,()=>{const {shirt='#FF7A59',arm=0,run=0,scared=0}=o;const sw=Math.sin(run*11)*(run?26:0);
 line([[-9,-62],[-12-sw*.6,-32],[-12-sw,0]],'#27305E',15);line([[9,-62],[12+sw*.6,-32],[12+sw,0]],'#27305E',15);rr(-25,-128,50,76,20,shirt);
 if(scared){line([[-22,-112],[-48,-140],[-26,-172]],shirt,13);line([[22,-112],[48,-140],[26,-172]],shirt,13)}else{line([[-20,-114],[-36-sw*.3,-90],[-34+sw*.8,-66]],shirt,13);line([[20,-114],[lerp(36,50,arm),lerp(-90,-132,arm)],[lerp(34,64,arm),lerp(-66,-172,arm)]],shirt,13)}
 circ(0,-160,31,'#F2B98B');g.fillStyle='#2A1B2E';g.beginPath();g.arc(0,-166,32,Math.PI*.98,Math.PI*2.02);g.fill();circ(-10,-157,scared?5:4,INK);circ(12,-157,scared?5:4,INK);if(scared)ell(1,-143,5,7,'#7B2D3A');else line([[-5,-145],[1,-142],[8,-145]],INK,3)},s)}

// child, feet at x,y. arm 0..1 = arms raised, mood happy|sad, bow = girl's ribbon colour
function kid(x,y,s,o={}){at(x,y,()=>{const {shirt='#FF7A59',pants='#3B4A8C',skin='#F2B98B',hair='#2A1B2E',arm=0,arm2=arm,mood='happy',bow=0,walk=0}=o;const w=Math.sin(walk)*14;
 line([[-13,-48],[-14-w,-4]],pants,20);line([[13,-48],[14+w,-4]],pants,20);ell(-18-w,-2,15,9,'#2B2540');ell(18+w,-2,15,9,'#2B2540');
 [[-1,arm],[1,arm2]].forEach(([d,a])=>{const hx=d*lerp(50,62,a),hy=lerp(-62,-152,a);line([[d*24,-100],[d*lerp(42,50,a),lerp(-82,-122,a)],[hx,hy]],shirt,16);circ(hx,hy,10,skin)});
 rr(-31,-116,62,72,22,shirt);circ(0,-162,50,skin);circ(-49,-158,10,skin);circ(49,-158,10,skin);
 g.fillStyle=hair;g.beginPath();g.arc(0,-168,52,Math.PI*.97,Math.PI*2.03);g.quadraticCurveTo(28,-196,0,-186);g.quadraticCurveTo(-28,-196,-52,-164);g.fill();
 if(bow){circ(-50,-196,17,hair);circ(50,-196,17,hair);[-1,1].forEach(d=>ell(d*50,-196,9,9,bow))}
 const e=mood=='sad'?-154:-156;circ(-18,e,6.5,INK);circ(18,e,6.5,INK);A(.55,()=>{circ(-31,-141,8,'#F58A8A');circ(31,-141,8,'#F58A8A')});
 g.strokeStyle=INK;g.lineWidth=4.5;g.lineCap='round';g.beginPath();if(mood=='sad')g.arc(0,-128,10,Math.PI*1.15,Math.PI*1.85);else g.arc(0,-144,12,.15*Math.PI,.85*Math.PI);g.stroke()},s)}
function balloon(x,y,r,c,t=0){line([[x,y+r],[x+Math.sin(t*2+x)*9,y+r*1.9],[x,y+r*3]],'#ffffffaa',4);ell(x,y,r*.85,r,c);poly([[x-8,y+r+10],[x+8,y+r+10],[x,y+r-4]],c);A(.5,()=>ell(x-r*.3,y-r*.4,r*.16,r*.27,'#fff',.5))}
// calendar sheet: month in the coloured band, big text below, small line under it
function sheet(x,y,s,mon,big,sub,o={}){at(x,y,()=>{rr(-190,-200,392,424,30,'#00000030');rr(-196,-212,392,424,30,'#FFF8E7');g.save();g.beginPath();g.roundRect(-196,-212,392,424,30);g.clip();g.fillStyle=o.c||'#E5484D';g.fillRect(-196,-212,392,112);g.restore();[-110,110].forEach(d=>rr(d-9,-240,18,54,9,'#3B2A3A'));txt(mon,0,-134,62,{sw:0});txt(big,0,o.by||88,o.bs||210,{sw:0,col:'#3A1420'});if(sub)txt(sub,0,176,58,{sw:0,col:o.c||'#E5484D'})},s,o.r||0)}
