// Người lái: bấm trên điện thoại như người thật. Hai vòng: vòng 1 máy xăng, dừng và chuyển an toàn, vòng 2 motor điện.
// Chuỗi chuyển chế độ là PROPOSED, nằm ở phía người lái; firmware trong repo chưa có lệnh MODE.
import {PI,clamp,wrap,nf} from './m.js';
import {esp,tick,pulse,relayOut,PIN,hangNow,esp_boot} from './esp.js';
import {ph,net,phoneTick,phoneReset,phoneStop,arm,hold,slide} from './phone.js';
import {S,K,step,spawn,flt,pullCord,rpm,ign} from './phys.js';
import {at,LEN} from './track.js';
export const M={auto:true,mode:'gas',st:'ready',t0:0,lap:0,res:{},halt:null,stop:null,chk:null,trail:[],log:[],tgt:{gas:3.5,ele:3},hint:''};
export const sec=ms=>nf(ms/1000,2)+' s';
export const log=(x,k='')=>{M.log.unshift({t:esp.t-M.z0,x,k});if(M.log.length>60)M.log.pop()};
const set=(st,hint='')=>{M.st=st;M.t0=esp.t;M.hint=hint};
export const WHY={TIMEOUT:'quá 500 ms không có lệnh hợp lệ',E_STOP:'nút E-Stop',PHONE_STOP:'lệnh STOP từ điện thoại',LOW_BATTERY:'pin 3S dưới ngưỡng',COMMAND:'lệnh STOP',BOOT:'khởi động lại',PHONE_DISCONNECTED:'điện thoại rời Wi-Fi',HARDWARE_FAULT:'lỗi phần cứng',ADC_READ_FAILED:'lỗi đọc pin'};
let plan=-1e9,cause=null,iG=0,iE=0;const planned=()=>esp.t-plan<900;
export function restart(auto=M.auto,mode='gas'){Object.assign(net,{loss:0,sent:0,lost:0});flt.relay=flt.low=false;esp.estop=0;S.soc=.95;S.V=12.3;esp.adc=12300*22/122;S.fuel=S.mah=0;spawn(0);esp_boot(esp.t+1);esp.resets=0;phoneReset();
  Object.assign(M,{auto,mode,lap:0,res:{},halt:null,stop:null,chk:null,trail:[],log:[],imax:0,vmax:0,ok:{},z0:esp.t,lapT:0,lapS:0,lapOn:false,lap2:false,try:0,pt:0,pause:0,q0:0,f0:0});plan=-1e9;cause=null;iG=iE=0;set('ready')}
export function go(){if(M.st=='ready'){if(M.auto)set('arm','Bấm ARM');else set('man');M.z0=esp.t;return}if(M.st=='halt'&&M.auto)resume()}
export function resume(){if(net.loss>.5||esp.estop||flt.low||!esp.up)return false;M.halt=null;M.stop=null;set('arm','ARM lại sau khi dừng');log('Người lái xác nhận chạy tiếp, phải ARM lại từ đầu','ok');return true}
/* lỗi thử: mốc thời gian tính từ lúc gây lỗi */
export const mark=x=>{cause={t:esp.t,d:S.dist,v:S.v,x}};
esp.onStop=r=>{const moving=S.v>.05||S.on;if(r=='BOOT'||M.halt&&M.halt.r=='TASK_WDT'&&M.st!='man')return;if(planned()&&M.st!='man'){if(plan!=M.pl){M.pl=plan;log('ESP32 chuyển STOPPED: relay nhả, CDI mất điện, phanh bóp')}return}const c=cause&&esp.t-cause.t<8000?cause:null;
  log('ESP32 chuyển STOPPED: '+(WHY[r]||r)+(c?', sau '+sec(esp.t-c.t):''),planned()?'':'bad');
  if(M.st!='ready'&&M.st!='man'&&M.st!='done'&&M.st!='halt'||M.st=='man'&&moving){M.halt={r,t:esp.t,d:S.dist,v:S.v,c:c||{t:esp.t,d:S.dist,v:S.v,x:WHY[r]||r},on:S.on,end:0,eng:0};if(M.st!='man')set('halt')}};
esp.onReset=()=>{log('TWDT 1000 ms: ESP32 tự reset, mọi chân về high-Z, relay nhả','bad');if(M.st!='ready'&&M.st!='done'){const c=cause||{t:esp.t,d:S.dist,v:S.v,x:'ESP32 treo'};M.halt={r:'TASK_WDT',t:esp.t,d:S.dist,v:S.v,c,on:S.on,end:0,eng:0};if(M.st!='man')set('halt')}};
esp.onBoot=()=>log('ESP32 khởi động lại xong: STOPPED, servo ga về 0°, phanh bóp','ok');
ph.onStop=w=>{if(!planned())log('Điện thoại nhả RUN: '+w,'')};
export const userStop=()=>{mark('người lái bấm STOP');phoneStop('bấm STOP')};
export const hang=()=>{mark('ESP32 treo');log('Gây lỗi: control_task treo, PWM giữ giá trị cũ','bad');hangNow()};
/* điều khiển tốc độ và lái của người lái, 50 Hz, chỉ xuất ra thanh trượt nguyên như trên điện thoại */
function steerTo(){const la=.75+.22*S.v,q=at(S.s-K.nose+K.wb*.5+la),a=wrap(Math.atan2(q.z-S.z,q.x-S.x)-S.h),d=Math.atan2(2*K.wb*Math.sin(a),la);slide('steer',clamp(90+d*180/PI/K.steer*45,45,135))}
function drive(vt,mode){const e=vt-S.v;if(mode=='gas'){if(vt<=0){slide('gas',S.v>.05?clamp(12-7*Math.max(0,S.v-vt)-2,0,11):0);iG=0;return}
    iG=clamp(iG+e*.02*1.6,-2,7);slide('gas',e<-.3?clamp(12+e*9,2,12):clamp(13+e*3+iG,12,20))}
  else{const need=vt<=0&&S.v<.05;slide('gas',need?0:e<-.3?clamp(12+e*9,2,12):12);if(vt<=0){slide('esc',0);iE=0;return}const ff=S.v/K.R*K.gF*K.gM*9.549/(K.Kv*S.V)*500/Math.max(50,(ph.status?.esc_max||1700)-1500)*100;iE=clamp(iE+e*.02*14,-10,35);slide('esc',clamp(ff+e*16+iE,0,Math.min(100,18+(esp.t-M.t0)*.045)))}}
const left=()=>{let d=LEN-(S.dist-M.lapS);return d};
function autoTick(){const t=esp.t-M.t0,s=ph.status&&ph.status.state;
  switch(M.st){
    case'arm':if(ph.canArm&&t>350){if(!M.try||esp.t-M.try>600){M.try=esp.t;arm()}}if(s=='ARMED'&&ph.canHold){set('run','Giữ nút RUN');log('ARMED: servo về giữa, ga 0, ESC 1500 µs')}break;
    case'run':if(t>300&&!ph.held&&s=='ARMED')hold();if(ph.en){iG=iE=0;log('RUNNING: relay hút, Opto Kill 1500 µs, CDI có điện','ok');if(M.mode=='gas')set('crank','Kéo dây khởi động');else{if(!M.lap2)start2();set('lap','Vòng 2: motor điện')}}break;
    case'crank':if(!S.on&&!S.pull&&t>500+S.prime*100&&esp.t-(M.pt||0)>1250){M.pt=esp.t;S.prime||log('Kéo dây lần 1: mồi hoà khí');S.prime&&log('Kéo dây lần '+(S.prime+1)+': bugi đánh lửa');pullCord()}
      if(S.on&&rpm()>2600&&esp.t-M.pt>1500){log('Máy nổ, cầm chừng khoảng '+Math.round(rpm()/100)*100+' vòng/phút, ly hợp chưa bám','ok');if(!M.lapOn)start1();set('lap','Vòng 1: máy xăng')}break;
    case'lap':{steerTo();const l=left(),vb=Math.sqrt(Math.max(0,2*1.3*(l-.25)));const vt=Math.min(M.tgt[M.mode],l<.22?0:Math.max(.35,vb));drive(vt,M.mode);M.vmax=Math.max(M.vmax,S.v);M.imax=Math.max(M.imax,S.I);if(l<.3&&S.v<.06)finish();break}
    case'swap':swapTick();break;
    case'end':if(S.v<.01&&S.we<1&&t>600){set('done');log('Hoàn thành hai vòng','ok')}break}}
function start1(){M.lapOn=true;M.lap=1;M.lapT=esp.t;M.lapS=S.dist;M.vmax=M.imax=0;M.f0=S.fuel;log('Bắt đầu vòng 1, 50 m, máy xăng')}
function start2(){M.lap2=true;M.lap=2;M.lapT=esp.t;M.lapS=S.dist;M.vmax=M.imax=0;M.q0=S.mah;log('Bắt đầu vòng 2, 50 m, motor điện')}
function finish(){const g=M.mode=='gas',T=esp.t-M.lapT-(M.pause||0);M.res[M.mode]={T,d:S.dist-M.lapS,v:(S.dist-M.lapS)/T*1000,vmax:M.vmax,imax:M.imax,fuel:S.fuel-M.f0,mah:S.mah-(M.q0||0)};M.pause=0;log(`Xong vòng ${g?1:2}: ${nf(S.dist-M.lapS,1)} m trong ${sec(T)}`,'ok');plan=esp.t;phoneStop('hết vòng');if(g){M.chk={t:esp.t,c:{}};set('swap','Chuyển xăng sang điện');M.lapOn=false}else{set('end');M.lap2=false}}
/* chuyển xăng sang điện: đủ năm điều kiện và giữ ổn định 1 s mới cho ARM vòng điện */
export const CHECK=[['relay','Relay nhả, GPIO21 mức thấp',()=>!relayOut()],['opto','Opto Kill ngắt, GPIO26 1000 µs',()=>!ign().opto],['rpm','Máy xăng dừng, 0 vòng/phút',()=>S.we<1&&!S.on],['gas','Ga 0°, phanh đĩa đang bóp',()=>S.sG<1],['esc','ESC trung tính 1500 µs, xe đứng yên',()=>pulse(PIN.ESC)==1500&&S.v<.01]];
function swapTick(){const c=M.chk;let all=true;for(const [k,,f] of CHECK){if(f()){if(!c.c[k])c.c[k]=esp.t-c.t}else{c.c[k]=0;all=false}}if(!all){c.ok=0;return}if(!c.ok){c.ok=esp.t;log('Đủ 5 điều kiện chuyển sang điện sau '+sec(esp.t-c.t),'ok')}if(esp.t-c.ok>1000){M.mode='ele';set('arm','ARM cho vòng điện')}}
export const wantMode=m=>{if(m==M.mode)return true;if(esp.st.state!='STOPPED'||S.we>1||S.v>.02)return false;M.mode=m;return true};
/* lái tay: bàn phím hoặc thanh trượt; chế độ điện tự nhả phanh bằng ga 12 % */
export const key={l:0,r:0,u:0,d:0};
function manTick(){if(!ph.en)return;if(key.l||key.r||key.any){const tar=90+(key.r-key.l)*38/(1+S.v*.16);slide('steer',ph.v.steer+clamp(tar-ph.v.steer,-9,9));key.any=key.l||key.r||ph.v.steer!=90}
  if(M.mode=='gas'){if(key.u)slide('gas',Math.min(20,Math.max(13,ph.v.gas+1)));else if(key.d)slide('gas',0);else if(key.gu)slide('gas',12)}
  else{if(key.u)slide('esc',Math.min(100,ph.v.esc+3));else if(key.d||key.gu)slide('esc',0);slide('gas',key.d?0:ph.v.esc>0||key.gu?12:ph.v.gas)}key.gu=key.u||key.d?1:key.gu&&!key.d?1:0;
  M.vmax=Math.max(M.vmax,S.v)}
let n=0;
export function ms(){tick();phoneTick();step(.001);if(++n%20==0){if(M.auto)autoTick();else if(M.st=='man')manTick();if(M.st=='halt'&&M.halt)M.pause=(M.pause||0)+20;
    if(S.v>.05){const L=M.trail[M.trail.length-1];if(!L||Math.hypot(S.x-L.x,S.z-L.z)>.08){M.trail.push({x:S.x,z:S.z,m:M.mode});if(M.trail.length>2200)M.trail.shift()}}}
  const H=M.halt;if(H){if(!H.eng&&!S.on)H.eng=esp.t;if(!H.end&&S.v<.01){H.end=esp.t;H.D=S.dist-H.c.d;log(`Xe đứng yên: ${sec(esp.t-H.c.t)} và ${nf(H.D,2)} m kể từ lúc ${H.c.x}`,'ok')}}}
restart(true);
