// Động lực học xe. Máy xăng lấy theo họ 26 cc 34 × 28 mm, motor theo C3542 1000 KV; khối lượng, tỉ số truyền và ma sát là Estimated.
import {PI,clamp,lerp} from './m.js';
import {esp,pulse,relayOut,PIN} from './esp.js';
import {at,near,LEN} from './track.js';
export const K={m:14,wb:.56,R:.085,mu:.85,crr:.03,cda:.12, gE:4,gM:40/18,gF:4.5,eta:.88, Kv:1000,Rm:.049,I0:2,cap:2.2,Rp:.018, Je:3.2e-4,Jm:2.2e-5, clutch:6000,idle:3600, nose:.405,steer:28,brake:true,tb:3};
export const S={};const RPM=60/(2*PI);
export const rpm=()=>S.we*RPM, rpmM=()=>S.wm*RPM;
export function spawn(s=0){const p=at(s-K.nose);Object.assign(S,{x:p.x,z:p.z,h:p.h,v:0,del:0,dist:0,s:near(p.x,p.z).s,off:0,we:0,wm:0,wl:0,on:false,prime:0,pull:null,thr:0,brk:1,sS:90,sG:0,I:0,Ib:.4,V:12.3,ax:0,ay:0,hv:0,hvd:0,pt:0,ptd:0,rl:0,rld:0,slip:false,fuel:0,mah:0,th:0,tm:0,tw:0,Te:0,clu:0})}
S.soc=.95;spawn();
export const flt={relay:false,low:false};
const OCV=[[0,3.0],[.02,3.3],[.1,3.6],[.25,3.72],[.5,3.82],[.75,3.98],[.9,4.1],[1,4.2]], ocv=q=>{for(let i=1;i<OCV.length;i++)if(q<=OCV[i][0]){const a=OCV[i-1],b=OCV[i];return 3*lerp(a[1],b[1],(q-a[0])/(b[0]-a[0]))}return 12.6};
/* đường mô men ở bướm ga mở hết: 1,6 Nm tại 9000 vòng/phút, khoảng 1,4 Nm tại 12500 */
const Twot=n=>1.6*Math.max(0,1-.8*((n-9000)/9000)**2), Tfr=n=>.115+n*1.25e-5;
export const ign=()=>({relay:!!relayOut()||flt.relay,opto:pulse(PIN.KILL)>=1250});     // ngưỡng 1250 µs là giả định, chưa có manual Opto Kill
export function pullCord(){if(S.pull)return false;S.pull={t:0};return true}
const spring=(k,x,xd,tar,dt)=>{const a=(tar-x)*k*k-2*.42*k*xd;xd+=a*dt;return[x+xd*dt,xd]};
export function step(dt=.001){
  /* servo DROYUKE: khoảng 0,16 s cho 60 độ; mất xung thì giữ nguyên góc */
  const us=p=>(p-500)*.09, r=375*dt, pS=pulse(PIN.STEER),pG=pulse(PIN.GAS);if(pS)S.sS+=clamp(us(pS)-S.sS,-r,r);if(pG)S.sG+=clamp(us(pG)-S.sG,-r,r);
  S.del=(S.sS-90)/45*K.steer*PI/180;S.brk=K.brake?clamp((16-S.sG)/12,0,1):0;S.thr=clamp((S.sG-17)/118,0,1);
  /* máy xăng */
  const g=ign(),spark=g.relay&&g.opto;let n=S.we*RPM;
  if(S.pull){S.pull.t+=dt;const q=S.pull.t;if(q<.38)S.we=Math.max(S.we,140*Math.sin(Math.min(1,q/.3)*PI/2));if(q>.3&&!S.pull.hit){S.pull.hit=true;S.prime++;if(spark&&S.prime>=2)S.on=true}if(q>1)S.pull=null}
  if(S.on&&(!spark||S.we<75))S.on=false;
  n=S.we*RPM;const gg=Math.min(1,(.077+S.thr*1.15)*(6000/Math.max(n,900))**.9),Ti=S.on?(Twot(Math.max(n,2500))+Tfr(n))*gg:0;S.Te=Ti-Tfr(n);
  const w0=K.clutch/RPM,wb=S.v/K.R*K.gF*K.gE,cap=S.we>w0?1.2e-5*(S.we*S.we-w0*w0):0,Tc=cap*Math.tanh((S.we-wb)/18);S.clu=Tc;
  S.we=Math.max(0,S.we+(Ti-(S.we>0?Tfr(n)+(S.on?0:.1):0)-Tc)/K.Je*dt);if(!S.on&&S.we<8&&!S.pull)S.we=0;S.fuel+=Ti*S.we*dt/3.6e6*700/.74;
  /* motor điện: bạc đạn một chiều nên motor chỉ đẩy được, không bị bánh xe kéo ngược */
  const pe=pulse(PIN.ESC),D=pe>1510?(pe-1500)/500:0,wg=S.v/K.R*K.gF*K.gM,Kt=1/(K.Kv*2*PI/60);let Tm=0,I=0;
  if(D>0||S.wm>0){I=D>0?clamp((D*S.V-S.wm*Kt)/K.Rm,0,120):0;const T=Kt*(I-K.I0*(S.wm>1||I>K.I0?1:0));if(S.wm>=wg-.5&&T>0){S.wm=Math.max(wg,0);Tm=T}else S.wm=clamp(S.wm+T/K.Jm*dt,0,wg>S.wm?wg:1e5)}
  S.I=I;const Ir=.45;S.Ib+=(D*I+Ir-S.Ib)*Math.min(1,dt*200);S.soc=Math.max(0,S.soc-S.Ib*dt/3600/K.cap);S.mah+=S.Ib*dt/3.6;const oc=flt.low?9.35:ocv(S.soc);S.V=oc-S.Ib*K.Rp;esp.adc=S.V*1000*22/122+(Math.random()-.5)*6;
  /* dọc xe */
  const Tl=Tc*K.gE+Tm*K.gM,lim=K.mu*K.m*9.81*.56;let Fd=Tl*K.gF*K.eta/K.R;S.slip=Fd>lim;Fd=Math.min(Fd,lim);
  const Fb=Math.min(S.brk*K.tb*K.gF/K.R,lim),Fr=K.crr*K.m*9.81+.5*1.2*K.cda*S.v*S.v,meq=K.m+2.2,hold=Fb+Fr;let a;
  if(S.v<.004&&Fd<=hold){a=-S.v/dt;S.v=0}else{const v1=Math.max(0,S.v+(Fd-hold)/meq*dt);a=(v1-S.v)/dt;S.v=v1}
  S.ax+=(a-S.ax)*Math.min(1,dt*40);
  /* ngang xe: mô hình xe đạp */
  const be=Math.atan(.5*Math.tan(S.del)),w=S.v*Math.cos(be)*Math.tan(S.del)/K.wb/(1+.012*S.v*S.v);S.h+=w*dt;S.x+=Math.cos(S.h+be)*S.v*dt;S.z+=Math.sin(S.h+be)*S.v*dt;S.ay=S.v*w;S.dist+=S.v*dt;
  const q=near(S.x+Math.cos(S.h)*K.nose,S.z+Math.sin(S.h)*K.nose);S.s=q.s;S.off=near(S.x,S.z).off;
  /* thân xe trên lò xo: nhún, chúi, nghiêng */
  const jit=S.v>.2?(Math.random()-.5)*.02*Math.min(1,S.v/3):0;
  [S.hv,S.hvd]=spring(20,S.hv,S.hvd,(S.on?Math.sin(S.th)*.00012:0)+jit*.03,dt);[S.pt,S.ptd]=spring(17,S.pt,S.ptd,clamp(S.ax,-6,6)*.0095,dt);[S.rl,S.rld]=spring(16,S.rl,S.rld,-clamp(S.ay,-6,6)*.013,dt);
  S.th+=S.we*dt;S.tm+=S.wm*dt;S.tw+=S.v/K.R*dt}
export const lapLen=LEN;
