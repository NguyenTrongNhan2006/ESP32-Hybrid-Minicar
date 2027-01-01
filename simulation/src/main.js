// Khởi tạo, vòng lặp và thao tác chuột, phím.
import {THREE,renderer,scene,camera,orbit,$,V,st} from './core.js';
import {car,body,parts,view,applyView,R} from './car.js';
import * as VW from './view.js';
import {A,setView,render,resize,adapt,bbox} from './view.js';
import {S,K,rpm,flt} from './phys.js';
import {esp,pulse,relayOut,PIN} from './esp.js';
import {ph,net} from './phone.js';
import {M,ms,restart,go,resume,key} from './ops.js';
import * as U from './ui.js';
restart(true);resize();
VW.render(0);const b=bbox(car,o=>{for(let p=o;p;p=p.parent)if(p==parts.ant.g)return true;return false}),dim={l:b.l,w:b.w,h:b.h,r:R/100};
export const app={run(v){if(v&&M.st=='done'){restart(M.auto);U.all()}if(v&&M.st=='halt'){if(M.auto&&!resume()){U.flash('Còn lỗi chưa gỡ: tắt nhiễu, nhả E-Stop hoặc thay pin trước.');if(!A.run)A.run=true;return}}A.run=v;if(v&&M.st=='ready')go();U.update()},reset(){A.run=false;restart(M.auto,M.auto?'gas':M.mode);if(!M.auto){go();A.run=true}if(A.view=='chase')setView('chase');U.all()},step(t){for(let i=0;i<t;i++)ms()}};
U.build(dim);
$('run').onclick=()=>app.run(M.st=='halt'&&M.auto?true:!A.run);$('reset').onclick=app.reset;$('fast').onclick=()=>{A.rate=A.rate>1?1:3;U.all()};$('sideT').onclick=()=>{document.body.classList.toggle('wide');$('sideT').textContent=document.body.classList.contains('wide')?'Hiện bảng':'Ẩn bảng';resize()};
new ResizeObserver(resize).observe($('stage'));
/* bấm vào linh kiện */
{const ray=new THREE.Raycaster(),q=new THREE.Vector2();let d=null;const c=$('cv');c.addEventListener('pointerdown',e=>d=[e.clientX,e.clientY]);c.addEventListener('pointerup',e=>{if(!d||Math.hypot(e.clientX-d[0],e.clientY-d[1])>5||A.view!='hw')return;const r=c.getBoundingClientRect();q.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(q,camera);for(const h of ray.intersectObject(body,true)){let o=h.object,vis=true;for(let p=o;p;p=p.parent)if(!p.visible)vis=false;if(!vis)continue;while(o&&!o.userData.part)o=o.parent;if(o){U.pick(o.userData.part);$('info').scrollIntoView({block:'nearest'});break}}})}
/* phím */
const KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'};const set=(e,v)=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.type!='range')return;if(KM[e.key]&&!M.auto){key[KM[e.key]]=v;key.any=1;if(document.activeElement&&document.activeElement.type=='range')document.activeElement.blur();e.preventDefault()}};
addEventListener('keydown',e=>{set(e,1);if(e.code=='Space'&&!/BUTTON|INPUT/.test(e.target.tagName)){e.preventDefault();$('run').click()}});addEventListener('keyup',e=>set(e,0));addEventListener('blur',()=>{key.l=key.r=key.u=key.d=0});
setView('chase',true);let last=performance.now(),acc=0,ut=0;
function frame(now){const real=now-last;last=now;const dt=Math.min(real,60);if(A.run){acc+=dt*A.rate;let n=Math.min(200,Math.floor(acc));acc-=n;while(n-->0)ms();if(M.st=='done'&&A.run){A.run=false}}render(Math.min(dt,60)/1000*(A.run||A.view=='hw'||A.view=='eng'?1:A.run?1:.0)||.0001);if(now-ut>90){ut=now;U.update()}adapt(real);if(!window.__still)requestAnimationFrame(frame)}
$('load').remove();if(!window.__still)requestAnimationFrame(frame);
if(new URLSearchParams(location.search).has('debug'))window.__a={A,S,K,M,ph,net,esp,flt,app,U,...VW,parts,body,car,view,applyView,THREE,camera,orbit,V,key,pulse,relayOut,PIN,rpm,dim,fin(n=3){for(let i=0;i<n;i++)render(.016);U.update(true)},frame,pose:null};
