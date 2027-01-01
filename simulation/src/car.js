// Xe hybrid mini tỉ lệ khoảng 1:5. Trong nhóm car mọi số là cm, car.scale = 0,01 nên ra thế giới là mét. Trục: x đầu xe, y lên, z bên phải.
// Repo ghi "kích thước khung chưa xác nhận", nên mọi kích thước cơ khí ở đây là Estimated, trừ cỡ linh kiện có datasheet.
import {THREE,scene,M,PI,V,C,std,texCanvas,add,box,cyl,grp,tube,clamp,lerp,bake,st} from './core.js';
import {fullEngine} from './engine.js';
export const X=28,ZW=20.5,R=8.5,Y1=5,TH=.5, LAY=[-23.4,10.9],CRK=[-18.54,9.73],EVM=[-19.2,9.77],DIF=[-28,9.6], KP=16.4, ARMI=5.2;
export const car=grp(scene),body=grp(car),parts={};car.scale.setScalar(.01);
/* ---------- vật liệu ---------- */
const brush=texCanvas(512,512,(c,w,h)=>{c.fillStyle='#c3c8cc';c.fillRect(0,0,w,h);for(let i=0;i<2600;i++){c.globalAlpha=.05+Math.random()*.12;c.fillStyle=i%2?'#ffffff':'#868d93';c.fillRect(Math.random()*w-60,Math.random()*h,60+Math.random()*240,1)}},{rep:1});brush.repeat.set(.045,.045);
const alu=new THREE.MeshStandardMaterial({color:0xb9bfc5,map:brush,metalness:.88,roughness:.4}),silver=std(0xd4d8dc,.24,1),steel=std(0xa9b0b6,.3,1),anod=std(0x1d2125,.42,.55),orange=std(0xff6a1a,.42,.3),spring=std(0xffb000,.35,.35),cage=std(0xff6a1a,.38,.35),rubber=M.rubber,nylon=std(0xf3f1ea,.62),gold=std(0xd9a441,.3,.9),clearM=new THREE.MeshPhysicalMaterial({color:0xeaf3f7,transparent:true,opacity:.2,roughness:.08,metalness:0,clearcoat:1,depthWrite:false,side:THREE.DoubleSide});
/* ---------- tiện ích hình ---------- */
const poly=(P,out,r)=>{const n=out.length;out.forEach(([x,z],i)=>{const a=out[(i+n-1)%n],b=out[(i+1)%n],A=V(a[0]-x,a[1]-z,0),B=V(b[0]-x,b[1]-z,0),q=Math.min(r,A.length()/2.1,B.length()/2.1);A.setLength(q);B.setLength(q);i?P.lineTo(x+A.x,z+A.y):P.moveTo(x+A.x,z+A.y);P.quadraticCurveTo(x,z,x+B.x,z+B.y)});P.closePath();return P};
export const MASS={};
const cut=(out,o={})=>{const s=poly(new THREE.Shape(),out,o.r||1);for(const [x,z,q] of o.h||[]){const h=new THREE.Path();h.absarc(x,z,q||.22,0,PI*2);s.holes.push(h)}for(const p of o.p||[])s.holes.push(poly(new THREE.Path(),p,.7));
  const t=o.t||.5,b=.05,g=new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:true,bevelSize:b,bevelOffset:-b,bevelThickness:b,bevelSegments:1,curveSegments:12}),q=s.extractPoints(12),A=Math.abs(THREE.ShapeUtils.area(q.shape))-q.holes.reduce((a,h)=>a+Math.abs(THREE.ShapeUtils.area(h)),0);if(o.m)MASS[o.m]=(MASS[o.m]||0)+A*t*2.7;g.translate(0,0,b);return g};
const sym=P=>[...P,...P.slice().reverse().map(([x,z])=>[x,-z])],mir=P=>[...P,...P.map(([x,z,...q])=>[x,-z,...q])];
const hd=cyl(.36,.3,14),sk=cyl(.17,.05,6);const bolt=(p,x,y,z,ax='y',s=1)=>{const g=grp(p,x,y,z);if(ax=='z')g.rotation.x=s*PI/2;if(ax=='x')g.rotation.z=-s*PI/2;if(ax=='y'&&s<0)g.rotation.x=PI;add(g,hd,anod,0,.15,0,{cast:false});add(g,sk,M.black,0,.31,0,{cast:false})};
/* bánh răng trụ răng thẳng: bán kính vòng chia r, số răng n */
export const gear=(r,n,w,hub=.5,ho=0)=>{const s=new THREE.Shape(),m=2*r/n,ro=r+m*.9,ri=r-m*1.1;for(let i=0;i<n;i++){const a=i/n*PI*2,d=PI/n;for(const [k,q] of[[-.62,ri],[-.3,ro],[.3,ro],[.62,ri]]){const x=Math.cos(a+k*d)*q,y=Math.sin(a+k*d)*q;i||k>-.6?s.lineTo(x,y):s.moveTo(x,y)}}s.closePath();const h=new THREE.Path();h.absarc(0,0,hub,0,PI*2);s.holes.push(h);if(ho)for(let i=0;i<ho;i++){const a=(i+.5)/ho*PI*2,q=new THREE.Path(),c=(ri+hub)/2;q.absarc(Math.cos(a)*c,Math.sin(a)*c,(ri-hub)*.3,0,PI*2);s.holes.push(q)}const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false,curveSegments:10});g.translate(0,0,-w/2);return g};
const part=(id,n,c,ex,p=body)=>{const g=grp(p);g.userData.part=id;g.userData.ex=V(...ex);g.userData.o=V();parts[id]={g,n,c};return g};
const label=(txt,w,h,col='#fff',bg='#111')=>std(0xffffff,.6,0,{map:texCanvas(256,Math.round(256*h/w),(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=col;const L=txt.split('\n');let f=Math.min(H/L.length*.62,200);c.font=`700 ${f}px Barlow,Arial`;while(Math.max(...L.map(t=>c.measureText(t).width))>W*.9){f*=.92;c.font=`700 ${f}px Barlow,Arial`}c.textAlign='center';L.forEach((t,i)=>c.fillText(t,W/2,H/L.length*(i+.5)+f*.34))})});
const lbox=(p,w,h,d,rr,txt,fg,bg,x,y,z,sides=true)=>{add(p,box(w,h,d,rr),std(new THREE.Color(bg).getHex(),.5),x,y,z);const e=rr+.06,f=(W,H,px,py,pz,rx,ry)=>{const m=add(p,new THREE.PlaneGeometry(W,H),label(txt,W,H,fg,bg),px,py,pz,{cast:false});m.rotation.set(rx,ry,0)};f(w-2*e,d-2*e,x,y+h/2+.012,z,-PI/2,0);if(sides&&h>1.4){f(w-2*e,h-2*e,x,y,z+d/2+.012,0,0);f(w-2*e,h-2*e,x,y,z-d/2-.012,0,PI)}};
const UP=V(0,1,0),ta=V(),tb=V();
const link=(m,a,b)=>{ta.subVectors(b,a);const l=ta.length();m.position.addVectors(a,b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(UP,ta.normalize());m.scale.y=l};   // thanh nối hai điểm, hình gốc cao 1
/* ---------- khung nhôm ---------- */
const F=part('frame','Khung nhôm 6061-T6 phay CNC',C.mech,[0,0,0]);
{ const out=sym([[-37.5,5],[-36.6,6.3],[-21.2,6.3],[-19.2,13],[16.6,13],[20.2,6.5],[36.6,6.3],[37.5,5]]);
  const pk=[...[1,-1].flatMap(s=>[[[17.2,s*9.6],[18.3,s*7.3],[17.2,s*6.2],[16.2,s*6.2],[16.2,s*9.6]],[[24.6,s*1.2],[31.4,s*1.2],[31.4,s*3.8],[24.6,s*3.8]]]),[[-31.5,-2.3],[-31.5,2.3],[-24.6,2.3],[-24.6,-2.3]],[[-36,-3.4],[-36,3.4],[-35,3.4],[-35,-3.4]]];
  add(F,cut(out,{r:1.2,p:pk,h:mir([[-18,12.2],[-9,12.2],[15.5,12.2],[7,12.2]]),m:'khung'}),alu,0,Y1,0,{rx:PI/2});
  /* vách dọc hai bên, có lỗ giảm khối lượng */
  for(const s of[-1,1]){const p=[];for(let i=1;i<7;i++){const x=-15.2+i*4.35;p.push(i%2?[[x,.9],[x+3.1,.9],[x+1.55,2.5]]:[[x,2.5],[x+3.1,2.5],[x+1.55,.9]])}add(F,cut([[-12.6,0],[-11.6,3.2],[14.9,3.2],[15.9,0]],{t:.4,r:.6,p,m:'khung'}),alu,0,Y1,s*12.7-.2);for(const x of[-10.9,-2,13.6])bolt(F,x,Y1+.8,s*12.9,'z',s)}
  /* tháp giảm xóc trước và sau */
  const tw=(d)=>[[-5.6,0],[-6.2,5],[-8.6,d],[-8.2,d+1.2],[-5.6,d+1.2],[-4.4,d-3.2],[4.4,d-3.2],[5.6,d+1.2],[8.2,d+1.2],[8.6,d],[6.2,5],[5.6,0]];
  for(const [x,d] of[[33.2,13.6],[-34.4,13.6]]){const g=cut(tw(d),{t:.5,r:.9,p:[[[-3.2,1.6],[3.2,1.6],[2.4,d-5],[-2.4,d-5]]],h:[[7.1,d-.1,.25],[-7.1,d-.1,.25],[6.3,d-1.7,.2],[-6.3,d-1.7,.2]],m:'khung'});const m=add(F,g,alu,x,Y1,0);m.rotation.y=PI/2;add(F,box(1.4,1.2,11,.1),anod,x+(x>0?-.9:.95),Y1+.6,0)}
  /* gối bản lề tay đòn dưới và trên */
  for(const s of[-1,1])for(const c of[1,-1]){for(const d of[-4.4,4.4]){add(F,box(1.1,1.5,1.5,.12),anod,c*X+d,Y1+.75,s*ARMI);bolt(F,c*X+d,Y1+1.5,s*ARMI)}for(const d of[1.5,4.3])add(F,box(.7,1.2,1.4,.1),anod,c*(X+d),Y1+6.6,s*ARMI)}
  add(F,cut([[-5.9,0],[-5.9,1.1],[5.9,1.1],[5.9,0]],{t:3.8,r:.3}),anod,29.3,Y1+6.05,0).rotation.y=PI/2;for(const q of[-1,1])add(F,cut([[q*2.5,0],[q*2.5,1.1],[q*5.9,1.1],[q*5.9,0]],{t:4.2,r:.3}),anod,-34,Y1+6.05,0).rotation.y=PI/2;
  for(const s of[-1,1])add(F,box(.8,6.1,.8,.1),anod,29.9,Y1+3,s*3.6);
  /* cản trước, cản sau */
  for(const s of[-1,1]){add(F,box(3.4,.8,.9,.1),anod,38.2,Y1-.1,s*4);add(F,box(2.6,.8,.9,.1),anod,-38.2,Y1-.1,s*4)}
  tube([V(38.6,7.2,-13),V(40.2,7.2,-11),V(40.6,7.2,0),V(40.2,7.2,11),V(38.6,7.2,13)],.55,alu,F,48);add(F,box(.9,2.6,19,.3),M.blackR,40.0,6.0,0);tube([V(-38.9,7.2,-9),V(-39.4,7.2,0),V(-38.9,7.2,9)],.5,alu,F,24);for(const s of[-1,1])add(F,cyl(.5,2.2,12),anod,-39,6.1,s*5)}
/* khung ngang giữa xe: mang E-Stop, ba đèn và anten, cách xa nắp máy nóng */
const H=part('hoop','Khung bảo vệ dạng ống, mang E-Stop, đèn, anten',C.mech,[0,26,0]);export const TOP=25.2;
{const T=.5,hp=(x,y)=>[V(x,Y1+.3,-11.7),V(x,y*.62,-11.8),V(x,y-2.2,-10.9),V(x,y,-8.4),V(x,y,0),V(x,y,8.4),V(x,y-2.2,10.9),V(x,y*.62,11.8),V(x,Y1+.3,11.7)];tube(hp(2.9,TOP),T,cage,H,110);
 for(const s of[-1,1]){tube([V(21.2,Y1+.4,s*5.9),V(18.6,Y1+3.2,s*7.2),V(8.6,TOP-3.4,s*9.9),V(5.6,TOP-.5,s*9.0),V(2.9,TOP,s*8.4),V(-8,TOP,s*8.4),V(-25.5,TOP,s*8.2),V(-29.5,TOP-1.2,s*8.0),V(-34.0,Y1+14.6,s*7.2)],T,cage,H,110);add(H,cyl(.75,1.2,14),anod,21.2,Y1+.5,s*5.9);add(H,box(2.2,.5,1.6,.1),alu,2.9,Y1+.25,s*11.6);bolt(H,3.7,Y1+.5,s*11.6)}
 for(const x of[-9.5,-26])tube([V(x,TOP,-8.3),V(x,TOP,8.3)],.42,cage,H,4);tube([V(-9.5,TOP,-8.3),V(-26,TOP,0)],.36,cage,H,4);tube([V(-26,TOP,0),V(-26,TOP,0).add(V(16.5,0,-8.3).multiplyScalar(0)),V(-9.5,TOP,8.3)].filter((q,i)=>i!=1),.36,cage,H,4);tube([V(13.6,Y1+11.4,-8.95),V(13.6,Y1+11.4,8.95)],.42,cage,H,4);
 add(H,cut([[-2.1,-8.4],[-2.1,8.4],[2.1,8.4],[2.1,-8.4]],{t:.3,r:.8}),alu,0,TOP+.75,0,{rx:PI/2}).position.x=1.0}
/* ---------- bánh ---------- */
function wheel(w,s){const g=new THREE.Group(),sp=grp(g),h=w/2;sp.userData.dyn=1;
  add(sp,new THREE.LatheGeometry([[5.35,-h+.15],[6.4,-h],[7.6,-h+.25],[8.1,-h+.9],[8.18,0],[8.1,h-.9],[7.6,h-.25],[6.4,h],[5.35,h-.15]].map(a=>new THREE.Vector2(...a)),64),rubber,0,0,0,{rx:PI/2});
  const n=30,tr=new THREE.InstancedMesh(box(.95,.42,w*.27,.06),rubber,n*3),m=new THREE.Matrix4(),e=new THREE.Euler(),q=new THREE.Quaternion(),one=V(1,1,1);for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=(i+(j==1?.5:0))/n*PI*2;tr.setMatrixAt(i*3+j,m.compose(V(Math.cos(a)*8.27,Math.sin(a)*8.27,(j-1)*w*.33),q.setFromEuler(e.set(0,0,a-PI/2)),one))}tr.castShadow=true;sp.add(tr);
  const hh=new THREE.Shape();hh.absarc(0,0,5.3,0,PI*2);for(let i=0;i<5;i++){const a=i*PI*.4,p=new THREE.Path();p.absarc(0,0,4.5,a+.2,a+PI*.4-.2);p.absarc(0,0,1.75,a+PI*.4-.45,a+.45,true);p.closePath();hh.holes.push(p)}
  add(sp,new THREE.ExtrudeGeometry(hh,{depth:.5,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2,curveSegments:24}),silver,0,0,s>0?h-1.5:-h+1);add(sp,new THREE.CylinderGeometry(5.34,5.34,w-.3,48,1,true),std(0x3a4047,.45,.7,{side:THREE.DoubleSide}),0,0,0,{rx:PI/2});
  add(sp,new THREE.TorusGeometry(5.0,.22,10,56),orange,0,0,s*(h-.55));for(let i=0;i<10;i++){const a=i/10*PI*2;add(sp,cyl(.16,.2,6),anod,Math.cos(a)*5,Math.sin(a)*5,s*(h-.3),{rx:PI/2,cast:false})}
  add(sp,cyl(1.3,1.4,6),anod,0,0,s*(h-.6),{rx:PI/2});add(sp,cyl(.9,h+1,20),steel,0,0,-s*.3,{rx:PI/2});bake(sp);return{g,sp}}
/* ---------- bốn góc treo: tay đòn kép, ngỗng trục, giảm chấn lò xo ---------- */
const GA=part('susp','Treo tay đòn kép, giảm chấn lò xo',C.mech,[0,0,0]);
const aArm=(w,xo,lo,wid=1)=>{const o=[[-w-.7,-.75],[-w-.7,.75],[xo-.95,lo-.5],[xo-.5,lo+.75],[xo+.5,lo+.75],[xo+.95,lo-.5],[w+.7,.75],[w+.7,-.75]];return cut(o,{t:.75,r:.5,p:[[[-w+.9,1],[w-.9,1],[xo+.25,lo-2.2],[xo-.25,lo-2.2]]],h:[[xo,lo,.28]],m:'treo'})};
const shockBody=()=>{const g=new THREE.Group();add(g,cyl(.95,6.4,24),gold,0,-3.6,0);add(g,cyl(1.12,.5,24),anod,0,-.55,0);add(g,cyl(1.35,.35,24),anod,0,-2.0,0);add(g,cyl(.45,1.1,14),silver,0,0,0,{rz:PI/2});add(g,cyl(1.02,.5,24),anod,0,-6.9,0);return g};
class Helix extends THREE.Curve{getPoint(t,o=V()){const n=6.5,a=t*n*PI*2;return o.set(Math.cos(a)*1.3,t*9,Math.sin(a)*1.3)}}
const helix=new THREE.TubeGeometry(new Helix(),170,.19,8);   // lò xo dài 9 cm, co giãn theo trục y khi treo làm việc
export const corner=[];
for(const [c,s] of[[1,-1],[1,1],[-1,-1],[-1,1]]){const f=c>0,k={c,s,f};
  const lo=grp(GA,c*X,Y1+.95,s*ARMI),L=KP-ARMI;lo.userData.dyn=1;const g1=aArm(4.4,0,L);add(lo,g1,anod,0,.35,0,{rx:s>0?PI/2:-PI/2}).position.y=s>0?.37:-.37;add(lo,cyl(.3,10.4,12),steel,0,0,0,{rz:PI/2});add(lo,cyl(.55,1.1,16),silver,0,.1,s*L);bake(lo);
  const up=grp(GA,c*(X+2.9),Y1+6.6,s*ARMI);up.userData.dyn=1;const g2=aArm(1.5,-c*2.9*(s>0?1:1),L,1);add(up,g2,anod,0,0,0,{rx:s>0?PI/2:-PI/2}).position.y=s>0?.37:-.37;add(up,cyl(.26,4.4,12),steel,0,0,0,{rz:PI/2});add(up,cyl(.5,1,16),silver,-c*2.9,.1,s*L);bake(up);
  /* ngỗng trục và bánh */
  const kn=grp(GA,c*X,R,s*KP);kn.userData.dyn=1;const fx=grp(kn);add(fx,box(2.6,5.0,1.1,.2),alu,0,.25,0);add(fx,cyl(1.35,1.6,28),anod,0,0,s*.5,{rx:PI/2});for(const y of[-2.45,3.0])add(fx,box(1.5,.9,1.4,.15),alu,0,y,0);if(f){add(fx,box(3.9,.55,1.0,.12),alu,-2.1,.1,-s*.35);add(fx,cyl(.32,.9,12),silver,-3.6,.3,-s*.35)}else add(fx,box(3.2,.5,1,.1),alu,-1.6,2.2,0);bake(fx);
  const w=wheel(f?6.6:7.6,s);w.g.position.z=s*(ZW-KP);kn.add(w.g);
  /* giảm chấn */
  const sh=grp(GA);sh.userData.dyn=1;const top=shockBody();sh.add(top);bake(top);const rod=add(sh,cyl(.3,1,14),silver),seat=grp(sh);add(seat,cyl(1.35,.35,24),anod,0,1.5,0);add(seat,cyl(.5,1.7,14),anod,0,.7,0);add(seat,cyl(.42,1,14),silver,0,0,0,{rz:PI/2});const sp=add(sh,helix,spring);
  Object.assign(k,{lo,up,kn,w,sh,top,rod,seat,sp,A:V(c*(f?31.6:32.8),0,s*(ARMI+6.4)),B:V(c*(f?31.6:32.8),Y1+13.5,s*7.1),L});corner.push(k)}
bake(GA);
/* ---------- lái: servo, hai bell crank, thanh kéo ---------- */
const ST=part('servoS','Servo lái DROYUKE 20 kg',C.sig,[0,7,0]);
export const servo=(p,x,y,z,ry=0)=>{const g=grp(p,x,y,z);g.rotation.y=ry;lbox(g,4.0,2.5,2.0,.1,'20 kg  4,8–7,4 V\nDIGITAL SERVO','#fff','#d5212b',0,1.9,0);add(g,box(4.05,.7,2.05,.12),M.blackR,0,.35,0);add(g,box(5.4,.28,2.0,.05),M.blackR,0,2.95,0);add(g,box(4.05,1.0,2.05,.15),M.blackR,0,3.45,0);add(g,cyl(.3,.45,14),gold,1.0,4.1,0);const h=grp(g,1.0,4.35,0);h.userData.dyn=1;add(h,cyl(.5,.35,18),silver,0,0,0);add(h,box(.62,.28,2.6,.1),silver,0,0,1.0);add(h,cyl(.18,.6,10),steel,0,.2,2.0);bake(h);return{g,h}};
const sv=servo(ST,17.9,Y1+.1,-1.4);for(const x of[-2.5,2.5])add(ST,box(.6,2.7,1.8,.08),alu,17.9+x,Y1+1.35,-1.4);
const LK=part('steer','Cơ cấu lái Ackermann',C.mech,[0,4,0]);export const bell=[];
for(const s of[-1,1]){add(LK,cyl(.45,3.4,14),silver,21.6,Y1+1.7,s*3.2);const b=grp(LK,21.6,R+.25,s*3.2);b.userData.dyn=1;add(b,cyl(.75,.7,20),anod,0,0,0);add(b,box(3.2,.4,1.1,.15),alu,1.3,0,0);add(b,cyl(.28,.9,12),silver,2.7,.1,0);if(s>0){add(b,box(.9,.4,2.6,.12),alu,0,0,1.0);add(b,cyl(.2,.9,10),silver,0,.15,2.0)}bake(b);bell.push(b)}
const tieG=cyl(.3,1,12),clink=add(LK,tieG,silver),drag=add(LK,cyl(.18,1,10),steel),tie=[add(LK,tieG,silver),add(LK,tieG,silver)];for(const m of[clink,drag,...tie])m.userData.dyn=1;
bake(ST);bake(LK);
/* ---------- hộp số sau: trục trung gian chung cho hai nguồn lực ---------- */
const GB=part('gear','Hộp giảm tốc và vi sai',C.mech,[-9,3,0]);
{const h=s=>{const a=Math.atan2(LAY[1]-DIF[1],LAY[0]-DIF[0]),r1=4.5,r2=1.9,d=Math.hypot(LAY[0]-DIF[0],LAY[1]-DIF[1]),b=Math.acos((r1-r2)/d);s.absarc(DIF[0],DIF[1],r1,a+b,a-b+PI*2,false);s.absarc(LAY[0],LAY[1],r2,a-b,a+b,false);s.closePath();return s};
 const q=new THREE.ExtrudeGeometry(h(new THREE.Shape()),{depth:3.2,bevelEnabled:true,bevelSize:.15,bevelThickness:.15,bevelSegments:2,curveSegments:32});add(GB,q,anod,0,0,-1.6);add(GB,new THREE.ExtrudeGeometry(h(new THREE.Shape()),{depth:.1,bevelEnabled:false,curveSegments:32}),alu,0,0,-.05).scale.set(1,1,1);
 for(let i=0;i<7;i++){const a=.9+i*.78,x=DIF[0]+Math.cos(a)*3.9,y=DIF[1]+Math.sin(a)*3.9;for(const s of[-1,1])bolt(GB,x,y,s*1.75,'z',s)}for(const s of[-1,1])add(GB,cyl(.6,2.0,20),steel,DIF[0],DIF[1],s*2.5,{rx:PI/2});add(GB,box(7,.7,3.0,.1),anod,DIF[0]+.5,Y1+.25,0)}
bake(GB);
export const rot={};
const TR=part('trans','Trục trung gian, bánh răng, bạc đạn một chiều',C.mech,[-4,12,0]);
{const g=rot.lay=grp(TR,LAY[0],LAY[1],0);g.userData.dyn=1;add(g,cyl(.5,8.4,18),steel,0,0,-.5,{rx:PI/2});add(g,gear(4.0,64,.9,1.1,6),steel,0,0,2.6);add(g,cyl(1.2,1.1,24),anod,0,0,2.6,{rx:PI/2});bake(g);
 const e=rot.ev=grp(TR,LAY[0],LAY[1],0);e.userData.dyn=1;add(e,gear(3.0,40,.9,1.15,5),steel,0,0,-2.6);add(e,cyl(1.15,1.15,28),gold,0,0,-2.6,{rx:PI/2});bake(e)}
const BR=part('brake','Phanh đĩa ghép servo ga (đề xuất)',C.gas,[-10,13,-3]);
{const g=rot.disc=grp(BR,LAY[0],LAY[1],-3.95);g.userData.dyn=1;const s=new THREE.Shape();s.absarc(0,0,2.4,0,PI*2);for(let i=0;i<8;i++){const a=i*PI/4,h=new THREE.Path();h.absarc(Math.cos(a)*1.55,Math.sin(a)*1.55,.32,0,PI*2);s.holes.push(h)}add(g,new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false,curveSegments:32}),silver,0,0,-.1);bake(g);
 add(BR,box(1.9,1.7,.5,.1),orange,LAY[0]-1.5,LAY[1]+1.6,-4.42);add(BR,box(1.9,1.7,.45,.1),orange,LAY[0]-1.5,LAY[1]+1.6,-3.5);add(BR,box(1.9,.5,1.3,.1),orange,LAY[0]-1.7,LAY[1]+2.55,-3.95);const l=rot.blev=grp(BR,LAY[0]-1.5,LAY[1]+1.9,-4.78);l.userData.dyn=1;add(l,box(.4,1.9,.18,.05),silver,0,.7,0);add(l,cyl(.16,.4,10),gold,0,1.5,0,{rx:PI/2})}
bake(BR);
const HS=part('shaft','Bán trục và khớp CV',C.mech,[-9,3,0]);export const half=[];
for(const s of[-1,1]){const g=grp(HS);g.userData.dyn=1;const m=add(g,cyl(.42,1,14),steel),a=add(g,new THREE.SphereGeometry(.9,20,14),anod),b=add(g,new THREE.SphereGeometry(.95,20,14),anod);half.push({m,a,b,s})}
/* ---------- hai nguồn lực ---------- */
const EN=part('engine','Máy xăng 2 kỳ 26 cc thân CNC',C.gas,[6,13,9]);const eg=grp(EN,CRK[0],CRK[1],8.6);export const eng=fullEngine(eg,{pinion:gear(1.0,16,.9,.45)});
for(const d of[-1.5,1.5])add(EN,box(8.4,1.4,1.1,.1),anod,CRK[0],Y1+.7,8.6+d);for(const d of[-3.5,3.5])for(const z of[-1.5,1.5])bolt(EN,CRK[0]+d,CRK[1]-2.75,8.6+z);
const PO=part('exhaust','Ống xả và pô',C.gas,[-8,19,6]);{const c=std(0xc9cdd0,.16,1);const e0=V(CRK[0]-3.9,CRK[1]+5.75,8.6),y=21.7,z=3.0;tube([e0,V(e0.x-1.5,e0.y+.1,8.5),V(e0.x-2.5,e0.y+1.9,7.6),V(e0.x-2.5,e0.y+4.2,5.6),V(-26.4,y-.1,3.6),V(-27.4,y,z)],.85,c,PO,48);add(PO,cyl(2.3,8.6,36),c,-32.2,y,z,{rz:PI/2});for(const x of[-37.0,-27.4])add(PO,cyl(x<-30?2.3:1.0,1.0,36,x<-30?1.1:2.3),c,x,y,z,{rz:PI/2});tube([V(-37.2,y,z),V(-38.8,y-.1,z+.5),V(-40.0,y-.6,z+2.2)],.55,c,PO,16);for(const x of[-34.9,-29.6])add(PO,new THREE.TorusGeometry(2.36,.1,8,40),anod,x,y,z,{ry:PI/2});add(PO,box(.5,4.2,1.2,.1),anod,-33.6,17.3,z)}bake(PO);
const MO=part('motor','Motor BLDC C3542 1000 KV',C.ele,[2,11,-8]);{add(MO,cut([[-2.3,0],[-2.3,3.4],[-1.9,6.6],[1.9,6.6],[2.3,3.4],[2.3,0]],{t:.4,r:.7,h:[[0,EVM[1]-Y1,.5]]}),alu,EVM[0],Y1,-4.75);const g=rot.can=grp(MO,EVM[0],EVM[1],-7);g.userData.dyn=1;const red=std(0xc3132f,.35,.5);add(g,cyl(1.75,1.0,36),red,0,0,1.55,{rx:PI/2});add(g,cyl(1.72,2.5,36),M.black,0,0,-.2,{rx:PI/2});for(let i=0;i<8;i++)add(g,new THREE.TorusGeometry(1.74,.05,6,40),M.black,0,0,-1.3+i*.32);for(let i=0;i<6;i++){const a=i*PI/3;add(g,box(.75,.06,.35),M.blackR,Math.cos(a)*1.76,Math.sin(a)*1.76,1.7).rotation.z=a+PI/2}const lb=new THREE.CylinderGeometry(1.77,1.77,1.5,24,1,true,0,1.6);add(g,lb,label('C3542 1000 KV',2.8,1.5,'#fff','#15171a'),0,0,-.25,{rx:PI/2});add(g,cyl(1.3,.5,24,1.72),red,0,0,-1.7,{rx:PI/2});add(g,cyl(.25,5.6,14),steel,0,0,2.3,{rx:PI/2});add(g,gear(1.35,18,.9,.25),steel,0,0,4.4);bake(g);for(const a of[.8,2.35,3.9,5.5])bolt(MO,EVM[0]+Math.cos(a)*1.25,EVM[1]+Math.sin(a)*1.25,-4.3,'z',1)}bake(MO);
/* bình xăng */
const TK=part('tank','Bình xăng pha nhớt 25:1',C.gas,[7,12,7]);{const w=6.2,h=5.6,d=8.6,x=13.0,z=7.6;add(TK,box(w,h,d,.9),new THREE.MeshPhysicalMaterial({color:0xf5f3ea,transparent:true,opacity:.5,roughness:.3,depthWrite:false}),x,Y1+.5+h/2,z).renderOrder=2;add(TK,box(w-.5,h*.6,d-.5,.6),std(0xe2572a,.3,0,{transparent:true,opacity:.85}),x,Y1+.75+h*.3,z);add(TK,cyl(1.3,.9,28),M.red,x-.6,Y1+.5+h+.4,z+1.6);add(TK,cyl(.28,1.0,12),M.brass,x-1.8,Y1+.5+h+.35,z-2.6);for(const q of[-2.9,2.9])add(TK,box(w+.35,.1,.8),anod,x,Y1+.55+h,z+q);for(const q of[-2.9,2.9])for(const e of[-1,1])add(TK,box(.12,h,.8),anod,x+e*(w/2+.1),Y1+.5+h/2,z+q)}
/* ---------- điện: một pin 3S, ba rail ---------- */
const BT=part('lipo','Pin LiPo 3S 2200 mAh',C.pwr,[2,18,0]);{lbox(BT,10.8,2.6,3.5,.25,'3S 2200 mAh','#fff','#b4161f',-3.0,Y1+1.45,0);for(const x of[-8.1,2.1])add(BT,box(.7,2.62,3.52,.25),M.blackR,x,Y1+1.45,0);for(const x of[-7.0,1.0])add(BT,box(.9,2.9,3.75,.3),M.black,x,Y1+1.4,0);add(BT,box(1.5,.9,1.6,.15),std(0xf0b400,.5),4.3,Y1+1.6,.0)}bake(BT);
const PW=part('fuse','Cầu chì và công tắc nguồn 3S',C.pwr,[9,15,0]);{add(PW,box(2.2,1.3,1.6,.15),M.blackR,6.9,Y1+.65,1.1);add(PW,box(1.5,.35,.9,.08),std(0xff8a00,.3,0,{transparent:true,opacity:.9}),6.9,Y1+1.45,1.1);add(PW,box(1.9,1.1,1.5,.12),M.black,6.9,Y1+.55,-1.1);add(PW,box(1.3,.5,.8,.1),M.red,6.9,Y1+1.25,-1.1).rotation.z=.18}bake(PW);
const ES=part('esc','ESC 120 A hai chiều',C.ele,[-2,12,-5]);{const b=std(0x19a7dc,.35,.55),g=grp(ES,-12.0,Y1,-6.4);add(g,box(5.6,1.9,4.2,.2),b,0,1.05,0);for(let i=0;i<9;i++)add(g,box(5.0,.55,.16,.03),b,0,2.2,-1.75+i*.44);add(g,box(3.3,1.0,3.3,.15),M.blackR,0,2.75,0);const f=rot.fan=grp(g,0,3.2,0);f.userData.dyn=1;for(let i=0;i<7;i++){const q=add(f,box(1.2,.06,.55),M.black,Math.cos(i*PI/3.5)*.8,.05,Math.sin(i*PI/3.5)*.8);q.rotation.set(.4,-i*PI/3.5,0)}add(f,cyl(.45,.3,20),std(0x19a7dc,.4),0,.08,0);add(g,new THREE.TorusGeometry(1.45,.1,8,36),M.black,0,3.25,0,{rx:PI/2});add(g,cyl(.5,2.2,18),std(0x2b3f8f,.4),3.4,.9,-1.2,{rx:PI/2});bake(f)}bake(ES);
const buck=(id,n,x,z,ex,ry=0)=>{const p=part(id,n,C.pwr,ex),g=grp(p,x,Y1+.9,z);g.rotation.y=ry;add(g,box(6,.16,5.2,.05),std(0x12506a,.5),0,0,0);for(const a of[-1,1])for(const b of[-1,1])add(g,cyl(.22,.9,8),nylon,a*2.7,-.45,b*2.3);for(const s of[-1,1]){const q=grp(g,0,0,s*2.15);add(q,box(4.4,2.0,.25),M.alu,0,1.1,0);for(let i=0;i<9;i++)add(q,box(.14,2.0,.7),M.alu,-2+i*.5,1.1,s*.35)}const t=add(g,new THREE.TorusGeometry(.72,.34,12,28),std(0xc02a1e,.35,.5),0,.75,0);t.rotation.x=PI/2;t.scale.set(1,1,1.6);for(const [a,b,r] of[[-1.35,-.75,.48],[-1.35,.6,.48],[1.35,-.75,.45],[1.35,.6,.45]]){add(g,cyl(r,1.4,20),std(0x2e2a3a,.4),a,.78,b);add(g,cyl(r*.92,.03,20),M.alu,a,1.49,b,{cast:false})}for(const s of[-1,1])for(const b of[-.55,.55]){add(g,box(.95,1.0,1.0,.06),std(0x2f9a4c,.55),s*2.55,.58,b);add(g,cyl(.26,.06,12),M.steel,s*2.55,1.1,b,{cast:false})}bake(p);return p};
buck('buck1','Buck 1: 5,05 V cho ESP32 và relay',-4.6,-9.6,[0,16,-9]);buck('buck2','Buck 2: 6,9 V cho hai servo',11.4,0,[10,13,0],PI/2);
/* ESP32 DevKit 38 chân trên đế mở rộng, trong hộp kín nắp trong */
const loader=new THREE.TextureLoader(),tx=(f)=>{const t=loader.load('assets/img/'+f,()=>{st.dirty=true});t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return new THREE.MeshStandardMaterial({map:t,roughness:.55,alphaTest:.5})};
const MC=part('esp','ESP32 NodeMCU 38 chân trên đế mở rộng',C.sig,[6,20,-10]);{const g=grp(MC,10.0,Y1,-8.9);add(g,box(9.6,.25,6.7,.1),M.blackR,0,.15,0);for(const s of[-1,1]){add(g,box(9.6,1.1,.2,.05),M.blackR,0,.75,s*3.25);add(g,box(.2,1.1,6.7,.05),M.blackR,s*4.7,.75,0)}const lid=add(g,box(9.6,2.9,6.7,.25),clearM,0,2.7,0,{cast:false});lid.renderOrder=4;
  for(const a of[-1,1])for(const b of[-1,1])add(g,cyl(.25,.5,8),nylon,a*3.5,.5,b*2.1);add(g,box(7.9,.16,5.2),std(0x5d1a58,.5),0,.83,0);const face=(w,d,mt,y)=>{const m=add(g,new THREE.PlaneGeometry(d,w),mt,0,y,0,{cast:false});m.rotation.set(-PI/2,0,-PI/2);return m};face(7.9,5.25,tx('dock.webp'),.92);for(const s of[-1,1]){add(g,box(4.9,.85,.24),std(0xf0c419,.5),-1.1,1.3,s*1.25);for(const [q,m] of[[1.62,std(0xe0b40c,.5)],[1.87,M.red],[2.12,M.black]])add(g,box(4.4,.5,.2),s>0?m:[M.black,M.red,std(0xe0b40c,.5)][[1.62,1.87,2.12].indexOf(q)],-1.1,1.15,s*q)}add(g,box(1.4,1.1,.9,.1),M.black,3.2,1.45,-1.95);
  add(g,box(5.5,.14,2.65),M.black,-1.3,1.85,0);const d=face(5.7,2.75,tx('devkit.webp'),1.935);d.position.x=-1.3;add(g,box(1.55,.3,1.75,.05),silver,-2.75,2.05,0).visible=false}
const RL=part('relay','Relay kill SRD-05VDC, GPIO21',C.ign,[2,12,13]);{const g=grp(RL,7.1,Y1+.7,10.9);add(g,box(4.9,.16,2.5,.05),std(0xc4232a,.5),0,0,0);for(const a of[-1,1])for(const b of[-1,1])add(g,cyl(.2,.7,8),nylon,a*2.1,-.35,b*.95);lbox(g,1.9,1.55,1.55,.05,'SRD-05VDC\nSL-C','#dfe9ff','#1f63c7',-.35,.85,0);add(g,box(.8,1,2.0,.05),M.blue,-1.95,.58,0);add(g,box(.8,1,1.6,.05),M.blue,2.0,.58,0);rot.coil=add(g,new THREE.SphereGeometry(.16,10,8),std(0x401010,.4,0,{emissive:0xff2a1a,emissiveIntensity:0}),1.1,.25,-.8,{cast:false});rot.coil.userData.dyn=1}bake(RL);
const OK=part('opto','RCEXL Opto Kill, GPIO26',C.ign,[-3,13,11]);{const g=grp(OK,1.6,Y1+.45,9.4);lbox(g,3.8,.75,1.7,.1,'RCEXL OPTO KILL','#fff','#1b1e22',0,0,0);rot.opt=add(g,new THREE.SphereGeometry(.17,10,8),std(0x401010,.4,0,{emissive:0xff2a1a,emissiveIntensity:0}),1.5,.42,.45,{cast:false});rot.opt.userData.dyn=1}bake(OK);
const CD=part('cdi','CDI đánh lửa RCEXL',C.ign,[0,16,5]);{lbox(CD,6.2,2.5,3.6,.2,'CDI RCEXL','#fff','#23272c',2.2,Y1+1.35,5.4);add(CD,box(6.6,.3,1.0,.1),alu,2.2,Y1+.2,5.4);add(CD,cyl(.45,1.2,14),M.blackR,-1.3,Y1+1.6,5.4,{rz:PI/2})}bake(CD);
const IB=part('ibat','Pin đánh lửa nhỏ, cách ly',C.ign,[-7,14,12]);{lbox(IB,5.2,1.7,3.0,.2,'PIN ĐÁNH LỬA\nkhông chung GND','#15181b','#ffd23a',-3.6,Y1+.95,10.4)}bake(IB);
const SG=part('servoG','Servo ga DROYUKE 20 kg',C.sig,[-2,15,2]);export const sg=servo(SG,-5.2,Y1+.1,5.0,PI);for(const x of[-2.5,2.5])add(SG,box(.6,2.7,1.8,.08),alu,-5.2+x,Y1+1.35,5.0);bake(SG);
const DV=part('div','Cầu chia áp 100k/22k, GPIO34',C.sig,[12,10,-2]);{const g=grp(DV,15.6,Y1+.5,-3.9);add(g,box(1.9,.14,1.5),M.pcbG,0,0,0);for(const z of[-.35,.2])add(g,cyl(.16,.9,10),std(0xd8b98a,.5),0,.22,z,{rz:PI/2});add(g,cyl(.2,.4,10),std(0xc97c2b,.5),.5,.25,.5)}bake(DV);
const ESB=part('estop','Nút E-Stop, GPIO27',C.pwr,[0,36,0]);{add(ESB,cyl(1.5,1.1,32),std(0xf2c200,.45),1,TOP+1.3,-5.6);rot.btn=grp(ESB,1,TOP+2.2,-5.6);rot.btn.userData.dyn=1;add(rot.btn,cyl(1.35,.8,32,1.25),M.red,0,0,0);add(rot.btn,cyl(.7,.5,20),M.red,0,-.5,0)}bake(ESB);
const LD=part('led','Ba đèn trạng thái',C.sig,[0,36,0]);export const led={};{for(const [k,z,c] of[['R',-1.9,0xff2a1a],['Y',0,0xffc400],['G',1.9,0x27e06a]]){add(LD,box(1.5,.2,1.5,.05),M.black,1,TOP+.95,z);led[k]=add(LD,new THREE.SphereGeometry(.5,18,14),std(c,.35,0,{emissive:c,emissiveIntensity:0,transparent:true,opacity:.95}),1,TOP+1.6,z);led[k].scale.y=1.25;led[k].userData.dyn=1}}bake(LD);
const AN=part('ant','Anten Wi-Fi đưa lên cao',C.sig,[0,36,0]);{add(AN,cyl(.55,.8,16),M.brass,1,TOP+1.1,6.2);add(AN,cyl(.45,1.6,16),M.black,1,TOP+2.2,6.2);add(AN,cyl(.16,9.5,12,.34),M.black,1,TOP+7.6,6.2)}bake(AN);
bake(F);bake(H);
/* thanh kéo bướm ga, kéo phanh, dây giật nổ */
const thr=add(SG,cyl(.12,1,8),steel),brkR=tube([V(-5.9,9.9,3.1),V(-8.0,10.6,.4),V(-11,11.8,-4.2),V(-15.6,13.5,-6.2),V(-20.6,14.5,-5.8),V(LAY[0]-1.7,LAY[1]+3.4,-4.6)],.2,M.blackR,BR,50);thr.userData.dyn=brkR.userData.dyn=1;
const CO=part('cord','Dây giật nổ',C.gas,[6,13,9]);const rope=add(CO,cyl(.1,1,8),std(0xf2f2ee,.8)),hdl=grp(CO);rope.userData.dyn=hdl.userData.dyn=1;add(hdl,box(3.4,.95,.95,.35),M.blackR);add(hdl,cyl(.3,.9,12),M.red,0,-.7,0);
const P0=V(CRK[0]+2.9,CRK[1]+3.55,8.6+3.65),PD=V(.42,.72,.55).normalize();
/* ---------- dây chính ---------- */
export const wireRoot=grp(body);const wm={};const W=(id,col,r,pts,n=1,gap=.34)=>{const m=wm[col]||(wm[col]=std(col,.55));for(let i=0;i<n;i++){const o=(i-(n-1)/2)*gap;tube(pts.map(p=>V(...p).add(V(0,0,o))),r,m,wireRoot,pts.length*10)}};
{const y=Y1+.35,red='#d4232a',blk='#16181b',blu='#1f6fe0',yel='#e7b400',pin='#e24fb8',org='#ff8a2a',whi='#e9e9e4';
 W('p',red,.22,[[4.9,Y1+1.7,-.3],[5.7,Y1+1.9,-.6],[6.2,Y1+1.1,-1.0]]);W('p',blk,.22,[[4.9,Y1+1.6,.4],[5.6,y+.2,2.3],[1.5,y,2.5],[-7.5,y,2.6],[-9.5,y,1.4],[-9.7,y,-2.0],[-9.9,Y1+1,-4.9]]);
 W('p',red,.22,[[7.9,Y1+.6,1.1],[8.4,y,2.6],[2,y,3.0],[-8.4,y,3.05],[-10.2,y,1.6],[-10.5,y,-2.0],[-10.6,Y1+1.2,-4.6]]);
 W('b1',red,.12,[[6.0,Y1+.5,1.6],[4.6,y,-3.0],[1.0,y,-4.6],[-1.0,Y1+1.4,-9.0]]);W('b1',blk,.12,[[4.0,y,-2.2],[.6,y,-4.9],[-1.0,Y1+1.4,-10.1]]);
 W('b2',red,.12,[[7.9,Y1+.8,.6],[10.6,y,3.4],[11.9,Y1+1.5,2.7]]);W('b2',blk,.12,[[5.6,y,2.3],[10.0,y,3.8],[10.9,Y1+1.5,2.7]]);
 for(const [i,c] of[[0,'#e0b000'],[1,'#1c1f22'],[2,'#1f6fe0']])W('ph',c,.19,[[-14.8,Y1+1.1,-5.4-i*.8],[-16.6,Y1+1.0,-6.4-i*.55],[-17.6,Y1+1.6,-8.2-i*.25],[-18.4,EVM[1]-1.2,-9.1]]);
 W('5v',red,.1,[[-7.2,Y1+1.5,-9.0],[-8.6,y+.2,-11.4],[0,y,-11.9],[4.0,y,-11.3],[5.4,Y1+1.0,-10.6]]);W('5v',blk,.1,[[-7.2,Y1+1.5,-10.1],[-8.2,y,-11.9],[-4,y,-12.2],[0,y+.25,-12.1],[4.0,y+.25,-11.7],[5.4,Y1+1.0,-11.2]]);
 W('sS',whi,.1,[[14.8,Y1+1.0,-7.6],[16.2,y+.2,-7.0],[17.4,Y1+.8,-3.4]],3,.2);W('sS2',org,.12,[[12.0,Y1+1.5,-2.7],[14.6,y,-3.4],[16.6,Y1+.6,-2.8]],2,.24);
 W('sG',whi,.1,[[5.2,Y1+1.0,-7.2],[4.4,y,-4.6],[3.4,y,-2.6],[3.2,y,2.9],[-1.9,y,3.1],[-3.0,Y1+.6,4.2]],2,.2);W('sE',whi,.1,[[5.2,Y1+1.0,-8.0],[2.6,y,-6.2],[-.2,y,-5.4],[-8.4,y,-5.6],[-9.2,Y1+.9,-6.4]],2,.2);
 W('rl',yel,.1,[[5.2,Y1+1.0,-6.6],[4.7,y,-3.4],[4.4,y,3.4],[5.6,y,8.2],[8.6,y,8.8],[9.7,Y1+1.4,10.6]],3,.2);W('ok',yel,.1,[[5.2,Y1+1.0,-6.9],[4.3,y+.3,-3.2],[4.0,y+.3,3.0],[4.6,y+.2,8.0],[3.6,Y1+.5,9.2]],2,.2);
 W('ig',pin,.14,[[-1.0,Y1+1.1,10.9],[-.6,Y1+.9,10.4],[-.3,Y1+.6,9.6]]);W('ig',pin,.14,[[3.5,Y1+.6,9.9],[4.1,Y1+.9,10.9],[4.8,Y1+1.4,11.4]]);W('ig',pin,.14,[[4.8,Y1+1.4,10.4],[5.3,y+.5,8.4],[4.9,Y1+1.2,6.2],[4.7,Y1+1.3,5.8]]);W('ig',blk,.14,[[-1.0,Y1+1.1,9.9],[-1.3,y,7.9],[3.2,y,7.6],[4.8,Y1+1.0,5.0]]);
 W('ht','#22262a',.28,[[-1.9,Y1+1.6,5.4],[-3.0,Y1+5.2,3.0],[-6.5,14.0,4.2],[-11.5,19.6,5.6],[-15.2,22.6,7.8],[CRK[0]+1.1,CRK[1]+13.1,8.6]]);
 W('led',whi,.1,[[5.2,Y1+1.2,-9.6],[3.9,Y1+1.4,-11.3],[3.6,15.6,-11.9],[3.5,TOP-2.0,-10.6],[3.2,TOP+.2,-8.0],[2.0,TOP+.35,-4.5]],3,.18);W('an','#16181b',.1,[[14.7,Y1+2.0,-9.0],[15.6,Y1+4.0,-10.4],[8,Y1+5.2,-12.2],[3.6,15.0,-12.3],[3.6,TOP-1.6,-10.7],[3.3,TOP+.45,-7.6],[2.6,TOP+.45,0],[1.2,TOP+.5,6.0]]);W('dv',yel,.08,[[14.7,Y1+1.0,-6.9],[15.3,y+.2,-5.4],[15.5,Y1+.6,-4.5]],2,.18);
 tube([V(11.2,Y1+6.9,5.0),V(9.6,Y1+7.6,5.0),V(2,Y1+5.4,8.4),V(-4,Y1+5.0,9.6),V(-9.6,Y1+5.6,10.6),V(-12.2,Y1+6.8,10.8),V(-12.8,13.4,10.0)],.24,std(0xf0c030,.3,0,{transparent:true,opacity:.75}),wireRoot,60)}
bake(wireRoot);
/* ---------- tư thế: treo, lái, truyền động ---------- */
export const view={ex:0,mode:'ext',wires:true},HIDE={chas:['esp','buck1','buck2','lipo','fuse','esc','relay','opto','cdi','ibat','div','estop','led','ant','hoop','tank','servoG','servoS','exhaust','engine','motor','cord'],drive:['esp','buck1','buck2','lipo','fuse','relay','opto','cdi','ibat','div','estop','led','ant','hoop','tank','servoS','steer','esc']};
export function applyView(){for(const id in parts){const p=parts[id],g=p.g,o=g.userData.ex;g.position.set(o.x*view.ex,o.y*view.ex,o.z*view.ex);g.visible=!(HIDE[view.mode]||[]).includes(id)}brkR.visible=thr.visible=view.mode!='chas';wireRoot.visible=view.wires&&view.ex<.02&&view.mode=='ext';st.dirty=true}
const pA=V(),pB=V(),pC=V();
/* p: {hv,pt,rl} thân xe (m, rad); del góc lái; quay: lay, we, wm, tw (rad); sS, sG góc servo; brk, thr 0..1; cord 0..1 */
export function pose(p){const hv=p.hv*100;body.position.y=hv;body.rotation.set(p.rl,0,p.pt);const t=Math.tan(p.del);
  for(const k of corner){const {c,s}=k,h=clamp(-(hv+p.pt*c*X-p.rl*s*ZW),-2.4,2.4),a=Math.asin(clamp(h/k.L,-.5,.5)),dz=(Math.cos(a)-1)*k.L*s;
    k.lo.rotation.x=-s*a;k.up.rotation.x=-s*a;k.kn.position.set(c*X,R+h,s*KP+dz);
    let d=0;if(k.f&&Math.abs(t)>1e-4)d=Math.atan(2*X/(2*X/t-s*KP));k.d=d;k.kn.rotation.y=-d;
    k.w.sp.rotation.z=-p.tw;
    const q=6.4;pA.set(k.A.x,Y1+1.35+Math.sin(a)*q,s*(ARMI+Math.cos(a)*q));k.sh.position.copy(pA);pC.subVectors(k.B,pA);const l=pC.length();k.sh.quaternion.setFromUnitVectors(UP,pC.normalize());k.top.position.y=l;k.rod.position.y=(l-6.9+.8)/2+.2;k.rod.scale.y=Math.max(.2,l-6.9);k.sp.position.y=1.65;k.sp.scale.y=(l-2.15-1.65)/9}
  const sa=(p.sS-90)*PI/180;sv.h.rotation.y=-sa*.62;const ba=p.del*1.05;for(const b of bell)b.rotation.y=-ba;const cx=21.6+Math.cos(ba)*2.7,cz=Math.sin(ba)*2.7,y=R+.35;link(clink,pA.set(cx,y,cz-3.2),pB.set(cx,y,cz+3.2));
  for(const [i,s] of[[0,-1],[1,1]]){const k=corner[i],r=k.kn.rotation.y,ax=-3.6,az=-s*.35;link(tie[i],pA.set(cx,y,cz+s*3.2),pB.set(k.kn.position.x+ax*Math.cos(r)+az*Math.sin(r),k.kn.position.y+.35,k.kn.position.z-ax*Math.sin(r)+az*Math.cos(r)))}
  {const h=-sa*.62;link(drag,pA.set(18.9+Math.sin(h)*2,Y1+4.65,-1.4+Math.cos(h)*2),pB.set(21.6+Math.sin(-ba)*2,R+.45,3.2+Math.cos(ba)*2))}
  for(const q of half){const k=corner[q.s<0?2:3];pA.set(DIF[0],DIF[1],q.s*4.35);pB.set(k.kn.position.x,k.kn.position.y,k.kn.position.z-q.s*.9);link(q.m,pA,pB);q.a.position.copy(pA);q.b.position.copy(pB)}
  rot.lay.rotation.z=p.lay;rot.disc.rotation.z=p.lay;rot.ev.rotation.z=p.ev;eng.spin.bell.rotation.z=-p.lay*4;eng.spin.fan.rotation.z=eng.spin.shoe.rotation.z=-p.we;rot.can.rotation.z=-p.wm;
  const ga=p.sG*PI/180;sg.h.rotation.y=-.9+ga*.8;eng.lev.rotation.z=.55-p.thr*1.1;rot.blev.rotation.z=.35-p.brk*.3;
  {const a=sg.h.rotation.y;pA.set(-5.2-1.0-Math.sin(a)*2,Y1+4.75,5.0-Math.cos(a)*2);const l=eng.lev.rotation.z;pB.set(CRK[0]+5.75-Math.sin(l)*1.5,CRK[1]+5.55+Math.cos(l)*1.5,6.7);link(thr,pA,pB);}
  const e=p.cord*30;pA.copy(P0);pB.copy(P0).addScaledVector(PD,1.2+e);link(rope,pA,pB);hdl.position.copy(pB).addScaledVector(PD,.8);hdl.quaternion.setFromUnitVectors(UP,PD)}
pose({hv:0,pt:0,rl:0,del:0,lay:0,ev:0,we:0,wm:0,tw:0,sS:90,sG:0,brk:1,thr:0,cord:0});applyView();
export const OFF=new Set();
