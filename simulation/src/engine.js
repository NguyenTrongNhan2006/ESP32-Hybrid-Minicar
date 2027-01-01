// Máy xăng 2 kỳ 26 cc, đường kính × hành trình 34 × 28 mm, thân phay CNC. Gốc toạ độ ở tâm trục khuỷu, trục khuỷu dọc z, xi lanh theo +y. Đơn vị cm.
// Hai bản: máy lắp trên xe (fullEngine) và máy cắt bổ dọc để xem nguyên lý (cutEngine). Kích thước theo họ 26 cc phổ biến, chi tiết trong là Estimated.
import {THREE,PI,V,M,C,std,add,box,cyl,grp,tube,clamp,lerp,bake,texCanvas} from './core.js';
export const E={r:1.4,l:5.0,crown:1.5,bore:1.7,skirt:2.6,deck:7.98,exT:6.02,exB:5.3,trT:5.62,trB:5.05,inT:4.9,inB:4.1};
export const crownY=a=>E.r*Math.cos(a)+Math.sqrt(E.l*E.l-(E.r*Math.sin(a))**2)+E.crown;   // a = 0 ở điểm chết trên
const cast=std(0xb9bfc4,.46,.82),bright=std(0xe2e6e9,.24,.95),steel=std(0xaab1b7,.3,1),dark=std(0x22262a,.5,.45),gun=std(0x5b636a,.4,.85),ceram=std(0xf4f3ee,.35);
const shp=(f)=>{const s=new THREE.Shape();f(s);return s}, ext=(s,d,b=.05)=>new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2,curveSegments:24});
const rr=(w,h,r)=>shp(s=>{const a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b)});
const plug=(g,y)=>{add(g,cyl(.95,.55,6),steel,0,y+.28,0);add(g,cyl(.5,.35,20),steel,0,y+.72,0);add(g,cyl(.36,1.5,20,.42),ceram,0,y+1.6,0);add(g,cyl(.22,.4,12),M.brass,0,y+2.5,0)};
/* ---------- máy trên xe ---------- */
export function fullEngine(p,o){const g=grp(p),spin=[],bell=grp(g);spin.bell=bell;
  for(const s of[-1,1]){add(g,cyl(3.35,2.35,48),cast,0,0,s*1.2,{rx:PI/2});for(let i=0;i<6;i++){const a=i*PI/3+.5;add(g,cyl(.42,4.9,14),cast,Math.cos(a)*3.35,Math.sin(a)*3.35,0,{rx:PI/2})}}
  add(g,cyl(3.42,.12,48),gun,0,0,0,{rx:PI/2});                                                // mặt ghép hai nửa các te
  add(g,box(6.4,1.0,5.0,.15),cast,0,3.25,0);add(g,box(8.2,.9,4.6,.12),cast,0,-3.2,0);
  /* cánh tản nhiệt xi lanh và nắp máy */
  add(g,cyl(2.25,5.4,40),cast,0,6.2,0);const fin=ext(rr(7.4,6.8,1.3),.17,.03);for(let i=0;i<10;i++)add(g,fin,i%2?cast:bright,0,4.15+i*.43,0,{rx:-PI/2});
  const fh=ext(rr(6.9,6.3,1.2),.17,.03);add(g,cyl(2.5,1.9,40),cast,0,9.3,0);for(let i=0;i<4;i++)add(g,fh,bright,0,8.75+i*.45,0,{rx:-PI/2});for(const x of[-1,1])for(const z of[-1,1]){add(g,cyl(.3,2.0,12),steel,x*2.05,9.45,z*2.05);add(g,cyl(.42,.35,6),dark,x*2.05,10.5,z*2.05)}
  plug(g,10.2);const boot=grp(g,0,12.5,0);add(boot,cyl(.55,1.5,18,.62),M.blackR,0,0,0);add(boot,cyl(.42,1.1,16),M.blackR,.45,.55,0,{rz:-PI/2+.35});
  /* quạt gió bánh đà, che gió, ly hợp ly tâm, nhông chủ động */
  const fan=grp(g,0,0,-3.25);add(fan,cyl(3.7,.3,48),cast,0,0,.55,{rx:PI/2});for(let i=0;i<22;i++){const a=i/22*PI*2,b=add(fan,box(1.15,.07,1.2),cast,Math.cos(a)*3.1,Math.sin(a)*3.1,-.1);b.rotation.z=a+.5}add(fan,cyl(1.1,1.6,24),steel,0,0,0,{rx:PI/2});
  const sh=shp(s=>{s.absarc(0,0,4.35,0,PI*2)});const ho=new THREE.Path();ho.absarc(0,0,3.0,0,PI*2,true);sh.holes.push(ho);add(g,ext(sh,.25),dark,0,0,-4.3);const rim=new THREE.CylinderGeometry(4.35,4.35,1.9,48,1,true,-.95,PI*1.35);add(g,rim,std(0x22262a,.5,.45,{side:THREE.DoubleSide}),0,0,-3.3,{rx:PI/2});
  add(g,box(5.6,4.3,.14,.05),bright,0,6.35,-3.6);                                               // tấm hướng gió lên cánh tản nhiệt
  const bs=shp(s=>s.absarc(0,0,2.72,0,PI*2));for(let i=0;i<6;i++){const q=new THREE.Path();q.absarc(Math.cos(i*PI/3)*1.75,Math.sin(i*PI/3)*1.75,.5,0,PI*2);bs.holes.push(q)}add(bell,ext(bs,.16,.03),steel,0,0,-5.55);add(bell,new THREE.CylinderGeometry(2.72,2.72,.95,40,1,true),std(0xaab1b7,.3,1,{side:THREE.DoubleSide}),0,0,-4.98,{rx:PI/2});
  const shoe=grp(g,0,0,-4.95);for(const s of[0,PI]){const q=grp(shoe);q.rotation.z=s;const a=shp(c=>{c.absarc(0,0,2.5,.25,PI-.25);c.absarc(0,0,1.35,PI-.4,.4,true);c.closePath()});add(q,ext(a,.7),gun,0,0,-.35);spin.push(q)}
  add(bell,o.pinion,steel,0,0,-6);add(g,cyl(.5,5.2,18),steel,0,0,-4.2,{rx:PI/2});
  spin.fan=fan;spin.shoe=shoe;
  /* giật nổ dây */
  const rc=grp(g,0,0,3.65);rc.userData.keep=1;add(rc,cyl(3.9,1.5,48),dark,0,0,-.3,{rx:PI/2});add(rc,cyl(3.5,.7,48,3.9),dark,0,0,.75,{rx:PI/2});for(let i=0;i<9;i++){const a=i/9*PI*2;add(rc,box(1.5,.34,.1,.03),M.blackR,Math.cos(a)*2.3,Math.sin(a)*2.3,1.1).rotation.z=a}add(rc,cyl(1.0,.25,24),bright,0,0,1.15,{rx:PI/2});add(rc,box(1.5,1.3,1.1,.15),dark,2.9,2.9,0);
  /* ống nạp, bộ chế hoà khí, lọc gió */
  const cb=grp(g,0,4.45,0);add(cb,box(.9,2.6,3.4,.1),M.blackR,3.95,0,0);add(cb,box(2.7,2.7,2.9,.25),bright,5.75,0,0);add(cb,cyl(.9,3.3,20),bright,5.75,1.1,0,{rx:PI/2});add(cb,cyl(1.35,.5,24),bright,5.75,-1.6,0);add(cb,box(.5,2.3,2.7,.05),dark,7.3,0,0);
  add(cb,cyl(2.3,.35,32),dark,7.75,0,0,{rz:PI/2});for(let i=0;i<6;i++)add(cb,cyl(2.15,.34,32),i%2?std(0xd9482b,.85):std(0xb53a22,.9),8.1+i*.34,0,0,{rz:PI/2});add(cb,cyl(2.3,.3,32),dark,10.15,0,0,{rz:PI/2});
  const lev=grp(cb,5.75,1.1,-1.75);lev.userData.dyn=1;add(lev,box(.35,1.9,.16,.05),steel,0,.75,0);add(lev,cyl(.2,.4,12),M.brass,0,1.5,-.15,{rx:PI/2});
  /* mặt bích và cổ pô */
  add(g,box(.6,1.9,3.2,.1),steel,-3.6,5.75,0);for(const z of[-1.2,1.2])add(g,cyl(.24,.4,6),dark,-4.0,5.75,z,{rz:PI/2});
  for(const q of[fan,bell,shoe]){q.userData.dyn=1;bake(q)}bake(g);return{g,spin,lev,plug:V(.9,13.1,0),ex:V(-3.9,5.75,0),cord:V(3.5,3.5,3.65)}}
/* ---------- máy cắt bổ ---------- */
export function cutEngine(p){const g=grp(p),red=std(0xc8402f,.62,.15),al=std(0xc4cacf,.4,.85,{side:THREE.DoubleSide}),D=3.1;
  /* tiết diện trong mặt phẳng vuông góc trục khuỷu: các te, thành xi lanh, cánh tản nhiệt, nắp máy, ba cửa khí */
  const R=(x0,y0,x1,y1)=>shp(s=>{s.moveTo(x0,y0);s.lineTo(x1,y0);s.lineTo(x1,y1);s.lineTo(x0,y1);s.closePath()}), sec=(s,d=D,m=al)=>{const q=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:40});const a=add(g,q,[red,m],0,0,-d);return a};
  const a0=Math.asin(1.72/2.75),b0=Math.asin(2.45/3.45),cc=shp(s=>{s.absarc(0,0,3.45,PI/2-b0,PI/2+b0,true);s.lineTo(-1.72,2.75*Math.cos(a0));s.absarc(0,0,2.75,PI/2+a0,PI/2-a0+PI*2,false);s.closePath()});
  sec(cc);for(const s of[-1,1]){const e=s<0,x=a=>s*a;
    const W=(y0,y1,w=2.3)=>sec(R(Math.min(x(1.72),x(w)),y0,Math.max(x(1.72),x(w)),y1));W(2.1,e?E.exB:E.inB,2.45);if(e){W(E.exT,E.deck)}else{W(E.inT,E.deck)}
    for(let i=0;i<10;i++){const y=4.0+i*.43;if(e&&y>E.exB-.25&&y<E.exT+.15||!e&&y>E.inB-.3&&y<E.inT+.12)continue;sec(R(Math.min(x(2.28),x(3.7)),y,Math.max(x(2.28),x(3.7)),y+.17))}
    for(let i=0;i<4;i++){const y=8.75+i*.45;sec(R(Math.min(x(2.3),x(3.45)),y,Math.max(x(2.3),x(3.45)),y+.17))}}
  /* ống thải phía sau (−x), ống nạp phía trước (+x) */
  sec(R(-4.6,E.exT,-1.72,E.exT+.32));sec(R(-4.6,E.exB-.32,-1.72,E.exB));sec(R(1.72,E.inT,4.9,E.inT+.3));sec(R(1.72,E.inB-.3,4.9,E.inB));
  const head=shp(s=>{s.moveTo(-2.5,E.deck+.02);s.lineTo(-1.72,E.deck+.02);s.quadraticCurveTo(-1.2,E.deck+.62,-.38,E.deck+.7);s.lineTo(-.38,10.25);s.lineTo(-2.5,10.25);s.closePath()}),h2=shp(s=>{s.moveTo(2.5,E.deck+.02);s.lineTo(2.5,10.25);s.lineTo(.38,10.25);s.lineTo(.38,E.deck+.7);s.quadraticCurveTo(1.2,E.deck+.62,1.72,E.deck+.02);s.closePath()});sec(head);sec(h2);
  /* thành trong phía sau: lòng xi lanh, buồng các te, cửa quét */
  const half=(r,y0,y1,m)=>{const q=new THREE.CylinderGeometry(r,r,y1-y0,40,1,true,PI/2,PI);return add(g,q,m,0,(y0+y1)/2,0)};half(1.72,2.1,E.deck+.1,std(0xdfe4e8,.22,.9,{side:THREE.BackSide}));add(g,new THREE.CircleGeometry(2.75,48),std(0x8f979e,.5,.7),0,0,-D+.02);add(g,new THREE.CylinderGeometry(2.75,2.75,D,48,1,true,PI,PI),std(0xa3abb1,.45,.75,{side:THREE.BackSide}),0,0,-D/2,{rx:PI/2}).visible=false;
  const port=std(0x2b2f34,.8);for(const x of[-.85,.85]){const q=add(g,box(.95,E.trT-E.trB,.12),port,x,(E.trT+E.trB)/2,-Math.sqrt(1.72**2-x*x)+.05);q.rotation.y=-x*.62}
  /* trục khuỷu, thanh truyền, piston */
  const crank=grp(g),web=shp(s=>{s.moveTo(-.95,1.75);s.quadraticCurveTo(0,2.45,.95,1.75);s.lineTo(1.25,0);s.absarc(0,0,2.42,-.15,PI+.15,true);s.closePath()});add(crank,ext(web,.85,.08),steel,0,0,-2.0);add(crank,cyl(.72,1.0,28),bright,0,0,-2.3,{rx:PI/2});add(crank,cyl(.55,1.5,24),bright,0,E.r,-.65,{rx:PI/2});
  const rod=grp(g),rs=shp(s=>{s.absarc(0,0,.85,-PI*.5-.9*0+PI*.62,PI*.38+PI*2-PI*1.0*0,false)});
  const body=shp(s=>{s.moveTo(-.42,.6);s.lineTo(-.3,E.l-.45);s.lineTo(.3,E.l-.45);s.lineTo(.42,.6);s.closePath()});add(rod,ext(body,.5,.06),gun,0,0,-.25);for(const [y,r] of[[0,.88],[E.l,.62]]){const q=shp(s=>s.absarc(0,y,r,0,PI*2)),ho=new THREE.Path();ho.absarc(0,y,r-.3,0,PI*2);q.holes.push(ho);add(rod,ext(q,.62,.05),gun,0,0,-.31)}add(rod,cyl(.3,.7,20),bright,0,E.l,0,{rx:PI/2});
  const pis=grp(g),hp=(r,h,y,m,o=false)=>{const q=new THREE.CylinderGeometry(r,r,h,44,1,o,PI/2,PI);return add(pis,q,m,0,y,0)};const pm=std(0xd3d8dc,.34,.9),pmD=std(0xb3bac0,.4,.85,{side:THREE.DoubleSide});
  hp(1.68,.62,-.31,pm);hp(1.68,E.skirt-.62,-(E.skirt+.62)/2,pmD,true);for(const y of[-.2,-.42])hp(1.715,.1,y,dark);const ps=shp(s=>{s.moveTo(-1.68,0);s.lineTo(1.68,0);s.lineTo(1.68,-E.skirt);s.lineTo(1.4,-E.skirt);s.lineTo(1.35,-.62);s.lineTo(-1.35,-.62);s.lineTo(-1.4,-E.skirt);s.lineTo(-1.68,-E.skirt);s.closePath()});add(pis,new THREE.ExtrudeGeometry(ps,{depth:.02,bevelEnabled:false}),std(0xe6b34a,.5,.5),0,0,-.02);
  plug(g,10.15);add(g,cyl(.34,1.6,20),steel,0,9.45,0);add(g,cyl(.06,.5,8),steel,0,8.5,0);add(g,box(.4,.06,.1),steel,.12,8.14,0);
  /* khí: buồng cháy, các te, mũi tên dòng */
  const gasM=()=>new THREE.MeshBasicMaterial({transparent:true,opacity:.4,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});const ch=add(g,new THREE.PlaneGeometry(3.4,1),gasM(),0,0,-.06,{cast:false,recv:false}),ca=add(g,new THREE.CircleGeometry(2.72,48),gasM(),0,0,-D+.06,{cast:false,recv:false}),cb=add(g,new THREE.PlaneGeometry(3.4,1),gasM(),0,0,-1.6,{cast:false,recv:false});ch.renderOrder=3;ca.renderOrder=2;cb.renderOrder=2;
  const spark=add(g,new THREE.SphereGeometry(.34,16,12),new THREE.MeshBasicMaterial({color:0xfff2b0,toneMapped:false}),0,8.25,.05,{cast:false});
  const flow=(n,pts,col)=>{const c=new THREE.CatmullRomCurve3(pts),L=[];for(let i=0;i<n;i++){const m=add(g,new THREE.ConeGeometry(.17,.42,12),new THREE.MeshBasicMaterial({color:col,toneMapped:false}),0,0,0,{cast:false,recv:false});m.visible=false;L.push(m)}return{c,L}};
  const f={ex:flow(5,[V(-.9,6.6,.25),V(-1.9,5.72,.25),V(-3.2,5.66,.25),V(-5.4,5.62,.25)],0x9a8f86),inn:flow(5,[V(5.6,4.5,.25),V(3.4,4.5,.25),V(1.9,4.45,.25),V(.9,2.6,.25)],0x2aa9ff),tr:flow(6,[V(1.3,2.2,-1.2),V(1.55,3.9,-1.35),V(1.2,5.3,-1.1),V(.3,6.4,-.3),V(-.5,7.1,.15)],0x2aa9ff)};
  const UP=V(0,1,0);const run=(q,on,t)=>q.L.forEach((m,i)=>{m.visible=on;if(!on)return;const u=(t+i/q.L.length)%1;m.position.copy(q.c.getPointAt(u));m.quaternion.setFromUnitVectors(UP,q.c.getTangentAt(u))});
  const col=new THREE.Color();
  /* a: góc trục khuỷu sau điểm chết trên (rad); fire: máy có đánh lửa */
  function pose(a,t,fire=true){a=((a%(2*PI))+2*PI)%(2*PI);const y=crownY(a),py=y-E.crown,cx=Math.sin(a)*E.r,cy=Math.cos(a)*E.r;crank.rotation.z=-a;rod.position.set(cx,cy,0);rod.rotation.z=Math.atan2(cx,py-cy);pis.position.y=y;
    const ex=y<E.exT,tr=y<E.trT,inn=y-E.skirt>E.inB,h=E.deck+.35-y;ch.position.y=y+h/2;ch.scale.y=h;cb.position.y=(2.2+y-E.skirt)/2;cb.visible=y-E.skirt>2.25;cb.scale.y=Math.max(.01,y-E.skirt-2.2);
    const deg=a*180/PI,burn=fire&&(deg<70||deg>352);if(burn){const k=deg>352?0:deg/70;col.set('#ffd24a').lerp(new THREE.Color('#f0541e'),k);ch.material.opacity=.85-.35*k}else if(deg<126){col.set(fire?'#a85a3c':'#5aa9dd');ch.material.opacity=.45}else if(deg<250){const k=clamp((deg-126)/110,0,1);col.set(fire?'#a85a3c':'#5aa9dd').lerp(new THREE.Color('#2aa9ff'),k);ch.material.opacity=.4}else{col.set('#2aa9ff');ch.material.opacity=clamp(.25+(deg-250)/110*.45,.25,.7)}ch.material.color.copy(col);
    const k=clamp((crownY(0)-y)/2.8,0,1);ca.material.color.set('#2aa9ff');cb.material.color.set('#2aa9ff');ca.material.opacity=cb.material.opacity=.14+.3*(tr?1-k*.3:k);
    spark.visible=fire&&deg>330&&deg<338;if(spark.visible)spark.scale.setScalar(.8+Math.random()*.8);run(f.ex,ex,t*1.4);run(f.tr,tr,t*1.1);run(f.inn,inn,t*1.2);
    const ph=deg<102?0:deg<122?1:deg<238?2:deg<258?3:4;return{deg,ph,ex,tr,inn,y}}
  return{g,pose,pts:{spark:V(0,12.6,0),head:V(2.9,9.6,0),fins:V(3.5,7.4,0),piston:V(0,0,0),rod:V(0,0,0),crank:V(-1.6,-1.6,0),exh:V(-4.4,5.66,0),intake:V(4.7,4.5,0),trans:V(.85,5.3,-1.3)},pis,rod}}
