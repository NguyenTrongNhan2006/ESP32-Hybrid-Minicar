// Sân chạy, góc nhìn, nhãn và vòng vẽ.
import {THREE,scene,camera,orbit,renderer,sun,hemi,shadowAt,shadowSize,st,$,PI,V,C,clamp,lerp,wrap,std,add,grp,texCanvas,calm,M as MAT,box} from './core.js';
import {at,LEN,HW,ST,RC} from './track.js';
import {car,body,parts,view,applyView,pose,wireRoot,rot,led,TOP} from './car.js';
import {cutEngine,crownY,E} from './engine.js';
import {S,K,ign} from './phys.js';
import {esp,level,relayOut,pulse,PIN} from './esp.js';
import {M} from './ops.js';
export const A={view:'chase',tab:'run',run:false,part:null,lab:innerWidth>700,W:1,H:1,rate:1,ang:.0,eng:{a:5.2,rate:.55,play:true,fire:true},bump:0,sw:0};
const studioV=()=>A.view=='hw'||A.view=='eng';
/* ---------- sân ---------- */
const world=grp(scene);{const g=texCanvas(512,512,(c,w)=>{c.fillStyle='#7d8288';c.fillRect(0,0,w,w);for(let i=0;i<9000;i++){c.fillStyle=Math.random()<.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.09)';c.fillRect(Math.random()*w,Math.random()*w,1.6,1.6)}},{rep:1});g.repeat.set(22,22);add(world,new THREE.CircleGeometry(30,72),std(0xffffff,.95,0,{map:g}),0,-.004,0,{rx:-PI/2,cast:false});
  const ribbon=(a,b,y,mat,n=300,s0=0,s1=LEN)=>{const p=new Float32Array((n+1)*6),ix=[],nn=new Float32Array((n+1)*6);for(let i=0;i<=n;i++){const s=lerp(s0,s1,i/n),q=at(s,a),r=at(s,b);p.set([q.x,y,q.z,r.x,y,r.z],i*6);nn.set([0,1,0,0,1,0],i*6);if(i<n)ix.push(i*2,i*2+2,i*2+1,i*2+1,i*2+2,i*2+3)}const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.BufferAttribute(p,3));e.setAttribute('normal',new THREE.BufferAttribute(nn,3));e.setIndex(ix);const m=new THREE.Mesh(e,mat);m.receiveShadow=true;world.add(m);return m};
  const road=std(0x62686f,.95,0,{side:THREE.DoubleSide}),wh=std(0xf2f2ee,.7,0,{side:THREE.DoubleSide});ribbon(-HW-.12,HW+.12,0,road);ribbon(-HW-.03,-HW+.03,.002,wh);ribbon(HW-.03,HW+.03,.002,wh);for(let s=0;s<LEN;s+=1)ribbon(-.018,.018,.002,wh,4,s+.25,s+.75);
  /* vạch xuất phát, số mét mỗi 10 m */
  for(let i=0;i<10;i++)for(let j=0;j<2;j++){const q=at(j*.12+.06,-HW+.075+i*.15);add(world,new THREE.PlaneGeometry(.12,.15),std((i+j)%2?0x15181b:0xf6f6f2,.7),q.x,.003,q.z,{rx:-PI/2,cast:false})}
  const txt=(s,t)=>{const q=at(s,HW+.55),m=add(world,new THREE.PlaneGeometry(1.5,.55),new THREE.MeshBasicMaterial({transparent:true,map:texCanvas(384,140,(c,w,h)=>{c.fillStyle='#fff';c.font='700 104px Barlow,Arial';c.textAlign='center';c.fillText(t,w/2,h*.78)}),depthWrite:false,toneMapped:false,opacity:.85}),q.x,.004,q.z,{cast:false,recv:false});m.rotation.x=-PI/2};txt(0,'0 / 50 m');for(let s=10;s<50;s+=10)txt(s,s+' m')}
/* vệt đã chạy: cam là vòng xăng, xanh là vòng điện */
const TN=2300,trail=new THREE.InstancedMesh(new THREE.PlaneGeometry(.1,.045).rotateX(-PI/2),new THREE.MeshBasicMaterial({toneMapped:false}),TN);trail.count=0;trail.frustumCulled=false;world.add(trail);const cG=new THREE.Color(C.gas),cE=new THREE.Color(C.ele),mm=new THREE.Matrix4();let tn=0,tl=null;
function drawTrail(){const T=M.trail;if(T!==tl){tl=T;tn=0}if(T.length<tn)tn=0;for(;tn<T.length;tn++){const a=T[tn],b=T[Math.max(0,tn-1)];const h=Math.atan2(a.z-b.z,a.x-b.x),o=a.m=='gas'?-.05:.05;mm.makeRotationY(-h);mm.setPosition(a.x-Math.sin(h)*o,.0045,a.z+Math.cos(h)*o);trail.setMatrixAt(tn,mm);trail.setColorAt(tn,a.m=='gas'?cG:cE)}trail.count=Math.min(TN,T.length);trail.instanceMatrix.needsUpdate=true;if(trail.instanceColor)trail.instanceColor.needsUpdate=true}
/* ---------- phòng xem xe ---------- */
const studio=grp(scene);add(studio,new THREE.CircleGeometry(6,80),std(0xffffff,.9,0,{map:texCanvas(1024,1024,(c,w)=>{const g=c.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,'#747b82');g.addColorStop(.3,'#4a5158');g.addColorStop(1,'#22272c');c.fillStyle=g;c.fillRect(0,0,w,w)})}),0,-.0006,0,{cast:false,rx:-PI/2});
const DARK=new THREE.Color(0x22272c),SKY=new THREE.Color(0xcfd8df),fogW=new THREE.Fog(0xcfd8df,18,42),fogS=new THREE.Fog(0x22272c,2.6,6);
const mood=s=>{scene.background=s?DARK:SKY;scene.fog=s?fogS:fogW;sun.intensity=s?2.0:2.5;hemi.intensity=s?.55:.7;scene.environmentIntensity=s?.62:.5};
/* máy cắt bổ */
const cutRoot=grp(scene);cutRoot.scale.setScalar(.03);const cutG=grp(cutRoot,0,4.3,0);export const cut=cutEngine(cutG);add(cutRoot,box(10,.5,6,.2),MAT.blackR,0,.25,-1.2);for(const x of[-2.6,2.6])add(cutRoot,box(.9,2.0,2.6,.1),MAT.blackR,x,1.2,-1.6);
/* ---------- góc nhìn ---------- */
let anchor=null,tw=null;const wide=()=>clamp(1.35/(A.W/A.H),1,2.0),toW=(p,h,x,z)=>V(x+Math.cos(h)*p[0]-Math.sin(h)*p[2],p[1],z+Math.sin(h)*p[0]+Math.cos(h)*p[2]);
export function setView(v,now){A.view=v;const e=v=='hw'&&view.mode=='exp'?1:0;if(e!=view.ex)view.ex=e;applyView();orbit.maxPolarAngle=studioV()?PI*.985:PI*.485;orbit.minDistance=.25;orbit.maxDistance=studioV()?5:26;st.dirty=true;
  if(v=='eng')return fly(V(.12,.40,1.2*Math.max(1,wide()*.9)),V(0,.262,0),30,now);if(v=='hw')return angle('iso',now);
  if(v=='top'){const h=Math.max(10.4,24/(A.W/A.H))/.65;return fly(V(0,h,.01),V(0,0,0),36,now)}
  const k=wide();fly(toW([-1.38*k,.80*k,.78*k],S.h,S.x,S.z),toW([.25,.1,0],S.h,S.x,S.z),40,now)}
function fly(o,t,f,now){camera.fov=f;camera.updateProjectionMatrix();if(calm||now){camera.position.copy(o);orbit.target.copy(t);tw=null}else tw={t:0,p0:camera.position.clone(),q0:orbit.target.clone(),p1:o,q1:t};anchor={x:S.x,z:S.z,h:S.h}}
export const ANG={iso:['3/4',[1,.72,1.15]],front:['Trước',[1,.1,0]],back:['Sau',[-1,.28,.0]],right:['Phải',[0,.12,1]],left:['Trái',[0,.3,-1]],top:['Trên',[-.002,1,0]],bottom:['Gầm',[-.002,-1,0]]};
export function angle(k,now){const d=ANG[k][1],n=Math.hypot(...d),y=.13+view.ex*.07,z=wide()*(k=='top'||k=='bottom'?2.0:k=='front'||k=='back'?1.55:1.95)*(1+view.ex*.28);fly(toW([d[0]/n*z,y+d[1]/n*z,d[2]/n*z],S.h,S.x,S.z),toW([0,y,0],S.h,S.x,S.z),30,now)}
export function focus(id){if(A.view!='hw'||!parts[id]||!parts[id].g.visible)return;const b=new THREE.Box3().setFromObject(parts[id].g),c=b.getCenter(V()),r=b.getSize(V()).length(),d=camera.position.clone().sub(orbit.target).normalize(),z=clamp(r*2.1,.45,2.2);if(d.y<.35){d.y=.5;d.normalize()}fly(c.clone().addScaledVector(d,z*wide()),c,30)}
export const Q={d:2,n:0,sum:0};export function adapt(ms){if(ms>250)return;Q.sum+=ms;if(++Q.n<70)return;const a=Q.sum/Q.n;Q.n=Q.sum=0;if(a>30&&Q.d>.75){Q.d=Math.min(Q.d,devicePixelRatio||1);Q.d=Q.d>1.5?1.5:Q.d>1?1:.75;resize()}}
export function resize(){const r=$('stage').getBoundingClientRect(),d=Math.min(devicePixelRatio||1,Q.d);A.W=Math.max(2,r.width);A.H=Math.max(2,r.height);renderer.setPixelRatio(d);renderer.setSize(A.W,A.H,false);camera.aspect=A.W/A.H;camera.updateProjectionMatrix();st.dirty=true}
/* ---------- tư thế xe theo mô hình ---------- */
let evA=0,demoT=0,visW=0,visM=0,layA=0;
const vis=(w,max)=>w<max?w:max+Math.sin(w)*.5;
function carPose(dt){car.position.set(S.x,0,S.z);car.rotation.y=-S.h;let p={hv:S.hv,pt:S.pt,rl:S.rl,del:S.del,sS:S.sS,sG:S.sG,brk:S.brk,thr:S.thr,cord:S.pull?Math.sin(clamp(S.pull.t/.76,0,1)*PI):0,tw:S.tw};
  const wl=S.v/K.R*K.gF;layA+=Math.min(wl,40)*dt;evA+=Math.max(wl,S.wm/K.gM>wl?S.wm/K.gM:wl)*dt;visW+=vis(S.we,46)*dt;visM+=vis(S.wm,46)*dt;
  if(A.view=='hw'){if(A.sw){demoT+=dt;const d=Math.sin(demoT*1.5);p.del=d*K.steer*PI/180;p.sS=90+d*45}if(A.bump>0){A.bump-=dt;const t=2.2-A.bump,e=Math.exp(-t*2.6);p.hv=-.021*e*Math.cos(t*15);p.pt=.02*e*Math.sin(t*13);p.rl=.03*e*Math.sin(t*11)}}
  pose({...p,lay:-layA,ev:-evA,we:visW,wm:visM});rot.fan.rotation.y+=dt*(S.I>.5?14:0);
  const g=ign();rot.coil.material.emissiveIntensity=relayOut()?2.6:0;rot.opt.material.emissiveIntensity=g.opto?2.6:0;rot.btn.position.y=TOP+(esp.estop?1.9:2.2);const on=esp.up;led.R.material.emissiveIntensity=on&&level(PIN.R)?2.8:0;led.Y.material.emissiveIntensity=on&&level(PIN.Y)?2.4:0;led.G.material.emissiveIntensity=on&&level(PIN.G)?2.4:0}
export let phase={ph:0,deg:0};
export function render(dt){const v=A.view,stu=studioV();carPose(dt);
  if(v=='eng'){if(A.eng.play)A.eng.a+=dt*A.eng.rate*2*PI;A.ang+=dt;phase=cut.pose(A.eng.a,A.ang,A.eng.fire)}
  if(anchor&&!tw&&(v=='chase'||v=='hw')){const jump=Math.hypot(S.x-anchor.x,S.z-anchor.z)>2,dh=v=='hw'||jump?wrap(S.h-anchor.h):wrap(S.h-anchor.h)*Math.min(1,dt*2.6),T0=orbit.target,o=camera.position.clone().sub(T0),q=T0.clone().sub(V(anchor.x,0,anchor.z)),c=Math.cos(dh),s=Math.sin(dh),R=p=>V(p.x*c-p.z*s,p.y,p.x*s+p.z*c);T0.copy(R(q)).add(V(S.x,0,S.z));camera.position.copy(R(o)).add(T0);anchor={x:S.x,z:S.z,h:wrap(anchor.h+dh)}}
  if(tw){tw.t=Math.min(1,tw.t+dt/.6);const k=tw.t*tw.t*(3-2*tw.t);camera.position.lerpVectors(tw.p0,tw.p1,k);orbit.target.lerpVectors(tw.q0,tw.q1,k);if(tw.t>=1)tw=null}
  orbit.update(dt);world.visible=!stu;studio.visible=stu;cutRoot.visible=v=='eng';car.visible=v!='eng';const cx=v=='eng'?0:S.x,cz=v=='eng'?0:S.z;studio.position.set(cx,0,cz);drawTrail();mood(stu);
  const D=camera.position.distanceTo(orbit.target),half=v=='eng'?.5:stu?.75+view.ex*.3:v=='top'?7:clamp(D*1.2,1.3,6);camera.near=clamp(D*.03,.02,.5);camera.far=80;camera.updateProjectionMatrix();shadowSize(2048);shadowAt(v=='top'?clamp(S.x,-4,4):cx,v=='top'?0:cz,+half.toPrecision(2),stu?4:14);renderer.shadowMap.needsUpdate=true;renderer.setViewport(0,0,A.W,A.H);renderer.clear();renderer.render(scene,camera);labels()}
/* ---------- đo kích thước từ mesh ---------- */
export function bbox(root,skip){const yaw=S.h;root.updateWorldMatrix(true,true);const q=new THREE.Matrix4().makeRotationY(yaw),m=new THREE.Matrix4(),v=V(),lo=V(1e9,1e9,1e9),hi=V(-1e9,-1e9,-1e9),I=new THREE.Matrix4();root.traverse(o=>{if(!o.isMesh||skip&&skip(o))return;for(let p=o;p;p=p.parent)if(!p.visible)return;const P=o.geometry.attributes.position;for(let j=0;j<(o.isInstancedMesh?o.count:1);j++){m.multiplyMatrices(q,o.matrixWorld);if(o.isInstancedMesh){o.getMatrixAt(j,I);m.multiply(I)}for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);lo.min(v);hi.max(v)}}});return{lo,hi,l:hi.x-lo.x,h:hi.y-lo.y,w:hi.z-lo.z}}
/* ---------- nhãn ---------- */
const LB={},SHORT={engine:'Máy xăng 2 kỳ',motor:'Motor C3542',gear:'Hộp giảm tốc',susp:'Treo lò xo',esp:'ESP32',lipo:'Pin 3S',esc:'ESC 120 A',servoS:'Servo lái',servoG:'Servo ga',tank:'Bình xăng',relay:'Relay kill',opto:'Opto Kill',cdi:'CDI',ibat:'Pin đánh lửa',buck1:'Buck 1',buck2:'Buck 2',estop:'E-Stop',exhaust:'Pô',brake:'Phanh đĩa',trans:'Trục trung gian',ant:'Anten',steer:'Lái Ackermann',shaft:'Bán trục CV',frame:'Khung nhôm',cord:'Dây giật nổ'},KEY=new Set(['engine','motor','esp','lipo','servoS','tank','estop','exhaust']),CUT={spark:['Bugi',[0,12.9,0]],head:['Nắp máy',[2.9,9.9,0]],fins:['Cánh tản nhiệt',[3.7,7.3,0]],exh:['Cửa thải',[-4.6,5.66,0]],intake:['Cửa nạp',[4.9,4.5,0]],pis:['Piston, xéc măng',null],rod:['Thanh truyền',null],crank:['Trục khuỷu',[-2.4,-2.4,0]],case:['Các te',[3.0,-2.4,0]]};
const el=(id,t,c)=>{let e=LB[id];if(!e){e=LB[id]=document.createElement('div');e.className='lb';e.style.setProperty('--c',c);e.textContent=t;$('labels').append(e)}return e};
function labels(){const L=[];for(const id in LB)LB[id].hidden=true;if(A.lab&&A.view=='hw'){for(const id in SHORT){const p=parts[id];if(!p||!p.g.visible||view.mode=='ext'&&!KEY.has(id))continue;const q=new THREE.Box3().setFromObject(p.g),v=V((q.min.x+q.max.x)/2,q.max.y+.004,(q.min.z+q.max.z)/2);if(id=='susp')v.copy(parts.susp.g.localToWorld(V(31.6,16,14)));if(id=='frame')v.copy(parts.frame.g.localToWorld(V(-10,6,12.8)));L.push([id,SHORT[id],p.c,v])}}
  else if(A.lab&&A.view=='eng'){for(const id in CUT){const [t,p]=CUT[id];const q=p?V(...p):id=='pis'?V(-1.0,crownY(A.eng.a)-.9,0):V(Math.sin(A.eng.a)*.75+.3,(crownY(A.eng.a)-E.crown+Math.cos(A.eng.a)*E.r)/2,0);L.push(['e_'+id,t,C.gas,cutG.localToWorld(q)])}}
  const P=[],W=L.map(([id,t,c,v])=>{v.project(camera);return{e:el(id,t,c),x:(v.x+1)/2*A.W,y:(1-v.y)/2*A.H-4,w:t.length*7.2+20,z:v.z}}).sort((a,b)=>b.y-a.y);for(const l of W){if(l.z>1)continue;for(let n=0;n<14;n++){const h=P.find(p=>Math.abs(p.x-l.x)<(p.w+l.w)/2&&Math.abs(p.y-l.y)<25);if(!h)break;l.y=h.y-26}P.push(l);l.e.hidden=l.x<30||l.x>A.W-30||l.y<60||l.y>A.H-4;l.e.style.transform=`translate(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px) translate(-50%,-100%)`}}
