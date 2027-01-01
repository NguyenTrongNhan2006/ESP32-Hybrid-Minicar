// Điện thoại và Wi-Fi: cùng quy tắc với web.html trong repo (PING 100 ms, gửi thanh trượt 80 ms, hỏi trạng thái 150 ms, huỷ request sau 250 ms).
import {esp,post} from './esp.js';
export const net={loss:0,sent:0,lost:0};                 // loss: xác suất một lần phát bị mất vì nhiễu
const ABORT=250, RETRY=70, lat=()=>{let d=5+Math.random()*9;while(Math.random()<net.loss){d+=RETRY;if(d>ABORT)return Infinity}return d};
export const ph={session:0,seq:0,status:null,held:false,gen:0,lastAt:0,link:'Đang đọc trạng thái ESP32',v:{steer:90,gas:0,esc:0},en:false,canArm:false,canHold:false,onStop:null};
let chain=[],job=null,ev=[],pend=new Map(),pingPend=false,busy=null,tPing=0,tFlush=0,tStat=0,now=0;
const later=(at,f)=>ev.push({at,f});
export function phoneReset(){Object.assign(ph,{session:1+Math.floor(Math.random()*4e9),seq:0,status:null,held:false,gen:ph.gen+1,lastAt:0,en:false,canArm:false,canHold:false,lost:false});chain=[];job=null;ev=[];pend.clear();pingPend=false;busy=null;now=esp.t;tPing=tFlush=tStat=now;zero()}
const zero=()=>{ph.v.steer=90;ph.v.gas=0;ph.v.esc=0;pend.clear()};
function transmit(line,epoch,ok,bad){net.sent++;const d=lat(),seq=++ph.seq,ses=ph.session;if(d==Infinity){net.lost++;later(now+ABORT,()=>bad&&bad('quá 250 ms'));return}
  later(now+d,()=>{if(!esp.up||esp.hang){later(now+ABORT-d,()=>bad&&bad('không phản hồi'));return}post(line,ses,seq,epoch);later(now+lat0(),()=>ok&&ok())})}
const lat0=()=>3+Math.random()*5;
function send(line){if(!ph.status||line=='PING'&&pingPend)return;if(line=='PING')pingPend=true;chain.push({line,gen:ph.gen,epoch:ph.status.epoch,at:now})}
function pump(){if(job||!chain.length)return;const j=chain.shift(),end=()=>{if(j.line=='PING')pingPend=false;job=null};if(j.gen!=ph.gen)return end();if(now-j.at>150){end();return phoneStop('lệnh đợi quá 150 ms')}
  job=j;transmit(j.line,j.epoch,end,e=>{end();ph.link='Không gửi được lệnh: '+e;phoneStop('mất phản hồi khi gửi lệnh')})}
export function phoneStop(why){const was=ph.held;ph.held=false;ph.gen++;zero();ph.en=false;if(ph.status)transmit('STOP',ph.status.epoch);if(was&&ph.onStop)ph.onStop(why||'bấm STOP')}
export function arm(){if(!ph.canArm)return false;zero();send('ARM');return true}
export function hold(){const s=ph.status;if(!s||s.state!='ARMED'||s.owner!=ph.session)return false;ph.held=true;send('RUN');return true}
export function slide(id,v){v=Math.round(v);if(!ph.en||ph.v[id]===v)return;ph.v[id]=v;if(ph.held&&ph.status.state=='RUNNING'&&ph.status.owner==ph.session)pend.set(id,v)}
function refresh(){if(busy)return;busy=true;const d=lat(),fail=()=>{busy=null;ph.lost=true;ph.link='Mất phản hồi, điện thoại tự yêu cầu STOP';ph.canArm=ph.canHold=false;phoneStop('điện thoại mất phản hồi')};
  if(d==Infinity){later(now+ABORT,fail);return}later(now+d,()=>{if(!esp.up||esp.hang){later(now+ABORT-d,fail);return}const n={...esp.st};later(now+lat0(),()=>{busy=null;if(ph.status&&n.epoch!=ph.status.epoch){ph.held=false;ph.gen++;zero()}ph.status=n;ph.lastAt=now;ph.lost=false;
    const own=n.owner==ph.session;ph.link=n.owner&&!own?'Một phiên khác đang điều khiển':'Đã kết nối, lần dừng gần nhất: '+n.last_stop;ph.canArm=n.state=='STOPPED';ph.canHold=own&&(n.state=='ARMED'||ph.held&&n.state=='RUNNING');ph.en=ph.held&&n.state=='RUNNING'&&own;
    if(!ph.held&&own&&n.state=='RUNNING')phoneStop('không còn giữ RUN');if(n.state=='STOPPED')zero()})})}
export function phoneTick(){now=esp.t;if(ev.length){const due=ev.filter(e=>e.at<=now);if(due.length){ev=ev.filter(e=>e.at>now);for(const e of due)e.f()}}
  if(now-tFlush>=80){tFlush=now;for(const [id,v] of pend)send(id.toUpperCase()+' '+v);pend.clear()}
  if(now-tPing>=100){tPing=now;if(ph.held&&ph.status&&ph.status.state=='RUNNING'&&ph.status.owner==ph.session&&now-ph.lastAt<300)send('PING')}
  if(now-tStat>=150){tStat=now;refresh()}pump()}
phoneReset();
