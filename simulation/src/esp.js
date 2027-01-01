// ESP32 trên xe: chạy controller.c thật (fwcore.js) mỗi 1 ms; phần phone.c được viết lại cùng quy tắc.
import * as F from './fwcore.js';
export const PIN={STEER:18,GAS:19,ESC:23,RELAY:21,KILL:26,ESTOP:27,BAT:34,G:25,R:32,Y:33};
const mem=()=>new Uint8Array(F.memory.buffer), str=p=>{let s='';const m=mem();while(m[p])s+=String.fromCharCode(m[p++]);return s};
const put=s=>{const p=F.buf(),m=mem();for(let i=0;i<s.length;i++)m[p+i]=s.charCodeAt(i);m[p+s.length]=0};
const NAME=['STOPPED','ARMED','RUNNING'], TWDT=1000, BOOT=800;             // TWDT theo main.c; thời gian khởi động lại là ước lượng
export const esp={t:0,up:true,hang:0,bootAt:0,resets:0,estop:0,adc:2200,st:null,q:[],ack:0,onStop:null,onTx:null};
let txn=0,stops=0;
const read=()=>{F.sync();const s={state:NAME[F.get(0)],battery_mv:F.get(1),owner:F.get(2)>>>0,epoch:F.get(3),steer:F.get(4),gas:F.get(5),esc:F.get(6),esc_max:F.get(7),last_stop:str(F.last_stop()),message:str(F.txbuf()).trim()};esp.st=s;
  if(F.txcount()!=txn){txn=F.txcount();esp.onTx&&esp.onTx(s.message)}
  if(s.epoch!=stops){if(s.epoch>stops)esp.onStop&&esp.onStop(s.last_stop);stops=s.epoch}return s};
export const esp_boot=t=>{esp.t=t;esp.up=true;esp.hang=0;esp.q=[];F.set_adc(Math.round(esp.adc));F.set_estop(esp.estop?1:0);F.boot(t);F.sync();stops=F.get(3);txn=F.txcount();for(let i=0;i<3;i++)read()};
F._initialize&&F._initialize();esp_boot(1);
/* chân ra: khi ESP32 đang khởi động lại thì mọi chân ở high-Z, không có xung và relay nhả */
export const pulse=p=>esp.up?F.get_pulse(p):0, relayOut=()=>esp.up?F.get_relay():0, level=p=>esp.up?F.get_level(p):0;
export function post(text,session,seq,epoch){if(!esp.up||esp.hang)return;if(text=='STOP')esp.stopBit=true;else if(esp.q.length<8)esp.q.push({text,session,seq,epoch,at:esp.t})}
export const execNow=(text,src=0,seq=0)=>{put(text);const r=F.exec(src>>>0,seq);read();return r};
export function tick(){const t=++esp.t;
  if(!esp.up){if(t>=esp.bootAt){esp_boot(t);esp.onBoot&&esp.onBoot()}return}
  if(esp.hang){if(t-esp.hang>=TWDT){esp.up=false;esp.bootAt=t+BOOT;esp.resets++;esp.onReset&&esp.onReset()}return}   // task treo: LEDC vẫn phát xung cũ tới khi TWDT reset
  F.set_adc(Math.round(esp.adc));F.set_estop(esp.estop?1:0);F.tick(t);read();
  if(esp.stopBit){esp.stopBit=false;esp.q=[];put('PHONE_STOP');F.stop();read()}
  for(let i=0;i<4&&esp.q.length;i++){const c=esp.q.shift(),e=esp.st.epoch;if(c.epoch===e&&t-c.at<=100){execNow(c.text,c.session,c.seq)}if(esp.st.epoch!==e){esp.q=[];break}}
  F.tick(t);read()}
export const hangNow=()=>{if(esp.up&&!esp.hang)esp.hang=esp.t};
